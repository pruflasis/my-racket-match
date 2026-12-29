"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "./actions-auth";
import type { AffiliateFormData } from "./types";
import type { AffiliateLink } from "@/types/database";

export interface AffiliateLinkWithGear extends AffiliateLink {
  gear?: {
    id: string;
    model_name: string;
    slug: string;
  } | null;
}

export async function getAdminAffiliateLinks(gearId?: string): Promise<AffiliateLinkWithGear[]> {
  try {
    const supabase = await createClient();
    let query = supabase
      .from("affiliate_links")
      .select("*, gear:gear_items(id, model_name, slug)")
      .order("updated_at", { ascending: false });

    if (gearId) {
      query = query.eq("gear_id", gearId);
    }

    const { data, error } = await query;
    if (error || !data) return [];
    return data as unknown as AffiliateLinkWithGear[];
  } catch {
    return [];
  }
}

export async function upsertAffiliateLinkAction(formData: AffiliateFormData) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const payload = {
      gear_id: formData.gear_id,
      platform: formData.platform,
      region: "TH" as const,
      shop_name: formData.shop_name.trim() || null,
      current_price: Number(formData.current_price) || null,
      currency: "THB",
      affiliate_url: formData.affiliate_url.trim(),
      is_official_mall: formData.is_official_mall,
      is_active: formData.is_active,
      updated_at: new Date().toISOString(),
    };

    if (formData.id) {
      const { error } = await supabase
        .from("affiliate_links")
        .update(payload)
        .eq("id", formData.id);

      if (error) return { success: false, error: error.message };
    } else {
      const { error } = await supabase.from("affiliate_links").insert(payload);
      if (error) return { success: false, error: error.message };
    }

    revalidatePath("/[locale]/admin/affiliate", "page");
    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/gear/[slug]", "page");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to save affiliate link",
    };
  }
}

export async function toggleAffiliateStockAction(id: string, isActive: boolean) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const { error } = await supabase
      .from("affiliate_links")
      .update({ is_active: isActive, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) return { success: false, error: error.message };

    revalidatePath("/[locale]/admin/affiliate", "page");
    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/gear/[slug]", "page");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to toggle stock status",
    };
  }
}

export async function deleteAffiliateLinkAction(id: string) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const { error } = await supabase.from("affiliate_links").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    revalidatePath("/[locale]/admin/affiliate", "page");
    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/gear/[slug]", "page");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete affiliate link",
    };
  }
}
