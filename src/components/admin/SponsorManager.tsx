"use client";

import React, { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import type { SponsorSettings, SponsorBanner, AdSlotKey } from "@/lib/admin/types";
import {
  toggleGlobalAdsAction,
  updateSponsorBannerAction,
} from "@/lib/admin/actions-sponsors";
import { uploadGearImage } from "@/lib/admin/actions-upload";
import { SponsorGlobalControls } from "./SponsorGlobalControls";
import { SponsorSlotForm } from "./SponsorSlotForm";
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
      sponsorName: "Pro-Shop Partner",
      imageUrl: "",
      targetUrl: "https://my-racket-match.vercel.app",
      isActive: true,
      expiresAt: null,
      clicksCount: 0,
    };

  const [form, setForm] = useState<SponsorBanner>(activeBanner);

  const handleSlotSelect = (key: AdSlotKey) => {
    setActiveSlotKey(key);
    const found = settings.banners.find((b) => b.slotKey === key);
    setForm(
      found || {
        id: `sp-${key}`,
        slotKey: key,
        sponsorName: "Pro-Shop Partner",
        imageUrl: "",
        targetUrl: "https://my-racket-match.vercel.app",
        isActive: true,
        expiresAt: null,
        clicksCount: 0,
      }
    );
  };

  const handleGlobalToggle = () => {
    const nextState = !settings.globalEnabled;
    startTransition(async () => {
      const res = await toggleGlobalAdsAction(nextState, settings.mode, settings.adsenseClientId);
      if (res.success) {
        setSettings((prev) => ({ ...prev, globalEnabled: nextState }));
      }
    });
  };

  const handleModeChange = (mode: "mock" | "custom" | "adsense") => {
    startTransition(async () => {
      const res = await toggleGlobalAdsAction(settings.globalEnabled, mode, settings.adsenseClientId);
      if (res.success) {
        setSettings((prev) => ({ ...prev, mode }));
      }
    });
  };

  const handleSaveAdsenseId = (newId: string) => {
    startTransition(async () => {
      const res = await toggleGlobalAdsAction(settings.globalEnabled, settings.mode, newId);
      if (res.success) {
        setSettings((prev) => ({ ...prev, adsenseClientId: newId }));
      }
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "sponsors");
    const res = await uploadGearImage(fd);
    setIsUploading(false);
    if (res.success && res.url) {
      setForm((prev) => ({ ...prev, imageUrl: res.url! }));
    }
  };

  const handleResetToMockup = () => {
    setForm((prev) => ({
      ...prev,
      imageUrl: "",
      expiresAt: null,
    }));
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
      <SponsorGlobalControls
        globalEnabled={settings.globalEnabled}
        mode={settings.mode}
        adsenseClientId={settings.adsenseClientId}
        isPending={isPending}
        onToggleGlobal={handleGlobalToggle}
        onModeChange={handleModeChange}
        onSaveAdsenseId={handleSaveAdsenseId}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <SponsorSlotForm
            form={form}
            banners={settings.banners}
            activeSlotKey={activeSlotKey}
            isPending={isPending}
            isUploading={isUploading}
            saveSuccess={saveSuccess}
            onSlotSelect={handleSlotSelect}
            onFormChange={setForm}
            onImageUpload={handleImageUpload}
            onResetToMockup={handleResetToMockup}
            onSubmit={handleSaveBanner}
          />
        </div>

        <div className="lg:col-span-5">
          <SponsorLivePreview
            form={form}
            activeSlotKey={activeSlotKey}
            mode={settings.mode}
            previewTitle={t("previewTitle")}
          />
        </div>
      </div>
    </div>
  );
}
