import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  Compass,
  Zap,
  Activity,
  ShieldCheck,
  Scale,
  Sparkles,
  ArrowRight,
  Flame,
  Award,
} from "lucide-react";

interface GuidePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { locale } = await params;
  const isTh = locale === "th";

  return {
    title: isTh
      ? "คู่มือเลือกไม้แบดมินตัน: Balance Point, Flex, และระบบ U/G | MyRacketMatch"
      : "Badminton Gear Selection Guide: Balance Point, Flex & U System | MyRacketMatch",
    description: isTh
      ? "คู่มือเจาะลึกสเปกไม้แบดมินตัน จุดสมดุล ก้านไม้ และน้ำหนักตัวถังเพื่อเลือกไม้ที่เหมาะกับสรีระและลดความเสี่ยงบาดเจ็บ"
      : "Complete guide to badminton racket specs: balance point mm, shaft stiffness flex, weight U classes, and string tension.",
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("guide");

  return (
    <div className="min-h-dvh bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs">
            <Compass className="h-3.5 w-3.5 text-emerald-600" />
            <span>{t("badge")}</span>
          </div>
          <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t("subtitle")}
          </p>
        </div>

        {/* Section 1: Balance Point */}
        <section className="mt-12">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 text-emerald-700">
              <Scale className="h-5 w-5" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{t("balanceTitle")}</h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">{t("balanceDesc")}</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-red-100 bg-red-50/50 p-4.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-red-700">
                  <Flame className="h-4 w-4" />
                  <span>{t("headHeavyTitle")}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t("headHeavyDesc")}</p>
              </div>

              <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-4.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                  <Activity className="h-4 w-4" />
                  <span>{t("evenBalanceTitle")}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t("evenBalanceDesc")}</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-sky-50/50 p-4.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700">
                  <Zap className="h-4 w-4" />
                  <span>{t("headLightTitle")}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t("headLightDesc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Shaft Flex */}
        <section className="mt-8">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 text-emerald-700">
              <Zap className="h-5 w-5" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{t("flexTitle")}</h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">{t("flexDesc")}</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>{t("flexSoftTitle")}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t("flexSoftDesc")}</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <Activity className="h-4 w-4 text-slate-600" />
                  <span>{t("flexMediumTitle")}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t("flexMediumDesc")}</p>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-4.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-purple-800">
                  <Award className="h-4 w-4 text-purple-600" />
                  <span>{t("flexStiffTitle")}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{t("flexStiffDesc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 & 4: Weight & String Tension */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Weight */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">{t("weightTitle")}</h2>
            <p className="mt-1 text-xs text-slate-500">{t("weightDesc")}</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <span className="font-bold text-slate-900 text-xs">{t("u3Title")}</span>
                <p className="text-[11px] text-slate-600 mt-0.5">{t("u3Desc")}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                <span className="font-bold text-emerald-900 text-xs">{t("u4Title")}</span>
                <p className="text-[11px] text-emerald-800 mt-0.5">{t("u4Desc")}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <span className="font-bold text-slate-900 text-xs">{t("u5Title")}</span>
                <p className="text-[11px] text-slate-600 mt-0.5">{t("u5Desc")}</p>
              </div>
            </div>
          </div>

          {/* String Tension */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">{t("tensionTitle")}</h2>
            <p className="mt-1 text-xs text-slate-500">{t("tensionDesc")}</p>
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="font-bold text-slate-800">{t("tensionLow")}</span>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 shadow-2xs">
                <span className="font-bold text-emerald-900">{t("tensionMid")}</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="font-bold text-slate-800">{t("tensionHigh")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Matching CTA Banner */}
        <div className="mt-12 rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-600 to-teal-700 p-8 text-white text-center shadow-lg sm:p-10">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wider uppercase text-emerald-100 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Biomechanics Engine</span>
          </div>
          <h2 className="mt-3 text-xl sm:text-2xl font-black">{t("ctaTitle")}</h2>
          <p className="mt-1 text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto">
            {t("ctaSubtitle")}
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/match"
              className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-white px-7 py-3 text-sm font-bold text-emerald-900 shadow-md transition-all hover:bg-slate-50 active:scale-95"
            >
              <span>{t("ctaButton")}</span>
              <ArrowRight className="h-4 w-4 text-emerald-700" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}