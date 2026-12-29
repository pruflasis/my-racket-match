import { getAllRackets, extractBrandsFromRackets } from "@/lib/gear/service";
import { GearCatalogClient } from "@/components/gear/GearCatalogClient";
import { AdSlot } from "@/components/common/AdSlot";

interface GearCatalogLoaderProps {
  locale: string;
}

export async function GearCatalogLoader({ locale }: GearCatalogLoaderProps) {
  const allRackets = await getAllRackets();
  const brands = extractBrandsFromRackets(allRackets);

  return (
    <div className="flex flex-col gap-8 pb-12">
      <GearCatalogClient
        initialRackets={allRackets}
        brands={brands}
        locale={locale}
      />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotKey="gearCatalog" />
      </div>
    </div>
  );
}

