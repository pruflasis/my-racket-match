"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTransition } from "react";
import { routing, type Locale } from "@/i18n/routing";
import { Languages } from "lucide-react";

export function LocaleSwitcher() {
  const currentLocale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function onSelectChange(nextLocale: Locale) {
    if (nextLocale === currentLocale) return;

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-0.5 text-xs font-medium shadow-xs backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex items-center pl-2 pr-1 text-slate-400">
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
      {routing.locales.map((loc) => {
        const isActive = loc === currentLocale;
        return (
          <button
            key={loc}
            type="button"
            disabled={isPending}
            onClick={() => onSelectChange(loc)}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
              isActive
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            } ${isPending ? "opacity-60 cursor-not-allowed" : ""}`}
            aria-label={`Switch to ${loc.toUpperCase()}`}
          >
            {loc.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
