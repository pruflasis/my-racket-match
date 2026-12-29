import { setRequestLocale } from "next-intl/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { DashboardAnalytics } from "@/components/admin/DashboardAnalytics";
import { getAnalyticsSummary } from "@/lib/admin/service-analytics";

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

  const summary = await getAnalyticsSummary();

  return (
    <AdminShell locale={locale}>
      <DashboardAnalytics summary={summary} />
    </AdminShell>
  );
}


