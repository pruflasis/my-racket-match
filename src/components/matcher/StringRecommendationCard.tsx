import React from "react";
import type { StringRecommendation } from "@/lib/matcher/types";
import { Activity, ShieldCheck } from "lucide-react";

interface StringRecommendationCardProps {
  stringRec: StringRecommendation;
  locale: string;
}

export function StringRecommendationCard({
  stringRec,
  locale,
}: StringRecommendationCardProps) {
  const isTh = locale === "th";

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <Activity className="h-3.5 w-3.5" />
            <span>{isTh ? "คำแนะนำเอ็น & แรงตึงปอนด์" : "Matched String & Tension"}</span>
          </span>
          <h3 className="mt-2 text-xl font-extrabold text-slate-900">
            {stringRec.modelName}
          </h3>
          <p className="text-xs text-slate-500 font-medium">
            {stringRec.brand} • Gauge: {stringRec.gaugeMm}
          </p>
        </div>

        <div className="flex items-baseline gap-1.5 rounded-2xl bg-slate-900 px-5 py-3 text-white shadow-sm sm:self-start">
          <span className="text-2xl font-black tracking-tight text-emerald-400">
            {stringRec.tensionLbsMin} - {stringRec.tensionLbsMax}
          </span>
          <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
            lbs
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div className="rounded-2xl bg-emerald-50/60 p-4 border border-emerald-100">
          <span className="font-bold text-emerald-950 block mb-1">
            {isTh ? "⚡ คุณสมบัติและฟีลลิ่งการตี" : "⚡ Hitting Characteristics"}
          </span>
          <p className="leading-relaxed text-slate-700">
            {isTh ? stringRec.characteristicsTh : stringRec.characteristicsEn}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/60">
          <span className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>{isTh ? "ทำไมจึงแนะนำความตึงระดับนี้?" : "Why this tension?"}</span>
          </span>
          <p className="leading-relaxed text-slate-600">
            {isTh ? stringRec.whyTh : stringRec.whyEn}
          </p>
        </div>
      </div>
    </div>
  );
}
