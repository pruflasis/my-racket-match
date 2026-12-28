import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { ShieldAlert } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const currentYear = 2026;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏸</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t("aboutText")}
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs font-semibold">
              {siteConfig.socialLinks.facebook && (
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-slate-200 px-2 py-1 hover:text-emerald-600 dark:border-slate-800"
                >
                  Facebook
                </a>
              )}
              {siteConfig.socialLinks.youtube && (
                <a
                  href={siteConfig.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-slate-200 px-2 py-1 hover:text-emerald-600 dark:border-slate-800"
                >
                  YouTube
                </a>
              )}
              {siteConfig.socialLinks.tiktok && (
                <a
                  href={siteConfig.socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-slate-200 px-2 py-1 hover:text-emerald-600 dark:border-slate-800"
                >
                  TikTok
                </a>
              )}
              {siteConfig.socialLinks.line && (
                <a
                  href={siteConfig.socialLinks.line}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-slate-200 px-2 py-1 hover:text-emerald-600 dark:border-slate-800"
                >
                  LINE
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              {t("quickLinks")}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {tNav.has(item.key) ? tNav(item.key) : item.key}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  {tNav("admin")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              {t("categories")}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/rackets" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  {tNav("rackets")}
                </Link>
              </li>
              <li>
                <Link href="/strings" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  {tNav("strings")}
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-emerald-600 dark:hover:text-emerald-400">
                  {tNav("compare")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure Box */}
        <div className="mt-10 rounded-xl border border-amber-200/70 bg-amber-50/60 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-200/90">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-semibold">{t("disclosureTitle")} </span>
              <span>{t("disclosure")}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p className="text-[11px] text-slate-400">Sports Science Badminton Advisor</p>
        </div>
      </div>
    </footer>
  );
}

