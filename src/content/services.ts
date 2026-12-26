export type SceneName = "website" | "store" | "app" | "crm" | "support";

export type Service = {
  id: SceneName;
  name: string;
  line: string;
  who: string;
  get: readonly string[];
  /** Says what the moving picture shows, for people who cannot see it. */
  sceneLabel: string;
  message: string;
};

export const services: readonly Service[] = [
  {
    id: "website",
    name: "Business websites",
    line: "A customer finds you, sees what you do, and messages you.",
    who: "Shops, clinics, agencies and local services",
    get: [
      "Pages in your words, designed for the phone first",
      "A WhatsApp button that is always in reach",
      "Built so Google can read every page",
    ],
    sceneLabel:
      "Example: a business page puts itself together on a phone, then a customer message arrives",
    message: "Hello, I need a website for my business.",
  },
  {
    id: "store",
    name: "Online stores",
    line: "Sell from your own shop, under your own name.",
    who: "Makers and sellers who want direct orders",
    get: [
      "Product pages, cart and checkout",
      "A simple place to add products and change stock",
      "Every order in one list",
    ],
    sceneLabel: "Example: a product moves into the cart and becomes an order",
    message: "Hello, I need an online store.",
  },
  {
    id: "app",
    name: "Android apps",
    line: "For something people will open every day.",
    who: "Businesses and ideas that belong on the phone",
    get: [
      "Made for Android in Kotlin, like our own app",
      "Hindi and English, if your customers use both",
      "Screens that still work when the network is weak",
    ],
    sceneLabel: "Example: a prayer bead counter turning and counting, an idea from our own app",
    message: "Hello, I need an Android app.",
  },
  {
    id: "crm",
    name: "Web apps and CRMs",
    line: "Move your work out of registers and scattered chats.",
    who: "Teams running on Excel, paper and WhatsApp",
    get: [
      "Leads, clients and follow-ups in one place",
      "Different access for the owner and for staff",
      "Reports you can open from any browser",
    ],
    sceneLabel: "Example: an enquiry card moves from New to Talking to Client",
    message: "Hello, I need a web app or CRM.",
  },
  {
    id: "support",
    name: "Support and hosting",
    line: "Send a message, and the website changes.",
    who: "Websites and apps that are already running",
    get: [
      "Changes to text, photos and pages",
      "Hosting and domain looked after",
      "Someone to message when something breaks",
    ],
    sceneLabel: "Example: a message asks for new opening hours and the website updates",
    message: "Hello, I need support for my website or app.",
  },
];
