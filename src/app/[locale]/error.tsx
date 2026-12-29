"use client";

import React, { useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { ShieldAlert, RefreshCw, Home } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}

export default function ErrorPage({ error, retry, reset }: ErrorProps) {
  useEffect(() => {
    // Log unexpected runtime errors for tracking
    console.error("Runtime error caught by boundary:", error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
    } else if (typeof reset === "function") {
      reset();
    } else if (typeof window !== "undefined") {
      window.location.reload();
    }
  };

  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mx-auto max-w-md rounded-3xl border border-red-200 bg-white p-8 sm:p-10 shadow-xs">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <ShieldAlert className="h-7 w-7" />
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-0.5 text-xs font-bold text-red-800">
          <span>ระบบขัดข้องชั่วคราว</span>
        </div>

        <h1 className="mt-3 text-xl sm:text-2xl font-extrabold text-slate-900">
          เกิดข้อผิดพลาดในการโหลดข้อมูล
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
          อาจเกิดจากปัญหาการเชื่อมต่อเครือข่ายชั่วคราว กรุณากดลองใหม่อีกครั้ง หรือกลับสู่หน้าหลัก
        </p>

        {error.digest && (
          <p className="mt-2 rounded-lg bg-slate-50 px-2 py-1 font-mono text-[10px] text-slate-400">
            Error ID: {error.digest}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-500 active:scale-95 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            <span>ลองใหม่อีกครั้ง</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-bold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 active:scale-95"
          >
            <Home className="h-4 w-4" />
            <span>กลับสู่หน้าหลัก</span>
          </Link>
        </div>

        <p className="mt-6 text-[11px] text-slate-400">
          {siteConfig.name} System Guard
        </p>
      </div>
    </div>
  );
}
