"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { computeRadarMetrics } from "@/lib/matcher/engine";
import { AffiliateClickButton } from "@/components/matcher/AffiliateClickButton";
import { X } from "lucide-react";

interface ComparisonSpecTableProps {
  rackets: RacketWithRelations[];
  onRemoveRacket: (slug: string) => void;
  locale: string;
}

export function ComparisonSpecTable({
  rackets,
  onRemoveRacket,
  locale,
}: ComparisonSpecTableProps) {
  const t = useTranslations("compare");
  const isTh = locale === "th";

  const analyzed = rackets.map((r) => ({
    racket: r,
    metrics: computeRadarMetrics(r),
  }));

  const formatFlex = (flex: string | null) => {
    if (flex === "flexible") return isTh ? "ก้านอ่อน (Flexible)" : "Flexible";
    if (flex === "stiff") return isTh ? "ก้านแข็ง (Stiff)" : "Stiff";
    return isTh ? "ก้านกลาง (Medium)" : "Medium";
  };

  const formatBalance = (bal: string | null) => {
    if (bal === "head_heavy") return isTh ? "หัวหนัก (Head Heavy)" : "Head Heavy";
    if (bal === "head_light") return isTh ? "หัวเบา (Head Light)" : "Head Light";
    return isTh ? "บาลานซ์กลาง (Even)" : "Even";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
      <div className="border-b border-slate-100 bg-slate-50/50 px-4 py-3 sm:px-6">
        <h3 className="text-sm sm:text-base font-bold text-slate-900">{t("specTableTitle")}</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] table-fixed border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/30">
              <th className="w-36 sm:w-44 p-3 sm:p-4 text-xs font-bold text-slate-500 uppercase">{t("badge")}</th>
              {analyzed.map(({ racket }) => (
                <th key={racket.id} className="p-3 sm:p-4 align-top">
                  <div className="flex flex-col gap-2">
                    <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                      {racket.image_url ? (
                        <Image src={racket.image_url} alt={racket.model_name} fill sizes="200px" className="object-cover" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
                          <span className="text-2xl">🏸</span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => onRemoveRacket(racket.slug)}
                        className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-slate-500 shadow-xs hover:text-red-600"
                        title={t("removeSlot")}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-emerald-700">{racket.brand?.name}</span>
                      <Link href={`/gear/${racket.slug}`} className="block hover:underline">
                        <h4 className="line-clamp-1 font-bold text-slate-900">{racket.model_name}</h4>
                      </Link>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            <tr>
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specPrice")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4 font-extrabold text-emerald-700 text-sm sm:text-base">
                  ฿{racket.price_thb.toLocaleString()}
                </td>
              ))}
            </tr>
            <tr className="bg-slate-50/20">
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specFlex")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4 font-semibold">{formatFlex(racket.shaft_flex)}</td>
              ))}
            </tr>
            <tr>
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specBalance")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4 font-semibold">{formatBalance(racket.balance_type)}</td>
              ))}
            </tr>
            <tr className="bg-slate-50/20">
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specWeight")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4 font-bold">{racket.weight_u || "4U"}</td>
              ))}
            </tr>
            <tr>
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specMaxTension")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4 font-semibold">{racket.max_tension_lbs || 28} lbs</td>
              ))}
            </tr>
            <tr className="bg-slate-50/20">
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specPower")}</td>
              {analyzed.map(({ racket, metrics }) => (
                <td key={racket.id} className="p-3 sm:p-4"><span className="font-bold text-slate-900">{metrics.power}</span> / 100</td>
              ))}
            </tr>
            <tr>
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specSpeed")}</td>
              {analyzed.map(({ racket, metrics }) => (
                <td key={racket.id} className="p-3 sm:p-4"><span className="font-bold text-slate-900">{metrics.speed}</span> / 100</td>
              ))}
            </tr>
            <tr className="bg-slate-50/20">
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specControl")}</td>
              {analyzed.map(({ racket, metrics }) => (
                <td key={racket.id} className="p-3 sm:p-4"><span className="font-bold text-slate-900">{metrics.control}</span> / 100</td>
              ))}
            </tr>
            <tr>
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specComfort")}</td>
              {analyzed.map(({ racket, metrics }) => (
                <td key={racket.id} className="p-3 sm:p-4"><span className="font-bold text-slate-900">{metrics.armComfort}</span> / 100</td>
              ))}
            </tr>
            <tr className="bg-slate-50/20">
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specSuitable")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4 text-xs leading-relaxed text-slate-600">
                  {isTh ? racket.suitable_for_th : racket.suitable_for_en}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-3 sm:p-4 font-bold text-slate-500">{t("specAction")}</td>
              {analyzed.map(({ racket }) => (
                <td key={racket.id} className="p-3 sm:p-4">
                  <AffiliateClickButton
                    affiliateLink={racket.affiliate_links?.[0] || null}
                    gearId={racket.id}
                    locale={locale}
                    modelName={racket.model_name}
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
