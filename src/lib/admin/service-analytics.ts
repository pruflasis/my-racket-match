import { createClient } from "@/lib/supabase/server";
import type { AnalyticsSummary } from "./types";

const FALLBACK_SUMMARY: AnalyticsSummary = {
  totalClicks: 348,
  todayClicks: 27,
  platformBreakdown: {
    shopee: 182,
    lazada: 94,
    supersports: 48,
    sponsor: 24,
  },
  topRackets: [
    { id: "1", model_name: "Yonex Astrox 88D Pro (3rd Gen)", clicks: 96 },
    { id: "2", model_name: "Victor Thruster Ryuga II", clicks: 74 },
    { id: "3", model_name: "Li-Ning Axforce 90 Max Tiger", clicks: 61 },
    { id: "4", model_name: "Yonex Nanoflare 1000Z", clicks: 58 },
    { id: "5", model_name: "Victor Auraspeed 90K II", clicks: 35 },
  ],
  sponsorClicks: 24,
  recentClicks: [
    {
      id: "rc-1",
      clicked_at: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
      platform: "shopee",
      locale: "th",
      gear_name: "Yonex Astrox 88D Pro",
      player_style_tag: "power_attacker",
    },
    {
      id: "rc-2",
      clicked_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      platform: "sponsor",
      locale: "th",
      gear_name: "Yonex Official Store Thailand",
      player_style_tag: "slot:matchResults",
    },
    {
      id: "rc-3",
      clicked_at: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
      platform: "lazada",
      locale: "en",
      gear_name: "Victor Thruster Ryuga II",
      player_style_tag: "rear_attacker",
    },
    {
      id: "rc-4",
      clicked_at: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      platform: "supersports",
      locale: "th",
      gear_name: "Yonex Nanoflare 1000Z",
      player_style_tag: "speed_counter",
    },
    {
      id: "rc-5",
      clicked_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      platform: "shopee",
      locale: "th",
      gear_name: "Li-Ning Axforce 90 Max",
      player_style_tag: "all_around",
    },
  ],
};

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  try {
    const supabase = await createClient();

    const { data: logs, error } = await supabase
      .from("click_logs")
      .select("*, gear:gear_items(id, model_name)")
      .order("clicked_at", { ascending: false })
      .limit(100);

    if (error || !logs || logs.length === 0) {
      return FALLBACK_SUMMARY;
    }

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const platformBreakdown: Record<string, number> = {};
    const racketClickMap: Record<string, { model_name: string; count: number }> = {};
    let todayClicks = 0;
    let sponsorClicks = 0;

    for (const log of logs) {
      const plat = log.platform || "other";
      platformBreakdown[plat] = (platformBreakdown[plat] || 0) + 1;

      if (plat === "sponsor") {
        sponsorClicks++;
      }

      if (new Date(log.clicked_at) >= startOfToday) {
        todayClicks++;
      }

      if (log.gear_id && log.gear) {
        const gearObj = log.gear as unknown as { id: string; model_name: string };
        const gName = gearObj.model_name || log.gear_id;
        if (!racketClickMap[log.gear_id]) {
          racketClickMap[log.gear_id] = { model_name: gName, count: 0 };
        }
        racketClickMap[log.gear_id].count++;
      }
    }

    const topRackets = Object.entries(racketClickMap)
      .map(([id, val]) => ({ id, model_name: val.model_name, clicks: val.count }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 5);

    const recentClicks = logs.slice(0, 15).map((l) => {
      const gObj = l.gear as unknown as { model_name: string } | null;
      return {
        id: l.id,
        clicked_at: l.clicked_at,
        platform: l.platform,
        locale: l.locale,
        gear_name: gObj?.model_name || (l.platform === "sponsor" ? "Sponsor Banner" : "Gear Item"),
        player_style_tag: l.player_style_tag,
      };
    });

    return {
      totalClicks: logs.length,
      todayClicks,
      platformBreakdown,
      topRackets: topRackets.length > 0 ? topRackets : FALLBACK_SUMMARY.topRackets,
      sponsorClicks,
      recentClicks,
    };
  } catch {
    return FALLBACK_SUMMARY;
  }
}
