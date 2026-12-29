import { getAllRackets, extractBrandsFromRackets } from "@/lib/gear/service";
import { GearCatalogClient } from "@/components/gear/GearCatalogClient";

interface GearCatalogLoaderProps {
  locale: string;
}

export async function GearCatalogLoader({ locale }: GearCatalogLoaderProps) {
  const allRackets = await getAllRackets();
  const brands = extractBrandsFromRackets(allRackets);

  return (
    <GearCatalogClient
      initialRackets={allRackets}
      brands={brands}
      locale={locale}
    />
  );
}
