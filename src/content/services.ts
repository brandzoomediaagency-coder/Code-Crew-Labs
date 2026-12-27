/** Everything we build. The first six are the menu, the bar under the headline and the scene on the homepage, in this order. */
export const mainServices = ["app", "website", "webapp", "dashboard", "crm", "automation"] as const;
export type MainId = (typeof mainServices)[number];
export type ServiceId = MainId | "store";

export type Service = { id: ServiceId; name: string; /** What it does for the customer, in one line. */ line: string; get: readonly [string, string, string]; href: string };

export const services: readonly Service[] = [
  {
    id: "app",
    name: "Android apps",
    line: "Your customers order, book and come back from their own phone.",
    get: ["Orders, bookings and reminders in one place", "Hindi and English, if your customers use both", "Main screens that open when the network is weak"],
    href: "/services/android-apps",
  },
  {
    id: "website",
    name: "Websites",
    line: "People find you, see what you do, and message you.",
    get: ["Pages in your words, made for the phone first", "WhatsApp and call buttons always in reach", "An online store, if you want to sell from it"],
    href: "/services/business-websites",
  },
  {
    id: "webapp",
    name: "Web apps",
    line: "Your own software, opened in a browser. Nothing to install.",
    get: ["Bookings, orders, fees or job lists, the way you work", "A login for you, your staff and your customers", "The same tool on a phone and on a computer"],
    href: "/services/web-apps",
  },
  {
    id: "dashboard",
    name: "Dashboards",
    line: "See your whole business on one screen.",
    get: ["Today's sales, orders and dues at a glance", "Numbers taken from the tools you already use", "A warning before something runs out"],
    href: "/services/dashboards",
  },
  {
    id: "crm",
    name: "CRM",
    line: "Every customer and every follow-up in one list.",
    get: ["Who asked, what they want, and who calls next", "Different access for the owner and for staff", "Your Excel list comes with you"],
    href: "/services/web-apps-and-crm",
  },
  {
    id: "automation",
    name: "Workflow automation",
    line: "The small daily jobs, done by the software.",
    get: ["Reminders, bills and reports that go out on time", "Enquiries that enter themselves in your list", "You set the rules, and can stop it any time"],
    href: "/services/workflow-automation",
  },
  {
    id: "store",
    name: "Online stores",
    line: "Sell from your own shop, under your own name.",
    get: ["Product pages, cart and checkout", "A simple place to add products and change stock", "Every order in one list"],
    href: "/services/online-stores",
  },
];

export const service = (id: ServiceId): Service => services.find((s) => s.id === id)!;

/** One line of the menu. */
export type MenuItem = { id: MainId; name: string; line: string; href: string };
export const menuFrom = (list: readonly Service[]): readonly MenuItem[] => mainServices.map((id) => { const { name, line, href } = list.find((s) => s.id === id)!; return { id, name, line, href }; });
