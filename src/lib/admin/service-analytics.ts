import { createClient } from "@/lib/supabase/server";
import type { AnalyticsSummary } from "./types";

const EMPTY_SUMMARY: AnalyticsSummary = {
  totalClicks: 0,
  todayClicks: 0,
  platformBreakdown: {
    shopee: 0,
    lazada: 0,
    supersports: 0,
    sponsor: 0,
  },
  topRackets: [],
  sponsorClicks: 0,
  recentClicks: [],
};

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  try {
    const supabase = await createClient();

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [
      totalCountRes,
      todayCountRes,
      sponsorCountRes,
      shopeeCountRes,
      lazadaCountRes,
      supersportsCountRes,
      gearClicksRes,
      recentLogsRes,
    ] = await Promise.all([
      supabase.from("click_logs").select("*", { count: "exact", head: true }),
      supabase
        .from("click_logs")
        .select("*", { count: "exact", head: true })
        .gte("clicked_at", startOfToday.toISOString()),
      supabase
        .from("click_logs")
        .select("*", { count: "exact", head: true })
        .eq("platform", "sponsor"),
      supabase
        .from("click_logs")
        .select("*", { count: "exact", head: true })
        .eq("platform", "shopee"),
      supabase
        .from("click_logs")
        .select("*", { count: "exact", head: true })
        .eq("platform", "lazada"),
      supabase
        .from("click_logs")
        .select("*", { count: "exact", head: true })
        .eq("platform", "supersports"),
      supabase
        .from("click_logs")
        .select("gear_id, gear:gear_items(id, model_name)")
        .not("gear_id", "is", null)
        .order("clicked_at", { ascending: false })
        .limit(500),
      supabase
        .from("click_logs")
        .select("id, clicked_at, platform, locale, player_style_tag, gear:gear_items(id, model_name)")
        .order("clicked_at", { ascending: false })
        .limit(15),
    ]);

    const totalClicks = totalCountRes.count ?? 0;
    const todayClicks = todayCountRes.count ?? 0;
    const sponsorClicks = sponsorCountRes.count ?? 0;

    const platformBreakdown: Record<string, number> = {
      shopee: shopeeCountRes.count ?? 0,
      lazada: lazadaCountRes.count ?? 0,
      supersports: supersportsCountRes.count ?? 0,
      sponsor: sponsorClicks,
    };

    const racketClickMap: Record<string, { model_name: string; count: number }> = {};
    for (const log of gearClicksRes.data || []) {
      if (log.gear_id) {
        const gearObj = log.gear as unknown as { id: string; model_name: string } | null;
        const name = gearObj?.model_name || log.gear_id;
        if (!racketClickMap[log.gear_id]) {
          racketClickMap[log.gear_id] = { model_name: name, count: 0 };
        }
        racketClickMap[log.gear_id].count++;
      }
    }

    const topRackets = Object.entries(racketClickMap)
      .map(([id, val]) => ({ id, model_name: val.model_name, clicks: val.count }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 5);

    const recentClicks = (recentLogsRes.data || []).map((l) => {
      const gObj = l.gear as unknown as { id: string; model_name: string } | null;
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
      totalClicks,
      todayClicks,
      platformBreakdown,
      topRackets,
      sponsorClicks,
      recentClicks,
    };
  } catch {
    return EMPTY_SUMMARY;
  }
}

