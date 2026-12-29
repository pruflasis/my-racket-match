import React from "react";
import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/admin/actions-auth";
import { AdminNav } from "./AdminNav";
import { AdminSignOutButton } from "./AdminSignOutButton";
import { Link } from "@/i18n/navigation";
import { ShieldAlert } from "lucide-react";

interface AdminShellProps {
  locale: string;
  children: React.ReactNode;
}

export async function AdminShell({ locale, children }: AdminShellProps) {
  const auth = await verifyAdminSession();

  if (!auth.isAuthorized) {
    if (!auth.userId) {
      redirect(`/${locale}/admin/login`);
    }

    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            คุณไม่มีสิทธิ์เข้าถึงหน้านี้ (Unauthorized)
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            คุณเข้าสู่ระบบด้วยบัญชี {auth.email || "Unknown"} แต่บัญชีนี้ยังไม่ได้รับสิทธิ์เป็นผู้ดูแลระบบ
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <AdminSignOutButton />
            <Link
              href="/"
              className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-emerald-600 hover:text-emerald-500"
            >
              กลับสู่หน้าหลัก
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <AdminNav userEmail={auth.email || "Admin"} role={auth.role || "editor"} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
