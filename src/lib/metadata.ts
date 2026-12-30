import type { Metadata } from "next";
import { getPublicSeoSetting } from "@/lib/supabase/public-data";

export async function getPageMetadata(
  slug: string,
  fallback: Metadata
): Promise<Metadata> {
  const seo = await getPublicSeoSetting(slug);
  if (!seo) return fallback;

  return {
    ...fallback,
    title: { absolute: seo.metaTitle },
    description: seo.metaDescription,
    openGraph: {
      ...fallback.openGraph,
      title: seo.ogTitle,
      description: seo.ogDescription,
    },
    ...(seo.noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
