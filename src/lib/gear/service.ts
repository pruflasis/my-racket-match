import { createClient } from "@/lib/supabase/server";
import { FALLBACK_RACKETS } from "@/lib/matcher/fallback-data";
import type { RacketWithRelations } from "@/lib/matcher/types";
import type { GearFilterParams } from "./types";
import { filterRacketsInMemory, extractBrandsFromRackets } from "./filters";

export { filterRacketsInMemory, extractBrandsFromRackets };

/**
 * Fetch all active rackets from Supabase with graceful fallback to FALLBACK_RACKETS
 */
export async function getAllRackets(
  filters?: GearFilterParams
): Promise<RacketWithRelations[]> {
  let list: RacketWithRelations[] = [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gear_items")
      .select("*, brand:brands(*), affiliate_links(*)")
      .eq("category_slug", "rackets")
      .eq("is_active", true)
      .order("price_thb", { ascending: true });

    if (!error && data && data.length > 0) {
      list = data as unknown as RacketWithRelations[];
    }
  } catch {
    // Non-blocking fallback
  }

  if (list.length === 0) {
    list = FALLBACK_RACKETS;
  }

  if (!filters) {
    return list;
  }

  return filterRacketsInMemory(list, filters);
}

/**
 * Fetch a single racket by slug with fallback
 */
export async function getRacketBySlug(
  slug: string
): Promise<RacketWithRelations | null> {
  if (!slug) return null;

  try {
    const supabase = await createClient();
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

  const fb = FALLBACK_RACKETS.find((r) => r.slug === slug);
  return fb || null;
}

/**
 * Fetch multiple rackets by slugs (preserves requested order)
 */
export async function getRacketsBySlugs(
  slugs: string[]
): Promise<RacketWithRelations[]> {
  const cleanSlugs = Array.from(new Set(slugs.filter(Boolean)));
  if (cleanSlugs.length === 0) return [];

  let fromDb: RacketWithRelations[] = [];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gear_items")
      .select("*, brand:brands(*), affiliate_links(*)")
      .in("slug", cleanSlugs)
      .eq("is_active", true);

    if (!error && data && data.length > 0) {
      fromDb = data as unknown as RacketWithRelations[];
    }
  } catch {
    // Fallback below
  }

  const map = new Map<string, RacketWithRelations>();
  for (const item of fromDb) {
    map.set(item.slug, item);
  }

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

