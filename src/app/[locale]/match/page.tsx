import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { MatchQuizClient } from "@/components/matcher/MatchQuizClient";

interface MatchPageProps {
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
    title: isThai ? "แบบทดสอบจับคู่ไม้แบดมินตันอัจฉริยะ" : "Smart Badminton Gear Quiz",
    description: isThai
      ? "ค้นหาไม้และเอ็นแบดมินตันที่เข้ากับสรีระ รูปแบบการเล่น และประวัติอาการบาดเจ็บของคุณ"
      : "Find the badminton racket and strings tailored to your playstyle, biomechanics, and arm comfort.",
  };
}

export default async function MatchPage({ params }: MatchPageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] overflow-x-clip bg-gradient-to-b from-emerald-50/40 via-slate-50 to-slate-50 pb-20">
      <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="relative">
        <MatchQuizClient />
      </div>
    </div>
  );
}
