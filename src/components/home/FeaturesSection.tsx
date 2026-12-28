import { useTranslations } from "next-intl";
import { ShieldCheck, Scale, Activity, Award } from "lucide-react";

export function FeaturesSection() {
  const t = useTranslations("features");

  const features = [
    {
      title: t("item1Title"),
      desc: t("item1Desc"),
      icon: ShieldCheck,
    },
    {
      title: t("item2Title"),
      desc: t("item2Desc"),
      icon: Scale,
    },
    {
      title: t("item3Title"),
      desc: t("item3Desc"),
      icon: Activity,
    },
    {
      title: t("item4Title"),
      desc: t("item4Desc"),
      icon: Award,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-bold tracking-widest text-emerald-600 uppercase">
          {t("tag")}
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {t("description")}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

