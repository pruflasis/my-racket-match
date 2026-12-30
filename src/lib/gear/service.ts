import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { FALLBACK_RACKETS } from "@/lib/matcher/fallback-data";
import type { RacketWithRelations } from "@/lib/matcher/types";
import type { Database } from "@/types/database";
import type { GearFilterParams } from "./types";
import { filterRacketsInMemory, extractBrandsFromRackets } from "./filters";

export { filterRacketsInMemory, extractBrandsFromRackets };

function getPublicSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) return null;
  return createSupabaseClient<Database>(supabaseUrl, supabaseKey);
}

/**
 * Cross-request cached racket fetch via unstable_cache (ISR 60s).
 * Uses stateless client without cookies to prevent Next.js de-optimization.
 */
const fetchAllRacketsCached = unstable_cache(
  async (): Promise<RacketWithRelations[]> => {
    try {
      const supabase = getPublicSupabaseClient();
      if (!supabase) return FALLBACK_RACKETS;

      const { data, error } = await supabase
        .from("gear_items")
        .select("*, brand:brands(*), affiliate_links(*)")
        .eq("category_slug", "rackets")
        .eq("is_active", true)
        .order("price_thb", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as unknown as RacketWithRelations[];
      }
    } catch {
      // Non-blocking fallback
    }
    return FALLBACK_RACKETS;
  },
  ["all-active-rackets-v1"],
  {
    revalidate: 60,
    tags: ["gear-items", "rackets"],
  }
);

/**
 * Per-request memoization to deduplicate multiple calls during a single render pass.
 */
const getCachedRackets = cache(async () => fetchAllRacketsCached());

/**
 * Fetch all active rackets with multi-tier caching (unstable_cache + React cache)
 */
export async function getAllRackets(
  filters?: GearFilterParams
): Promise<RacketWithRelations[]> {
  const list = await getCachedRackets();

  if (!filters) {
    return list;
  }

  return filterRacketsInMemory(list, filters);
}

/**
 * Cached single racket fetch by slug
 */
const fetchRacketBySlugCached = unstable_cache(
  async (slug: string): Promise<RacketWithRelations | null> => {
    try {
      const supabase = getPublicSupabaseClient();
      if (!supabase) {
        return FALLBACK_RACKETS.find((r) => r.slug === slug) || null;
      }

      const { data, error } = await supabase
        .from("gear_items")
        .select("*, brand:brands(*), affiliate_links(*)")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (!error && data) {
        return data as unknown as RacketWithRelations;
      }
    } catch {
      // Fallback below
    }

    return FALLBACK_RACKETS.find((r) => r.slug === slug) || null;
  },
  ["racket-by-slug-v1"],
  {
    revalidate: 60,
    tags: ["gear-items", "rackets"],
  }
);

const getCachedRacketBySlug = cache(async (slug: string) => {
  return fetchRacketBySlugCached(slug);
});

/**
 * Fetch a single racket by slug with fallback and request deduplication
 */
export async function getRacketBySlug(
  slug: string
): Promise<RacketWithRelations | null> {
  if (!slug) return null;
  return getCachedRacketBySlug(slug);
}

/**
 * Fetch multiple rackets by slugs using the cached rackets pool (zero extra DB calls)
 */
export async function getRacketsBySlugs(
  slugs: string[]
): Promise<RacketWithRelations[]> {
  const cleanSlugs = Array.from(new Set(slugs.filter(Boolean)));
  if (cleanSlugs.length === 0) return [];

  const all = await getAllRackets();
  const map = new Map<string, RacketWithRelations>(all.map((item) => [item.slug, item]));

  for (const slug of cleanSlugs) {
    if (!map.has(slug)) {
      const fb = FALLBACK_RACKETS.find((r) => r.slug === slug);
      if (fb) map.set(slug, fb);
    }
  }

  return cleanSlugs
    .map((slug) => map.get(slug))
    .filter((item): item is RacketWithRelations => Boolean(item));
}

