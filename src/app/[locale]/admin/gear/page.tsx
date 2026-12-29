import { setRequestLocale } from "next-intl/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { GearTable } from "@/components/admin/GearTable";
import { getAdminGearList, getAdminBrands } from "@/lib/admin/actions-gear";

export const dynamic = "force-dynamic";

interface AdminGearPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AdminGearPage({ params }: AdminGearPageProps) {
  // CRITICAL Next.js 15+ Rule: ALWAYS await params
  const { locale } = await params;
  setRequestLocale(locale);

  const [items, brands] = await Promise.all([
    getAdminGearList(),
    getAdminBrands(),
  ]);

  return (
    <AdminShell locale={locale}>
      <GearTable initialItems={items} brands={brands} />
    </AdminShell>
  );
}
