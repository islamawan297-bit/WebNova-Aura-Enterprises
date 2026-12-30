"use client";

import { useState, type FormEvent } from "react";
import { changePasswordAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";

export function PasswordChangeForm() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    message: string;
  }>({ type: "idle", message: "" });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    if (newPassword.length < 8) {
      setStatus({
        type: "error",
        message: "New password must be at least 8 characters long.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatus({ type: "error", message: "Passwords do not match." });
      return;
    }

    setIsSaving(true);
    try {
      const result = await changePasswordAction({
        newPassword,
        confirmPassword,
      });
      if (!result.ok) {
        setStatus({ type: "error", message: result.message });
        return;
      }
      setStatus({ type: "success", message: result.message });
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setStatus({
        type: "error",
        message: "Unexpected error while updating password.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#101525] p-6 sm:p-8"
    >
      <h2 className="text-xl font-bold text-[#F8FAFC]">Change Password</h2>
      <p className="mt-1.5 text-sm text-[#A1A1AA]">
        Update your administrator password. Minimum 8 characters required.
      </p>

      {status.type === "error" && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {status.message}
        </div>
      )}

      {status.type === "success" && (
        <div
          role="status"
          className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-3 text-sm text-[#F8FAFC]"
        >
          <CheckIcon className="h-4 w-4 text-[#38BDF8]" />
          <span>{status.message}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4">
        <div>
          <label
            htmlFor="new-password"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            New Password
          </label>
          <input
            id="new-password"
            type="password"
            autoComplete="new-password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          />
        </div>

        <div>
          <label
            htmlFor="confirm-password"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Confirm New Password
          </label>
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          />
        </div>

        <div className="pt-2">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </div>
    </form>
  );
}
