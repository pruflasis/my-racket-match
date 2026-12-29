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
    <div className="flex min-h-11 items-center gap-0.5 rounded-full border border-slate-200 bg-white/90 p-1 text-xs font-medium shadow-xs backdrop-blur-sm">
      <div className="hidden items-center pl-1.5 pr-1 text-slate-400 sm:flex">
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
            className={`min-h-9 min-w-9 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-all ${
              isActive
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            } ${isPending ? "cursor-not-allowed opacity-60" : ""}`}
            aria-label={`Switch to ${loc.toUpperCase()}`}
          >
            {loc.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
