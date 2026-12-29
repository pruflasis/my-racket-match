"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import type { SponsorBanner } from "@/lib/admin/types";
import { isActiveSponsorBanner } from "@/lib/admin/sponsor-helpers";
import { logSponsorClickAction } from "@/lib/admin/actions-sponsors";
import { X, ExternalLink, Sparkles, Mail, Phone, Megaphone } from "lucide-react";

interface SponsorPopupProps {
  banner?: SponsorBanner | null;
  isActive: boolean;
  mode?: "mock" | "custom" | "adsense";
}

const STORAGE_KEY = "mrm_sponsor_popup_closed";

export function SponsorPopup({ banner, isActive, mode = "custom" }: SponsorPopupProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isActive || !banner) return;
    if (pathname.includes("/admin")) return;

    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) {
        const timer = setTimeout(() => setIsOpen(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // sessionStorage unavailable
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
    if (banner) void logSponsorClickAction("popup", banner.id);
    handleClose();
  };

  if (!isOpen || !banner || pathname.includes("/admin")) return null;

  const isLive = mode !== "mock" && isActiveSponsorBanner(banner);
  const contact = siteConfig.adContact;
  const slotCfg = siteConfig.adsConfig.slots.popup;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sponsor Announcement"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-sm sm:max-w-md overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={handleClose}
          aria-label="ปิดหน้าต่างโฆษณา"
          className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {isLive ? (
          <>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span className="uppercase tracking-wider text-[11px]">Special Partner Offer</span>
            </div>
            <div className="relative mt-3 h-48 sm:h-52 w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200">
              <Image
                src={banner.imageUrl}
                alt={banner.sponsorName || "Sponsor Offer"}
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 640px) 100vw, 420px"
              />
            </div>
            <div className="mt-3.5 text-center">
              <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">{banner.sponsorName}</h3>
              <p className="mt-1 text-xs text-slate-500">ข้อเสนอพิเศษและโปรโมชั่นอุปกรณ์แบดมินตันสำหรับสมาชิก MyRacketMatch</p>
            </div>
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
          </>
        ) : (
          <>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-[11px] font-bold">พื้นที่โฆษณาว่าง • แนะนำ {slotCfg.dimensionsLabel}</span>
            </div>
            <div className="mt-3 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Megaphone className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-sm sm:text-base font-extrabold text-slate-900">สนใจเช่าพื้นที่โฆษณา / สปอนเซอร์</h3>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed max-w-xs">โปรโมตแบรนด์ ร้านค้า หรือแคมเปญอุปกรณ์แบดมินตันในตำแหน่ง Popup เด่นชัดที่สุด</p>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={`mailto:${contact.email}?subject=สนใจเช่าพื้นที่โฆษณา Sponsor Popup บน ${siteConfig.name}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-500 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>อีเมล: {contact.email}</span>
              </a>
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-xs hover:border-emerald-400 hover:text-emerald-700 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600" />
                <span>โทร: {contact.phone}</span>
              </a>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="mt-3 w-full rounded-xl py-2 text-center text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors"
            >
              ปิดหน้าต่างนี้
            </button>
          </>
        )}
      </div>
    </div>
  );
}