import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { parseQuizAnswers } from "@/lib/matcher/query-params";
import { generateMatchResults } from "@/lib/matcher/engine";
import { FALLBACK_RACKETS } from "@/lib/matcher/fallback-data";
import { RacketResultCard } from "@/components/matcher/RacketResultCard";
import { RadarChart } from "@/components/matcher/RadarChart";
import { StringRecommendationCard } from "@/components/matcher/StringRecommendationCard";
import { ShareablePlayerCard } from "@/components/matcher/ShareablePlayerCard";
import { AdSlot } from "@/components/common/AdSlot";
import type { RacketWithRelations } from "@/lib/matcher/types";
import { Sparkles, RotateCcw, ShieldAlert, Award } from "lucide-react";

interface MatchResultsLoaderProps {
  locale: string;
  searchParamsPromise: Promise<Record<string, string | string[] | undefined>>;
}

export async function MatchResultsLoader({
  locale,
  searchParamsPromise,
}: MatchResultsLoaderProps) {
  const t = await getTranslations("matcher");
  const isTh = locale === "th";
  const searchParams = await searchParamsPromise;
  const answers = parseQuizAnswers(searchParams);

  // Fetch rackets from Supabase with graceful fallback
  let rackets: RacketWithRelations[] = [];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gear_items")
      .select("*, brand:brands(*), affiliate_links(*)")
      .eq("category_slug", "rackets")
      .eq("is_active", true);

    if (!error && data && data.length > 0) {
      rackets = data as unknown as RacketWithRelations[];
    }
  } catch (err) {
    console.warn("Supabase fetch fallback activated:", err);
  }

  if (rackets.length === 0) {
    rackets = FALLBACK_RACKETS;
  }

  const analysis = generateMatchResults(rackets, answers);
  const { playerTitle, bestMatch, bestValue, proUpgrade, stringRecommendation, hasInjuryRisk } = analysis;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Top Banner & Player Style Title */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-bold text-amber-900 shadow-xs">
          <Award className="h-4 w-4 text-amber-600" />
          <span>{isTh ? playerTitle.titleTh : playerTitle.titleEn}</span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          {t("resultsTitle")}
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
          {t("resultsSubtitle")}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-bold text-emerald-800">
            {isTh ? "น้ำหนักแนะนำ:" : "Recommended Weight:"} {analysis.recommendedWeightU}
          </span>
          {analysis.budgetFallbackUsed && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-semibold text-sky-800">
              {isTh
                ? "ไม่พบรุ่นในงบที่เลือก แสดงรุ่นใกล้เคียงที่คุ้มค่าที่สุดแทน"
                : "No model in selected budget; showing closest high-score fallback"}
            </span>
          )}
        </div>

        {hasInjuryRisk && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-left shadow-xs">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div className="text-xs sm:text-sm text-amber-900">
                <span className="font-bold">{t("injuryAlertTitle")}: </span>
                <span>{isTh ? analysis.injuryNoticeTh : analysis.injuryNoticeEn}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3 Matched Rackets */}
      <section className="mt-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <RacketResultCard categoryType="best_match" item={bestMatch} locale={locale} playerStyleTag={playerTitle.tag} />
          <RacketResultCard categoryType="best_value" item={bestValue} locale={locale} playerStyleTag={playerTitle.tag} />
          <RacketResultCard categoryType="pro_upgrade" item={proUpgrade} locale={locale} playerStyleTag={playerTitle.tag} />
        </div>
      </section>

      {/* Prominent Partner Spotlight Banner */}
      <section className="mt-10">
        <AdSlot slotKey="matchResults" />
      </section>

      {/* Performance Radar & Strings vs Viral Player Card */}
      <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
            <div className="border-b border-slate-100 pb-4 mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">5-Axis Biomechanics</span>
              <h2 className="text-xl font-extrabold text-slate-900 mt-1">{t("radarTitle")}</h2>
              <p className="text-xs text-slate-500 mt-1">{t("radarDesc")}</p>
            </div>
            <div className="py-4">
              <RadarChart metrics={bestMatch.radar} locale={locale} size={300} />
            </div>
          </div>
          <StringRecommendationCard stringRec={stringRecommendation} locale={locale} />
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full text-center mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>SPORT PASSPORT</span>
            </span>
          </div>
          <ShareablePlayerCard result={analysis} locale={locale} />
        </div>
      </section>

      {/* Retake Quiz CTA Button */}
      <div className="mt-12 sm:mt-14 flex justify-center">
        <Link
          href="/match"
          className="inline-flex min-h-11 items-center gap-2 rounded-2xl border border-slate-300 bg-white px-7 py-3 text-sm font-bold text-slate-800 shadow-xs transition-colors hover:bg-slate-50 active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4 shrink-0 text-slate-600" />
          <span>{t("retakeQuiz")}</span>
        </Link>
      </div>
    </div>
  );
}
