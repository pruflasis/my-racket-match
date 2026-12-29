"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "./actions-auth";
import type { SponsorBanner, SponsorSettings } from "./types";

const DEFAULT_BANNERS: SponsorBanner[] = [
  {
    id: "sp-match-results",
    slotKey: "matchResults",
    sponsorName: "Yonex Official Store Thailand",
    imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    targetUrl: "https://shopee.co.th/yonex_thailand",
    isActive: true,
    clicksCount: 0,
  },
  {
    id: "sp-gear-catalog",
    slotKey: "gearCatalog",
    sponsorName: "Victor Sport Pro Shop",
    imageUrl: "https://images.unsplash.com/photo-1613918108466-292b78a8ef95?auto=format&fit=crop&w=1200&q=80",
    targetUrl: "https://shopee.co.th/victor_thailand",
    isActive: true,
    clicksCount: 0,
  },
  {
    id: "sp-spec-compare",
    slotKey: "specCompare",
    sponsorName: "Li-Ning Badminton Thailand",
    imageUrl: "https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=1200&q=80",
    targetUrl: "https://shopee.co.th/lining_thailand",
    isActive: true,
    clicksCount: 0,
  },
  {
    id: "sp-home-bottom",
    slotKey: "homeBottom",
    sponsorName: "Supersports Official Mega Sale",
    imageUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80",
    targetUrl: "https://www.supersports.co.th",
    isActive: true,
    clicksCount: 0,
  },
  {
    id: "sp-popup",
    slotKey: "popup",
    sponsorName: "Special Badminton Pro-Shop Exclusive",
    imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
    targetUrl: "https://shopee.co.th",
    isActive: false,
    clicksCount: 0,
  },
];

const globalSponsorSettings: SponsorSettings = {
  globalEnabled: true,
  mode: "custom",
  banners: DEFAULT_BANNERS,
};

export async function getSponsorSettings(): Promise<SponsorSettings> {
  try {
    const supabase = await createClient();
    const { data: logs } = await supabase
      .from("click_logs")
      .select("player_style_tag")
      .eq("platform", "sponsor");

    const slotCounts: Record<string, number> = {};
    if (logs && logs.length > 0) {
      for (const log of logs) {
        const tag = log.player_style_tag || "";
        if (tag.startsWith("slot:")) {
          const slot = tag.replace("slot:", "").trim();
          slotCounts[slot] = (slotCounts[slot] || 0) + 1;
        }
      }
    }

    // Map real clicks to banners
    for (const banner of globalSponsorSettings.banners) {
      banner.clicksCount = slotCounts[banner.slotKey] || 0;
    }
  } catch {
    // Graceful fallback to in-memory counts
  }

  return globalSponsorSettings;
}

export async function updateSponsorBannerAction(banner: SponsorBanner) {
  try {
    await requireAdminSession();

    const index = globalSponsorSettings.banners.findIndex(
      (b) => b.id === banner.id || b.slotKey === banner.slotKey
    );

    if (index >= 0) {
      globalSponsorSettings.banners[index] = {
        ...globalSponsorSettings.banners[index],
        ...banner,
      };
    } else {
      globalSponsorSettings.banners.push(banner);
    }

    revalidatePath("/[locale]/admin/sponsors", "page");
    revalidatePath("/[locale]/match/results", "page");
    revalidatePath("/[locale]/gear", "page");
    return { success: true, settings: globalSponsorSettings };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update banner",
    };
  }
}

export async function toggleGlobalAdsAction(enabled: boolean, mode?: "mock" | "custom" | "adsense") {
  try {
    await requireAdminSession();

    globalSponsorSettings.globalEnabled = enabled;
    if (mode) {
      globalSponsorSettings.mode = mode;
    }

    revalidatePath("/[locale]/admin/sponsors", "page");
    revalidatePath("/[locale]/match/results", "page");
    revalidatePath("/[locale]/gear", "page");
    return { success: true, settings: globalSponsorSettings };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to toggle global ads",
    };
  }
}

export async function logSponsorClickAction(slotKey: string, bannerId: string) {
  try {
    const supabase = await createClient();

    // Increment in-memory counter
    const banner = globalSponsorSettings.banners.find((b) => b.id === bannerId || b.slotKey === slotKey);
    if (banner) {
      banner.clicksCount = (banner.clicksCount || 0) + 1;
    }

    // Persist to click_logs
    await supabase.from("click_logs").insert({
      platform: "sponsor",
      locale: "th",
      player_style_tag: `slot:${slotKey}`,
      clicked_at: new Date().toISOString(),
    });

    return { success: true };
  } catch {
    return { success: false };
  }
}
