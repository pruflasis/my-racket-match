import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ShieldAlert } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const currentYear = 2026;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="min-w-0 space-y-3 md:col-span-2">
            <Link href="/" className="inline-flex min-h-11 items-center">
              <BrandLogo size="md" subtitle="Badminton Advisor" />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              {t("aboutText")}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold">
              {siteConfig.socialLinks.facebook && (
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-emerald-300 hover:text-emerald-700"
                >
                  Facebook
                </a>
              )}
              {siteConfig.socialLinks.youtube && (
                <a
                  href={siteConfig.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-emerald-300 hover:text-emerald-700"
                >
                  YouTube
                </a>
              )}
              {siteConfig.socialLinks.tiktok && (
                <a
                  href={siteConfig.socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-emerald-300 hover:text-emerald-700"
                >
                  TikTok
                </a>
              )}
              {siteConfig.socialLinks.line && (
                <a
                  href={siteConfig.socialLinks.line}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 transition-colors hover:border-emerald-300 hover:text-emerald-700"
                >
                  LINE
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              {t("quickLinks")}
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center transition-colors hover:text-emerald-600"
                  >
                    {tNav.has(item.key) ? tNav(item.key) : item.key}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-emerald-600"
                >
                  {tNav.has("privacy") ? tNav("privacy") : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex min-h-9 items-center text-xs text-slate-400 transition-colors hover:text-slate-600"
                >
                  {tNav("admin")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase">
              {t("categories")}
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  href="/gear"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-emerald-600"
                >
                  {tNav("gear")}
                </Link>
              </li>
              <li>
                <Link
                  href="/strings"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-emerald-600"
                >
                  {tNav("strings")}
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-emerald-600"
                >
                  {tNav("compare")}
                </Link>
              </li>
              <li>
                <Link
                  href="/guide"
                  className="inline-flex min-h-9 items-center transition-colors hover:text-emerald-600"
                >
                  {tNav("guide")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Affiliate Disclosure Box */}
        <div className="mt-10 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <span className="font-semibold">{t("disclosureTitle")} </span>
              <span>{t("disclosure")}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
          <p className="text-[11px] text-slate-400">Sports Science Badminton Advisor</p>
        </div>
      </div>
    </footer>
  );
}

