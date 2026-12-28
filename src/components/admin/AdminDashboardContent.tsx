import { AdminSignOutButton } from "@/components/admin/AdminSignOutButton";
import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { CheckCircle2, Database, Radio, ExternalLink } from "lucide-react";
import type { UserRole } from "@/types/database";

interface AdminDashboardContentProps {
  userEmail: string;
  roleRecord: UserRole;
  t: {
    dashboardTitle: string;
    dashboardSubtitle: string;
    role: string;
    owner: string;
    editor: string;
    statusActive: string;
    adsConfigStatus: string;
    adsEnabled: string;
    adsDisabled: string;
  };
}

export function AdminDashboardContent({
  userEmail,
  roleRecord,
  t,
}: AdminDashboardContentProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-white text-xs">🏸</span>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.dashboardTitle}
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t.dashboardSubtitle} • {siteConfig.name}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">{userEmail}</span>
            <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-800 uppercase dark:bg-emerald-950 dark:text-emerald-300">
              {roleRecord.role === "owner" ? t.owner : t.editor}
            </span>
          </div>
          <AdminSignOutButton />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">System Core</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{t.statusActive}</p>
          <p className="mt-1 text-xs text-slate-500">Next.js App Router + next-intl + Supabase SSR</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">{t.adsConfigStatus}</span>
            <Radio className={`h-4 w-4 ${siteConfig.adsConfig.enabled ? "text-emerald-500" : "text-slate-400"}`} />
          </div>
          <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
            {siteConfig.adsConfig.enabled ? t.adsEnabled : t.adsDisabled}
          </p>
          <p className="mt-1 text-xs text-slate-500">Control in src/config/site.ts</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">Schema Ready</span>
            <Database className="h-4 w-4 text-teal-500" />
          </div>
          <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">6 Tables Connected</p>
          <p className="mt-1 text-xs text-slate-500">user_roles, brands, categories, gear_items, affiliate_links, click_logs</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">Quick Navigation</h2>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <span>View Home</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
          <Link
            href="/match"
            className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
          >
            <span>Match Quiz</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
