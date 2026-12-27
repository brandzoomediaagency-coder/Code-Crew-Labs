/** The five trades a visitor can pick, and everything their example website, app and CRM show. All samples. */
export const trades = ["restaurant", "clinic", "coaching", "property", "shop"] as const;
export type Trade = (typeof trades)[number];
export const views = ["website", "app", "crm"] as const;
export type View = (typeof views)[number];

export const viewName: Record<View, string> = { website: "Website", app: "App", crm: "CRM" };

/** `example` is the sample name on the board before anyone types. */
export const tradeInfo: Record<Trade, { name: string; example: string; accent: string; on: string }> = {
  restaurant: { name: "Restaurant", example: "Sharma Rasoi", accent: "#a63c24", on: "#fff" },
  clinic: { name: "Clinic", example: "Mehta Clinic", accent: "#00707b", on: "#fff" },
  coaching: { name: "Coaching centre", example: "Gyan Coaching", accent: "#2f5d46", on: "#fff" },
  property: { name: "Property office", example: "Verma Homes", accent: "#d3a066", on: "#0b1b2a" },
  shop: { name: "Shop", example: "Gupta Store", accent: "#ffb31a", on: "#0b1b2a" },
};

export const NAME_MAX = 28;

const split = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter("hi", { granularity: "grapheme" }) : undefined;
/** The letters as a reader counts them: "गुड्डू" is two, not six, because its vowel marks belong to the letters. */
export const lettersOf = (name: string): string[] => (split ? Array.from(split.segment(name), (s) => s.segment) : Array.from(name));

export const copy = {
  h1: ["Your shop has a signboard.", "Now put one online."],
  lead: "We build websites, online stores, Android apps and CRMs. Type your name and see yours.",
  label: "Your shop or business name",
  pick: "What kind of business?",
  send: "Send this to us on WhatsApp",
  save: "Save my board",
  note: "The message we will get",
} as const;
