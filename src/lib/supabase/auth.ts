import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { AdminProfile } from "@/types";

export type AdminSessionResult =
  | {
      configured: false;
      authenticated: false;
      user: null;
      profile: null;
    }
  | {
      configured: true;
      authenticated: false;
      user: null;
      profile: null;
    }
  | {
      configured: true;
      authenticated: true;
      user: { id: string; email: string };
      profile: AdminProfile;
    };

/**
 * Verifies the current Supabase user session and checks active admin authorization
 * in `public.profiles`.
 */
export async function getAdminSession(): Promise<AdminSessionResult> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      authenticated: false,
      user: null,
      profile: null,
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return {
      configured: true,
      authenticated: false,
      user: null,
      profile: null,
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .single();

  if (
    profileError ||
    !profile ||
    profile.role !== "admin" ||
    !profile.is_active
  ) {
    console.warn("Admin session profile authorization check failed", {
      profileQueryFailed: Boolean(profileError),
      profileQueryErrorCode: profileError?.code ?? null,
      profileFound: Boolean(profile),
      roleIsAdmin: profile?.role === "admin",
      profileIsActive: profile?.is_active === true,
    });
    return {
      configured: true,
      authenticated: false,
      user: null,
      profile: null,
    };
  }

  return {
    configured: true,
    authenticated: true,
    user: { id: user.id, email: user.email ?? profile.email },
    profile: {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role,
      isActive: profile.is_active,
    },
  };
}

/**
 * Server-side guard for protected admin routes and actions.
 */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    redirect("/admin/login");
  }
  return session;
}
