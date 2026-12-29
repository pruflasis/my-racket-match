import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { AdminDashboardLoader } from "./AdminDashboardLoader";
import { AdminDashboardSkeleton } from "./AdminDashboardSkeleton";

export const dynamic = "force-dynamic";

interface AdminDashboardPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AdminDashboardPage({
  params,
}: AdminDashboardPageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense fallback={<AdminDashboardSkeleton />}>
      <AdminDashboardLoader locale={locale} />
    </Suspense>
  );
}

