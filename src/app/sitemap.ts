import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_CONFIG.seo.siteUrl) {
    return [];
  }
  return [
    {
      url: SITE_CONFIG.seo.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
