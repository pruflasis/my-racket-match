"use server";

import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

export interface AdminAuthResult {
  isAuthorized: boolean;
  userId: string | null;
  email: string | null;
  role: "owner" | "editor" | null;
  error?: string;
}

/**
 * Verify administrator rights from public.user_roles on server-side
 */
export async function verifyAdminSession(): Promise<AdminAuthResult> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return {
        isAuthorized: false,
        userId: null,
        email: null,
        role: null,
        error: "Unauthenticated",
      };
    }

    const { data: roleRecord, error: roleError } = await supabase
      .from("user_roles")
      .select("user_id, email, role, created_at")
      .eq("user_id", user.id)
      .maybeSingle();

    if (roleError || !roleRecord) {
      return {
        isAuthorized: false,
        userId: user.id,
        email: user.email ?? null,
        role: null,
        error: "Unauthorized: No admin role assigned",
      };
    }

    const typedRole = roleRecord as UserRole;
    if (typedRole.role !== "owner" && typedRole.role !== "editor") {
      return {
        isAuthorized: false,
        userId: user.id,
        email: user.email ?? null,
        role: null,
        error: "Unauthorized: Insufficient role",
      };
    }

    return {
      isAuthorized: true,
      userId: user.id,
      email: user.email ?? typedRole.email,
      role: typedRole.role,
    };
  } catch (error) {
    return {
      isAuthorized: false,
      userId: null,
      email: null,
      role: null,
      error: error instanceof Error ? error.message : "Unknown auth error",
    };
  }
}

/**
 * Enforce admin session; throws error if unauthorized
 */
export async function requireAdminSession() {
  const auth = await verifyAdminSession();
  if (!auth.isAuthorized) {
    throw new Error(auth.error || "Access denied: Administrator authorization required");
  }
  return auth;
}
