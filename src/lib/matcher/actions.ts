"use server";

import { createClient } from "@/lib/supabase/server";

interface LogClickParams {
  gearId: string | null;
  affiliateLinkId: string | null;
  platform: string;
  locale: string;
  playerStyleTag?: string | null;
}

export async function logAffiliateClickAction(params: LogClickParams) {
  try {
    const supabase = await createClient();

    // Check if IDs look like synthetic fallback IDs (e.g. starting with fb- or aff-)
    const isSyntheticGear = params.gearId?.startsWith("fb-");
    const isSyntheticLink = params.affiliateLinkId?.startsWith("aff-");

    // In fallback mode, do not trigger foreign key constraint errors
    const gearId = isSyntheticGear ? null : params.gearId;
    const affiliateLinkId = isSyntheticLink ? null : params.affiliateLinkId;

    await supabase.from("click_logs").insert({
      gear_id: gearId,
      affiliate_link_id: affiliateLinkId,
      platform: params.platform || "unknown",
      locale: params.locale || "th",
      player_style_tag: params.playerStyleTag || null,
      clicked_at: new Date().toISOString(),
    });

    return { success: true };
  } catch (error) {
    // Non-blocking logger to ensure user link click proceeds seamlessly
    console.error("Failed to log affiliate click:", error);
    return { success: false };
  }
}
