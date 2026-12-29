"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useGearStorage } from "@/lib/storage/gear-storage";
import { Heart, Scale, Check, AlertCircle } from "lucide-react";

interface GearDetailActionsProps {
  slug: string;
}

export function GearDetailActions({ slug }: GearDetailActionsProps) {
  const tAction = useTranslations("gearActions");
  const tDetail = useTranslations("gearDetail");
  const { isHydrated, isSaved, toggleSaved, isInCompare, toggleCompare } =
    useGearStorage();

  const [limitNotice, setLimitNotice] = useState(false);

  const saved = isHydrated && isSaved(slug);
  const compared = isHydrated && isInCompare(slug);

  const handleToggleCompare = () => {
    const res = toggleCompare(slug);
    if (res.limitReached) {
      setLimitNotice(true);
      window.setTimeout(() => setLimitNotice(false), 3000);
    } else {
      setLimitNotice(false);
    }
  };

  return (
    <div className="flex flex-col gap-2.5">
      {limitNotice && (
        <div className="flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-xs font-semibold text-amber-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
          <span>{tAction("compareLimit")}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {/* Compare Button */}
        <button
          type="button"
          onClick={handleToggleCompare}
          className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-xs sm:text-sm font-bold transition-all active:scale-95 ${
            compared
              ? "border-emerald-600 bg-emerald-50 text-emerald-700"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          {compared ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              <span>{tAction("addedCompare")}</span>
            </>
          ) : (
            <>
              <Scale className="h-4 w-4 text-slate-500" />
              <span>{tDetail("compareThis")}</span>
            </>
          )}
        </button>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleSaved(slug)}
          className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-xs sm:text-sm font-bold transition-all active:scale-95 ${
            saved
              ? "border-rose-300 bg-rose-50 text-rose-700"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${
              saved ? "fill-rose-600 text-rose-600" : "text-slate-500"
            }`}
          />
          <span>{saved ? tDetail("savedInWishlist") : tDetail("saveWishlist")}</span>
        </button>
      </div>
    </div>
  );
}
