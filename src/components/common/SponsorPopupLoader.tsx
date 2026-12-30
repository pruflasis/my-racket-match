import React from "react";
import { siteConfig } from "@/config/site";
import { getPublicSponsorSettings } from "@/lib/admin/actions-sponsors";
import { SponsorPopup } from "./SponsorPopup";

export async function SponsorPopupLoader() {
  const sponsorSettings = await getPublicSponsorSettings();
  const popupBanner = sponsorSettings.banners.find((b) => b.slotKey === "popup");

  const isGlobalEnabled = sponsorSettings.globalEnabled || siteConfig.adsConfig.enabled;
  const isPopupEnabled = isGlobalEnabled && Boolean(popupBanner?.isActive);

  // If popup slot is disabled or global monetization is off, do not render
  if (!isPopupEnabled || !popupBanner) {
    return null;
  }

  return (
    <SponsorPopup
      banner={popupBanner}
      isActive={isPopupEnabled}
      mode={sponsorSettings.mode}
    />
  );
}

