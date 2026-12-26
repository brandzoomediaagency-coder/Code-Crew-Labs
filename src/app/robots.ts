import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
      // Search engines and AI answers may use the pages. The owner has not decided about training AI models, so nothing is said about it.
      other: { "Content-Signal": "search=yes, ai-input=yes" },
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
