import type { Screen, Trade } from "./market";
import type { ServiceId } from "./services";

/** What lies on the counter today, and the screen it becomes. Name, line, facts and address come from `services.ts`. */
export type Stage = {
  id: ServiceId;
  object: "keypad" | "card" | "receipts" | "calculator" | "register" | "clock" | "parcel";
  today: string;
  /** What stands on the screen in its place. */
  then: string;
  /** What is written on the thing: on the card, or on the small screen of the old phone. */
  says?: readonly [string, string];
  trade: Trade;
  view: Screen;
  link: string;
  /** One more page that belongs to this service. */
  also?: readonly [href: string, label: string];
};

export const stages: readonly Stage[] = [
  { id: "app", object: "keypad", today: "A customer who forgets to come back", then: "Order again, a table, today's special", says: ["Last order", "42 days ago"], trade: "restaurant", view: "app", link: "See Android apps" },
  { id: "website", object: "card", today: "A visiting card and a phone number", then: "Timings, services, and WhatsApp in one tap", says: ["Mehta Clinic", "Family doctor"], trade: "clinic", view: "website", link: "See websites", also: ["/services/online-stores", "See online stores"] },
  { id: "webapp", object: "receipts", today: "A receipt book, and dues kept in the head", then: "Who has paid, who has not, and a receipt", trade: "coaching", view: "tool", link: "See web apps" },
  { id: "dashboard", object: "calculator", today: "A calculator, long after closing time", then: "Today's sales, dues and low stock", trade: "shop", view: "dash", link: "See dashboards" },
  { id: "crm", object: "register", today: "A red register and loose slips", then: "Every buyer, stage and follow-up in one list", trade: "property", view: "crm", link: "See CRM" },
  { id: "automation", object: "clock", today: "Reminders someone has to remember", then: "Each step runs at its own time", trade: "clinic", view: "flow", link: "See workflow automation" },
  { id: "store", object: "parcel", today: "Product photos sent one by one in chat", then: "Products, a bag, and an order", trade: "shop", view: "website", link: "See online stores" },
];
