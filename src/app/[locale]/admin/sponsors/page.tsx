import { setRequestLocale } from "next-intl/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { SponsorManager } from "@/components/admin/SponsorManager";
import { getSponsorSettings } from "@/lib/admin/actions-sponsors";

export const dynamic = "force-dynamic";

interface AdminSponsorsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AdminSponsorsPage({
  params,
}: AdminSponsorsPageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  const settings = await getSponsorSettings();

  return (
    <AdminShell locale={locale}>
      <SponsorManager initialSettings={settings} />
    </AdminShell>
  );
}
