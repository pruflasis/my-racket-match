import { useTranslations } from "next-intl";
import { ShieldCheck, Scale, Activity, Award } from "lucide-react";

export function FeaturesSection() {
  const t = useTranslations("features");

  const features = [
    {
      title: t("item1Title"),
      desc: t("item1Desc"),
      icon: ShieldCheck,
      color: "emerald",
    },
    {
      title: t("item2Title"),
      desc: t("item2Desc"),
      icon: Scale,
      color: "teal",
    },
    {
      title: t("item3Title"),
      desc: t("item3Desc"),
      icon: Activity,
      color: "emerald",
    },
    {
      title: t("item4Title"),
      desc: t("item4Desc"),
      icon: Award,
      color: "teal",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-bold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
          {t("tag")}
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
          {t("title")}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {t("description")}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
