import { Suspense } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CompareLoader } from "./CompareLoader";
import { CompareSkeleton } from "./CompareSkeleton";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ slugs?: string; rackets?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const isTh = locale === "th";

  return {
    title: isTh
      ? "เปรียบเทียบสเปกไม้แบดมินตัน Head-to-Head | MyRacketMatch"
      : "Head-to-Head Badminton Racket Comparison | MyRacketMatch",
    description: isTh
      ? "เปรียบเทียบสเปก จุดสมดุล ก้านไม้ และกราฟเรดาร์ 5 มิติแบบหมัดต่อหมัดเพื่อเลือกไม้ที่ใช่ที่สุด"
      : "Compare badminton racket specifications, balance, stiffness, and 5-axis performance side-by-side.",
  };
}

export default async function ComparePage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-dvh bg-slate-50">
      <Suspense fallback={<CompareSkeleton />}>
        <CompareLoader locale={locale} searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}

