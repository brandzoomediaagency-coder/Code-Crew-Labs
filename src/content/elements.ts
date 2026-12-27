import { menuFrom, service, services } from "./services";

/** Words on the shared elements of the redesign: header, bars, cards, footer and the closed shop. */
export const head = {
  services: {
    label: "Services",
    items: menuFrom(services),
    more: { text: "Want to sell online?", link: "See online stores", href: service("store").href },
    ask: { text: "Not sure which one you need?", link: "Tell us the problem on WhatsApp", message: "Hello, I am not sure what I need. This is the problem in my work: " },
  },
  links: [["/work", "Our work"], ["/#process", "How it works"], ["/about", "About"]],
  contact: ["/contact", "Contact"],
  main: "Main",
  /** Only on the homepage, the one page that exists in both languages. */
  language: { label: "हिन्दी", href: "/hi", lang: "hi" },
  quote: "Get a quote",
  menu: "Menu",
  close: "Close",
} as const;

export const bar = { whatsapp: "WhatsApp", call: "Call us" } as const;

export const work = {
  /** Used while no client has given written permission. */
  examples: "Examples we built to show you",
  need: "What it needed",
  link: "Open the example",
} as const;

/** The example shops shown until real client sites may be named. */
export const exampleWork = [
  { trade: "coaching", need: "A batch table parents can read, and demo class requests", href: "/websites-for/coaching-centres" },
  { trade: "clinic", need: "Sitting hours that are always right, and visit requests without phone calls", href: "/websites-for/clinics" },
  { trade: "restaurant", need: "A menu that opens on any phone, and table requests on WhatsApp", href: "/websites-for/restaurants" },
  { trade: "property", need: "The real carpet area, a floor plan, and visits asked for in one message", href: "/websites-for/property-dealers" },
] as const;

/** Owner's details. Empty until the owner sends them, and then the card shows a marked space. Never guess these. */
export const founder = { name: "", line: "", photo: "" } as const;
export const founderText = {
  own: "You own the code, the domain and the accounts.",
  missingPhoto: "Photo of the founder goes here",
  missingName: "Founder's name goes here",
  missingLine: "One line about them goes here",
  talk: "Message us directly",
} as const;

export const builder = { title: "Your message to Code Crew Labs", send: "Send on WhatsApp", questions: ["What do you need?", "How big is it?", "How soon?"] } as const;

export const evening = { board: "Your shop here" } as const;

export const closedShop = { board: "Page not found", notice: ["पता", "बदल गया"], h1: "This shop has moved.", text: "The address may have changed, or it was typed slightly wrong. We are still open next door.", home: "Go to the homepage", ask: "Ask us on WhatsApp" } as const;
