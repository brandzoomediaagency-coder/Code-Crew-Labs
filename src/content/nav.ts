import { delhiPages } from "./delhi-pages";
import { products } from "./products";
import { servicePages } from "./service-pages";
import { tradePages, tradePath } from "./trade-pages";

export const mainNav = [
  ["/#services", "What we build"],
  ["/work", "Our work"],
  ["/#process", "How it works"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export const footerNav = [
  { title: "What we build", links: servicePages.map((s) => [`/services/${s.slug}`, s.name] as const) },
  { title: "Websites for", links: tradePages.map((t) => [tradePath(t.slug), t.name] as const) },
  { title: "Our work", links: [["/work", "All work"] as const, ...products.map((p) => [`/products/${p.slug}`, p.name] as const)] },
  { title: "Code Crew Labs", links: [["/about", "About"], ["/contact", "Contact"], ...delhiPages.map((d) => [`/${d.slug}`, d.name] as const)] as (readonly [string, string])[] },
];
