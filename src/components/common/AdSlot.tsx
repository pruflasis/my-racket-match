import React from "react";
import { siteConfig } from "@/config/site";
import { getSponsorSettings } from "@/lib/admin/actions-sponsors";
import { CustomBannerTracker } from "./CustomBannerTracker";
import { Megaphone, ExternalLink } from "lucide-react";

export type AdSlotKey = keyof typeof siteConfig.adsConfig.slots;

interface AdSlotProps {
  slotKey: AdSlotKey;
  className?: string;
  label?: string;
}

export async function AdSlot({
  slotKey,
  className = "",
  label = "Sponsor / โฆษณา",
}: AdSlotProps) {
  const slot = siteConfig.adsConfig.slots[slotKey];
  if (!slot) return null;

  const sponsorSettings = await getSponsorSettings();

  // If monetization is turned off both globally in settings and in siteConfig, return null
  const isEnabled = sponsorSettings.globalEnabled || siteConfig.adsConfig.enabled;
  if (!isEnabled) return null;

  const mode = sponsorSettings.mode || siteConfig.adsConfig.provider || "custom";
  const activeBanner = sponsorSettings.banners.find(
    (b) => b.slotKey === slotKey && b.isActive
  );

  return (
    <aside
      aria-label="Advertisement / Sponsor Banner"
      className={`relative mx-auto my-6 w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3 sm:p-4 transition-colors dark:border-slate-800 dark:bg-slate-900/60 ${className}`}
      style={{ minHeight: `${slot.minHeight}px` }}
    >
      {/* Top Header Badge - CLS-safe and fully transparent */}
      <div className="mb-2 flex items-center justify-between text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <Megaphone className="h-3 w-3 text-emerald-600" />
          <span>{label}</span>
        </div>
        <span className="text-[10px] font-medium opacity-80">{siteConfig.name} Partner</span>
      </div>

      {/* Mode 1: Custom Banner (Live Image & Tracked Link) */}
      {mode === "custom" && activeBanner ? (
        <CustomBannerTracker
          slotKey={slotKey}
          bannerId={activeBanner.id}
          targetUrl={activeBanner.targetUrl}
          sponsorName={activeBanner.sponsorName}
          imageUrl={activeBanner.imageUrl}
          minHeight={slot.minHeight}
        />
      ) : null}

      {/* Mode 2: Mock Banner (Pro-Shop Demo Placeholder) */}
      {mode === "mock" || (mode === "custom" && !activeBanner) ? (
        <div
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/70 p-4 text-center dark:border-slate-700 dark:bg-slate-800/50"
          style={{ minHeight: `${Math.max(slot.minHeight - 36, 60)}px` }}
        >
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300">
            <span>🏸 Featured Partner Placement</span>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
            พื้นที่ประชาสัมพันธ์สำหรับแบรนด์และร้านค้าแบดมินตันทางการ
          </p>
          <a
            href="mailto:contact@myracketmatch.com"
            className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 hover:underline dark:text-emerald-400"
          >
            <span>ร่วมเป็นพาร์ตเนอร์กับเรา</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      ) : null}

      {/* Mode 3: Google AdSense Script */}
      {mode === "adsense" ? (
        <div
          className="flex items-center justify-center text-xs text-slate-400"
          style={{ minHeight: `${Math.max(slot.minHeight - 36, 60)}px` }}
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
      ) : null}
    </aside>
  );
}
