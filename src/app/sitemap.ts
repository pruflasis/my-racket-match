import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { createClient } from "@supabase/supabase-js";
import { FALLBACK_RACKETS } from "@/lib/matcher/fallback-data";
import type { Database } from "@/types/database";

export const revalidate = 3600; // 1 hour ISR

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const now = new Date();

  // Core static pages with bilingual alternates
  const staticPaths = ["", "/match", "/gear", "/compare", "/guide", "/privacy"];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((path) => {
    const isRoot = path === "";
    return [
      {
        url: `${baseUrl}/th${path}`,
        lastModified: now,
        changeFrequency: isRoot ? ("daily" as const) : ("weekly" as const),
        priority: isRoot ? 1.0 : 0.8,
        alternates: {
          languages: {
            th: `${baseUrl}/th${path}`,
            en: `${baseUrl}/en${path}`,
          },
        },
      },
      {
        url: `${baseUrl}/en${path}`,
        lastModified: now,
        changeFrequency: isRoot ? ("daily" as const) : ("weekly" as const),
        priority: isRoot ? 1.0 : 0.8,
        alternates: {
          languages: {
            th: `${baseUrl}/th${path}`,
            en: `${baseUrl}/en${path}`,
          },
        },
      },
    ];
  });

  // Fetch active racket slugs from Supabase safely without cookies
  let gearItems: Array<{ slug: string; updated_at?: string | null }> = [];
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseAnonKey) {
      const publicClient = createClient<Database>(supabaseUrl, supabaseAnonKey);
      const { data, error } = await publicClient
        .from("gear_items")
        .select("slug, updated_at")
        .eq("is_active", true);

      if (!error && data && data.length > 0) {
        gearItems = data;
      }
    }
  } catch {
    // Non-blocking fallback
  }

  if (gearItems.length === 0) {
    gearItems = FALLBACK_RACKETS.map((r) => ({
      slug: r.slug,
      updated_at: r.updated_at,
    }));
  }

  const gearEntries: MetadataRoute.Sitemap = gearItems.flatMap((item) => {
    const lastMod = item.updated_at ? new Date(item.updated_at) : now;
    return [
      {
        url: `${baseUrl}/th/gear/${item.slug}`,
        lastModified: lastMod,
        changeFrequency: "weekly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            th: `${baseUrl}/th/gear/${item.slug}`,
            en: `${baseUrl}/en/gear/${item.slug}`,
          },
        },
      },
      {
        url: `${baseUrl}/en/gear/${item.slug}`,
        lastModified: lastMod,
        changeFrequency: "weekly" as const,
        priority: 0.7,
        alternates: {
          languages: {
            th: `${baseUrl}/th/gear/${item.slug}`,
            en: `${baseUrl}/en/gear/${item.slug}`,
          },
        },
      },
    ];
  });

  return [...staticEntries, ...gearEntries];
}
