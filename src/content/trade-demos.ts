import { sites } from "./previews";

/** Made-up example data for the working examples on the trade pages. No real business, person or registration number. */
export const demo = {
  note: "The message you would get",
  field: { restaurants: "Your restaurant's name", clinics: "Your clinic's name", "coaching-centres": "Your centre's name", "property-dealers": "Your office's name" },
  /** Added to our own message when the visitor wrote a name. */
  named: (message: string, name: string) => (name ? `${message} Its name is ${name}.` : message),
} as const;

const photo = Object.fromEntries(sites.restaurant.dishes.map(([img, name]) => [name, img]));

export const restaurant = {
  h2: "Use the menu as your customer would",
  text: "Look for a dish, pick a table and see the message that reaches you.",
  hours: "Open now, until 11 pm",
  vegOnly: "Show only veg",
  menu: [
    { name: "To start", dishes: [["Mutton seekh", "₹340", false, ""], ["Tomato shorba", "₹120", true, ""]] },
    { name: "Mains", dishes: [["Dal makhani", "₹240", true, "Milk"], ["Butter chicken", "₹380", false, "Milk, nuts"], ["Paneer masala", "₹290", true, "Milk, nuts"]] },
    { name: "Rice and bread", dishes: [["Jeera rice", "₹160", true, ""], ["Tandoori roti", "₹20", true, "Gluten"], ["Butter naan", "₹60", true, "Gluten, milk"]] },
    { name: "Cold and sweet", dishes: [["Sweet lassi", "₹90", true, "Milk"], ["Kheer", "₹110", true, "Milk, nuts"]] },
  ],
  photo,
  contains: "Contains",
  licence: "FSSAI licence number shown here",
  table: "Table for",
  guests: ["2", "4", "6"],
  time: "When",
  when: ["Today, 8 pm", "Tomorrow, 1 pm"],
  message: (guests: string, when: string) => `Hello, I want a table for ${guests}, ${when.replace(",", " at").toLowerCase()}. Is one free?`,
} as const;

export const clinic = {
  h2: "Who sits when, in one table",
  text: "Tap a sitting, as a patient would. Then mark the doctor away and see the page change.",
  doctor: "Dr. Your Name",
  degree: "MBBS, MD (Medicine)",
  registration: "Registration number shown here",
  week: "This week",
  sessions: [
    { name: "Morning", hours: "10 to 1", days: ["Mon", "Tue", "Wed", "Fri", "Sat"] },
    { name: "Evening", hours: "5 to 8", days: ["Mon", "Wed", "Thu", "Fri"] },
  ],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  full: { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" },
  none: "No clinic",
  away: { day: "Thu", label: "Doctor is away on Thursday", who: "Your reception does this", cell: "Away", text: "No clinic on Thursday evening this week." },
  bring: "Please bring old reports and a list of your medicines.",
  message: (day: string, session: string) => `Hello, I would like a visit on ${day} ${session.toLowerCase()}. What time should I come?`,
} as const;

export const coaching = {
  h2: "Every batch on one board",
  text: "Pick a class and a subject, as a parent would.",
  classes: ["Class 11", "Class 12"],
  subjects: ["Maths", "Physics", "Chemistry"],
  head: ["Subject", "Days", "Starts at"],
  batches: {
    Maths: { days: "Mon, Wed, Fri", time: ["5 pm", "6.30 pm"] },
    Physics: { days: "Tue, Thu, Sat", time: ["5 pm", "6.30 pm"] },
    Chemistry: { days: "Tue, Thu, Sat", time: ["6.30 pm", "5 pm"] },
  },
  teacher: ["Taught by", "Name and degree here"],
  size: ["In one batch", "20 students"],
  message: (cls: string, subject: string, days: string, time: string) => `Hello, my child is in ${cls}. Is there a demo class for ${subject}, ${days} at ${time}?`,
} as const;

type Shape = readonly [x: number, y: number, w: number, h: number];
/** Drawn in a box of 300 by 190. `floors` colours the rooms, `bed` and the rest are furniture. */
export type Plan = {
  outer: string; inner: string; doors: string; windows: string;
  floors: readonly (readonly ["bed" | "wet" | "cook", ...Shape])[];
  beds: readonly Shape[]; sofa: Shape; counter: Shape; table: Shape; toilets: readonly (readonly [number, number])[];
  rooms: readonly (readonly [string, number, number])[];
};
export const plans: Record<"1 BHK" | "2 BHK" | "3 BHK", Plan> = {
  "1 BHK": {
    outer: "M228 175H260V15H40V175H200",
    inner: "M150 15V60M150 84V100H40M105 100V130M105 152V175M185 15V40M185 64V75H260",
    doors: "M200 175V147A28 28 0 0 1 228 175M150 84H126A24 24 0 0 1 150 60M105 152H83A22 22 0 0 1 105 130M185 64H209A24 24 0 0 0 185 40",
    windows: "M70 15H112M260 105V148M212 15H242",
    floors: [["bed", 40, 15, 110, 85], ["wet", 40, 100, 65, 75], ["cook", 185, 15, 75, 60]],
    beds: [[46, 21, 50, 42]], sofa: [112, 108, 15, 48], counter: [226, 18, 31, 10], table: [138, 121, 18, 22], toilets: [[51, 158]],
    rooms: [["Bedroom", 95, 84], ["Bath", 72, 122], ["Kitchen", 228, 53], ["Living", 206, 116]],
  },
  "2 BHK": {
    outer: "M243 178H275V12H25V178H215",
    inner: "M120 12V56M120 80V85H25M90 85V91M90 113V120M25 120H120V126M120 150V178M205 12V36M205 60V72H275",
    doors: "M215 178V150A28 28 0 0 1 243 178M120 80H96A24 24 0 0 1 120 56M90 113H68A22 22 0 0 1 90 91M120 126H96A24 24 0 0 0 120 150M205 60H229A24 24 0 0 0 205 36",
    windows: "M48 12H94M25 135V165M275 95V148M226 12H258",
    floors: [["bed", 25, 12, 95, 73], ["wet", 25, 85, 65, 35], ["bed", 25, 120, 95, 58], ["cook", 205, 12, 70, 60]],
    beds: [[31, 18, 46, 38], [31, 126, 44, 34]], sofa: [152, 18, 46, 15], counter: [240, 15, 32, 10], table: [164, 40, 22, 14], toilets: [[36, 111]],
    rooms: [["Bedroom", 72, 74], ["Bath", 60, 101], ["Bedroom", 72, 171], ["Kitchen", 244, 48], ["Living", 192, 112]],
  },
  "3 BHK": {
    outer: "M170 182H288V8H12V182H142",
    inner: "M100 8V50M100 74V78H12M72 78V84M72 106V112M12 112H100V118M100 142V182M212 8V30M212 54V62H288M232 62V70M232 92V100M288 100H212V108M212 132V182",
    doors: "M142 182V154A28 28 0 0 1 170 182M100 74H76A24 24 0 0 1 100 50M72 106H50A22 22 0 0 1 72 84M100 118H76A24 24 0 0 0 100 142M212 54H236A24 24 0 0 0 212 30M232 92H254A22 22 0 0 0 232 70M212 108H236A24 24 0 0 1 212 132",
    windows: "M34 8H76M12 130V166M288 122V162M234 8H268M128 8H184",
    floors: [["bed", 12, 8, 88, 70], ["wet", 12, 78, 60, 34], ["bed", 12, 112, 88, 70], ["cook", 212, 8, 76, 54], ["wet", 232, 62, 56, 38], ["bed", 212, 100, 76, 82]],
    beds: [[18, 14, 46, 38], [18, 118, 44, 36], [240, 106, 44, 38]], sofa: [133, 14, 46, 15], counter: [252, 11, 33, 10], table: [145, 36, 22, 14], toilets: [[22, 103], [277, 91]],
    rooms: [["Bedroom", 54, 68], ["Bath", 38, 92], ["Bedroom", 54, 173], ["Kitchen", 254, 44], ["Bath", 262, 78], ["Bedroom", 252, 168], ["Living", 156, 104]],
  },
};

export const property = {
  h2: "The plan answers before you do",
  text: "Take a key, and ask for a visit as a buyer would.",
  deals: ["Rent", "Buy"],
  homes: ["1 BHK", "2 BHK", "3 BHK"],
  facts: ["Carpet area", "Floor", "RERA number"],
  area: { "1 BHK": "430 sq ft (40 sq m)", "2 BHK": "645 sq ft (60 sq m)", "3 BHK": "970 sq ft (90 sq m)" },
  floor: "Second floor, with a lift",
  registration: "Shown here",
  visit: ["Saturday", "Sunday"],
  day: "Visit on",
  message: (home: string, deal: string, day: string) => `Hello, I saw the ${home} ${deal === "Rent" ? "for rent" : "for sale"} on your website. Can I visit on ${day}?`,
} as const;
