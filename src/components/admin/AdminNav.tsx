"use client";

import React from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { AdminSignOutButton } from "./AdminSignOutButton";
import {
  LayoutDashboard,
  Dumbbell,
  ExternalLink,
  Store,
  Megaphone,
} from "lucide-react";

interface AdminNavProps {
  userEmail: string;
  role: "owner" | "editor";
}

export function AdminNav({ userEmail, role }: AdminNavProps) {
  const t = useTranslations("adminNav");
  const pathname = usePathname();

  const navItems = [
    { href: "/admin", label: t("dashboard"), icon: LayoutDashboard, exact: true },
    { href: "/admin/gear", label: t("gear"), icon: Dumbbell },
    { href: "/admin/affiliate", label: t("affiliate"), icon: Store },
    { href: "/admin/sponsors", label: t("sponsors"), icon: Megaphone },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold text-sm shadow-xs">
              🏸
            </span>
            <div>
              <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                MRM Admin
              </span>
              <span className="ml-1.5 hidden rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 uppercase sm:inline-block">
                Pro Lab
              </span>
            </div>
          </Link>
        </div>

        {/* User Badge & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex min-h-11 items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-700">{userEmail}</span>
            <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 uppercase">
              {role}
            </span>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <span className="hidden sm:inline">{t("viewSite")}</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
          </Link>

          <AdminSignOutButton />
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 overflow-x-auto pb-2 pt-1 no-scrollbar sm:space-x-2">
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-slate-500"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
