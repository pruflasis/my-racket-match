import React from "react";
import { siteConfig } from "@/config/site";
import type { AdSlotKey } from "@/lib/admin/types";
import { Mail, Phone, Megaphone, Sparkles } from "lucide-react";

interface AdMockupCardProps {
  slotKey: AdSlotKey;
  minHeight?: number;
  className?: string;
  isCompact?: boolean;
}

export function AdMockupCard({
  slotKey,
  minHeight,
  className = "",
  isCompact = false,
}: AdMockupCardProps) {
  const slotCfg = siteConfig.adsConfig.slots[slotKey];
  const dimensions = slotCfg?.dimensionsLabel || "1200 × 150 px";
  const slotTitleTh = slotCfg?.titleTh || slotKey;
  const contact = siteConfig.adContact;
  const targetMinHeight = minHeight || slotCfg?.minHeight || 140;

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-300/90 bg-gradient-to-br from-emerald-50/40 via-white to-slate-50 p-4 text-center transition-all ${className}`}
      style={{ minHeight: `${Math.max(targetMinHeight - 20, 80)}px` }}
    >
      {/* Top Banner Tag */}
      <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100/70 px-3 py-0.5 text-[11px] font-bold text-emerald-800 shadow-2xs">
        <Sparkles className="h-3 w-3 text-emerald-600" />
        <span>พื้นที่โฆษณาว่าง • ขนาดแนะนำ {dimensions} (Responsive)</span>
      </div>

      {/* Main Title & Subtitle */}
      <h3
        className={`mt-2 font-extrabold text-slate-900 ${
          isCompact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
        }`}
      >
        สนใจเช่าพื้นที่โฆษณา / สปอนเซอร์อุปกรณ์แบดมินตัน
      </h3>
      <p className="mt-0.5 text-[11px] sm:text-xs text-slate-600 max-w-xl">
        ตำแหน่ง: <strong className="text-emerald-700 font-semibold">{slotTitleTh}</strong> — เข้าถึงนักกีฬาแบดมินตันที่กำลังมองหาอุปกรณ์โดยตรง
      </p>

      {/* Action Contact Buttons */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <a
          href={`mailto:${contact.email}?subject=สนใจลงโฆษณาตำแหน่ง ${slotKey} บน ${siteConfig.name}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-500 active:scale-95"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>อีเมล: {contact.email}</span>
        </a>

        <a
          href={contact.phoneHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-xs transition-colors hover:border-emerald-400 hover:text-emerald-700 active:scale-95"
        >
          <Phone className="h-3.5 w-3.5 text-emerald-600" />
          <span>โทร: {contact.phone}</span>
        </a>
      </div>

      <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
        <Megaphone className="h-2.5 w-2.5 text-slate-400" />
        <span>{siteConfig.name} Sports Lab Partner Network</span>
      </div>
    </div>
  );
}
