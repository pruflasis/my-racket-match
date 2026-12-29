import { useTranslations } from "next-intl";
import type { ComparisonVerdict } from "@/lib/gear/types";
import { Award, Zap, Wind, Target, Shield, Sparkles } from "lucide-react";

interface ComparisonVerdictCardProps {
  verdict: ComparisonVerdict;
  locale: string;
}

export function ComparisonVerdictCard({
  verdict,
  locale,
}: ComparisonVerdictCardProps) {
  const t = useTranslations("compare");
  const isTh = locale === "th";
  const { winners, recommendations } = verdict;

  const winnerCards = [
    {
      title: t("winnerPower"),
      racket: winners.power.racket,
      reason: isTh ? winners.power.reasonTh : winners.power.reasonEn,
      icon: <Zap className="h-4 w-4 text-amber-500" />,
      bg: "border-amber-200 bg-amber-50/50",
    },
    {
      title: t("winnerSpeed"),
      racket: winners.speed.racket,
      reason: isTh ? winners.speed.reasonTh : winners.speed.reasonEn,
      icon: <Wind className="h-4 w-4 text-teal-500" />,
      bg: "border-teal-200 bg-teal-50/50",
    },
    {
      title: t("winnerControl"),
      racket: winners.control.racket,
      reason: isTh ? winners.control.reasonTh : winners.control.reasonEn,
      icon: <Target className="h-4 w-4 text-blue-500" />,
      bg: "border-blue-200 bg-blue-50/50",
    },
    {
      title: t("winnerComfort"),
      racket: winners.comfort.racket,
      reason: isTh ? winners.comfort.reasonTh : winners.comfort.reasonEn,
      icon: <Shield className="h-4 w-4 text-emerald-500" />,
      bg: "border-emerald-200 bg-emerald-50/50",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-7">
      {/* Title */}
      <div className="flex items-center gap-2">
        <Award className="h-5 w-5 text-emerald-600" />
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
          {t("verdictTitle")}
        </h3>
      </div>
      <p className="mt-1 text-xs sm:text-sm text-slate-500">
        {t("verdictSubtitle")}
      </p>

      {/* Standout Category Winners */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {winnerCards.map((w, i) => (
          <div key={i} className={`rounded-xl border p-3.5 ${w.bg}`}>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              {w.icon}
              <span className="truncate">{w.title}</span>
            </div>
            <p className="mt-1 font-extrabold text-sm text-slate-900 line-clamp-1">
              {w.racket.model_name}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
              {w.reason}
            </p>
          </div>
        ))}
      </div>

      {/* Recommendations Breakdown */}
      <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Individual Weapon Breakdown
        </h4>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {recommendations.map((rec) => (
            <div
              key={rec.racket.id}
              className="rounded-xl border border-slate-200/70 bg-slate-50/50 p-4"
            >
              <span className="text-[10px] font-bold uppercase text-emerald-700">
                {rec.racket.brand?.name}
              </span>
              <h5 className="font-bold text-sm text-slate-900">
                {rec.racket.model_name}
              </h5>
              <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800">
                <Sparkles className="h-3 w-3 text-emerald-600" />
                <span>{isTh ? rec.highlightTh : rec.highlightEn}</span>
              </div>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                {isTh ? rec.summaryTh : rec.summaryEn}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Overall Conclusion */}
      <div className="mt-6 rounded-2xl bg-slate-900 p-4 sm:p-5 text-white">
        <span className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
          Final Biomechanics Verdict
        </span>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-200">
          {isTh ? verdict.overallConclusionTh : verdict.overallConclusionEn}
        </p>
      </div>
    </div>
  );
}
