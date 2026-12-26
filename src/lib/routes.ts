import { delhiPages } from "@/content/delhi-pages";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { servicePages } from "@/content/service-pages";

/** Every page a visitor or a search engine should find. */
export const publicPaths: readonly string[] = [
  "/",
  "/work",
  ...projects.map((p) => `/work/${p.slug}`),
  ...products.map((p) => `/products/${p.slug}`),
  ...servicePages.map((s) => `/services/${s.slug}`),
  ...delhiPages.map((d) => `/${d.slug}`),
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];
