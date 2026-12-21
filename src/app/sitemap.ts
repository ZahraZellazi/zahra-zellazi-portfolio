import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_INFO.seo.siteUrl) {
    return [];
  }
  return [
    {
      url: SITE_INFO.seo.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
