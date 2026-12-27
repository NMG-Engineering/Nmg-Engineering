import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/design-tokens/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
