"use server";

import { cache } from "react";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "./actions-auth";
import type { SponsorBanner, SponsorSettings, AdSlotKey } from "./types";
import { SPONSOR_SLOT_KEYS } from "./sponsor-helpers";

function revalidateAllAdPages() {
  revalidatePath("/[locale]/admin/sponsors", "page");
  revalidatePath("/[locale]/match/results", "page");
  revalidatePath("/[locale]/gear", "page");
  revalidatePath("/[locale]/compare", "page");
  revalidatePath("/[locale]/gear/[slug]", "page");
  revalidatePath("/[locale]", "page");
  revalidatePath("/[locale]", "layout");
}

function createDefaultSettings(): SponsorSettings {
  return {
    globalEnabled: false,
    mode: "custom",
    adsenseClientId: "",
    banners: SPONSOR_SLOT_KEYS.map((slotKey) => ({
      id: `sp-${slotKey}`,
      slotKey,
      sponsorName: "Pro-Shop Partner",
      imageUrl: "",
      targetUrl: "https://my-racket-match.vercel.app",
      isActive: true,
      expiresAt: null,
      clicksCount: 0,
    })),
  };
}

function mapBanners(
  dbBanners: Array<{
    slot_key: string;
    sponsor_name?: string | null;
    image_url?: string | null;
    target_url?: string | null;
    is_active?: boolean | null;
    expires_at?: string | null;
  }> = [],
  slotCounts: Record<string, number> = {}
): SponsorBanner[] {
  const map = new Map(dbBanners.map((b) => [b.slot_key, b]));
  return SPONSOR_SLOT_KEYS.map((slotKey) => {
    const row = map.get(slotKey);
    return {
      id: `sp-${slotKey}`,
      slotKey: slotKey as AdSlotKey,
      sponsorName: row?.sponsor_name || "Pro-Shop Partner",
      imageUrl: row?.image_url || "",
      targetUrl: row?.target_url || "https://my-racket-match.vercel.app",
      isActive: row ? (row.is_active ?? true) : true,
      expiresAt: row?.expires_at || null,
      clicksCount: slotCounts[slotKey] || 0,
    };
  });
}

/**
 * Public lightweight sponsor query with React cache deduplication.
 * Only fetches active banners and settings; skips heavy click_logs table.
 */
const fetchPublicSponsorSettings = cache(async (): Promise<SponsorSettings> => {
  const defaultSettings = createDefaultSettings();
  try {
    const supabase = await createClient();

    const [settingsRes, bannersRes] = await Promise.all([
      supabase.from("sponsor_settings").select("*").limit(1).maybeSingle(),
      supabase.from("sponsor_banners").select("*").eq("is_active", true),
    ]);

    return {
      globalEnabled: settingsRes.data?.global_enabled ?? false,
      mode: (settingsRes.data?.mode as "mock" | "custom" | "adsense") || "custom",
      adsenseClientId: settingsRes.data?.adsense_client_id || "",
      banners: mapBanners(bannersRes.data || []),
    };
  } catch {
    return defaultSettings;
  }
});

export async function getPublicSponsorSettings(): Promise<SponsorSettings> {
  return fetchPublicSponsorSettings();
}

/**
 * Full sponsor query for Admin panel including click_logs analytics.
 * Memoized with React cache to prevent redundant queries on the same request.
 */
const fetchAdminSponsorSettings = cache(async (): Promise<SponsorSettings> => {
  const defaultSettings = createDefaultSettings();
  try {
    const supabase = await createClient();

    const [settingsRes, bannersRes, logsRes] = await Promise.all([
      supabase.from("sponsor_settings").select("*").limit(1).maybeSingle(),
      supabase.from("sponsor_banners").select("*"),
      supabase.from("click_logs").select("player_style_tag").eq("platform", "sponsor"),
    ]);

    const slotCounts: Record<string, number> = {};
    if (logsRes.data) {
      for (const log of logsRes.data) {
        const tag = log.player_style_tag || "";
        if (tag.startsWith("slot:")) {
          const slot = tag.replace("slot:", "").trim().split(":")[0];
          slotCounts[slot] = (slotCounts[slot] || 0) + 1;
        }
      }
    }

    return {
      globalEnabled: settingsRes.data?.global_enabled ?? false,
      mode: (settingsRes.data?.mode as "mock" | "custom" | "adsense") || "custom",
      adsenseClientId: settingsRes.data?.adsense_client_id || "",
      banners: mapBanners(bannersRes.data || [], slotCounts),
    };
  } catch {
    return defaultSettings;
  }
});

export async function getSponsorSettings(): Promise<SponsorSettings> {
  return fetchAdminSponsorSettings();
}

export async function saveSponsorBannerAction(banner: SponsorBanner) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const { error } = await supabase.from("sponsor_banners").upsert({
      slot_key: banner.slotKey,
      sponsor_name: banner.sponsorName.trim(),
      image_url: banner.imageUrl.trim(),
      target_url: banner.targetUrl.trim(),
      is_active: banner.isActive,
      expires_at: banner.expiresAt || null,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidateAllAdPages();

    const updatedSettings = await getSponsorSettings();
    return { success: true, settings: updatedSettings };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update banner",
    };
  }
}

export const updateSponsorBannerAction = saveSponsorBannerAction;

export async function toggleGlobalAdsAction(
  enabled: boolean,
  mode?: "mock" | "custom" | "adsense",
  adsenseClientId?: string
) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const payload: {
      id: number;
      global_enabled: boolean;
      mode?: "mock" | "custom" | "adsense";
      adsense_client_id?: string | null;
      updated_at: string;
    } = {
      id: 1,
      global_enabled: enabled,
      updated_at: new Date().toISOString(),
    };
    if (mode) {
      payload.mode = mode;
    }
    if (typeof adsenseClientId === "string") {
      payload.adsense_client_id = adsenseClientId.trim() || null;
    }

    const { error } = await supabase.from("sponsor_settings").upsert(payload);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidateAllAdPages();

    const updatedSettings = await getSponsorSettings();
    return { success: true, settings: updatedSettings };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to toggle global ads",
    };
  }
}

export async function logSponsorClickAction(slotKey: string, bannerId?: string) {
  try {
    const supabase = await createClient();
    const tag = bannerId ? `slot:${slotKey}:${bannerId}` : `slot:${slotKey}`;
    await supabase.from("click_logs").insert({
      platform: "sponsor",
      locale: "th",
      player_style_tag: tag,
      clicked_at: new Date().toISOString(),
    });
    return { success: true };
  } catch {
    return { success: false };
  }
}

