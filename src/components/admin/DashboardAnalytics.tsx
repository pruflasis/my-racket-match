"use client";

import React from "react";
import { useTranslations } from "next-intl";
import type { AnalyticsSummary } from "@/lib/admin/types";
import { MousePointerClick, Calendar, Megaphone, ShoppingBag, TrendingUp, Clock } from "lucide-react";

export function DashboardAnalytics({ summary }: { summary: AnalyticsSummary }) {
  const t = useTranslations("adminAnalytics");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">{t("title")}</h1>
        <p className="mt-1 text-xs text-slate-500">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase">{t("totalClicks")}</span>
            <MousePointerClick className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900">{summary.totalClicks}</p>
          <span className="text-[10px] text-emerald-700 font-bold">+18% this week</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase">{t("todayClicks")}</span>
            <Calendar className="h-4 w-4 text-sky-600" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900">{summary.todayClicks}</p>
          <span className="text-[10px] text-slate-500 font-medium">Real-time update</span>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="flex justify-between items-center text-slate-500">
            <span className="text-xs font-bold uppercase">{t("sponsorStats")}</span>
            <Megaphone className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-black text-slate-900">{summary.sponsorClicks}</p>
          <span className="text-[10px] text-amber-700 font-bold">CLS-Safe</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
            <h2 className="text-sm font-bold text-slate-900">{t("popularStores")}</h2>
          </div>
          <div className="space-y-2.5">
            {Object.entries(summary.platformBreakdown).map(([platform, count]) => {
              const pct = summary.totalClicks > 0 ? Math.round((count / summary.totalClicks) * 100) : 0;
              return (
                <div key={platform}>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="capitalize text-slate-800">{platform}</span>
                    <span className="text-slate-600 font-medium">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${Math.max(pct, 5)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingBag className="h-4 w-4 text-emerald-600" />
            <h2 className="text-sm font-bold text-slate-900">{t("topRackets")}</h2>
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {summary.topRackets.map((r, i) => (
              <div key={r.id} className="flex justify-between items-center py-2">
                <span className="truncate pr-2 font-semibold text-slate-800">#{i + 1} {r.model_name}</span>
                <span className="font-bold shrink-0 text-slate-900">{r.clicks} clicks</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="h-4 w-4 text-emerald-600" />
          <h2 className="text-sm font-bold text-slate-900">{t("recentClicks")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase text-[10px] font-bold">
                <th className="py-2.5 px-3">{t("colTime")}</th>
                <th className="py-2.5 px-3">{t("colItem")}</th>
                <th className="py-2.5 px-3">{t("colPlatform")}</th>
                <th className="py-2.5 px-3">{t("colLocale")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.recentClicks.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap font-medium">
                    {new Date(c.clicked_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-900 truncate max-w-xs">{c.gear_name}</td>
                  <td className="py-2.5 px-3 uppercase font-bold text-[10px] text-emerald-700">{c.platform}</td>
                  <td className="py-2.5 px-3 uppercase text-slate-600 font-semibold">{c.locale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
