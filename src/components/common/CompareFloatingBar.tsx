"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useGearStorage } from "@/lib/storage/gear-storage";
import { Scale, Trash2, ArrowRight } from "lucide-react";

export function CompareFloatingBar() {
  const t = useTranslations("gearActions");
  const pathname = usePathname();
  const { isHydrated, compareSlugs, maxCompareItems, clearCompare } =
    useGearStorage();

  // Hide on SSR, when empty, or on admin pages
  if (!isHydrated || compareSlugs.length === 0 || pathname.startsWith("/admin")) {
    return null;
  }

  const compareHref = `/compare?slugs=${encodeURIComponent(compareSlugs.join(","))}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none"
      role="region"
      aria-label={t("compareBarLabel")}
    >
      <div className="pointer-events-auto mx-auto flex max-w-xl items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-white/95 p-2.5 shadow-lg shadow-slate-900/10 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5 pl-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <Scale className="h-5 w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs sm:text-sm font-bold text-slate-900">
              {t("compareSelected", {
                count: compareSlugs.length,
                max: maxCompareItems,
              })}
            </p>
            <p className="truncate text-[11px] text-slate-500">
              {compareSlugs.length < maxCompareItems
                ? t("compareHint")
                : t("compareReady")}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95"
            aria-label={t("clearCompare")}
            title={t("clearCompare")}
          >
            <Trash2 className="h-4 w-4" />
          </button>

          <Link
            href={compareHref}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 sm:px-4 text-xs sm:text-sm font-bold text-white shadow-sm shadow-emerald-600/25 transition-all hover:bg-emerald-500 active:scale-95"
          >
            <span>{t("goCompare")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
