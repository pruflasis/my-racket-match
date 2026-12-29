import React from "react";
import { Eye, ExternalLink } from "lucide-react";
import type { SponsorBanner, AdSlotKey } from "@/lib/admin/types";

interface SponsorLivePreviewProps {
  form: SponsorBanner;
  activeSlotKey: AdSlotKey;
  previewTitle: string;
}

export function SponsorLivePreview({
  form,
  activeSlotKey,
  previewTitle,
}: SponsorLivePreviewProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-3">
        <Eye className="h-4 w-4 text-emerald-600" />
        <span>{previewTitle}</span>
      </div>

      <div
        className="relative flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-900 p-4 text-white overflow-hidden"
        style={{
          backgroundImage: form.imageUrl
            ? `linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.6)), url(${form.imageUrl})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: activeSlotKey === "matchResults" ? "180px" : "120px",
        }}
      >
        <span className="inline-block self-start rounded bg-emerald-600 px-2 py-0.5 text-[9px] font-bold uppercase">
          Sponsor / โฆษณา
        </span>
        <h3 className="mt-2 text-sm font-bold text-white">{form.sponsorName}</h3>
        <p className="mt-0.5 text-xs text-slate-300">Official Deals for MRM Community</p>
        <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
          <span>เยี่ยมชมร้านค้า</span>
          <ExternalLink className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
}
