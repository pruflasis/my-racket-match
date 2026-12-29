"use client";

import React, { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import type { GearFormData, AdminGearItem } from "@/lib/admin/types";
import type { Brand, PriceTier, ShaftFlex, BalanceType } from "@/types/database";
import { createGearItemAction, updateGearItemAction } from "@/lib/admin/actions-gear";
import { uploadGearImage } from "@/lib/admin/actions-upload";
import { X, Upload, Loader2 } from "lucide-react";

interface GearFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  brands: Brand[];
  initialData?: AdminGearItem | null;
  onSuccess: () => void;
}

export function GearFormModal({
  isOpen,
  onClose,
  brands,
  initialData,
  onSuccess,
}: GearFormModalProps) {
  const t = useTranslations("adminGear");
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState<GearFormData>(() => ({
    id: initialData?.id,
    model_name: initialData?.model_name || "",
    slug: initialData?.slug || "",
    brand_id: initialData?.brand_id || brands[0]?.id || "",
    price_thb: initialData?.price_thb || 3500,
    price_tier: (initialData?.price_tier as PriceTier) || "mid",
    shaft_flex: (initialData?.shaft_flex as ShaftFlex) || "medium",
    balance_type: (initialData?.balance_type as BalanceType) || "even",
    weight_u: initialData?.weight_u || "4U (83g)",
    max_tension_lbs: initialData?.max_tension_lbs || 28,
    power_score: initialData?.power_score || 8,
    control_score: initialData?.control_score || 8,
    speed_score: initialData?.speed_score || 8,
    forgiveness_score: initialData?.forgiveness_score || 7,
    image_url: initialData?.image_url || "",
    summary_th: initialData?.summary_th || "",
    summary_en: initialData?.summary_en || "",
    pros_th: initialData?.pros_th || "",
    pros_en: initialData?.pros_en || "",
  }));

  if (!isOpen) return null;

  const handleNameChange = (val: string) => {
    const slugified = val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    setForm((prev) => ({ ...prev, model_name: val, slug: !initialData ? slugified : prev.slug }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setErrorMsg(null);
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadGearImage(fd);
    setIsUploading(false);
    if (res.success && res.url) {
      const uploadedUrl = res.url;
      setForm((prev) => ({ ...prev, image_url: uploadedUrl }));
    } else {
      setErrorMsg(res.error || "Upload failed");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    startTransition(async () => {
      const res = initialData?.id
        ? await updateGearItemAction(initialData.id, form)
        : await createGearItemAction(form);
      if (res.success) {
        onSuccess();
        onClose();
      } else {
        setErrorMsg(res.error || t("errorSave"));
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b pb-3">
          <h2 className="text-base font-bold text-slate-900">
            {initialData ? t("modalEditTitle") : t("modalAddTitle")}
          </h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        {errorMsg && <div className="mt-3 rounded-lg bg-red-50 p-2.5 text-xs text-red-600">{errorMsg}</div>}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-semibold text-slate-700">{t("fieldModelName")} *</label>
              <input
                required type="text" value={form.model_name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700">{t("fieldSlug")} *</label>
              <input
                required type="text" value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="font-semibold text-slate-700">{t("fieldBrand")}</label>
              <select
                value={form.brand_id}
                onChange={(e) => setForm({ ...form, brand_id: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              >
                {brands.map((b) => (<option key={b.id} value={b.id}>{b.name}</option>))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700">{t("fieldPriceThb")}</label>
              <input
                type="number" value={form.price_thb}
                onChange={(e) => setForm({ ...form, price_thb: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700">{t("fieldPriceTier")}</label>
              <select
                value={form.price_tier}
                onChange={(e) => setForm({ ...form, price_tier: e.target.value as PriceTier })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              >
                <option value="budget">&lt; 2,000</option>
                <option value="mid">2,000 - 4,500</option>
                <option value="high">&gt; 4,500</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="font-semibold text-slate-700">{t("fieldFlex")}</label>
              <select
                value={form.shaft_flex}
                onChange={(e) => setForm({ ...form, shaft_flex: e.target.value as ShaftFlex })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              >
                <option value="flexible">Flexible</option>
                <option value="medium">Medium</option>
                <option value="stiff">Stiff</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700">{t("fieldBalance")}</label>
              <select
                value={form.balance_type}
                onChange={(e) => setForm({ ...form, balance_type: e.target.value as BalanceType })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              >
                <option value="head_light">Head Light</option>
                <option value="even">Even</option>
                <option value="head_heavy">Head Heavy</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-slate-700">{t("fieldWeight")}</label>
              <input
                type="text" value={form.weight_u}
                onChange={(e) => setForm({ ...form, weight_u: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-1.5"
              />
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <span className="font-bold text-slate-800 text-[11px]">Radar Scores (1-10)</span>
            <div className="mt-1 grid grid-cols-4 gap-2 text-[10px]">
              <div>
                <span>Power: {form.power_score}</span>
                <input type="range" min={1} max={10} value={form.power_score} onChange={(e) => setForm({ ...form, power_score: Number(e.target.value) })} className="w-full accent-emerald-600" />
              </div>
              <div>
                <span>Control: {form.control_score}</span>
                <input type="range" min={1} max={10} value={form.control_score} onChange={(e) => setForm({ ...form, control_score: Number(e.target.value) })} className="w-full accent-emerald-600" />
              </div>
              <div>
                <span>Speed: {form.speed_score}</span>
                <input type="range" min={1} max={10} value={form.speed_score} onChange={(e) => setForm({ ...form, speed_score: Number(e.target.value) })} className="w-full accent-emerald-600" />
              </div>
              <div>
                <span>Forgiving: {form.forgiveness_score}</span>
                <input type="range" min={1} max={10} value={form.forgiveness_score} onChange={(e) => setForm({ ...form, forgiveness_score: Number(e.target.value) })} className="w-full accent-emerald-600" />
              </div>
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700">{t("fieldImage")}</label>
            <div className="mt-1 flex gap-2">
              <input
                type="text" value={form.image_url} placeholder="https://..."
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5"
              />
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100">
                {isUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                <span>{isUploading ? "..." : "Upload"}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t">
            <button type="button" onClick={onClose} disabled={isPending} className="rounded-lg border px-3 py-1.5 font-semibold text-slate-600">
              {t("cancel")}
            </button>
            <button type="submit" disabled={isPending} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-1.5 font-bold text-white hover:bg-emerald-500">
              {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{isPending ? t("saving") : t("save")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
