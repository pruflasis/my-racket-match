"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "@/i18n/navigation";
import type { SponsorBanner } from "@/lib/admin/types";
import { logSponsorClickAction } from "@/lib/admin/actions-sponsors";
import { X, ExternalLink, Sparkles } from "lucide-react";

interface SponsorPopupProps {
  banner?: SponsorBanner | null;
  isActive: boolean;
}

const STORAGE_KEY = "mrm_sponsor_popup_closed";

export function SponsorPopup({ banner, isActive }: SponsorPopupProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isActive || !banner || !banner.imageUrl) return;

    // Never show on admin pages
    if (pathname.includes("/admin")) return;

    // Check if dismissed in current session
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) {
        // Small delay so page loads smoothly before showing popup
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // sessionStorage unavailable (e.g. private mode)
    }
  }, [isActive, banner, pathname]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore
    }
  };

  const handleClickDeal = () => {
    if (banner) {
      logSponsorClickAction("popup", banner.id);
    }
    handleClose();
  };

  if (!isOpen || !banner || pathname.includes("/admin")) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sponsor Announcement"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs transition-opacity duration-200"
    >
      <div className="relative w-full max-w-sm sm:max-w-md overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button X */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="ปิดหน้าต่างโฆษณา"
          className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Sponsor Badge */}
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
          <span className="uppercase tracking-wider text-[11px]">Special Partner Offer</span>
        </div>

        {/* Banner Media */}
        <div className="relative mt-3 h-48 sm:h-52 w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200">
          <Image
            src={banner.imageUrl}
            alt={banner.sponsorName || "Sponsor Offer"}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 640px) 100vw, 420px"
          />
        </div>

        {/* Title & Info */}
        <div className="mt-3.5 text-center">
          <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
            {banner.sponsorName}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            ข้อเสนอพิเศษและโปรโมชั่นอุปกรณ์แบดมินตันสำหรับสมาชิก MyRacketMatch
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={banner.targetUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            onClick={handleClickDeal}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-500 transition-colors"
          >
            <span>รับสิทธิ์ & เยี่ยมชมร้านค้า</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}