import type { AdSlotKey, SponsorBanner } from "./types";

export const SPONSOR_SLOT_KEYS: AdSlotKey[] = [
  "popup",
  "matchResults",
  "gearCatalog",
  "specCompare",
  "gearDetail",
  "homeBottom",
];

export type SponsorBannerStatus = "active" | "expired" | "empty" | "disabled";

/**
 * Checks whether a sponsor banner is genuinely active and valid:
 * - isActive flag is true
 * - imageUrl is non-empty
 * - expiresAt is either null/undefined or has not yet passed
 */
export function isActiveSponsorBanner(
  banner?: SponsorBanner | null,
  nowMs = Date.now()
): boolean {
  if (!banner || !banner.isActive) return false;
  if (!banner.imageUrl || !banner.imageUrl.trim()) return false;
  if (banner.expiresAt) {
    const expiryTime = new Date(banner.expiresAt).getTime();
    if (!Number.isNaN(expiryTime) && expiryTime <= nowMs) {
      return false;
    }
  }
  return true;
}

/**
 * Classifies banner status for admin badges and rendering decisions:
 * - "disabled": slot toggle is turned off
 * - "empty": active slot but no image provided (show Mockup)
 * - "expired": active slot with image, but past contract date (show Mockup)
 * - "active": live sponsor banner active & valid
 */
export function getSponsorBannerStatus(
  banner?: SponsorBanner | null,
  nowMs = Date.now()
): SponsorBannerStatus {
  if (!banner || !banner.isActive) return "disabled";
  if (!banner.imageUrl || !banner.imageUrl.trim()) return "empty";
  if (banner.expiresAt) {
    const expiryTime = new Date(banner.expiresAt).getTime();
    if (!Number.isNaN(expiryTime) && expiryTime <= nowMs) {
      return "expired";
    }
  }
  return "active";
}

/**
 * Google AdSense publisher ID must start with "ca-pub-" followed by digits.
 * Rejects placeholder IDs like "ca-pub-XXXXXXXXXXXXXXXX".
 */
export function isValidAdsenseClientId(id?: string | null): boolean {
  if (!id) return false;
  const trimmed = id.trim();
  return /^ca-pub-\d{10,}$/.test(trimmed);
}

/**
 * Formats ISO string into YYYY-MM-DD for HTML5 date inputs
 */
export function formatDateForInput(isoString?: string | null): string {
  if (!isoString) return "";
  try {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return "";
    return d.toISOString().split("T")[0];
  } catch {
    return "";
  }
}

/**
 * Converts YYYY-MM-DD date input string into an ISO string representing 23:59:59 of that day
 */
export function formatDateFromInput(dateStr: string): string | null {
  const trimmed = dateStr.trim();
  if (!trimmed) return null;
  // Set to end of day in UTC so the banner remains active for the full selected date
  return `${trimmed}T23:59:59.000Z`;
}

/**
 * Formats an expiry ISO date into readable locale string (e.g., "31 ธ.ค. 2026")
 */
export function formatExpiryDisplay(isoString?: string | null, isTh = true): string {
  if (!isoString) return isTh ? "ไม่จำกัดเวลา (ถาวร)" : "No expiration (Ongoing)";
  try {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleDateString(isTh ? "th-TH" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "-";
  }
}
