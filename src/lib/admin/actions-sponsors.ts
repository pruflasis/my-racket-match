"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "./actions-auth";
import type { SponsorBanner, SponsorSettings, AdSlotKey } from "./types";

const DEFAULT_SLOTS: AdSlotKey[] = [
  "matchResults",
  "gearCatalog",
  "specCompare",
  "homeBottom",
  "popup",
];

export async function getSponsorSettings(): Promise<SponsorSettings> {
  const defaultSettings: SponsorSettings = {
    globalEnabled: false,
    mode: "custom",
    banners: DEFAULT_SLOTS.map((slotKey) => ({
      id: `sp-${slotKey}`,
      slotKey,
      sponsorName: "Pro-Shop Partner",
      imageUrl: "",
      targetUrl: "https://my-racket-match.vercel.app",
      isActive: false,
      clicksCount: 0,
    })),
  };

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

    const dbBannersMap = new Map((bannersRes.data || []).map((b) => [b.slot_key, b]));

    const banners: SponsorBanner[] = DEFAULT_SLOTS.map((slotKey) => {
      const row = dbBannersMap.get(slotKey);
      if (row) {
        return {
          id: `sp-${row.slot_key}`,
          slotKey: row.slot_key as AdSlotKey,
          sponsorName: row.sponsor_name,
          imageUrl: row.image_url,
          targetUrl: row.target_url,
          isActive: row.is_active,
          clicksCount: slotCounts[row.slot_key] || 0,
        };
      }
      return {
        id: `sp-${slotKey}`,
        slotKey,
        sponsorName: "Pro-Shop Partner",
        imageUrl: "",
        targetUrl: "https://my-racket-match.vercel.app",
        isActive: false,
        clicksCount: slotCounts[slotKey] || 0,
      };
    });

    return {
      globalEnabled: settingsRes.data?.global_enabled ?? false,
      mode: (settingsRes.data?.mode as "mock" | "custom" | "adsense") || "custom",
      banners,
    };
  } catch {
    return defaultSettings;
  }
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
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/[locale]/admin/sponsors", "page");
    revalidatePath("/[locale]/match/results", "page");
    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/compare", "page");
    revalidatePath("/[locale]", "layout");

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
  mode?: "mock" | "custom" | "adsense"
) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const payload: {
      id: number;
      global_enabled: boolean;
      mode?: "mock" | "custom" | "adsense";
      updated_at: string;
    } = {
      id: 1,
      global_enabled: enabled,
      updated_at: new Date().toISOString(),
    };
    if (mode) {
      payload.mode = mode;
    }

    const { error } = await supabase.from("sponsor_settings").upsert(payload);
    if (error) {
      return { success: false, error: error.message };
    }

    revalidatePath("/[locale]/admin/sponsors", "page");
    revalidatePath("/[locale]/match/results", "page");
    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/compare", "page");
    revalidatePath("/[locale]", "layout");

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
