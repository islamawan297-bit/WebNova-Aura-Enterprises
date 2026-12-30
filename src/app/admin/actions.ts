"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import type {
  EnquiryStatus,
  PortfolioMockupVariant,
  ServiceIconKey,
} from "@/types";

export type ActionResult = {
  ok: boolean;
  message: string;
};

function revalidateAll() {
  revalidatePath("/", "layout");
  revalidatePath("/about");
  revalidatePath("/services");
  revalidatePath("/portfolio");
  revalidatePath("/process");
  revalidatePath("/contact");
  revalidatePath("/admin");
  revalidatePath("/admin/settings");
}

function revalidateServices() {
  updateTag("public-services");
  revalidateAll();
}

function revalidatePortfolio() {
  updateTag("public-portfolio");
  revalidateAll();
}

function revalidateFaqs() {
  updateTag("public-faqs");
  revalidateAll();
}

export async function loginAction(formData: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      message:
        "Supabase environment variables are not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
    };
  }

  const email = formData.email.trim();
  const password = formData.password;

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { ok: false, message: "Invalid email or password." };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, is_active")
    .eq("id", data.user.id)
    .single();

  if (
    profileError ||
    !profile ||
    profile.role !== "admin" ||
    !profile.is_active
  ) {
    console.warn("Admin login profile authorization check failed", {
      profileQueryFailed: Boolean(profileError),
      profileQueryErrorCode: profileError?.code ?? null,
      profileFound: Boolean(profile),
      roleIsAdmin: profile?.role === "admin",
      profileIsActive: profile?.is_active === true,
    });
    await supabase.auth.signOut();
    return {
      ok: false,
      message: "Access denied. This account does not have active admin privileges.",
    };
  }

  revalidateAll();
  return { ok: true, message: "Signed in successfully." };
}

export async function logoutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function changePasswordAction(payload: {
  newPassword: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  await requireAdmin();

  const { newPassword, confirmPassword } = payload;
  if (!newPassword || newPassword.length < 8) {
    return {
      ok: false,
      message: "New password must be at least 8 characters long.",
    };
  }
  if (newPassword !== confirmPassword) {
    return { ok: false, message: "Passwords do not match." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: newPassword });

  if (error) {
    return { ok: false, message: error.message || "Failed to update password." };
  }

  return { ok: true, message: "Password updated successfully." };
}

export async function saveSiteSettingsAction(payload: {
  siteName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  contactLocation: string;
  github: string;
  linkedin: string;
  x: string;
}): Promise<ActionResult> {
  const session = await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase.from("site_settings").upsert(
    {
      site_key: "primary",
      site_name: payload.siteName.trim(),
      tagline: payload.tagline.trim(),
      contact_email: payload.contactEmail.trim(),
      contact_phone: payload.contactPhone.trim(),
      contact_location: payload.contactLocation.trim(),
      social_links: {
        github: payload.github.trim(),
        linkedin: payload.linkedin.trim(),
        x: payload.x.trim(),
      },
      updated_by: session.user.id,
    },
    { onConflict: "site_key" }
  );

  if (error) {
    return { ok: false, message: error.message };
  }

  updateTag("public-site-settings");
  revalidateAll();
  return { ok: true, message: "Website settings saved." };
}

export async function savePageContentAction(payload: {
  pageSlug: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  isPublished: boolean;
}): Promise<ActionResult> {
  const session = await requireAdmin();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("page_content")
    .update({
      hero_eyebrow: payload.heroEyebrow.trim(),
      hero_title: payload.heroTitle.trim(),
      hero_subtitle: payload.heroSubtitle.trim(),
      is_published: payload.isPublished,
      updated_by: session.user.id,
    })
    .eq("page_slug", payload.pageSlug)
    .select("id, page_slug")
    .maybeSingle();

  if (error) {
    return { ok: false, message: error.message };
  }
  if (!data) {
    return {
      ok: false,
      message: "No page content record was updated for this page.",
    };
  }

  updateTag(`public-page-content-${payload.pageSlug}`);
  revalidateAll();
  return { ok: true, message: "Page content updated." };
}

export async function upsertServiceAction(payload: {
  id?: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  iconKey: ServiceIconKey;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  const session = await requireAdmin();
  const supabase = await createClient();

  const row = {
    slug: payload.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
    title: payload.title.trim(),
    short_description: payload.shortDescription.trim(),
    description: payload.description.trim(),
    icon_key: payload.iconKey,
    deliverables: payload.deliverables.filter((d) => d.trim().length > 0),
    cta_label: payload.ctaLabel.trim() || "Request Quote",
    cta_href: payload.ctaHref.trim() || "/contact",
    sort_order: payload.sortOrder,
    is_published: payload.isPublished,
    created_by: session.user.id,
  };

  const { error } = payload.id
    ? await supabase.from("services").update(row).eq("id", payload.id)
    : await supabase.from("services").insert(row);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidateServices();
  return {
    ok: true,
    message: payload.id ? "Service updated." : "Service created.",
  };
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidateServices();
  return { ok: true, message: "Service deleted." };
}

export async function toggleServiceVisibilityAction(
  id: string,
  isPublished: boolean
): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("services")
    .update({ is_published: isPublished })
    .eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidateServices();
  return { ok: true, message: "Service visibility updated." };
}

export async function reorderItemAction(
  table: "services" | "portfolio_projects" | "faqs",
  items: { id: string; sortOrder: number }[]
): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();

  for (const item of items) {
    const { error } = await supabase
      .from(table)
      .update({ sort_order: item.sortOrder })
      .eq("id", item.id);
    if (error) return { ok: false, message: error.message };
  }

  if (table === "services") {
    revalidateServices();
  } else if (table === "portfolio_projects") {
    revalidatePortfolio();
  } else if (table === "faqs") {
    revalidateFaqs();
  } else {
    revalidateAll();
  }
  return { ok: true, message: "Order updated." };
}

export async function upsertPortfolioAction(payload: {
  id?: string;
  slug: string;
  title: string;
  category: string;
  badgeLabel: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  mockupVariant: PortfolioMockupVariant;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  const session = await requireAdmin();
  const supabase = await createClient();

  const row = {
    slug: payload.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
    title: payload.title.trim(),
    category: payload.category.trim(),
    badge_label:
      payload.badgeLabel.trim() || "Demo Concept — Not a Client Project",
    summary: payload.summary.trim(),
    highlights: payload.highlights.filter((h) => h.trim().length > 0),
    tech_stack: payload.techStack.filter((t) => t.trim().length > 0),
    mockup_variant: payload.mockupVariant,
    sort_order: payload.sortOrder,
    is_published: payload.isPublished,
    created_by: session.user.id,
  };

  const { error } = payload.id
    ? await supabase.from("portfolio_projects").update(row).eq("id", payload.id)
    : await supabase.from("portfolio_projects").insert(row);

  if (error) return { ok: false, message: error.message };
  revalidatePortfolio();
  return {
    ok: true,
    message: payload.id
      ? "Portfolio project updated."
      : "Portfolio project created.",
  };
}

export async function deletePortfolioAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("portfolio_projects")
    .delete()
    .eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidatePortfolio();
  return { ok: true, message: "Portfolio project deleted." };
}

export async function togglePortfolioVisibilityAction(
  id: string,
  isPublished: boolean
): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("portfolio_projects")
    .update({ is_published: isPublished })
    .eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidatePortfolio();
  return { ok: true, message: "Portfolio visibility updated." };
}

export async function upsertFaqAction(payload: {
  id?: string;
  question: string;
  answer: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionResult> {
  const session = await requireAdmin();
  const supabase = await createClient();

  const row = {
    question: payload.question.trim(),
    answer: payload.answer.trim(),
    sort_order: payload.sortOrder,
    is_published: payload.isPublished,
    created_by: session.user.id,
  };

  const { error } = payload.id
    ? await supabase.from("faqs").update(row).eq("id", payload.id)
    : await supabase.from("faqs").insert(row);

  if (error) return { ok: false, message: error.message };
  revalidateFaqs();
  return {
    ok: true,
    message: payload.id ? "FAQ updated." : "FAQ created.",
  };
}

export async function deleteFaqAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidateFaqs();
  return { ok: true, message: "FAQ deleted." };
}

export async function toggleFaqVisibilityAction(
  id: string,
  isPublished: boolean
): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("faqs")
    .update({ is_published: isPublished })
    .eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidateFaqs();
  return { ok: true, message: "FAQ visibility updated." };
}

export async function updateEnquiryStatusAction(payload: {
  id: string;
  status: EnquiryStatus;
  adminNotes: string;
}): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("enquiries")
    .update({
      status: payload.status,
      admin_notes: payload.adminNotes.trim() || null,
    })
    .eq("id", payload.id);
  if (error) return { ok: false, message: error.message };
  revalidateAll();
  return { ok: true, message: "Enquiry updated." };
}

export async function deleteEnquiryAction(id: string): Promise<ActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) return { ok: false, message: error.message };
  revalidateAll();
  return { ok: true, message: "Enquiry deleted." };
}

export async function saveSeoSettingAction(payload: {
  pageSlug: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  noIndex: boolean;
}): Promise<ActionResult> {
  const session = await requireAdmin();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("seo_settings")
    .update({
      meta_title: payload.metaTitle.trim(),
      meta_description: payload.metaDescription.trim(),
      og_title: payload.ogTitle.trim() || null,
      og_description: payload.ogDescription.trim() || null,
      no_index: payload.noIndex,
      updated_by: session.user.id,
    })
    .eq("page_slug", payload.pageSlug)
    .select("id, page_slug")
    .maybeSingle();

  if (error) return { ok: false, message: error.message };
  if (!data) {
    return {
      ok: false,
      message: "No SEO settings record was updated for this page.",
    };
  }

  updateTag(`public-seo-${payload.pageSlug}`);
  revalidateAll();
  return { ok: true, message: "SEO settings updated." };
}
