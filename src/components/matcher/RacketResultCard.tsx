"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ScoredRacket } from "@/lib/matcher/types";
import { useGearStorage } from "@/lib/storage/gear-storage";
import { AffiliateClickButton } from "./AffiliateClickButton";
import { Sparkles, Trophy, Zap, ShieldAlert, Heart, Scale, Check } from "lucide-react";

interface RacketResultCardProps {
  categoryType: "best_match" | "best_value" | "pro_upgrade";
  item: ScoredRacket;
  locale: string;
  playerStyleTag?: string;
}

export function RacketResultCard({
  categoryType,
  item,
  locale,
  playerStyleTag,
}: RacketResultCardProps) {
  const tGear = useTranslations("gearActions");
  const { isHydrated, isSaved, toggleSaved, isInCompare, toggleCompare } =
    useGearStorage();
  const [imgError, setImgError] = useState(false);
  const [limitNotice, setLimitNotice] = useState(false);
  const isTh = locale === "th";
  const { racket, score, reasonTh, reasonEn, breakdown } = item;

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

  const badgeConfig = {
    best_match: {
      title: isTh ? "👑 ไม้ที่ใช่ที่สุด (Best Match)" : "👑 Best Match",
      cardClasses: "border-2 border-amber-400/80 bg-gradient-to-b from-amber-50/30 via-white to-white shadow-md ring-1 ring-amber-400/20",
      badgeClasses: "bg-amber-100 text-amber-900 border border-amber-300 font-bold",
      icon: <Trophy className="h-4 w-4 text-amber-600" />,
    },
    best_value: {
      title: isTh ? "⚡ ตัวเลือกสุดคุ้มค่า (Best Value)" : "⚡ Best Value",
      cardClasses: "border border-emerald-300/80 bg-white shadow-sm hover:border-emerald-400",
      badgeClasses: "bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold",
      icon: <Zap className="h-4 w-4 text-emerald-600" />,
    },
    pro_upgrade: {
      title: isTh ? "🚀 อัปเกรดระดับแข่งขัน (Pro Upgrade)" : "🚀 Pro Tour Upgrade",
      cardClasses: "border border-slate-200/90 bg-white shadow-sm hover:border-slate-300",
      badgeClasses: "bg-slate-100 text-slate-800 border border-slate-300 font-bold",
      icon: <Sparkles className="h-4 w-4 text-slate-600" />,
    },
  }[categoryType];

  const formatFlex = (flex: string | null) => {
    if (!flex) return isTh ? "ก้านกลาง (Medium)" : "Medium";
    if (flex === "flexible") return isTh ? "ก้านอ่อน (Flexible)" : "Flexible";
    if (flex === "stiff") return isTh ? "ก้านแข็ง (Stiff)" : "Stiff";
    return isTh ? "ก้านกลาง (Medium)" : "Medium";
  };

  const formatBalance = (bal: string | null) => {
    if (!bal) return isTh ? "บาลานซ์กลาง (Even)" : "Even";
    if (bal === "head_heavy") return isTh ? "หัวหนัก (Head Heavy)" : "Head Heavy";
    if (bal === "head_light") return isTh ? "หัวเบา (Head Light)" : "Head Light";
    return isTh ? "บาลานซ์กลาง (Even)" : "Even";
  };

  const primaryAffiliateLink = racket.affiliate_links?.[0] || null;

  return (
    <div className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all ${badgeConfig.cardClasses}`}>
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ${badgeConfig.badgeClasses}`}>
            {badgeConfig.icon}
            <span>{badgeConfig.title}</span>
          </span>

          <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800 border border-emerald-200">
            <span>{score}%</span>
            <span className="text-[10px] font-medium text-emerald-600">{isTh ? "เข้ากันได้" : "Match"}</span>
          </div>
        </div>

        <div className="mt-2 flex items-start gap-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center">
            {racket.image_url && !imgError ? (
              <Image
                src={racket.image_url}
                alt={racket.model_name}
                fill
                sizes="80px"
                className="object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-600 select-none">
                <span className="text-2xl">🏸</span>
                <span className="text-[9px] font-bold text-emerald-800 tracking-tight mt-0.5 uppercase">
                  {racket.brand?.name || "Official"}
                </span>
              </div>
            )}
          </div>

          <div className="flex-1">
            <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
              {racket.brand?.name || "Official Brand"}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight mt-0.5">
              {racket.model_name}
            </h3>
            <p className="mt-1 text-base font-black text-slate-900">
              ฿{racket.price_thb.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50/90 p-3 text-xs leading-relaxed text-slate-700 border border-slate-200/60">
          <p className="font-medium">{isTh ? reasonTh : reasonEn}</p>
          {breakdown.penalty > 0 && (
            <p className="mt-1 flex items-center gap-1 text-[11px] text-amber-700 font-semibold">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>{isTh ? "ปรับคะแนนเพื่อลดความเสี่ยงการบาดเจ็บข้อศอก/ข้อมือ" : "Joint safety score adjustment applied"}</span>
            </p>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
            <span className="text-slate-500 block text-[11px]">{isTh ? "ก้านไม้ (Flex)" : "Shaft Flex"}</span>
            <span className="font-bold text-slate-800 mt-0.5 block">{formatFlex(racket.shaft_flex)}</span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
            <span className="text-slate-500 block text-[11px]">{isTh ? "บาลานซ์ (Balance)" : "Balance Point"}</span>
            <span className="font-bold text-slate-800 mt-0.5 block">{formatBalance(racket.balance_type)}</span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
            <span className="text-slate-500 block text-[11px]">{isTh ? "น้ำหนัก (Weight)" : "Weight Class"}</span>
            <span className="font-bold text-slate-800 uppercase mt-0.5 block">{racket.weight_u || "4U"}</span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
            <span className="text-slate-500 block text-[11px]">{isTh ? "ความตึงสูงสุด" : "Max Tension"}</span>
            <span className="font-bold text-slate-800 mt-0.5 block">{racket.max_tension_lbs || 28} lbs</span>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => toggleSaved(racket.slug)}
            aria-pressed={saved}
            className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-all active:scale-[0.98] ${
              saved
                ? "border-rose-200 bg-rose-50 text-rose-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-rose-200 hover:bg-rose-50/40"
            }`}
          >
            <Heart className={`h-4 w-4 shrink-0 ${saved ? "fill-rose-500 text-rose-500" : ""}`} />
            <span className="truncate">{saved ? tGear("saved") : tGear("save")}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleCompare}
            aria-pressed={compared}
            className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-all active:scale-[0.98] ${
              compared
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
            }`}
          >
            {compared ? (
              <Check className="h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <Scale className="h-4 w-4 shrink-0" />
            )}
            <span className="truncate">
              {compared ? tGear("addedCompare") : tGear("addCompare")}
            </span>
          </button>
        </div>

        {limitNotice && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-center text-[11px] font-semibold text-amber-800">
            {tGear("compareLimit")}
          </p>
        )}

        <AffiliateClickButton
          affiliateLink={primaryAffiliateLink}
          gearId={racket.id}
          locale={locale}
          playerStyleTag={playerStyleTag}
          modelName={racket.model_name}
        />
      </div>
    </div>
  );
}
