/** Everything the homepage says, in one object. A second language is one more object of the same shape. */
import { exampleWork, founderText, work } from "./elements";
import { faqs, type Faq } from "./faqs";
import { home } from "./home";
import type { Trade } from "./market";
import { footerNav, type NavGroup } from "./nav";
import { policyNav } from "./pages";
import { apps, crms, previewWords, sentNote, sites, wides } from "./previews";
import { steps, type Step } from "./process";
import { services } from "./services";
import { site } from "./site";
import { spokenEn, type Loose, type Spoken } from "./spoken";
import { stages, type Stage } from "./stages";

const previewsEn = { sentNote, sites, wides, apps, crms, ui: previewWords };
export type PreviewWords = Loose<Omit<typeof previewsEn, "apps" | "crms" | "sites">> & { apps: typeof apps; crms: typeof crms; sites: Loose<typeof sites> };

export const en = {
  spoken: spokenEn,
  home,
  work: { link: work.link, shops: exampleWork as readonly { trade: Trade; need: string; href: string }[] },
  services: services.map(({ id, name, line, get }) => ({ id: id as string, name, line, get })),
  stages,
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
  services: readonly { id: string; name: string; line: string; get: readonly string[] }[];
  stages: readonly Stage[];
  founder: Loose<typeof founderText> & { udyam: string; place: string; keys: readonly string[] };
  steps: readonly Step[];
  fromYou: string;
  faqs: readonly Faq[];
  previews: PreviewWords;
  footer: { groups: readonly NavGroup[]; policies: readonly (readonly [string, string])[]; place: string; udyam: string; note: string };
};
