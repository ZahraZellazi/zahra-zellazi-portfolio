import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(SITE_INFO.seo.siteUrl
      ? { sitemap: `${SITE_INFO.seo.siteUrl}/sitemap.xml` }
      : {}),
  };
}
