import { Suspense } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { GearCatalogLoader } from "./GearCatalogLoader";
import { GearCatalogSkeleton } from "./GearCatalogSkeleton";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const isTh = locale === "th";

  return {
    title: isTh
      ? "รวมไม้แบดมินตัน คลังอุปกรณ์และสเปกละเอียด | MyRacketMatch"
      : "Badminton Racket Catalog & Specifications | MyRacketMatch",
    description: isTh
      ? "ค้นหาและเปรียบเทียบสเปกไม้แบดมินตัน ก้านไม้ บาลานซ์ น้ำหนัก พร้อมราคาโปรโมชั่นจากร้านค้าทางการ"
      : "Explore and compare badminton racket specs, balance points, shaft stiffness, and live store deals.",
    openGraph: {
      title: isTh
        ? "รวมไม้แบดมินตัน คลังอุปกรณ์และสเปกละเอียด"
        : "Badminton Racket Catalog & Specs",
      description: isTh
        ? "ค้นหาและเปรียบเทียบไม้แบดมินตันจากแบรนด์ชั้นนำ"
        : "Find and compare badminton rackets from top brands",
    },
  };
}

export default async function GearCatalogPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-dvh bg-slate-50">
      <Suspense fallback={<GearCatalogSkeleton />}>
        <GearCatalogLoader locale={locale} />
      </Suspense>
    </div>
  );
}

