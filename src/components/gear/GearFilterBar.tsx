"use client";

import { useTranslations } from "next-intl";
import type { GearFilterParams, BrandOption } from "@/lib/gear/types";
import { Search, X, Heart, SlidersHorizontal, RotateCcw } from "lucide-react";

interface GearFilterBarProps {
  filters: GearFilterParams;
  onFilterChange: (next: GearFilterParams) => void;
  brands: BrandOption[];
  savedCount: number;
}
export function GearFilterBar({
  filters,
  onFilterChange,
  brands,
  savedCount,
}: GearFilterBarProps) {
  const t = useTranslations("catalog");

  const hasActive = Boolean(
    filters.query ||
      (filters.brand && filters.brand !== "all") ||
      (filters.priceTier && filters.priceTier !== "all") ||
      (filters.flex && filters.flex !== "all") ||
      (filters.balance && filters.balance !== "all") ||
      (filters.weightU && filters.weightU !== "all") ||
      filters.savedOnly
  );

  const reset = () => {
    onFilterChange({
      query: "",
      brand: "all",
      priceTier: "all",
      flex: "all",
      balance: "all",
      weightU: "all",
      savedOnly: false,
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.query || ""}
            onChange={(e) => onFilterChange({ ...filters, query: e.target.value })}
            placeholder={t("searchPlaceholder")}
            className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-9 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-hidden"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, query: "" })}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onFilterChange({ ...filters, savedOnly: !filters.savedOnly })}
          className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-xs sm:text-sm font-semibold transition-all active:scale-95 ${
            filters.savedOnly
              ? "border border-rose-300 bg-rose-50 text-rose-700"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <Heart className={`h-4 w-4 ${filters.savedOnly ? "fill-rose-600 text-rose-600" : "text-slate-500"}`} />
          <span>{t("savedOnly")}</span>
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${filters.savedOnly ? "bg-rose-200 text-rose-900" : "bg-slate-100 text-slate-600"}`}>
            {savedCount}
          </span>
        </button>
      </div>
      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-slate-600">{t("filterBrand")}</label>
          <select
            value={filters.brand || "all"}
            onChange={(e) => onFilterChange({ ...filters, brand: e.target.value })}
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
          >
            <option value="all">{t("allBrands")}</option>
            {brands.map((b) => (
              <option key={b.slug} value={b.slug}>{b.name} ({b.count})</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-slate-600">{t("filterBudget")}</label>
          <select
            value={filters.priceTier || "all"}
            onChange={(e) => onFilterChange({ ...filters, priceTier: e.target.value as GearFilterParams["priceTier"] })}
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
          >
            <option value="all">{t("allBudgets")}</option>
            <option value="budget">{t("tierBudget")}</option>
            <option value="mid">{t("tierMid")}</option>
            <option value="high">{t("tierHigh")}</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-slate-600">{t("filterFlex")}</label>
          <select
            value={filters.flex || "all"}
            onChange={(e) => onFilterChange({ ...filters, flex: e.target.value as GearFilterParams["flex"] })}
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
          >
            <option value="all">{t("allFlex")}</option>
            <option value="flexible">{t("flexFlexible")}</option>
            <option value="medium">{t("flexMedium")}</option>
            <option value="stiff">{t("flexStiff")}</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-slate-600">{t("filterBalance")}</label>
          <select
            value={filters.balance || "all"}
            onChange={(e) => onFilterChange({ ...filters, balance: e.target.value as GearFilterParams["balance"] })}
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
          >
            <option value="all">{t("allBalance")}</option>
            <option value="head_light">{t("balHeadLight")}</option>
            <option value="even">{t("balEven")}</option>
            <option value="head_heavy">{t("balHeadHeavy")}</option>
          </select>
        </div>

        <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
          <label className="text-[11px] font-bold text-slate-600">{t("filterWeight")}</label>
          <select
            value={filters.weightU || "all"}
            onChange={(e) => onFilterChange({ ...filters, weightU: e.target.value })}
            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden"
          >
            <option value="all">{t("allWeights")}</option>
            <option value="5U">5U (75-79g)</option>
            <option value="4U">4U (80-84g)</option>
            <option value="3U">3U (85-89g)</option>
          </select>
        </div>
      </div>

      {hasActive && (
        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <SlidersHorizontal className="h-3.5 w-3.5 text-emerald-600" />
            <span>Active filters</span>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("clearFilters")}</span>
          </button>
        </div>
      )}
    </div>
  );
}

