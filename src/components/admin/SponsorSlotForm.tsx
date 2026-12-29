"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import type { SponsorBanner, AdSlotKey } from "@/lib/admin/types";
import {
  SPONSOR_SLOT_KEYS,
  getSponsorBannerStatus,
  formatDateForInput,
  formatDateFromInput,
  formatExpiryDisplay,
} from "@/lib/admin/sponsor-helpers";
import { Upload, RotateCcw, Calendar, Loader2 } from "lucide-react";

interface SponsorSlotFormProps {
  form: SponsorBanner;
  banners: SponsorBanner[];
  activeSlotKey: AdSlotKey;
  isPending: boolean;
  isUploading: boolean;
  saveSuccess: boolean;
  onSlotSelect: (key: AdSlotKey) => void;
  onFormChange: (updated: SponsorBanner) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetToMockup: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function SponsorSlotForm({
  form,
  banners,
  activeSlotKey,
  isPending,
  isUploading,
  saveSuccess,
  onSlotSelect,
  onFormChange,
  onImageUpload,
  onResetToMockup,
  onSubmit,
}: SponsorSlotFormProps) {
  const currentSlotCfg = siteConfig.adsConfig.slots[activeSlotKey];
  const currentStatus = getSponsorBannerStatus(form);

  return (
    <div className="space-y-4">
      {/* Slot Tab Navigation */}
      <div className="flex space-x-1.5 overflow-x-auto border-b border-slate-200 pb-2">
        {SPONSOR_SLOT_KEYS.map((k) => {
          const b = banners.find((item) => item.slotKey === k);
          const st = getSponsorBannerStatus(b);
          const isSelected = activeSlotKey === k;
          const dotColor = st === "active" ? "bg-emerald-400" : st === "expired" ? "bg-amber-400" : st === "empty" ? "bg-sky-400" : "bg-slate-400";

          return (
            <button
              key={k}
              type="button"
              onClick={() => onSlotSelect(k)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                isSelected ? "bg-emerald-600 text-white shadow-xs" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${dotColor}`} />
              <span>{k === "popup" ? "⚡ Popup Modal" : k}</span>
            </button>
          );
        })}
      </div>

      {/* Editor Form */}
      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 text-xs shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-slate-900">
                สล็อต: {activeSlotKey}
              </span>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-200">
                ขนาดแนะนำ: {currentSlotCfg.dimensionsLabel}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">{currentSlotCfg.titleTh}</p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                currentStatus === "active"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : currentStatus === "expired"
                  ? "bg-amber-50 text-amber-800 border-amber-300"
                  : currentStatus === "empty"
                  ? "bg-sky-50 text-sky-800 border-sky-200"
                  : "bg-slate-100 text-slate-600 border-slate-300"
              }`}
            >
              {currentStatus === "active"
                ? "● กำลังแสดงสปอนเซอร์"
                : currentStatus === "expired"
                ? "▲ หมดสัญญา - แสดง Mockup แทน"
                : currentStatus === "empty"
                ? "○ ว่าง - แสดง Mockup"
                : "✕ ปิดการแสดงผลสล็อตนี้"}
            </span>

            <label className="flex items-center gap-1.5 cursor-pointer ml-1">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => onFormChange({ ...form, isActive: e.target.checked })}
                className="rounded text-emerald-600"
              />
              <span className="text-slate-700 font-bold">เปิดแสดงผล</span>
            </label>
          </div>
        </div>

        {/* Sponsor Name */}
        <div>
          <label className="font-bold text-slate-700">ชื่อผู้สนับสนุน / แคมเปญ</label>
          <input
            type="text"
            value={form.sponsorName}
            onChange={(e) => onFormChange({ ...form, sponsorName: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Target Link */}
        <div>
          <label className="font-bold text-slate-700">ลิงก์ปลายทาง (Target URL)</label>
          <input
            type="url"
            value={form.targetUrl}
            onChange={(e) => onFormChange({ ...form, targetUrl: e.target.value })}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Image URL & Upload */}
        <div>
          <div className="flex items-center justify-between">
            <label className="font-bold text-slate-700">
              รูปภาพแบนเนอร์ (ขนาดแนะนำ: {currentSlotCfg.dimensionsLabel})
            </label>
            {form.imageUrl && (
              <button
                type="button"
                onClick={onResetToMockup}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-amber-800"
              >
                <RotateCcw className="h-3 w-3" />
                <span>ล้างรูปกลับเป็นป้าย Mockup</span>
              </button>
            )}
          </div>
          <div className="mt-1 flex gap-2">
            <input
              type="text"
              value={form.imageUrl}
              onChange={(e) => onFormChange({ ...form, imageUrl: e.target.value })}
              placeholder="https://... หรือคลิกอัปโหลด"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
            />
            <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors">
              {isUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
              <span>{isUploading ? "..." : "Upload"}</span>
              <input type="file" accept="image/*" onChange={onImageUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Contract Expiry Date */}
        <div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1 font-bold text-slate-700">
              <Calendar className="h-3.5 w-3.5 text-emerald-600" />
              <span>วันหมดอายุสัญญา (Contract Expiry Date)</span>
            </label>
            <span className="text-[11px] text-slate-500">
              สถานะ: {formatExpiryDisplay(form.expiresAt, true)}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <input
              type="date"
              value={formatDateForInput(form.expiresAt)}
              onChange={(e) =>
                onFormChange({
                  ...form,
                  expiresAt: formatDateFromInput(e.target.value),
                })
              }
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-500 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
            />
            {form.expiresAt && (
              <button
                type="button"
                onClick={() => onFormChange({ ...form, expiresAt: null })}
                className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-100"
              >
                ไม่จำกัดเวลา
              </button>
            )}
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            *เมื่อเลยวันที่กำหนด ระบบจะสลับไปแสดงป้าย Mockup เช่าพื้นที่โฆษณาอัตโนมัติ (ไม่ปล่อยป้ายว่างหรือรูปค้าง)
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-200">
          <span className="text-xs font-semibold text-slate-600">
            ยอดคลิก: <strong className="font-extrabold text-slate-900">{form.clicksCount || 0}</strong> ครั้ง
          </span>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-500 shadow-xs transition-colors"
          >
            {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            <span>{saveSuccess ? "บันทึกเรียบร้อย!" : "บันทึกการตั้งค่าสล็อตนี้"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
