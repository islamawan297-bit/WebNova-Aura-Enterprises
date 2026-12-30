import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { AGENCY_NAME, DEMO_CONTACT } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/auth";
import { createClient } from "@/lib/supabase/server";
import type {
  EnquiryRecord,
  EnquiryStatus,
  FaqItem,
  PageContentRecord,
  PortfolioMockupVariant,
  PortfolioProject,
  SeoSettingRecord,
  ServiceIconKey,
  ServiceItem,
  SiteSettings,
} from "@/types";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  description: `Admin management dashboard for ${AGENCY_NAME}.`,
  robots: { index: false, follow: false },
};

function redactQueryErrorText(value: string | null): string | null {
  if (!value) return null;

  return value
    .replace(
      /\b(password|passwd|passphrase|api[_-]?key|service[_-]?role[_-]?key|supabase[_-]?key|anon[_-]?key|access[_-]?token|refresh[_-]?token|token|authorization|secret)(\s*[:=]\s*)(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi,
      "$1$2[REDACTED]"
    )
    .replace(
      /\bBearer\s+(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi,
      "Bearer [REDACTED]"
    )
    .replace(
      /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,
      "[REDACTED_JWT]"
    );
}

async function AdminDashboardLoader() {
  await connection();

  const session = await requireAdmin();
  const supabase = await createClient();

  const [
    settingsRes,
    pagesRes,
    servicesRes,
    portfolioRes,
    faqsRes,
    enquiriesRes,
    seoRes,
  ] = await Promise.all([
    supabase
      .from("site_settings")
      .select(
        "id, site_name, tagline, contact_email, contact_phone, contact_location, social_links"
      )
      .eq("site_key", "primary")
      .single(),
    supabase
      .from("page_content")
      .select("id, page_slug, hero_eyebrow, hero_title, hero_subtitle, is_published")
      .order("page_slug", { ascending: true }),
    supabase
      .from("services")
      .select(
        "id, slug, title, short_description, description, icon_key, deliverables, cta_label, cta_href, sort_order, is_published"
      )
      .order("sort_order", { ascending: true }),
    supabase
      .from("portfolio_projects")
      .select(
        "id, slug, title, category, badge_label, summary, highlights, tech_stack, mockup_variant, sort_order, is_published"
      )
      .order("sort_order", { ascending: true }),
    supabase
      .from("faqs")
      .select("id, question, answer, sort_order, is_published")
      .order("sort_order", { ascending: true }),
    supabase
      .from("enquiries")
      .select(
        "id, full_name, email, project_type, message, status, admin_notes, created_at"
      )
      .order("created_at", { ascending: false }),
    supabase
      .from("seo_settings")
      .select(
        "id, page_slug, meta_title, meta_description, og_title, og_description, no_index"
      )
      .order("page_slug", { ascending: true }),
  ]);

  const queryErrors = [
    {
      table: "site_settings",
      error:
        settingsRes.error?.code === "PGRST116" ? null : settingsRes.error,
    },
    { table: "page_content", error: pagesRes.error },
    { table: "services", error: servicesRes.error },
    { table: "portfolio_projects", error: portfolioRes.error },
    { table: "faqs", error: faqsRes.error },
    { table: "enquiries", error: enquiriesRes.error },
    { table: "seo_settings", error: seoRes.error },
  ].flatMap(({ table, error }) =>
    error
      ? [
          {
            table,
            code: error.code,
            message: redactQueryErrorText(error.message),
            details: redactQueryErrorText(error.details),
            hint: redactQueryErrorText(error.hint),
          },
        ]
      : []
  );

  if (queryErrors.length > 0) {
    console.error("Admin dashboard data queries failed", queryErrors);
    throw new Error("Unable to load admin dashboard data.");
  }

  const initialSiteSettings: SiteSettings = settingsRes.data
    ? {
        id: settingsRes.data.id,
        siteName: settingsRes.data.site_name,
        tagline: settingsRes.data.tagline,
        contactEmail: settingsRes.data.contact_email,
        contactPhone: settingsRes.data.contact_phone,
        contactLocation: settingsRes.data.contact_location,
        socialLinks: (settingsRes.data.social_links ??
          {}) as SiteSettings["socialLinks"],
      }
    : {
        siteName: AGENCY_NAME,
        tagline: "Transforming Ideas Into Powerful Digital Experiences.",
        contactEmail: DEMO_CONTACT.email,
        contactPhone: DEMO_CONTACT.phone,
        contactLocation: DEMO_CONTACT.location,
        socialLinks: {},
      };

  const initialPages: PageContentRecord[] = (pagesRes.data ?? []).map((p) => ({
    id: p.id,
    pageSlug: p.page_slug,
    heroEyebrow: p.hero_eyebrow,
    heroTitle: p.hero_title,
    heroSubtitle: p.hero_subtitle,
    isPublished: p.is_published,
  }));

  const initialServices: ServiceItem[] = (servicesRes.data ?? []).map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
    shortDescription: s.short_description,
    description: s.description,
    icon: s.icon_key as ServiceIconKey,
    deliverables: Array.isArray(s.deliverables) ? s.deliverables : [],
    ctaLabel: s.cta_label,
    ctaHref: s.cta_href,
    sortOrder: s.sort_order,
    isPublished: s.is_published,
  }));

  const initialPortfolio: PortfolioProject[] = (portfolioRes.data ?? []).map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    badge: p.badge_label,
    summary: p.summary,
    highlights: Array.isArray(p.highlights) ? p.highlights : [],
    techStack: Array.isArray(p.tech_stack) ? p.tech_stack : [],
    variant: p.mockup_variant as PortfolioMockupVariant,
    sortOrder: p.sort_order,
    isPublished: p.is_published,
  }));

  const initialFaqs: FaqItem[] = (faqsRes.data ?? []).map((f) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
    sortOrder: f.sort_order,
    isPublished: f.is_published,
  }));

  const initialEnquiries: EnquiryRecord[] = (enquiriesRes.data ?? []).map(
    (e) => ({
      id: e.id,
      fullName: e.full_name,
      email: e.email,
      projectType: e.project_type,
      message: e.message,
      status: e.status as EnquiryStatus,
      adminNotes: e.admin_notes,
      createdAt: e.created_at,
    })
  );

  const initialSeo: SeoSettingRecord[] = (seoRes.data ?? []).map((s) => ({
    id: s.id,
    pageSlug: s.page_slug,
    metaTitle: s.meta_title,
    metaDescription: s.meta_description,
    ogTitle: s.og_title ?? "",
    ogDescription: s.og_description ?? "",
    noIndex: s.no_index,
  }));

  return (
    <AdminDashboardClient
      profile={session.profile}
      initialSiteSettings={initialSiteSettings}
      initialPages={initialPages}
      initialServices={initialServices}
      initialPortfolio={initialPortfolio}
      initialFaqs={initialFaqs}
      initialEnquiries={initialEnquiries}
      initialSeo={initialSeo}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#A1A1AA] sm:px-6 lg:px-8">
          Loading owner dashboard...
        </div>
      }
    >
      <AdminDashboardLoader />
    </Suspense>
  );
}
