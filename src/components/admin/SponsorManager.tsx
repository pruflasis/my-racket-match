"use client";

import React, { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import type { SponsorSettings, SponsorBanner, AdSlotKey } from "@/lib/admin/types";
import {
  toggleGlobalAdsAction,
  updateSponsorBannerAction,
} from "@/lib/admin/actions-sponsors";
import { uploadGearImage } from "@/lib/admin/actions-upload";
import {
  Radio,
  Upload,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { SponsorLivePreview } from "./SponsorLivePreview";

interface SponsorManagerProps {
  initialSettings: SponsorSettings;
}

export function SponsorManager({ initialSettings }: SponsorManagerProps) {
  const t = useTranslations("adminSponsors");
  const [settings, setSettings] = useState(initialSettings);
  const [activeSlotKey, setActiveSlotKey] = useState<AdSlotKey>("matchResults");
  const [isPending, startTransition] = useTransition();
  const [isUploading, setIsUploading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const activeBanner =
    settings.banners.find((b) => b.slotKey === activeSlotKey) || {
      id: `sp-${activeSlotKey}`,
      slotKey: activeSlotKey,
      sponsorName: "Yonex Official Partner",
      imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
      targetUrl: "https://shopee.co.th/yonex_thailand",
      isActive: true,
      clicksCount: 0,
    };

  const [form, setForm] = useState<SponsorBanner>(activeBanner);

  const handleSlotSelect = (key: AdSlotKey) => {
    setActiveSlotKey(key);
    const found = settings.banners.find((b) => b.slotKey === key);
    setForm(found || { id: `sp-${key}`, slotKey: key, sponsorName: "Partner Name", imageUrl: "", targetUrl: "https://", isActive: true, clicksCount: 0 });
  };

  const handleGlobalToggle = () => {
    const nextState = !settings.globalEnabled;
    startTransition(async () => {
      const res = await toggleGlobalAdsAction(nextState, settings.mode);
      if (res.success) {
        setSettings((prev) => ({ ...prev, globalEnabled: nextState }));
      }
    });
  };

  const handleModeChange = (mode: "mock" | "custom" | "adsense") => {
    startTransition(async () => {
      const res = await toggleGlobalAdsAction(settings.globalEnabled, mode);
      if (res.success) {
        setSettings((prev) => ({ ...prev, mode }));
      }
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadGearImage(fd);
    setIsUploading(false);
    if (res.success && res.url) {
      const uploadedUrl = res.url;
      setForm((prev) => ({ ...prev, imageUrl: uploadedUrl }));
    }
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(false);
    startTransition(async () => {
      const res = await updateSponsorBannerAction(form);
      if (res.success) {
        setSaveSuccess(true);
        setSettings((prev) => ({
          ...prev,
          banners: prev.banners.map((b) => (b.slotKey === form.slotKey ? form : b)),
        }));
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Header and Master Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t("title")}</h1>
          <p className="mt-1 text-xs text-slate-500">{t("subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={handleGlobalToggle}
          disabled={isPending}
          className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all shadow-xs ${
            settings.globalEnabled
              ? "bg-emerald-600 text-white hover:bg-emerald-500"
              : "bg-slate-200 text-slate-600 hover:bg-slate-300"
          }`}
        >
          <Radio className="h-4 w-4" />
          <span>{settings.globalEnabled ? "โฆษณา: เปิดใช้งาน (Active)" : "โฆษณา: ปิดการทำงาน (Disabled)"}</span>
        </button>
      </div>
      {/* Mode Switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">{t("modeLabel")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {(["custom", "mock", "adsense"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              className={`rounded-xl border p-3 text-left transition-all ${
                settings.mode === m
                  ? "border-emerald-500 bg-emerald-50/60 font-bold text-emerald-900"
                  : "border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="capitalize">{m} Mode</span>
                {settings.mode === m && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
              </div>
              <p className="mt-1 text-[11px] font-normal text-slate-500">
                {m === "custom" ? t("modeCustom") : m === "mock" ? t("modeMock") : t("modeAdsense")}
              </p>
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex space-x-1.5 overflow-x-auto border-b border-slate-200 pb-2">
            {(["matchResults", "gearCatalog", "specCompare", "homeBottom", "popup"] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleSlotSelect(k)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeSlotKey === k ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {k === "popup" ? "⚡ Sponsor Popup Modal" : k}
              </button>
            ))}
          </div>

          <form onSubmit={handleSaveBanner} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5 text-xs shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">Slot: {activeSlotKey}</span>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="rounded text-emerald-600"
                />
                <span className="text-slate-700 font-bold">{t("statusSlot")}</span>
              </label>
            </div>

            <div>
              <label className="font-bold text-slate-700">{t("sponsorName")}</label>
              <input
                type="text"
                value={form.sponsorName}
                onChange={(e) => setForm({ ...form, sponsorName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">{t("targetUrl")}</label>
              <input
                type="url"
                value={form.targetUrl}
                onChange={(e) => setForm({ ...form, targetUrl: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700">{t("bannerImage")}</label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://... หรือคลิกอัปโหลด"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                />
                <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors">
                  {isUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                  <span>{isUploading ? "..." : "Upload"}</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-xs font-semibold text-slate-600">{t("clickCount")}: <span className="font-bold text-slate-900">{form.clicksCount || 0}</span></span>
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500 shadow-xs transition-colors"
              >
                {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{saveSuccess ? "บันทึกเรียบร้อย!" : t("saveSettings")}</span>
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5">
          <SponsorLivePreview
            form={form}
            activeSlotKey={activeSlotKey}
            previewTitle={t("previewTitle")}
          />
        </div>
      </div>
    </div>
  );
}
