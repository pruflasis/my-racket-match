"use client";

import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/common/BrandLogo";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { Menu, X, Sparkles, ShieldCheck } from "lucide-react";

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          prefetch={true}
          onClick={closeMobileMenu}
          className="group flex min-h-11 min-w-0 items-center transition-transform active:scale-95"
        >
          <BrandLogo
            size="md"
            subtitle="Badminton Advisor"
            className="transition-opacity group-hover:opacity-90"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {siteConfig.navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const label = t.has(item.key) ? t(item.key) : item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                prefetch={true}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-xl px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-50 font-semibold text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Controls */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LocaleSwitcher />
          <Link
            href="/match"
            prefetch={true}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-600 px-4.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/25 transition-all hover:bg-emerald-500 active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t("startQuiz")}</span>
          </Link>
        </div>

        {/* Mobile / Tablet controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <LocaleSwitcher />
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 active:scale-95"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-4 pt-2 pb-6 shadow-sm lg:hidden">
          <div className="space-y-1">
            {siteConfig.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              const label = t.has(item.key) ? t(item.key) : item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  prefetch={true}
                  onClick={closeMobileMenu}
                  className={`flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-50 font-semibold text-emerald-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              prefetch={true}
              onClick={closeMobileMenu}
              className="flex min-h-11 items-center gap-2 rounded-xl px-3.5 text-base font-medium text-slate-500 hover:bg-slate-100"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t("admin")}</span>
            </Link>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <Link
              href="/match"
              prefetch={true}
              onClick={closeMobileMenu}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t("startQuiz")}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
