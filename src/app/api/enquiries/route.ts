import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type EnquiryPayload = {
  fullName?: unknown;
  email?: unknown;
  projectType?: unknown;
  message?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SENSITIVE_ERROR_VALUE_PATTERN =
  /\b(password|passwd|passphrase|api[_-]?key|service[_-]?role[_-]?key|supabase[_-]?key|anon[_-]?key|access[_-]?token|refresh[_-]?token|token|authorization|secret)(\s*[:=]\s*)(?:Bearer\s+)?(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi;

function redactSensitiveErrorText(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  return value
    .replace(SENSITIVE_ERROR_VALUE_PATTERN, "$1$2[REDACTED]")
    .replace(/\bBearer\s+(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi, "Bearer [REDACTED]")
    .replace(
      /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,
      "[REDACTED_JWT]"
    );
}

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const projectType =
    typeof body.projectType === "string" ? body.projectType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (!fullName || fullName.length < 2) {
    fieldErrors.fullName = "Full name must be at least 2 characters.";
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!projectType || projectType.length < 2) {
    fieldErrors.projectType = "Please select a project type.";
  }
  if (!message || message.length < 20) {
    fieldErrors.message =
      "Please provide at least 20 characters so we can understand your scope.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please correct the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Database connection is not configured yet. Configure Supabase environment variables to save enquiries.",
      },
      { status: 503 }
    );
  }

  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error } = await supabase.from("enquiries").insert({
      full_name: fullName,
      email,
      project_type: projectType,
      message,
      status: "new",
    });

    if (error) {
      console.error("Supabase enquiry insertion failed", {
        code: error.code,
        message: redactSensitiveErrorText(error.message),
        details: redactSensitiveErrorText(error.details),
        hint: redactSensitiveErrorText(error.hint),
      });

      return NextResponse.json(
        { error: "Unable to save your enquiry right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Your enquiry has been saved successfully." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error while saving your enquiry." },
      { status: 500 }
    );
  }
}
