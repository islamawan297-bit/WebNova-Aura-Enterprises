"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { loginAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

type LoginFormProps = {
  supabaseConfigured: boolean;
};

export function LoginForm({ supabaseConfigured }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your admin email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await loginAction({ email, password });
      if (!result.ok) {
        setError(result.message);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/10 bg-[#101525] p-6 shadow-[0_24px_80px_-20px_rgba(139,92,246,0.25)] sm:p-8"
    >
      {!supabaseConfigured && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          Supabase environment variables are not configured yet. Add{" "}
          <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
          and{" "}
          <code className="font-mono text-xs">
            NEXT_PUBLIC_SUPABASE_ANON_KEY
          </code>{" "}
          in <code className="font-mono text-xs">.env.local</code> to enable
          authentication.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col gap-5">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Admin Email
          </label>
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="admin@yourdomain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="mb-2 block text-sm font-medium text-[#F8FAFC]"
          >
            Password
          </label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#A1A1AA]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isLoading || !supabaseConfigured}
          className="mt-2 w-full"
        >
          <span>{isLoading ? "Signing In..." : "Sign In to Dashboard"}</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
