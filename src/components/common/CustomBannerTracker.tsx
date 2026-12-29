"use client";

import React from "react";
import { logSponsorClickAction } from "@/lib/admin/actions-sponsors";
import { ExternalLink } from "lucide-react";

interface CustomBannerTrackerProps {
  slotKey: string;
  bannerId: string;
  targetUrl: string;
  sponsorName: string;
  imageUrl?: string;
  minHeight: number;
}

export function CustomBannerTracker({
  slotKey,
  bannerId,
  targetUrl,
  sponsorName,
  imageUrl,
  minHeight,
}: CustomBannerTrackerProps) {
  const handleClick = () => {
    // Non-blocking log
    void logSponsorClickAction(slotKey, bannerId);
  };

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={handleClick}
      className="group relative block w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-900 transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800"
      style={{ minHeight: `${Math.max(minHeight - 32, 60)}px` }}
    >
      {imageUrl ? (
        <div
          className="relative flex w-full items-center justify-between p-4 sm:p-6 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.88), rgba(15, 23, 42, 0.65)), url(${imageUrl})`,
            minHeight: `${Math.max(minHeight - 32, 60)}px`,
          }}
        >
          <div className="max-w-md">
            <span className="inline-block rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
              Official Partner
            </span>
            <h4 className="mt-1.5 text-sm sm:text-base font-bold text-white transition-colors group-hover:text-emerald-400">
              {sponsorName}
            </h4>
            <p className="mt-0.5 text-xs text-slate-300">
              รับสิทธิ์ส่วนลดพิเศษและประกันศูนย์แท้ 100% สำหรับคอมมูนิตี้
            </p>
          </div>
          <div className="hidden sm:flex shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-xs transition-colors group-hover:bg-emerald-600">
            <span>เยี่ยมชมร้าน</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4">
          <span className="font-semibold text-white text-sm">{sponsorName}</span>
          <span className="text-xs text-emerald-400">เข้าชมร้านค้า &rarr;</span>
        </div>
      )}
    </a>
  );
}
