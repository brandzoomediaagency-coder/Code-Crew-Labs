import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { lastChanged, publicPaths } from "@/lib/routes";
import { homeIn } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string) => site.url + (path === "/" ? "" : path);
  const languages = Object.fromEntries(Object.entries(homeIn).map(([lang, path]) => [lang, at(path)]));
  return publicPaths.map((path) => ({ url: at(path), lastModified: lastChanged(path), ...(path === "/" || path === "/hi" ? { alternates: { languages } } : {}) }));
}
