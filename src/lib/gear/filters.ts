import type { RacketWithRelations } from "@/lib/matcher/types";
import type { GearFilterParams, BrandOption } from "./types";

/**
 * In-memory multi-dimension filtering to guarantee consistent results
 */
export function filterRacketsInMemory(
  items: RacketWithRelations[],
  filters: GearFilterParams
): RacketWithRelations[] {
  return items.filter((item) => {
    // 1. Text search
    if (filters.query?.trim()) {
      const q = filters.query.toLowerCase().trim();
      const modelMatch = item.model_name.toLowerCase().includes(q);
      const brandMatch =
        item.brand?.name?.toLowerCase().includes(q) ||
        item.brand?.slug?.toLowerCase().includes(q);
      if (!modelMatch && !brandMatch) return false;
    }

    // 2. Brand filter
    if (filters.brand && filters.brand !== "all") {
      if (item.brand?.slug !== filters.brand) return false;
    }

    // 3. Price tier filter
    if (filters.priceTier && filters.priceTier !== "all") {
      if (item.price_tier !== filters.priceTier) return false;
    }

    // 4. Flex filter
    if (filters.flex && filters.flex !== "all") {
      if (item.shaft_flex !== filters.flex) return false;
    }

    // 5. Balance filter
    if (filters.balance && filters.balance !== "all") {
      if (item.balance_type !== filters.balance) return false;
    }

    // 6. Weight U filter
    if (filters.weightU && filters.weightU !== "all") {
      const target = filters.weightU.toUpperCase();
      const itemW = (item.weight_u || "").toUpperCase();
      if (!itemW.includes(target)) return false;
    }

    // 7. Saved only
    if (filters.savedOnly) {
      const saved = filters.savedSlugs || [];
      if (!saved.includes(item.slug)) return false;
    }

    return true;
  });
}

/**
 * Extract unique brands from all active rackets
 */
export function extractBrandsFromRackets(
  rackets: RacketWithRelations[]
): BrandOption[] {
  const counts = new Map<string, { name: string; count: number }>();

  for (const r of rackets) {
    const brandSlug = r.brand?.slug || "other";
    const brandName = r.brand?.name || "Other";
    const current = counts.get(brandSlug) || { name: brandName, count: 0 };
    current.count += 1;
    counts.set(brandSlug, current);
  }

  return Array.from(counts.entries())
    .map(([slug, val]) => ({
      slug,
      name: val.name,
      count: val.count,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
