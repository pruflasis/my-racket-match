import { getTranslations } from "next-intl/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminDashboardContent } from "@/components/admin/AdminDashboardContent";
import { AdminSignOutButton } from "@/components/admin/AdminSignOutButton";
import { Link } from "@/i18n/navigation";
import { ShieldAlert } from "lucide-react";
import type { UserRole } from "@/types/database";

export async function AdminDashboardLoader({ locale }: { locale: string }) {
  const t = await getTranslations("admin");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If unauthenticated, redirect to admin login safely
  if (!user) {
    redirect(`/${locale}/admin/login`);
  }

  // Check role from public.user_roles matching exact schema
  const { data: roleRecord } = await supabase
    .from("user_roles")
    .select("user_id, email, role, created_at")
    .eq("user_id", user.id)
    .maybeSingle();

  const typedRole = roleRecord as UserRole | null;
  const isAuthorized =
    typedRole && (typedRole.role === "owner" || typedRole.role === "editor");

  if (!isAuthorized) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-xs sm:p-8 dark:border-red-900/50 dark:bg-slate-900">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            {t("unauthorized")}
          </h1>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            Signed in as: <strong className="text-slate-800 dark:text-slate-200">{user.email}</strong>. No valid role entry found in public.user_roles.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <AdminSignOutButton />
            <Link
              href="/"
              className="text-xs font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
            >
              {t("backToHome")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDashboardContent
      userEmail={user.email || typedRole.email}
      roleRecord={typedRole}
      t={{
        dashboardTitle: t("dashboardTitle"),
        dashboardSubtitle: t("dashboardSubtitle"),
        role: t("role"),
        owner: t("owner"),
        editor: t("editor"),
        statusActive: t("statusActive"),
        adsConfigStatus: t("adsConfigStatus"),
        adsEnabled: t("adsEnabled"),
        adsDisabled: t("adsDisabled"),
      }}
    />
  );
}
