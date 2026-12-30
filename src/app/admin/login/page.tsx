import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { WebNovaLogo } from "@/components/ui/Icons";
import { AGENCY_NAME } from "@/lib/data";
import { getAdminSession } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Admin Login",
  description: `Secure administrator sign-in for ${AGENCY_NAME}.`,
  robots: { index: false, follow: false },
};

async function AdminLoginGate() {
  const session = await getAdminSession();
  if (session.authenticated) {
    redirect("/admin");
  }

  return <LoginForm supabaseConfigured={isSupabaseConfigured()} />;
}

export default function AdminLoginPage() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col items-center text-center">
        <WebNovaLogo className="h-12 w-12" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          Owner Dashboard Sign In
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Authorized administrators only. Public registration is disabled.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-8 text-center text-sm text-[#A1A1AA]">
            Checking authentication status...
          </div>
        }
      >
        <AdminLoginGate />
      </Suspense>
    </div>
  );
}
