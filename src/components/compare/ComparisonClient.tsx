"use client";

import { useState, useEffect, useTransition } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { useGearStorage } from "@/lib/storage/gear-storage";
import { analyzeRacketComparison } from "@/lib/gear/compare-helpers";
import { ComparisonSelector } from "./ComparisonSelector";
import { ComparisonRadarChart } from "./ComparisonRadarChart";
import { ComparisonSpecTable } from "./ComparisonSpecTable";
import { ComparisonVerdictCard } from "./ComparisonVerdictCard";
import { Scale, Plus } from "lucide-react";

interface ComparisonClientProps {
  initialSlugs: string[];
  allRackets: RacketWithRelations[];
  locale: string;
}

export function ComparisonClient({
  initialSlugs,
  allRackets,
  locale,
}: ComparisonClientProps) {
  const t = useTranslations("compare");
  const router = useRouter();
  const [, startTransition] = useTransition();
  const { isHydrated, compareSlugs, removeFromCompare } = useGearStorage();

  const [slugs, setSlugs] = useState<string[]>(() => {
    if (initialSlugs.length > 0) return initialSlugs.slice(0, 3);
    return [];
  });

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (initialSlugs.length > 0) {
        setSlugs(initialSlugs.slice(0, 3));
      } else if (isHydrated && compareSlugs.length > 0) {
        setSlugs(compareSlugs.slice(0, 3));
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [initialSlugs, isHydrated, compareSlugs]);

  const updateUrl = (nextSlugs: string[]) => {
    setSlugs(nextSlugs);
    startTransition(() => {
      if (nextSlugs.length > 0) {
        router.replace({
          pathname: "/compare",
          query: { slugs: nextSlugs.join(",") },
        });
      } else {
        router.replace("/compare");
      }
    });
  };

  const handleSelectRacket = (index: number, newSlug: string) => {
    if (!newSlug) return;
    const next = [...slugs];
    next[index] = newSlug;
    const clean = Array.from(new Set(next.filter(Boolean))).slice(0, 3);
    updateUrl(clean);
  };

  const handleRemoveRacket = (slugToRemove: string) => {
    const next = slugs.filter((s) => s !== slugToRemove);
    removeFromCompare(slugToRemove);
    updateUrl(next);
  };

  const racketMap = new Map(allRackets.map((r) => [r.slug, r]));
  const selectedRackets = slugs
    .map((slug) => racketMap.get(slug))
    .filter((r): r is RacketWithRelations => Boolean(r));

  const verdict = selectedRackets.length >= 2 ? analyzeRacketComparison(selectedRackets) : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs">
          <Scale className="h-3.5 w-3.5 text-emerald-600" />
          <span>{t("badge")}</span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">{t("subtitle")}</p>
      </div>

      <div className="mt-8">
        <ComparisonSelector
          allRackets={allRackets}
          selectedRackets={selectedRackets}
          onSelectRacket={handleSelectRacket}
          onRemoveRacket={handleRemoveRacket}
        />
      </div>

      {selectedRackets.length >= 2 ? (
        <div className="mt-8 space-y-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-8">
            <div className="text-center">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Biomechanics Overlay</span>
              <h2 className="mt-1 text-lg sm:text-xl font-bold text-slate-900">{t("radarTitle")}</h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">{t("radarSubtitle")}</p>
            </div>
            <div className="mt-6 flex justify-center">
              <ComparisonRadarChart rackets={selectedRackets} locale={locale} size={340} />
            </div>
          </div>

          {verdict && <ComparisonVerdictCard verdict={verdict} locale={locale} />}

          <ComparisonSpecTable rackets={selectedRackets} onRemoveRacket={handleRemoveRacket} locale={locale} />
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Scale className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-base sm:text-lg font-bold text-slate-900">{t("emptyTitle")}</h3>
          <p className="mt-1 max-w-md text-xs sm:text-sm text-slate-500 leading-relaxed">{t("emptyDesc")}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/gear"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-500 active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>{t("browseCatalog")}</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
