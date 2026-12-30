import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();

  return [
    { url: origin, changeFrequency: "weekly", priority: 1 },
    { url: `${origin}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${origin}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${origin}/portfolio`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${origin}/process`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${origin}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
