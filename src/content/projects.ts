/**
 * Client work. Nothing here appears on the website until `published` is true,
 * and that happens only after the client has agreed in writing.
 * Before publishing: add screens, and check docs/portfolio.md for claims to keep out of the pictures.
 */
export type Project = {
  slug: string;
  name: string;
  kind: string;
  published: boolean;
  url: string;
  problem: string;
  built: readonly string[];
  tech: string;
  screens: readonly { src: string; alt: string; width: number; height: number }[];
};

const all: readonly Project[] = [
  {
    slug: "ark-solar-and-electricals", name: "ARK Solar and Electricals", kind: "Solar installer", published: false, url: "https://arksolarandelectricals.com", problem: "",
    built: ["Pages for rooftop, off-grid and hybrid systems", "Subsidy information by state", "WhatsApp and call bar on phones"], tech: "", screens: [],
  },
  {
    slug: "pushkar-dubey-films", name: "Pushkar Dubey Films", kind: "Wedding films", published: false, url: "https://www.pushkardubeyfilms.in", problem: "",
    built: ["A photography-led website for wedding films"], tech: "Next.js", screens: [],
  },
  {
    slug: "athena-legal-solution", name: "Athena Legal Solution LLP", kind: "Law firm", published: false, url: "https://athenalegalsolutionllp.in", problem: "",
    built: ["Practice area pages", "Consultation form", "Blog"], tech: "Next.js", screens: [],
  },
  {
    slug: "zyvoxgaming", name: "ZyvoxGaming", kind: "Affiliate store", published: false, url: "https://zyvoxgamer.shop", problem: "",
    built: ["Product pages with search", "Buying guides", "Clear affiliate disclosure"], tech: "", screens: [],
  },
  {
    slug: "patliputra-super-smash", name: "Patliputra Super Smash", kind: "Cricket league", published: false, url: "https://patliputra-super-smash-websitenew.vercel.app", problem: "",
    built: ["League and trials information", "Registration"], tech: "", screens: [],
  },
  {
    slug: "venix-sports", name: "Venix Sports", kind: "Sportswear maker", published: false, url: "https://venix-sports-webwiteapp.vercel.app", problem: "",
    built: ["Bulk quote calculator", "Enquiry form"], tech: "", screens: [],
  },
];

export const projects = all.filter((p) => p.published);
