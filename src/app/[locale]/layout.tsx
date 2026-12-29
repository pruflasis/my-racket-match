import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Noto_Sans_Thai, Plus_Jakarta_Sans } from "next/font/google";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GearStorageProvider } from "@/lib/storage/gear-storage";
import { CompareFloatingBar } from "@/components/common/CompareFloatingBar";
import { SponsorPopup } from "@/components/common/SponsorPopup";
import { getSponsorSettings } from "@/lib/admin/actions-sponsors";
import "../globals.css";

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isThai = locale === "th";

  return {
    title: {
      default: `${siteConfig.name} - ${
        isThai ? siteConfig.tagline.th : siteConfig.tagline.en
      }`,
      template: `%s | ${siteConfig.name}`,
    },
    description: isThai ? siteConfig.description.th : siteConfig.description.en,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        th: "/th",
        en: "/en",
      },
    },
    openGraph: {
      title: siteConfig.name,
      description: isThai ? siteConfig.description.th : siteConfig.description.en,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: isThai ? "th_TH" : "en_US",
      type: "website",
    },
    appleWebApp: {
      capable: true,
      title: siteConfig.name,
      statusBarStyle: "default",
    },
    icons: {
      icon: "/icon.svg",
      apple: "/icon.svg",
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Load translations for client components
  const messages = await getMessages();
  const sponsorSettings = await getSponsorSettings();
  const popupBanner = sponsorSettings.banners.find((b) => b.slotKey === "popup");
  const isPopupActive = (sponsorSettings.globalEnabled || siteConfig.adsConfig.enabled) && !!popupBanner?.isActive;

  return (
    <html
      lang={locale}
      className={`h-full scroll-smooth overflow-x-hidden ${plusJakarta.variable} ${notoThai.variable}`}
    >
      <body className="flex min-h-dvh flex-col overflow-x-hidden bg-slate-50 text-slate-900 antialiased selection:bg-emerald-600 selection:text-white">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <GearStorageProvider>
            <Navbar />
            <main className="flex-1 overflow-x-clip">{children}</main>
            <Footer />
            <CompareFloatingBar />
            <SponsorPopup banner={popupBanner} isActive={isPopupActive} />
          </GearStorageProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

