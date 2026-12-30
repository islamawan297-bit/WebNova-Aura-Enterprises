import { createClient as createAnonClient } from "@supabase/supabase-js";
import { cacheTag } from "next/cache";
import {
  AGENCY_NAME,
  DEMO_CONTACT,
} from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type {
  FaqItem,
  PageContentRecord,
  PortfolioMockupVariant,
  PortfolioProject,
  SeoSettingRecord,
  ServiceIconKey,
  ServiceItem,
  SiteSettings,
} from "@/types";

function getPublicClient() {
  if (!isSupabaseConfigured()) return null;
  return createAnonClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: AGENCY_NAME,
  tagline: "Transforming Ideas Into Powerful Digital Experiences.",
  contactEmail: DEMO_CONTACT.email,
  contactPhone: DEMO_CONTACT.phone,
  contactLocation: DEMO_CONTACT.location,
  socialLinks: {},
};

export async function getPublicSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("public-site-settings");
  const client = getPublicClient();
  if (!client) return DEFAULT_SETTINGS;

  const { data, error } = await client
    .from("site_settings")
    .select(
      "id, site_name, tagline, contact_email, contact_phone, contact_location, social_links"
    )
    .eq("site_key", "primary")
    .maybeSingle();

  if (error) {
    console.error("Failed to load public site settings from Supabase.", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    return DEFAULT_SETTINGS;
  }
  if (!data) return DEFAULT_SETTINGS;

  return {
    id: data.id,
    siteName: data.site_name,
    tagline: data.tagline,
    contactEmail: data.contact_email,
    contactPhone: data.contact_phone,
    contactLocation: data.contact_location,
    socialLinks: (data.social_links ?? {}) as SiteSettings["socialLinks"],
  };
}

export async function getPublicPageContent(
  slug: string
): Promise<PageContentRecord | null> {
  "use cache";
  cacheTag(`public-page-content-${slug}`);
  const client = getPublicClient();
  if (!client) return null;

  const { data, error } = await client
    .from("page_content")
    .select("id, page_slug, hero_eyebrow, hero_title, hero_subtitle, is_published")
    .eq("page_slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("Failed to load public page content from Supabase.", {
      pageSlug: slug,
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    throw new Error("Unable to load public page content.");
  }

  if (!data) return null;

  return {
    id: data.id,
    pageSlug: data.page_slug,
    heroEyebrow: data.hero_eyebrow,
    heroTitle: data.hero_title,
    heroSubtitle: data.hero_subtitle,
    isPublished: data.is_published,
  };
}

export async function getPublicServices(): Promise<ServiceItem[]> {
  "use cache";
  cacheTag("public-services");
  const client = getPublicClient();
  if (!client) {
    throw new Error("Supabase is not configured for public services.");
  }

  const { data, error } = await client
    .from("services")
    .select(
      "id, slug, title, short_description, description, icon_key, deliverables, cta_label, cta_href, sort_order, is_published"
    )
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Failed to load public services from Supabase.", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    throw new Error("Unable to load public services.");
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortDescription: row.short_description,
    description: row.description,
    icon: row.icon_key as ServiceIconKey,
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    ctaLabel: row.cta_label,
    ctaHref: row.cta_href,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  }));
}

export async function getPublicPortfolioProjects(): Promise<PortfolioProject[]> {
  "use cache";
  cacheTag("public-portfolio");
  const client = getPublicClient();
  if (!client) {
    throw new Error("Supabase is not configured for public portfolio projects.");
  }

  const { data, error } = await client
    .from("portfolio_projects")
    .select(
      "id, slug, title, category, badge_label, summary, highlights, tech_stack, mockup_variant, sort_order, is_published"
    )
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Failed to load public portfolio projects from Supabase.", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    throw new Error("Unable to load public portfolio projects.");
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    badge: row.badge_label,
    summary: row.summary,
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    variant: row.mockup_variant as PortfolioMockupVariant,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
  }));
}

export async function getPublicFaqs(): Promise<FaqItem[]> {
  "use cache";
  cacheTag("public-faqs");
  const client = getPublicClient();
  if (!client) {
    throw new Error("Supabase is not configured for public FAQs.");
  }

  const { data, error } = await client
    .from("faqs")
    .select("id, question, answer, sort_order, is_published")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Failed to load public FAQs from Supabase.", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    throw new Error("Unable to load public FAQs.");
  }

  const seen = new Set<string>();
  return data.flatMap((row) => {
    const pair = JSON.stringify([row.question, row.answer]);
    if (seen.has(pair)) return [];
    seen.add(pair);
    return [{
      id: row.id,
      question: row.question,
      answer: row.answer,
      sortOrder: row.sort_order,
      isPublished: row.is_published,
    }];
  });
}

export async function getPublicSeoSetting(
  slug: string
): Promise<SeoSettingRecord | null> {
  "use cache";
  cacheTag(`public-seo-${slug}`);
  const client = getPublicClient();
  if (!client) return null;

  const { data, error } = await client
    .from("seo_settings")
    .select(
      "id, page_slug, meta_title, meta_description, og_title, og_description, no_index"
    )
    .eq("page_slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Failed to load public SEO settings from Supabase.", {
      pageSlug: slug,
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    return null;
  }
  if (!data) return null;

  return {
    id: data.id,
    pageSlug: data.page_slug,
    metaTitle: data.meta_title,
    metaDescription: data.meta_description,
    ogTitle: data.og_title ?? data.meta_title,
    ogDescription: data.og_description ?? data.meta_description,
    noIndex: data.no_index,
  };
}
