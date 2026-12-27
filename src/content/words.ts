/** Everything the homepage says, in one object. A second language is one more object of the same shape. */
import { exampleWork, founderText, work } from "./elements";
import { faqs, type Faq } from "./faqs";
import { home } from "./home";
import type { Trade } from "./market";
import { footerNav, type NavGroup } from "./nav";
import { policyNav } from "./pages";
import { apps, crms, dash, flow, previewWords, sentNote, sites, tool, wides } from "./previews";
import { steps, type Step } from "./process";
import { mainServices, service, type Service } from "./services";
import { site } from "./site";
import { spokenEn, type Loose, type Spoken } from "./spoken";
import { stages, type Stage } from "./stages";

const previewsEn = { sentNote, sites, wides, apps, crms, tool, dash, flow, ui: previewWords };
export type PreviewWords = Loose<Omit<typeof previewsEn, "apps" | "crms" | "sites" | "tool" | "dash" | "flow">> & {
  apps: typeof apps; crms: typeof crms; sites: Loose<typeof sites>;
  /** The numbers and the order of the rows may differ, so these are lists of any length. */
  tool: Loose<Omit<typeof tool, "rows" | "sums" | "menu">> & { sums: Pairs; menu: readonly string[]; rows: readonly (readonly [who: string, what: string, state: string, paid: boolean])[] };
  dash: Loose<Omit<typeof dash, "sums" | "days" | "stock">> & { sums: Pairs; stock: Pairs; days: readonly (readonly [day: string, thousands: number])[] };
  flow: Loose<Omit<typeof flow, "steps">> & { steps: readonly (readonly [when: string, what: string, auto: boolean])[] };
};
type Pairs = readonly (readonly [string, string])[];

export const en = {
  spoken: spokenEn,
  home,
  work: { link: work.link, shops: exampleWork as readonly { trade: Trade; need: string; href: string }[] },
  services: mainServices.map(service),
  stages: mainServices.map((id) => stages.find((s) => s.id === id)!),
  founder: { ...founderText, udyam: "Registered micro enterprise (Udyam)", place: site.location as string, keys: ["Code", "Domain", "Accounts"] },
  steps,
  fromYou: "From you",
  faqs,
  previews: previewsEn as PreviewWords,
  footer: { groups: footerNav, policies: policyNav as readonly (readonly [string, string])[], place: site.location as string, udyam: "Registered micro enterprise (Udyam), Government of India", note: "" },
};

export type Words = {
  spoken: Spoken;
  home: Loose<typeof home>;
  work: { link: string; shops: readonly { trade: Trade; need: string; href: string }[] };
  services: readonly Service[];
  stages: readonly Stage[];
  founder: Loose<typeof founderText> & { udyam: string; place: string; keys: readonly string[] };
  steps: readonly Step[];
  fromYou: string;
  faqs: readonly Faq[];
  previews: PreviewWords;
  footer: { groups: readonly NavGroup[]; policies: readonly (readonly [string, string])[]; place: string; udyam: string; note: string };
};
