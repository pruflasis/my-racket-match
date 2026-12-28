import React from "react";
import { siteConfig } from "@/config/site";

export type AdSlotKey = keyof typeof siteConfig.adsConfig.slots;

interface AdSlotProps {
  slotKey: AdSlotKey;
  className?: string;
  label?: string;
}

export function AdSlot({ slotKey, className = "", label = "Sponsored" }: AdSlotProps) {
  // If monetization is disabled globally, do not render anything
  if (!siteConfig.adsConfig.enabled) {
    return null;
  }

  const slot = siteConfig.adsConfig.slots[slotKey];
  if (!slot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`relative mx-auto my-6 w-full max-w-5xl overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition-colors dark:border-slate-800 dark:bg-slate-900/60 ${className}`}
      style={{ minHeight: `${slot.minHeight}px` }}
    >
      <div className="mb-1 flex items-center justify-between text-[11px] font-medium tracking-wider text-slate-400 uppercase dark:text-slate-500">
        <span>{label}</span>
        <span className="text-[10px] opacity-75">{siteConfig.shortName} Ads</span>
      </div>

      <div
        className="flex items-center justify-center text-xs text-slate-400"
        style={{ minHeight: `${Math.max(slot.minHeight - 28, 48)}px` }}
      >
        <ins
          className="adsbygoogle block w-full text-center"
          style={{ display: "block" }}
          data-ad-client={siteConfig.adsConfig.googleAdsenseClientId}
          data-ad-slot={slot.slotId}
          data-ad-format={slot.format || "auto"}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
