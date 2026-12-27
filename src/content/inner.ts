import { rateBoard, type Rate } from "./rate-board";

/** Small texts shared by the inner pages. Longer texts are in the file of each page. */
export const inner = {
  get: "What you get",
  cost: { h2: "What it costs", text: "It depends on a few things, so the website lists no prices. You get the scope and the cost in writing after one call. Work starts only after you say yes." },
  built: "How it is built",
  questions: "Questions people ask.",
  others: "Other things we build",
  otherTrades: "Other kinds of business",
  services: "What we would build for you",
  last: { h2: "Tell us what you want to build.", text: "One message is enough to start. We ask the rest on a call.", form: "Use the form" },
} as const;

/** Rows that only some services need. The others are on the board of the homepage. */
const more: readonly Rate[] = [
  { item: "Your old data", note: "One clean sheet, or lists in many places", tell: "Tell us where your lists are now." },
  { item: "Tools to connect", note: "One sheet, or several programs", tell: "Tell us which programs you use today." },
  { item: "Steps", note: "One reminder, or a whole chain", tell: "Tell us what happens first, and what last." },
];
const rows = (...items: string[]) => items.map((i) => [...more, ...rateBoard.rows].find((r) => r.item === i)!);

/** What decides the cost of each service. */
export const ratesFor: Record<string, readonly Rate[]> = {
  "business-websites": rows("Pages and screens", "Languages", "Text and photos", "Hosting and domain"),
  "online-stores": rows("Selling online", "Pages and screens", "Text and photos", "Hosting and domain"),
  "android-apps": rows("Pages and screens", "Logins and stages", "Languages", "Text and photos"),
  "web-apps": rows("Logins and stages", "Pages and screens", "Your old data", "Hosting and domain"),
  "dashboards": rows("Tools to connect", "Pages and screens", "Logins and stages", "Your old data"),
  "workflow-automation": rows("Tools to connect", "Steps", "Logins and stages", "Text and photos"),
  "web-apps-and-crm": rows("Logins and stages", "Pages and screens", "Your old data", "Hosting and domain"),
};

/** The four pages of a small website, drawn as pages. Sample content, marked "Example". */
export const fourPages = {
  about: ["Your photo here", "Registration number here"],
  service: { title: "Blood pressure and sugar", rows: ["What we check", "How long it takes", "What to bring"] },
  contact: ["Morning 10 to 1", "Evening 5 to 8", "Closed on Sunday"],
} as const;

export const storeTry = { h2: "Try the shop", text: "Put things in the bag and tap the button. It shows the message the seller would get." } as const;
export const bill = { items: [["Brass lamp", "₹1,250"], ["Clay cups, 2", "₹280"], ["Delivery, 3 km", "₹40"]], total: ["Total", "₹1,570"] } as const;

/** Three apps, and the reason someone opens each one again. */
export const appReasons = {
  h2: "Three reasons to open an app again",
  items: [["coaching", "The next class, and what to bring"], ["clinic", "Your token, before you leave home"], ["restaurant", "The usual order, in one tap"]],
} as const;
export const ownApp = { h2: "We are building one ourselves", link: "See BhaktiNagari" } as const;
export const firstVersionIcons = [["cart", "person", "chat", "list"], ["token", "chat", "plan", "domain"]] as const;

/** The same tool with the words of three businesses. */
export const stageWords = { h2: "Your stages, your words", text: "Three businesses, one kind of tool. The screen uses the words the team already uses.", names: { restaurant: "A restaurant", coaching: "A coaching centre", property: "A property office" } } as const;

/** The two pages about our own apps. */
export const ownProducts = {
  works: "What works today",
  open: "What is still being built",
  inside: "What is inside",
  walls: "Five of the app's own wallpapers, from morning to night.",
  know: "Worth knowing",
  built: "Built with",
  cut: {
    h2: "Cut the words and the video follows",
    text: "Tap a sentence to cross it out. That is how a clip gets shorter.",
    /** The transcript of our own sample video, as it stands in the editor. Seconds are rounded. */
    lines: [["Why does honey never go bad?", 3], ["Archaeologists have opened ancient tombs and found pots of honey that were thousands of years old, and still perfectly safe to eat.", 9], ["The secret is water.", 2], ["Honey contains so little water that bacteria simply cannot survive in it.", 5], ["On top of that, bees add an enzyme that slowly produces hydrogen peroxide.", 6]],
    left: (s: number) => (s ? `The clip is now ${s} seconds long.` : "Nothing is left. Tap a sentence to bring it back."),
  },
  steps: "From a long video to short clips",
  results: { alt: "The results screen of ClipGenius: five recommended clips, each with a score that is marked as an estimate", note: "The app says how it chose, and that a score is an estimate." },
  editor: "The ClipGenius editor: transcript on the left, the vertical clip in the middle, clip settings on the right and a timeline below",
  clip: "A finished clip, playing",
  missing: "A real screen of BhaktiNagari goes here",
} as const;

/** Web apps: the same tool, opened by three people of the example coaching centre. */
export const logins = {
  h2: "One tool, three logins",
  text: "A coaching centre as an example. Everyone opens the same address and sees a different part of it.",
  head: ["What is in it", "Owner", "Teacher", "Parent"],
  rows: [["Students", "All", "Own batches", "Own child"], ["Fees and receipts", "All", "", "Own child"], ["Timetable", "Can change it", "Can see it", "Can see it"], ["Reports", "All", "Own batches", ""]],
  no: "Not shown",
} as const;

/** Dashboards: what the numbers are read from. */
export const sources = {
  h2: "Where the numbers come from",
  text: "We connect what allows it. If one of your tools cannot share its data, we tell you before any work starts.",
  items: [["Billing software", "Sales, bills and dues"], ["Excel or Google Sheets", "Lists you already keep"], ["Your website or store", "Orders and enquiries"], ["Your app or CRM", "Bookings and follow-ups"], ["You", "One short form a day, for what sits only in your head"]],
  to: "One screen",
} as const;
