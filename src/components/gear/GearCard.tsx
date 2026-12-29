"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { useGearStorage } from "@/lib/storage/gear-storage";
import { Heart, Scale, Check, ChevronRight } from "lucide-react";

interface GearCardProps {
  racket: RacketWithRelations;
  locale: string;
}

export function GearCard({ racket, locale }: GearCardProps) {
  const tCat = useTranslations("catalog");
  const tAction = useTranslations("gearActions");
  const { isHydrated, isSaved, toggleSaved, isInCompare, toggleCompare } =
    useGearStorage();
  const [imgError, setImgError] = useState(false);
  const [limitNotice, setLimitNotice] = useState(false);

  const isTh = locale === "th";
  const saved = isHydrated && isSaved(racket.slug);
  const compared = isHydrated && isInCompare(racket.slug);

  const handleToggleCompare = () => {
    const res = toggleCompare(racket.slug);
    if (res.limitReached) {
      setLimitNotice(true);
      window.setTimeout(() => setLimitNotice(false), 3000);
    } else {
      setLimitNotice(false);
    }
  };

  const formatFlex = (flex: string | null) => {
    if (flex === "flexible") return isTh ? "ก้านอ่อน" : "Flexible";
    if (flex === "stiff") return isTh ? "ก้านแข็ง" : "Stiff";
    return isTh ? "ก้านกลาง" : "Medium";
  };

  const formatBalance = (bal: string | null) => {
    if (bal === "head_heavy") return isTh ? "หัวหนัก" : "Head Heavy";
    if (bal === "head_light") return isTh ? "หัวเบา" : "Head Light";
    return isTh ? "บาลานซ์กลาง" : "Even";
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-5">
      <div>
        <div className="relative mb-3 flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50">
          {racket.image_url && !imgError ? (
            <Image
              src={racket.image_url}
              alt={racket.model_name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50/50 to-slate-100 text-slate-400">
              <span className="text-3xl">🏸</span>
              <span className="mt-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {racket.brand?.name}
              </span>
            </div>
          )}

          <div className="absolute left-2.5 top-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-800 shadow-xs backdrop-blur-xs">
            {racket.brand?.name || "Official"}
          </div>

          <button
            type="button"
            onClick={() => toggleSaved(racket.slug)}
            className="absolute right-2.5 top-2.5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-white/90 text-slate-500 shadow-xs backdrop-blur-xs transition-colors hover:text-rose-600 active:scale-90"
            aria-label={saved ? tAction("saved") : tAction("save")}
          >
            <Heart className={`h-5 w-5 ${saved ? "fill-rose-600 text-rose-600" : "text-slate-500"}`} />
          </button>
        </div>

        <Link href={`/gear/${racket.slug}`} className="block">
          <h3 className="line-clamp-1 text-base font-extrabold text-slate-900 transition-colors group-hover:text-emerald-700">
            {racket.model_name}
          </h3>
        </Link>

        <div className="mt-1 flex items-baseline justify-between">
          <span className="text-base font-black text-emerald-700">
            ฿{racket.price_thb.toLocaleString()}
          </span>
          <span className="text-[11px] font-medium text-slate-400 uppercase">
            {racket.price_tier}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
            {racket.weight_u || "4U"}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
            {formatFlex(racket.shaft_flex)}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium">
            {formatBalance(racket.balance_type)}
          </span>
        </div>

        <div className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500">{tCat("powerScore")}</span>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${Math.min(100, racket.power_score || 80)}%` }}
                />
              </div>
              <span className="w-5 text-right font-bold text-slate-700">
                {racket.power_score || "-"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500">{tCat("speedScore")}</span>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-500"
                  style={{ width: `${Math.min(100, racket.speed_score || 80)}%` }}
                />
              </div>
              <span className="w-5 text-right font-bold text-slate-700">
                {racket.speed_score || "-"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {limitNotice && (
          <p className="rounded-md bg-amber-50 p-1.5 text-center text-[11px] font-semibold text-amber-800">
            {tAction("compareLimit")}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleToggleCompare}
            className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-bold transition-all active:scale-95 ${
              compared
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {compared ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span className="truncate">{tAction("addedCompare")}</span>
              </>
            ) : (
              <>
                <Scale className="h-4 w-4" />
                <span className="truncate">{tAction("addCompare")}</span>
              </>
            )}
          </button>

          <Link
            href={`/gear/${racket.slug}`}
            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-slate-900 px-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 active:scale-95"
          >
            <span className="truncate">{tCat("viewDetail")}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
