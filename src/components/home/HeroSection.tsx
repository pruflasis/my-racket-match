import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sparkles, ArrowRight } from "lucide-react";

export function HeroSection() {
  const tHero = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-slate-50/50 to-slate-50 pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-white px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>{tHero("badge")}</span>
          </div>

          {/* Headline */}
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {tHero("title")}
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-8">
            {tHero("subtitle")}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/match"
              className="group flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-emerald-600/30 transition-all hover:bg-emerald-500 active:scale-[0.98] sm:w-auto"
            >
              <span>{tHero("ctaStart")}</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/compare"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] sm:w-auto"
            >
              <span>{tHero("ctaCompare")}</span>
            </Link>
          </div>

          {/* Trust Stats */}
          <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-3 border-t border-slate-200/80 pt-8">
            <div className="flex flex-col items-center min-w-0">
              <span className="text-lg sm:text-2xl font-black text-emerald-600">
                {tHero("statRacketsCount")}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 font-medium">
                {tHero("statRackets")}
              </span>
            </div>
            <div className="flex flex-col items-center border-x border-slate-200/80 px-1.5 sm:px-2 min-w-0">
              <span className="text-lg sm:text-2xl font-black text-emerald-600">
                {tHero("statAccuracyRate")}
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 font-medium">
                {tHero("statAccuracy")}
              </span>
            </div>
            <div className="flex flex-col items-center min-w-0">
              <span className="text-lg sm:text-2xl font-black text-emerald-600">
                Zero Pain
              </span>
              <span className="text-[11px] sm:text-xs text-slate-600 font-medium">
                {tHero("statInjuriesDesc")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

