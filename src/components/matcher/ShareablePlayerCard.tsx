"use client";

import { useState } from "react";
import type { MatchAnalysisResult } from "@/lib/matcher/types";
import { downloadPlayerCardImage, sharePlayerCardImage } from "@/lib/matcher/card-canvas";
import { siteConfig } from "@/config/site";
import { Download, Share2, Loader2 } from "lucide-react";

interface ShareablePlayerCardProps {
  result: MatchAnalysisResult;
  locale: string;
}

export function ShareablePlayerCard({ result, locale }: ShareablePlayerCardProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const isTh = locale === "th";
  const { playerTitle, bestMatch, stringRecommendation } = result;

  const handleDownload = async () => {
    try {
      setIsProcessing(true);
      await downloadPlayerCardImage({ result, locale });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleShare = async () => {
    try {
      setIsProcessing(true);
      await sharePlayerCardImage({ result, locale });
    } finally {
      setIsProcessing(false);
    }
  };

  const stats = [
    { label: isTh ? "พลังตบ" : "Power", val: bestMatch.radar.power },
    { label: isTh ? "สปีดสวิง" : "Speed", val: bestMatch.radar.speed },
    { label: isTh ? "คอนโทรล" : "Control", val: bestMatch.radar.control },
    { label: isTh ? "ความตีง่าย" : "Forgiveness", val: bestMatch.radar.forgiveness },
    { label: isTh ? "ถนอมข้อต่อ" : "Arm Comfort", val: bestMatch.radar.armComfort },
  ];

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative flex aspect-[9/16] w-full max-w-[320px] sm:max-w-[340px] flex-col justify-between overflow-hidden rounded-3xl border-4 border-slate-900 bg-gradient-to-b from-slate-950 via-slate-900 to-emerald-950 p-5 sm:p-6 text-white shadow-2xl select-none">
        <div className="absolute inset-2 rounded-2xl border border-emerald-500/20 pointer-events-none" />

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-400 border border-emerald-500/30">
            <span>🏸</span>
            <span>{siteConfig.name.toUpperCase()}</span>
          </div>
          <p className="mt-1 text-[10px] tracking-widest text-slate-400 uppercase font-semibold">
            BIOMECHANIC PLAYER PASSPORT
          </p>

          <div className="mt-3 rounded-2xl bg-amber-500/15 border border-amber-500/50 p-2.5 shadow-inner">
            <span className="text-[10px] font-bold tracking-wider text-amber-400 uppercase block">
              Player Style Title
            </span>
            <h3 className="text-xl font-black text-amber-300">
              {isTh ? playerTitle.titleTh : playerTitle.titleEn}
            </h3>
          </div>
          <p className="mt-2 text-xs text-slate-300 line-clamp-2 px-1">
            {isTh ? playerTitle.subtitleTh : playerTitle.subtitleEn}
          </p>
        </div>

        <div className="relative z-10 my-auto rounded-2xl bg-white/5 p-3 border border-white/10 space-y-1.5">
          <div className="text-[10px] font-bold tracking-wider text-emerald-400 uppercase text-center mb-1">
            Attributes & Performance
          </div>
          {stats.map((item) => (
            <div key={item.label} className="flex items-center justify-between text-[11px]">
              <span className="text-slate-300 font-medium">{item.label}</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.val}%` }} />
                </div>
                <span className="font-bold text-white w-6 text-right">{item.val}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-emerald-400 uppercase">Best Matched Weapon</span>
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-black text-white">
              {bestMatch.score}% MATCH
            </span>
          </div>
          <div className="font-bold text-sm text-white mt-1 truncate">
            {bestMatch.racket.model_name}
          </div>
          <div className="text-[11px] text-amber-300 font-medium mt-0.5 truncate">
            ⚡ {stringRecommendation.modelName} ({stringRecommendation.tensionLbsMin}-{stringRecommendation.tensionLbsMax} lbs)
          </div>
        </div>
      </div>

      <div className="mt-6 flex w-full max-w-[340px] flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleShare}
          disabled={isProcessing}
          className="inline-flex min-h-11 w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/30 transition-all hover:bg-emerald-500 active:scale-[0.98] disabled:opacity-50"
        >
          {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4" />}
          <span>{isTh ? "แชร์การ์ดนักกีฬา" : "Share Player Card"}</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isProcessing}
          className="inline-flex min-h-11 w-full flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:bg-slate-50 active:scale-[0.98] disabled:opacity-50"
        >
          <Download className="h-4 w-4 text-slate-600" />
          <span>{isTh ? "บันทึกรูปภาพ (PNG)" : "Download PNG"}</span>
        </button>
      </div>
    </div>
  );
}
