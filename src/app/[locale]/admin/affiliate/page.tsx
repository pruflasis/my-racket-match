import { setRequestLocale } from "next-intl/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { AffiliateManager } from "@/components/admin/AffiliateManager";
import { getAdminAffiliateLinks } from "@/lib/admin/actions-affiliate";
import { getAdminGearList } from "@/lib/admin/actions-gear";

export const dynamic = "force-dynamic";

interface AdminAffiliatePageProps {
  params: Promise<{ locale: string }>;
}

export default async function AdminAffiliatePage({
  params,
}: AdminAffiliatePageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  const [links, gearItems] = await Promise.all([
    getAdminAffiliateLinks(),
    getAdminGearList(),
  ]);

  return (
    <AdminShell locale={locale}>
      <AffiliateManager initialLinks={links} gearItems={gearItems} />
    </AdminShell>
  );
}
