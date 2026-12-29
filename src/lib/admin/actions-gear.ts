"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireAdminSession } from "./actions-auth";
import type { GearFormData, AdminGearItem } from "./types";
import type { Brand, Database } from "@/types/database";

export async function getAdminGearList(): Promise<AdminGearItem[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gear_items")
      .select("*, brand:brands(*), affiliate_links(*)")
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data as unknown as AdminGearItem[];
  } catch {
    return [];
  }
}

export async function getAdminBrands(): Promise<Brand[]> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("brands")
      .select("*")
      .order("name", { ascending: true });

    if (error || !data) return [];
    return data as Brand[];
  } catch {
    return [];
  }
}

export async function createGearItemAction(formData: GearFormData) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const insertPayload = {
      category_slug: formData.category_slug || "rackets",
      brand_id: formData.brand_id,
      slug: formData.slug.trim().toLowerCase(),
      model_name: formData.model_name.trim(),
      price_thb: Number(formData.price_thb) || 0,
      price_tier: formData.price_tier,
      shaft_flex: formData.shaft_flex,
      balance_type: formData.balance_type,
      weight_u: formData.weight_u,
      max_tension_lbs: Number(formData.max_tension_lbs) || null,
      power_score: Number(formData.power_score) || 7,
      control_score: Number(formData.control_score) || 7,
      speed_score: Number(formData.speed_score) || 7,
      forgiveness_score: Number(formData.forgiveness_score) || 7,
      image_url: formData.image_url || null,
      review_video_embed_url: formData.review_video_embed_url || null,
      summary_th: formData.summary_th || null,
      summary_en: formData.summary_en || null,
      pros_th: formData.pros_th || null,
      pros_en: formData.pros_en || null,
      suitable_for_th: formData.suitable_for_th || null,
      suitable_for_en: formData.suitable_for_en || null,
      is_active: formData.is_active ?? true,
      extra_specs: {},
    };

    const { data, error } = await supabase
      .from("gear_items")
      .insert(insertPayload)
      .select()
      .single();

    if (error) return { success: false, error: error.message };

    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/admin/gear", "page");
    return { success: true, item: data };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create gear item",
    };
  }
}

export async function updateGearItemAction(id: string, formData: Partial<GearFormData>) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const updatePayload: Database["public"]["Tables"]["gear_items"]["Update"] = {
      updated_at: new Date().toISOString(),
      ...(formData.model_name ? { model_name: formData.model_name.trim() } : {}),
      ...(formData.slug ? { slug: formData.slug.trim().toLowerCase() } : {}),
      ...(formData.brand_id ? { brand_id: formData.brand_id } : {}),
      ...(formData.price_thb !== undefined ? { price_thb: Number(formData.price_thb) } : {}),
      ...(formData.price_tier ? { price_tier: formData.price_tier } : {}),
      ...(formData.shaft_flex ? { shaft_flex: formData.shaft_flex } : {}),
      ...(formData.balance_type ? { balance_type: formData.balance_type } : {}),
      ...(formData.weight_u ? { weight_u: formData.weight_u } : {}),
      ...(formData.max_tension_lbs !== undefined ? { max_tension_lbs: Number(formData.max_tension_lbs) } : {}),
      ...(formData.power_score !== undefined ? { power_score: Number(formData.power_score) } : {}),
      ...(formData.control_score !== undefined ? { control_score: Number(formData.control_score) } : {}),
      ...(formData.speed_score !== undefined ? { speed_score: Number(formData.speed_score) } : {}),
      ...(formData.forgiveness_score !== undefined ? { forgiveness_score: Number(formData.forgiveness_score) } : {}),
      ...(formData.image_url !== undefined ? { image_url: formData.image_url } : {}),
      ...(formData.summary_th !== undefined ? { summary_th: formData.summary_th } : {}),
      ...(formData.summary_en !== undefined ? { summary_en: formData.summary_en } : {}),
      ...(formData.pros_th !== undefined ? { pros_th: formData.pros_th } : {}),
      ...(formData.pros_en !== undefined ? { pros_en: formData.pros_en } : {}),
    };

    const { data, error } = await supabase
      .from("gear_items")
      .update(updatePayload)
      .eq("id", id)
      .select()
      .single();

    if (error) return { success: false, error: error.message };

    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/admin/gear", "page");
    return { success: true, item: data };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update gear item",
    };
  }
}

export async function deleteGearItemAction(id: string) {
  try {
    await requireAdminSession();
    const supabase = await createClient();

    const { error } = await supabase.from("gear_items").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    revalidatePath("/[locale]/gear", "page");
    revalidatePath("/[locale]/admin/gear", "page");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete gear item",
    };
  }
}
