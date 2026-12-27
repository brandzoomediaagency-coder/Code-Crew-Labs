import type { Trade, View } from "./market";

/** Scene 3. What lies on the counter today, and the screen it becomes. Name, line, facts and link come from `services.ts`. */
export type Stage = { id: "website" | "store" | "app" | "crm"; object: "card" | "parcel" | "keypad" | "register"; today: string; /** What stands on the screen in its place. */ then: string; /** What is written on the thing: on the card, or on the small screen of the old phone. */ says?: readonly [string, string]; device: "phone" | "tablet" | "laptop"; trade: Trade; view: View; href: string; link: string };

export const stages: readonly Stage[] = [
  { id: "website", object: "card", today: "A visiting card and a phone number", then: "Timings, services, and WhatsApp in one tap", says: ["Mehta Clinic", "Family doctor"], device: "phone", trade: "clinic", view: "website", href: "/services/business-websites", link: "See business websites" },
  { id: "store", object: "parcel", today: "Product photos sent one by one in chat", then: "Products, a bag, and an order", device: "tablet", trade: "shop", view: "website", href: "/services/online-stores", link: "See online stores" },
  { id: "app", object: "keypad", today: "A customer who forgets to come back", then: "Order again, a table, today's special", says: ["Last order", "42 days ago"], device: "phone", trade: "restaurant", view: "app", href: "/services/android-apps", link: "See Android apps" },
  { id: "crm", object: "register", today: "A red register and loose slips", then: "Every buyer, stage and follow-up in one list", device: "laptop", trade: "property", view: "crm", href: "/services/web-apps-and-crm", link: "See web apps and CRMs" },
];
