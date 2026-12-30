"use server";

import { revalidatePath, revalidateTag } from "next/cache";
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

function clampRadarScore(val: unknown, fallback = 7): number {
  const num = Number(val);
  if (isNaN(num)) return fallback;
  return Math.min(10, Math.max(1, Math.round(num)));
}

function formatPostgresError(error: { code?: string; message?: string }): string {
  if (error.code === "23505" || error.message?.includes("gear_items_slug_key") || error.message?.includes("duplicate key")) {
    return "Slug นี้มีอยู่ในระบบแล้ว กรุณาเปลี่ยนชื่อรุ่นหรือแก้ไข Slug ไม่ให้ซ้ำกัน (Duplicate slug)";
  }
  if (error.code === "23503" || error.message?.includes("category_slug_fkey")) {
    return "หมวดหมู่อุปกรณ์ไม่ถูกต้อง กรุณาเลือกหมวดหมู่ที่กำหนดไว้";
  }
  if (error.code === "23503" || error.message?.includes("brand_id_fkey")) {
    return "แบรนด์ที่เลือกไม่ถูกต้อง กรุณาเลือกแบรนด์ที่มีในระบบ";
  }
  return error.message || "เกิดข้อผิดพลาดในการบันทึกข้อมูลอุปกรณ์";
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
      power_score: clampRadarScore(formData.power_score, 7),
      control_score: clampRadarScore(formData.control_score, 7),
      speed_score: clampRadarScore(formData.speed_score, 7),
      forgiveness_score: clampRadarScore(formData.forgiveness_score, 7),
      image_url: formData.image_url?.trim() || null,
      review_video_embed_url: formData.review_video_embed_url?.trim() || null,
      summary_th: formData.summary_th?.trim() || null,
      summary_en: formData.summary_en?.trim() || null,
      pros_th: formData.pros_th?.trim() || null,
      pros_en: formData.pros_en?.trim() || null,
      suitable_for_th: formData.suitable_for_th?.trim() || null,
      suitable_for_en: formData.suitable_for_en?.trim() || null,
      is_active: formData.is_active ?? true,
      extra_specs: {},
    };

    const { data, error } = await supabase
      .from("gear_items")
      .insert(insertPayload)
      .select()
      .single();

    if (error) return { success: false, error: formatPostgresError(error) };

    revalidateTag("gear-items", { expire: 0 });
    revalidateTag("rackets", { expire: 0 });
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
      ...(formData.category_slug ? { category_slug: formData.category_slug } : {}),
      ...(formData.model_name ? { model_name: formData.model_name.trim() } : {}),
      ...(formData.slug ? { slug: formData.slug.trim().toLowerCase() } : {}),
      ...(formData.brand_id ? { brand_id: formData.brand_id } : {}),
      ...(formData.price_thb !== undefined ? { price_thb: Number(formData.price_thb) } : {}),
      ...(formData.price_tier ? { price_tier: formData.price_tier } : {}),
      ...(formData.shaft_flex ? { shaft_flex: formData.shaft_flex } : {}),
      ...(formData.balance_type ? { balance_type: formData.balance_type } : {}),
      ...(formData.weight_u ? { weight_u: formData.weight_u } : {}),
      ...(formData.max_tension_lbs !== undefined ? { max_tension_lbs: Number(formData.max_tension_lbs) } : {}),
      ...(formData.power_score !== undefined ? { power_score: clampRadarScore(formData.power_score) } : {}),
      ...(formData.control_score !== undefined ? { control_score: clampRadarScore(formData.control_score) } : {}),
      ...(formData.speed_score !== undefined ? { speed_score: clampRadarScore(formData.speed_score) } : {}),
      ...(formData.forgiveness_score !== undefined ? { forgiveness_score: clampRadarScore(formData.forgiveness_score) } : {}),
      ...(formData.image_url !== undefined ? { image_url: formData.image_url?.trim() || null } : {}),
      ...(formData.summary_th !== undefined ? { summary_th: formData.summary_th?.trim() || null } : {}),
      ...(formData.summary_en !== undefined ? { summary_en: formData.summary_en?.trim() || null } : {}),
      ...(formData.pros_th !== undefined ? { pros_th: formData.pros_th?.trim() || null } : {}),
      ...(formData.pros_en !== undefined ? { pros_en: formData.pros_en?.trim() || null } : {}),
    };

    const { data, error } = await supabase
      .from("gear_items")
      .update(updatePayload)
      .eq("id", id)
      .select()
      .single();

    if (error) return { success: false, error: formatPostgresError(error) };

    revalidateTag("gear-items", { expire: 0 });
    revalidateTag("rackets", { expire: 0 });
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

    revalidateTag("gear-items", { expire: 0 });
    revalidateTag("rackets", { expire: 0 });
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
