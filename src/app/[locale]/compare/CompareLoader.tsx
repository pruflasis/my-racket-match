import { getAllRackets } from "@/lib/gear/service";
import { ComparisonClient } from "@/components/compare/ComparisonClient";

interface CompareLoaderProps {
  locale: string;
  searchParamsPromise: Promise<{ slugs?: string; rackets?: string }>;
}

export async function CompareLoader({
  locale,
  searchParamsPromise,
}: CompareLoaderProps) {
  const sp = await searchParamsPromise;
  const rawSlugs = sp.slugs || sp.rackets || "";
  const initialSlugs = rawSlugs
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  const allRackets = await getAllRackets();

  return (
    <ComparisonClient
      initialSlugs={initialSlugs}
      allRackets={allRackets}
      locale={locale}
    />
  );
}
