import { Suspense } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { getRacketBySlug } from "@/lib/gear/service";
import { FALLBACK_RACKETS } from "@/lib/matcher/fallback-data";
import { GearDetailLoader } from "./GearDetailLoader";
import { GearDetailSkeleton } from "./GearDetailSkeleton";

export const revalidate = 60;

export function generateStaticParams() {
  return FALLBACK_RACKETS.map((racket) => ({
    slug: racket.slug,
  }));
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const racket = await getRacketBySlug(slug);
  if (!racket) return { title: "Racket Not Found" };

  const isTh = locale === "th";
  const title = isTh
    ? `${racket.model_name} สเปกละเอียด รีวิว และราคาโปรโมชั่น | ${siteConfig.name}`
    : `${racket.model_name} Specs, Review & Live Deals | ${siteConfig.name}`;
  const desc =
    (isTh ? racket.summary_th : racket.summary_en) ||
    `${racket.model_name} specs: balance ${racket.balance_type}, flex ${racket.shaft_flex}`;

  return {
    title,
    description: desc,
    alternates: {
      canonical: `${siteConfig.url}/${locale}/gear/${racket.slug}`,
    },
    openGraph: {
      title,
      description: desc,
      images: racket.image_url ? [{ url: racket.image_url }] : [],
    },
  };
}

export default async function RacketDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  return (
    <Suspense fallback={<GearDetailSkeleton />}>
      <GearDetailLoader slug={slug} locale={locale} />
    </Suspense>
  );
}
