import { delhiPages } from "@/content/delhi-pages";
import { policyNav } from "@/content/pages";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { servicePages } from "@/content/service-pages";
import { tradePages, tradePath } from "@/content/trade-pages";

/** Every page a visitor or a search engine should find. */
export const publicPaths: readonly string[] = [
  "/",
  "/hi",
  "/work",
  ...projects.map((p) => `/work/${p.slug}`),
  ...products.map((p) => `/products/${p.slug}`),
  ...servicePages.map((s) => `/services/${s.slug}`),
  ...tradePages.map((t) => tradePath(t.slug)),
  ...delhiPages.map((d) => `/${d.slug}`),
  "/about",
  "/contact",
  ...policyNav.map(([path]) => path),
];

/** The day a page's text last changed, for the sitemap. Add a page here when its text changes, and never use the build date. */
const changed: Record<string, string> = {
  // The four policies kept their text in the redesign. This is the date they show.
  ...Object.fromEntries(policyNav.map(([path]) => [path, "2026-12-27"])),
};

/** On this day the redesign went live, with new text on every other page. */
export const lastChanged = (path: string): string => changed[path] ?? "2027-01-01";
