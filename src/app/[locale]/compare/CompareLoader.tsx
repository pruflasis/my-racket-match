import { getAllRackets } from "@/lib/gear/service";
import { ComparisonClient } from "@/components/compare/ComparisonClient";
import { AdSlot } from "@/components/common/AdSlot";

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
    <div className="pb-16">
      <ComparisonClient
        initialSlugs={initialSlugs}
        allRackets={allRackets}
        locale={locale}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotKey="specCompare" className="mt-8" />
      </div>
    </div>
  );
}

