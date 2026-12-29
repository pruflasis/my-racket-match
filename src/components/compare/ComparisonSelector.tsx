"use client";

import { useTranslations } from "next-intl";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { X } from "lucide-react";

interface ComparisonSelectorProps {
  allRackets: RacketWithRelations[];
  selectedRackets: RacketWithRelations[];
  onSelectRacket: (index: number, slug: string) => void;
  onRemoveRacket: (slug: string) => void;
}

export function ComparisonSelector({
  allRackets,
  selectedRackets,
  onSelectRacket,
  onRemoveRacket,
}: ComparisonSelectorProps) {
  const t = useTranslations("compare");

  const slots = [0, 1, 2];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <h3 className="text-xs sm:text-sm font-bold text-slate-800">
          {t("selectRackets")}
        </h3>
        <span className="text-[11px] font-semibold text-emerald-700">
          {selectedRackets.length} / 3
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {slots.map((idx) => {
          const current = selectedRackets[idx];

          return (
            <div
              key={idx}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                current
                  ? "border-emerald-200 bg-emerald-50/20"
                  : "border-dashed border-slate-300 bg-slate-50/50"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t("slotLabel", { number: idx + 1 })}</span>
                {current && (
                  <button
                    type="button"
                    onClick={() => onRemoveRacket(current.slug)}
                    className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-white hover:text-red-600"
                    title={t("removeSlot")}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="mt-2">
                <select
                  value={current?.slug || ""}
                  onChange={(e) => onSelectRacket(idx, e.target.value)}
                  className="min-h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-900 focus:border-emerald-500 focus:outline-hidden"
                >
                  <option value="">
                    {current ? current.model_name : t("chooseModel")}
                  </option>
                  {allRackets.map((r) => {
                    const isAlreadySelected = selectedRackets.some(
                      (sel, sIdx) => sel.slug === r.slug && sIdx !== idx
                    );
                    return (
                      <option
                        key={r.slug}
                        value={r.slug}
                        disabled={isAlreadySelected}
                      >
                        {r.brand?.name} - {r.model_name}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
