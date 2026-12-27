import type { Metadata } from "next";
import type { Faq } from "@/content/faqs";
import { summary } from "@/content/for-ai";
import { site } from "@/content/site";

type Page = { path: string; title: string; description: string; /** A name in `/share/`, or the address of a picture. */ share: string; index?: boolean; lang?: "en_IN" | "hi_IN" };

/** The homepage in both languages, for search engines. */
export const homeIn = { "en-IN": "/", hi: "/hi", "x-default": "/" } as const;

/** One place for titles, addresses and share pictures, so no page can forget one. */
export function pageMeta({ path, title, description, share, index = true, lang = "en_IN" }: Page): Metadata {
  const home = path === "/" || path === "/hi";
  const image = { url: share.startsWith("/") ? share : `/share/${share}.png`, width: 1200, height: 630, alt: home ? title : `Code Crew Labs. ${title}` };
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(home ? { languages: homeIn } : {}) },
    openGraph: { type: "website", siteName: site.name, locale: lang, url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

const id = `${site.url}/#studio`;

export const studioData = {
  "@context": "https://schema.org",
  // Both names on purpose: some AI tools look only for "LocalBusiness".
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": id,
  name: site.name,
  description: summary,
  url: site.url,
  logo: `${site.url}/brand/ccl-logo.svg`,
  image: `${site.url}/share/home.png`,
  foundingDate: "2025-08-01",
  identifier: { "@type": "PropertyValue", name: "Udyam registration number", value: site.udyam },
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  areaServed: { "@type": "Country", name: "India" },
  ...(site.phone ? { telephone: `+${site.phone}` } : {}),
  ...(site.email ? { email: site.email } : {}),
};

export const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-IN",
  publisher: { "@id": id },
};

/** The questions shown on a homepage. */
export const faqDataFrom = (items: readonly Faq[], lang = "en-IN") => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: lang,
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceData = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: site.url + path,
  areaServed: { "@type": "Country", name: "India" },
  provider: { "@type": "ProfessionalService", "@id": id, name: site.name, url: site.url },
});

export const workData = (name: string, description: string, path: string, about: string) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name,
  description,
  about,
  url: site.url + path,
  creator: { "@type": "ProfessionalService", "@id": id, name: site.name, url: site.url },
});

export type Crumb = readonly [path: string, name: string];

export const crumbData = (crumbs: readonly Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(([path, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
});
