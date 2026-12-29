import React from "react";
import { siteConfig } from "@/config/site";
import { getSponsorSettings } from "@/lib/admin/actions-sponsors";
import { SponsorPopup } from "./SponsorPopup";

export async function SponsorPopupLoader() {
  const sponsorSettings = await getSponsorSettings();
  const popupBanner = sponsorSettings.banners.find((b) => b.slotKey === "popup");
  const isPopupActive =
    (sponsorSettings.globalEnabled || siteConfig.adsConfig.enabled) &&
    Boolean(popupBanner?.isActive);

  if (!isPopupActive || !popupBanner) {
    return null;
  }

  return <SponsorPopup banner={popupBanner} isActive={isPopupActive} />;
}
