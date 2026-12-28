import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Zap, Flame, Layers } from "lucide-react";

export function CategoriesSection() {
  const tHero = useTranslations("hero");
  const tCat = useTranslations("categories");

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
            GEAR SELECTION
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {tCat("title")}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {tCat("subtitle")}
          </p>
        </div>
        <Link
          href="/match"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
        >
          <span>{tHero("ctaStart")}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/rackets"
          className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-2xl group-hover:scale-110 transition-transform dark:bg-emerald-950">
            🏸
          </div>
          <div>
            <h3 className="font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
              {tCat("rackets")}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {tCat("racketsDesc")}
            </p>
          </div>
        </Link>

        <Link
          href="/strings"
          className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform dark:bg-emerald-950 dark:text-emerald-400">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
              {tCat("strings")}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {tCat("stringsDesc")}
            </p>
          </div>
        </Link>

        <div className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform dark:bg-emerald-950 dark:text-emerald-400">
            <Flame className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              {tCat("shoes")}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {tCat("shoesDesc")}
            </p>
          </div>
        </div>

        <div className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform dark:bg-emerald-950 dark:text-emerald-400">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              {tCat("grips")}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {tCat("gripsDesc")}
            </p>
          </div>
        </div>

        <div className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-2xl group-hover:scale-110 transition-transform dark:bg-emerald-950">
            🕊️
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              {tCat("shuttlecocks")}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {tCat("shuttlecocksDesc")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
