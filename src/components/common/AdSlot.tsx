import React from "react";
import { siteConfig } from "@/config/site";
import { getPublicSponsorSettings } from "@/lib/admin/actions-sponsors";
import {
  isActiveSponsorBanner,
  isValidAdsenseClientId,
} from "@/lib/admin/sponsor-helpers";
import type { AdSlotKey } from "@/lib/admin/types";
import { CustomBannerTracker } from "./CustomBannerTracker";
import { AdMockupCard } from "./AdMockupCard";
import { AdSenseUnit } from "./AdSenseUnit";
import { Megaphone } from "lucide-react";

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

  const sponsorSettings = await getPublicSponsorSettings();

  // If monetization is turned off globally, hide all slots
  const isEnabled = sponsorSettings.globalEnabled || siteConfig.adsConfig.enabled;
  if (!isEnabled) return null;

  // Find banner for this slot
  const banner = sponsorSettings.banners.find((b) => b.slotKey === slotKey);

  // If admin explicitly turned off this specific slot, hide it completely
  if (banner && !banner.isActive) {
    return null;
  }

  const mode = sponsorSettings.mode || siteConfig.adsConfig.provider || "custom";
  const isLive = isActiveSponsorBanner(banner);
  const adsenseId =
    sponsorSettings.adsenseClientId || siteConfig.adsConfig.googleAdsenseClientId;
  const hasValidAdsense = isValidAdsenseClientId(adsenseId);

  return (
    <aside
      aria-label="Advertisement / Sponsor Banner"
      className={`relative mx-auto my-6 w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3 sm:p-4 transition-colors ${className}`}
      style={{ minHeight: `${slot.minHeight}px` }}
    >
      {/* Top Header Badge - CLS-safe and fully transparent */}
      <div className="mb-2 flex items-center justify-between text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
        <div className="flex items-center gap-1.5">
          <Megaphone className="h-3 w-3 text-emerald-600" />
          <span>{label}</span>
        </div>
        <span className="text-[10px] font-medium opacity-80">{siteConfig.name} Partner</span>
      </div>

      {/* Case 1: Custom Banner with active contract & image */}
      {mode === "custom" && isLive && banner ? (
        <CustomBannerTracker
          slotKey={slotKey}
          bannerId={banner.id}
          targetUrl={banner.targetUrl}
          sponsorName={banner.sponsorName}
          imageUrl={banner.imageUrl}
          minHeight={slot.minHeight}
        />
      ) : null}

      {/* Case 2: Custom Banner but empty image OR expired -> Auto-Fallback to Mockup */}
      {mode === "custom" && (!isLive || !banner) ? (
        <AdMockupCard slotKey={slotKey} minHeight={slot.minHeight} />
      ) : null}

      {/* Case 3: Mock Mode */}
      {mode === "mock" ? (
        <AdMockupCard slotKey={slotKey} minHeight={slot.minHeight} />
      ) : null}

      {/* Case 4: Google AdSense with verified ca-pub- ID */}
      {mode === "adsense" && hasValidAdsense ? (
        <AdSenseUnit
          clientId={adsenseId!}
          slotId={slot.slotId}
          format={slot.format}
          minHeight={slot.minHeight}
        />
      ) : null}

      {/* Case 5: Google AdSense chosen but no valid ca-pub- yet -> Auto-Fallback to Mockup */}
      {mode === "adsense" && !hasValidAdsense ? (
        <AdMockupCard slotKey={slotKey} minHeight={slot.minHeight} />
      ) : null}
    </aside>
  );
}

