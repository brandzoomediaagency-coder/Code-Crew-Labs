import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { publicPaths } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: site.url + (path === "/" ? "" : path) }));
}
