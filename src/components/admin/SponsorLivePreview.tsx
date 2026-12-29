import React from "react";
import { Eye, ExternalLink, EyeOff } from "lucide-react";
import type { SponsorBanner, AdSlotKey } from "@/lib/admin/types";
import { isActiveSponsorBanner } from "@/lib/admin/sponsor-helpers";
import { AdMockupCard } from "@/components/common/AdMockupCard";

interface SponsorLivePreviewProps {
  form: SponsorBanner;
  activeSlotKey: AdSlotKey;
  mode: "mock" | "custom" | "adsense";
  previewTitle: string;
}

export function SponsorLivePreview({
  form,
  activeSlotKey,
  mode,
  previewTitle,
}: SponsorLivePreviewProps) {
  const isLive = mode !== "mock" && isActiveSponsorBanner(form);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-700">
        <div className="flex items-center gap-1.5">
          <Eye className="h-4 w-4 text-emerald-600" />
          <span>{previewTitle}</span>
        </div>
        <span className="text-[11px] text-slate-400 font-normal">โหมด: {mode}</span>
      </div>

      {!form.isActive ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-400 min-h-[140px]">
          <EyeOff className="h-6 w-6 text-slate-400" />
          <span className="mt-2 text-xs font-semibold">สล็อตนี้ถูกปิดการแสดงผล</span>
          <span className="text-[10px] text-slate-400">จะไม่แสดงป้ายใดๆ บนหน้าระบบ</span>
        </div>
      ) : isLive ? (
        <div
          className="relative flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-900 p-5 text-white overflow-hidden shadow-xs"
          style={{
            backgroundImage: form.imageUrl
              ? `linear-gradient(to right, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.65)), url(${form.imageUrl})`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            minHeight: activeSlotKey === "popup" ? "200px" : activeSlotKey === "matchResults" ? "180px" : "130px",
          }}
        >
          <span className="inline-block self-start rounded bg-emerald-600 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Official Partner
          </span>
          <h3 className="mt-2 text-sm sm:text-base font-bold text-white">{form.sponsorName}</h3>
          <p className="mt-0.5 text-xs text-slate-300">สิทธิพิเศษสำหรับคอมมูนิตี้ MyRacketMatch</p>
          <a
            href={form.targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 hover:underline"
          >
            <span>ทดสอบลิงก์: {form.targetUrl}</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      ) : (
        <AdMockupCard slotKey={activeSlotKey} isCompact />
      )}
    </div>
  );
}

