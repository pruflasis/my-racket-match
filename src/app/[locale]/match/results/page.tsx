import { Suspense } from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { MatchResultsLoader } from "./MatchResultsLoader";
import { ResultsSkeleton } from "./ResultsSkeleton";

interface MatchResultsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isThai = locale === "th";

  return {
    title: isThai ? "ผลการวิเคราะห์สเปกไม้แบดมินตันของคุณ" : "Your Badminton Match Results",
    description: isThai
      ? "ผลการจับคู่ไม้และเอ็นแบดมินตัน 3 รุ่นที่เหมาะสมที่สุดตามหลักชีวกลศาสตร์ พร้อมกราฟเรดาร์ 5 ด้าน"
      : "Personalized badminton gear match recommendations with 5-axis biomechanics radar analysis.",
  };
}

export default async function MatchResultsPage({
  params,
  searchParams,
}: MatchResultsPageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-[calc(100dvh-4rem)] overflow-x-clip bg-gradient-to-b from-emerald-50/30 via-slate-50 to-slate-50 pb-28">
      <Suspense fallback={<ResultsSkeleton />}>
        <MatchResultsLoader locale={locale} searchParamsPromise={searchParams} />
      </Suspense>
    </div>
  );
}
