"use client";

import { useState, useMemo, useTransition } from "react";
import { useTranslations } from "next-intl";
import type { RacketWithRelations } from "@/lib/matcher/types";
import type { GearFilterParams, BrandOption } from "@/lib/gear/types";
import { filterRacketsInMemory } from "@/lib/gear/filters";
import { useGearStorage } from "@/lib/storage/gear-storage";
import { GearFilterBar } from "./GearFilterBar";
import { GearCard } from "./GearCard";
import { Archive, RotateCcw } from "lucide-react";

interface GearCatalogClientProps {
  initialRackets: RacketWithRelations[];
  brands: BrandOption[];
  locale: string;
}

export function GearCatalogClient({
  initialRackets,
  brands,
  locale,
}: GearCatalogClientProps) {
  const t = useTranslations("catalog");
  const { isHydrated, savedGearSlugs } = useGearStorage();

  const [, startTransition] = useTransition();
  const [filters, setFilters] = useState<GearFilterParams>({
    query: "",
    brand: "all",
    priceTier: "all",
    flex: "all",
    balance: "all",
    weightU: "all",
    savedOnly: false,
  });

  const handleFilterChange = (nextFilters: GearFilterParams) => {
    startTransition(() => {
      setFilters(nextFilters);
    });
  };

  const filteredRackets = useMemo(() => {
    return filterRacketsInMemory(initialRackets, {
      ...filters,
      savedSlugs: isHydrated ? savedGearSlugs : [],
    });
  }, [initialRackets, filters, isHydrated, savedGearSlugs]);

  const handleReset = () => {
    startTransition(() => {
      setFilters({
        query: "",
        brand: "all",
        priceTier: "all",
        flex: "all",
        balance: "all",
        weightU: "all",
        savedOnly: false,
      });
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header section */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs">
          <Archive className="h-3.5 w-3.5 text-emerald-600" />
          <span>{t("badge")}</span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          {t("subtitle")}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mt-8">
        <GearFilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          brands={brands}
          savedCount={isHydrated ? savedGearSlugs.length : 0}
        />
      </div>

      {/* Results Header */}
      <div className="mt-6 flex items-center justify-between px-1">
        <span className="text-xs sm:text-sm font-semibold text-slate-600">
          {t("resultsCount", { count: filteredRackets.length })}
        </span>
      </div>

      {/* Racket Cards Grid or Empty State */}
      {filteredRackets.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {filteredRackets.map((racket) => (
            <GearCard key={racket.id} racket={racket} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Archive className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-bold text-slate-900">
            {t("noResultsTitle")}
          </h3>
          <p className="mt-1 max-w-md text-xs sm:text-sm text-slate-500">
            {t("noResultsDesc")}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-500 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{t("resetFilters")}</span>
          </button>
        </div>
      )}
    </div>
  );
}
