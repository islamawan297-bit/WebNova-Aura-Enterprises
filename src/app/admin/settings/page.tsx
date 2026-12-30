import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { logoutAction } from "@/app/admin/actions";
import { PasswordChangeForm } from "@/components/admin/PasswordChangeForm";
import { Button, LinkButton } from "@/components/ui/Button";
import { AGENCY_NAME } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/auth";

export const metadata: Metadata = {
  title: "Account Settings",
  description: `Administrator account settings for ${AGENCY_NAME}.`,
  robots: { index: false, follow: false },
};

async function AdminSettingsContent() {
  const session = await requireAdmin();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101525] p-6">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
            Authenticated Admin
          </span>
          <h2 className="mt-1 text-xl font-bold text-[#F8FAFC]">
            {session.profile.fullName || session.user.email}
          </h2>
          <p className="mt-1 text-sm text-[#A1A1AA]">
            {session.user.email} · Role: {session.profile.role}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <LinkButton href="/admin" variant="secondary" size="sm">
            Back to Dashboard
          </LinkButton>
          <form action={logoutAction}>
            <Button type="submit" variant="ghost" size="sm">
              Sign Out
            </Button>
          </form>
        </div>
      </div>

      <PasswordChangeForm />
    </div>
  );
}

export default function AdminSettingsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link
            href="/admin"
            className="text-xs font-medium text-[#38BDF8] hover:underline"
          >
            ← Dashboard
          </Link>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC]">
            Account Settings
          </h1>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-white/10 bg-[#101525] p-8 text-sm text-[#A1A1AA]">
            Loading account settings...
          </div>
        }
      >
        <AdminSettingsContent />
      </Suspense>
    </div>
  );
}
