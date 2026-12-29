"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Radio, CheckCircle2, Save, Info } from "lucide-react";
import { isValidAdsenseClientId } from "@/lib/admin/sponsor-helpers";

interface SponsorGlobalControlsProps {
  globalEnabled: boolean;
  mode: "mock" | "custom" | "adsense";
  adsenseClientId?: string;
  isPending: boolean;
  onToggleGlobal: () => void;
  onModeChange: (mode: "mock" | "custom" | "adsense") => void;
  onSaveAdsenseId: (newId: string) => void;
}

export function SponsorGlobalControls({
  globalEnabled,
  mode,
  adsenseClientId = "",
  isPending,
  onToggleGlobal,
  onModeChange,
  onSaveAdsenseId,
}: SponsorGlobalControlsProps) {
  const t = useTranslations("adminSponsors");
  const [clientIdInput, setClientIdInput] = useState(adsenseClientId);
  const [idSaved, setIdSaved] = useState(false);

  const isValidId = isValidAdsenseClientId(clientIdInput);

  const handleSaveId = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAdsenseId(clientIdInput);
    setIdSaved(true);
    setTimeout(() => setIdSaved(false), 2500);
  };

  return (
    <div className="space-y-4">
      {/* Header and Master Switch */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t("title")}</h1>
          <p className="mt-1 text-xs text-slate-500">{t("subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={onToggleGlobal}
          disabled={isPending}
          className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all shadow-xs ${
            globalEnabled
              ? "bg-emerald-600 text-white hover:bg-emerald-500"
              : "bg-slate-200 text-slate-600 hover:bg-slate-300"
          }`}
        >
          <Radio className="h-4 w-4" />
          <span>{globalEnabled ? "โฆษณา: เปิดใช้งาน (Active)" : "โฆษณา: ปิดการทำงาน (Disabled)"}</span>
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          {t("modeLabel")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {(["custom", "mock", "adsense"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onModeChange(m)}
              className={`rounded-xl border p-3 text-left transition-all ${
                mode === m
                  ? "border-emerald-500 bg-emerald-50/60 font-bold text-emerald-900"
                  : "border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="capitalize">{m} Mode</span>
                {mode === m && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
              </div>
              <p className="mt-1 text-[11px] font-normal text-slate-500">
                {m === "custom"
                  ? "แสดงแบนเนอร์จริง หากหมดสัญญา/ไม่มีรูปจะสลับเป็น Mockup อัตโนมัติ"
                  : m === "mock"
                  ? "แสดงป้ายตัวอย่างเช่าพื้นที่โฆษณา (พร้อมเบอร์โทรและอีเมลติดต่อ)"
                  : "แสดงโฆษณาผ่าน Google AdSense อัตโนมัติ (ยกเว้นใน Popup)"}
              </p>
            </button>
          ))}
        </div>

        {/* Google AdSense ID Configuration Drawer */}
        {mode === "adsense" && (
          <form
            onSubmit={handleSaveId}
            className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2 items-start sm:items-center"
          >
            <div className="flex-1 w-full">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">
                Google AdSense Publisher ID (ขึ้นต้นด้วย ca-pub-):
              </label>
              <input
                type="text"
                value={clientIdInput}
                onChange={(e) => setClientIdInput(e.target.value)}
                placeholder="ca-pub-1234567890123456"
                className={`w-full rounded-xl border px-3 py-2 text-xs font-mono focus:outline-hidden focus:ring-1 ${
                  clientIdInput && !isValidId
                    ? "border-amber-300 bg-amber-50/50 text-amber-900 focus:ring-amber-500"
                    : "border-slate-300 bg-white text-slate-900 focus:border-emerald-500 focus:ring-emerald-500"
                }`}
              />
            </div>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex min-h-9 items-center gap-1.5 self-end rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-colors shadow-xs"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{idSaved ? "บันทึกแล้ว!" : "บันทึกรหัส AdSense"}</span>
            </button>
          </form>
        )}

        {mode === "adsense" && !isValidId && (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-amber-700">
            <Info className="h-3.5 w-3.5 shrink-0" />
            <span>ยังไม่ได้ระบุรหัส ca-pub- ที่ถูกต้อง ระบบจะ fallback แสดงเป็นป้าย Mockup เช่าพื้นที่แทนโดยอัตโนมัติ</span>
          </p>
        )}
      </div>
    </div>
  );
}
