import React from "react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { Compass, RotateCcw, Home, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-xs">
        {/* Badge & Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Compass className="h-7 w-7" />
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 text-xs font-bold text-amber-900">
          <Sparkles className="h-3 w-3 text-amber-600" />
          <span>404 • Page Not Found</span>
        </div>

        <h1 className="mt-3 text-xl sm:text-2xl font-extrabold text-slate-900">
          ไม่พบหน้าที่คุณกำลังค้นหา
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
          หน้าเว็บที่คุณต้องการเข้าถึงอาจถูกย้าย เปลี่ยนชื่อ หรือ URL ไม่ถูกต้อง กรุณาตรวจสอบลิงก์หรือกลับสู่หน้าหลัก
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-500 active:scale-95"
          >
            <Home className="h-4 w-4" />
            <span>กลับสู่หน้าหลัก</span>
          </Link>
          <Link
            href="/match"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-bold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 active:scale-95"
          >
            <RotateCcw className="h-4 w-4 text-emerald-600" />
            <span>ทำแบบทดสอบจับคู่ไม้</span>
          </Link>
        </div>

        <p className="mt-6 text-[11px] text-slate-400">
          {siteConfig.name} • Sports Science Badminton Advisor
        </p>
      </div>
    </div>
  );
}
