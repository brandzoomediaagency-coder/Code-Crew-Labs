import type { Detail } from "./service-pages";

/**
 * Websites for four kinds of business. Rules quoted here were read in the official documents:
 * see docs/trade-rules.md before changing any of them.
 */
export type TradeId = "restaurants" | "clinics" | "coaching-centres" | "property-dealers";

export type TradePage = {
  slug: TradeId;
  wall: "peacock" | "marigold" | "ink" | "white";
  name: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  message: string;
  /** One line for links from other pages. */
  line: string;
  checks: { title: string; items: readonly (readonly [string, string])[] };
  plan: Detail;
  rules: {
    title: string;
    intro: string;
    items?: readonly (readonly [string, string])[];
    lists?: readonly { name: string; items: readonly string[] }[];
    note: string;
    links: readonly (readonly [label: string, href: string])[];
  };
  skip: { title: string; text: string };
  questions: readonly { q: string; a: string }[];
  services: readonly string[];
};

export const tradePath = (slug: TradeId) => `/websites-for/${slug}`;

export const trades = {
  title: "See it for your kind of business",
  intro: "Each page has an example you can try, and the rules that apply to that work.",
} as const;

export const tradePages: readonly TradePage[] = [
  {
    slug: "restaurants",
    wall: "marigold",
    name: "Restaurants",
    title: "Restaurant website design",
    description: "Websites for restaurants, cafes and cloud kitchens, with the menu as text, veg marks, timings and table requests on WhatsApp. Built in New Delhi.",
    h1: "A restaurant website for people who are already hungry.",
    answer: "We build websites for restaurants, cafes and cloud kitchens. The menu opens at once, the timings are right, and a table is one WhatsApp message away.",
    message: "Hello, I need a website for my restaurant.",
    line: "The menu as text, today's timings, and a table in one message.",
    checks: {
      title: "What people look for before they come",
      items: [
        ["The menu, as text", "Not a PDF, and not a photo of the card. Text opens quickly, can be searched, and Google can read it."],
        ["Veg or non-veg, at a glance", "The mark beside every dish, and one tap to see only the veg ones."],
        ["Are you open now?", "Today's timings on the first screen, with your weekly off and festival days."],
        ["How to reach the door", "A map pin, the nearest metro station, and one honest line about parking."],
        ["Your own food", "A few photos of dishes you really serve. Taken near a window, on your phone, is fine."],
      ],
    },
    plan: {
      kind: "table",
      title: "Your page and the delivery apps",
      intro: "They do different jobs, and you can keep both.",
      head: ["", "Delivery app", "Your own website"],
      rows: [
        ["Who sees you", "People choosing between many places", "People who have heard your name"],
        ["What they come for", "Food at their door", "The menu, a table, a party, or an order from you directly"],
        ["Where the message goes", "Through the app", "Straight to your WhatsApp"],
        ["Who decides how it looks", "Mostly the app", "You"],
      ],
    },
    rules: {
      title: "What the food rules ask of a menu",
      intro: "FSSAI has rules for menu cards and boards. We follow the same ones on the website.",
      items: [
        ["Veg and non-veg marks", "The rules ask for the veg or non-veg logo against each item on the menu."],
        ["Allergens", "They also ask for food allergens, such as milk, nuts or gluten. Simple symbols are allowed."],
        ["Calories, for larger chains", "Places with a central licence, or with 10 or more outlets, must show the calories in a serving."],
        ["Your FSSAI number", "Restaurants must keep a Food Safety Display Board in view. We put the same number at the foot of the website."],
      ],
      note: "Our short summary of FSSAI's documents, read in December 2026. It is not legal advice, and rules change, so check the current version.",
      links: [
        ["FSSAI's labelling and display rules (PDF)", "https://www.fssai.gov.in/upload/uploadfiles/files/Compendium_Labelling_Display_04_01_2022.pdf"],
        ["FSSAI's licensing website", "https://foscos.fssai.gov.in/"],
      ],
    },
    skip: {
      title: "When you do not need a website yet",
      text: "If you run one counter and people simply walk in, first get your Google Business Profile right: timings, photos, menu and phone number. Come to us when people keep asking for the menu on WhatsApp.",
    },
    questions: [
      { q: "Can people order food from the website?", a: "Yes. The simple way is an order that arrives on your WhatsApp. If you want online payment and a list of orders, we build it as an online store." },
      { q: "Who changes the menu when a dish is finished?", a: "You can, from your phone, if we set it up that way. Or send us a message and we change it." },
      { q: "Can the same menu open from a QR code on the table?", a: "Yes. The code opens the same page, so there is only one menu to keep right." },
      { q: "Can the menu be in Hindi and English?", a: "Yes, with a switch between the two. The dish names stay the way you say them." },
    ],
    services: ["business-websites", "online-stores"],
  },
  {
    slug: "clinics",
    wall: "white",
    name: "Clinics and doctors",
    title: "Clinic and doctor website design",
    description: "Websites for doctors, dentists and clinics, with a weekly timetable and visit requests on WhatsApp. Written with the 2026 advertising guidelines in mind.",
    h1: "A clinic website that answers before the phone rings.",
    answer: "We build websites for doctors, dentists and clinics. Patients see who sits when, what to bring, and how to ask for a visit. We write it with the medical commission's advertising guidelines open beside us.",
    message: "Hello, I need a website for my clinic.",
    line: "Who sits when, what to bring, and how to ask for a visit.",
    checks: {
      title: "What a patient wants to know",
      items: [
        ["Which doctor, on which day", "A timetable by day, morning and evening. When a doctor is away, one change puts it right for everyone."],
        ["Who the doctor is", "Name, qualifications, speciality and registration number, in plain text."],
        ["How to ask for a visit", "One WhatsApp message or one call. The message asks for a day, never for the illness."],
        ["What to bring", "Old reports, a list of medicines, an ID or the insurance card."],
        ["How to get there", "The floor, the lift, the landmark and the parking."],
      ],
    },
    rules: {
      title: "The advertising rules changed in October 2026",
      intro: "The National Medical Commission published new guidelines on 6 October 2026. They name websites, social media and WhatsApp.",
      lists: [
        {
          name: "You can show",
          items: [
            "The clinic's name, address and contact details",
            "Departments, facilities and equipment, stated as facts",
            "Each doctor's qualifications, speciality, registration number and timings",
            "News such as a new practice, a new address or a doctor's absence",
            "Charges, if they are factual and clear",
          ],
        },
        {
          name: "Leave out",
          items: [
            "Patient testimonials and reviews used as promotion",
            "“Before and after” photos used as promotion",
            "Claims such as “best doctor”, “No. 1” or “guaranteed cure”",
            "Discounts, coupons and short offers used to draw patients",
            "Fees paid to anyone for each patient they send",
          ],
        },
      ],
      note: "Our short summary of a long document, read in December 2026. It is not legal advice. Dentists and AYUSH doctors have their own councils too, so check with yours before you publish.",
      links: [
        ["The guidelines of 6 October 2026 (PDF, copy on Medical Dialogues)", "https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf"],
        ["National Medical Commission", "https://www.nmc.org.in/"],
      ],
    },
    plan: {
      kind: "steps",
      title: "From the website to the waiting room",
      intro: "A simple way to start. Your reception stays in charge of the timings.",
      steps: [
        "A patient opens the page and looks at the timetable.",
        "They tap a day, and WhatsApp opens with the message already written.",
        "Your reception replies with a time.",
        "The page tells them what to bring and which floor to come to.",
      ],
    },
    skip: {
      title: "When you do not need a website yet",
      text: "If you see patients only at a hospital, the hospital's own page may be enough. A website helps when you run a clinic, or sit in more than one place and people keep asking where you are today.",
    },
    questions: [
      { q: "Can patients book a fixed time online?", a: "Yes, we can build that. We suggest starting with a WhatsApp request, because your reception knows which days run late. Fixed slots can follow." },
      { q: "Can we show our Google reviews?", a: "We advise against it. The 2026 guidelines tell doctors not to use patient reviews or testimonials to promote themselves." },
      { q: "Does the website store medical details?", a: "A simple clinic website stores none. The patient's message goes straight to your WhatsApp. If you later need patient records, that is a separate system with its own sign-in." },
      { q: "Can it be in Hindi?", a: "Yes. Hindi, English or both, with a switch between them." },
    ],
    services: ["business-websites", "web-apps-and-crm"],
  },
  {
    slug: "coaching-centres",
    wall: "ink",
    name: "Coaching centres",
    title: "Coaching centre website design",
    description: "Websites for coaching centres and tutors, with batches, teachers and demo class requests on WhatsApp. Written within the 2024 rules on coaching ads.",
    h1: "A coaching centre website that parents can check.",
    answer: "We build websites for coaching centres and tutors. Batches, teachers, timings and a demo class are easy to find, and the page claims nothing you cannot show.",
    message: "Hello, I need a website for my coaching centre.",
    line: "Batches, teachers, timings, and a demo class in one tap.",
    checks: {
      title: "What parents and students ask first",
      items: [
        ["Which batch, at what time", "Class, subject, days and hours in one table that you can keep up to date."],
        ["Who teaches", "Each teacher's name, subject and qualification, with a real photo."],
        ["How many sit in one batch", "A plain number says more than “personal attention”."],
        ["Can we try a class first?", "One button asks for a demo class, with the class and subject already in the message."],
        ["How will I know how my child is doing?", "Say what you send to parents, and how often."],
      ],
    },
    rules: {
      title: "What you may say about results",
      intro: "The Central Consumer Protection Authority set rules for coaching advertisements on 13 November 2024. They cover all forms of advertising, so we write websites by them too.",
      lists: [
        {
          name: "Show with every result",
          items: [
            "The rank, with the name and length of the course",
            "Whether the student paid for that course",
            "Written consent, given after the result came out",
            "Any disclaimer in the same size as the claim",
          ],
        },
        {
          name: "Leave out",
          items: [
            "Guaranteed selection, rank or marks",
            "Selection numbers and success rates that are not true",
            "“Last few seats” when it is not so",
            "Names, photos or videos of students who have not agreed",
          ],
        },
      ],
      note: "Our short summary, read in December 2026. It is not legal advice. The rules call a place a coaching centre when it teaches more than 50 students, but the duties on advertising speak of every person engaged in coaching.",
      links: [
        ["The government's announcement of the rules", "https://pib.gov.in/PressReleasePage.aspx?PRID=2073013"],
        ["The full text (PDF, copy on LiveLaw)", "https://livelaw.in/pdf_upload/guidelines-for-prevention-of-misleading-advertisement-in-coaching-sector-2024-571711.pdf"],
      ],
    },
    plan: {
      kind: "lists",
      title: "Start with the website, add the rest later",
      intro: "Enquiries come first. Tools for your students can follow once the batches run well.",
      lists: [
        { name: "On the first day", items: ["The batch table", "A page for each class or exam you teach", "Your teachers", "The demo class button", "The way to your centre, with a map"] },
        { name: "When you need it", items: ["Sign-in for students and parents", "Notes and recorded classes", "Attendance and test marks", "A list of enquiries, with who should call next"] },
      ],
    },
    skip: {
      title: "When you do not need a website yet",
      text: "If you teach a few students at home and your batches fill by word of mouth, a WhatsApp group and a Google Business Profile will do. A website helps when strangers start to ask.",
    },
    questions: [
      { q: "Can we show our toppers?", a: "Yes, with their written consent taken after the result, and with the course they took beside the photo. We will ask you for both before the page goes live." },
      { q: "Can students sign in for notes and tests?", a: "Yes, as a second step. That is a web app, with separate access for students, parents and teachers." },
      { q: "Will I know which batch a parent is asking about?", a: "Yes. The message names the class and the subject, so you can answer the right question first." },
      { q: "Can I change the timings myself?", a: "Yes, if we set it up that way. You change the table once, and every page that uses it is right." },
    ],
    services: ["business-websites", "web-apps-and-crm"],
  },
  {
    slug: "property-dealers",
    wall: "peacock",
    name: "Property dealers",
    title: "Real estate website design",
    description: "Websites for property dealers, brokers and builders. Each property gets carpet area, a floor plan, photos and a visit button. Built in New Delhi.",
    h1: "A property website with the facts buyers ask for.",
    answer: "We build real estate websites for dealers, brokers and builders. Each property gets its own page with carpet area, a floor plan and photos, and one button to arrange a visit.",
    message: "Hello, I need a website for my property business.",
    line: "Carpet area, a floor plan, and a visit in one message.",
    checks: {
      title: "What a buyer checks before calling",
      items: [
        ["The carpet area", "The floor space inside the flat's outer walls, not only the super area."],
        ["A floor plan", "A clean drawing made from your sketch. It answers more than another wide photo."],
        ["Photos of that flat", "Taken there, in daylight. Not a show flat in another tower."],
        ["Is it still available?", "Mark it sold or rented from your phone, and it leaves the list."],
        ["The registration numbers", "Yours and the project's, so a buyer can look them up."],
      ],
    },
    plan: {
      kind: "steps",
      title: "From a link to a site visit",
      intro: "Most of the work happens on WhatsApp, so the website is built around it.",
      steps: [
        "You send the property's link to a buyer, instead of twelve photos.",
        "The buyer sees the plan, the area and the floor, and taps to arrange a visit.",
        "The message that reaches you names the property.",
        "You reply with a day and a time.",
        "When it is sold, you mark it once. The page then shows similar ones.",
      ],
    },
    rules: {
      title: "What RERA says about advertising",
      intro: "The Real Estate (Regulation and Development) Act, 2016 has a few lines that every property website should respect.",
      items: [
        ["Register first, advertise later", "A builder may not advertise or sell in a project that needs registration until it is registered."],
        ["Show the number", "A builder's advertisement must clearly carry the project's registration number and the authority's website."],
        ["Dealers register too", "An agent needs a registration to help sell in a builder's registered project, and quotes the number in every such sale."],
        ["Nothing unregistered", "A registered agent may not help sell in a project that should be registered and is not."],
      ],
      note: "Our short summary of the Act, read in December 2026. It is not legal advice. States add rules of their own, so check with the authority in yours.",
      links: [["The Act on India Code, the government's law library", "https://www.indiacode.nic.in/handle/123456789/2158"]],
    },
    skip: {
      title: "When you do not need a website yet",
      text: "If you handle a few properties a year for people you already know, WhatsApp and the listing sites will do. A website helps when people look you up before they trust you.",
    },
    questions: [
      { q: "Can I add a property myself?", a: "Yes. You fill in one form on your phone, with photos, area, floor and location, and the page is made from it." },
      { q: "Can it show homes to rent as well as to buy?", a: "Yes. Each has its own list, with filters for the area and the number of rooms." },
      { q: "Will it replace the listing sites?", a: "No. They bring people who are comparing many homes. Your own website is for people who want to check you before they call." },
      { q: "Can it keep track of buyers?", a: "Yes, with a small CRM behind it. It shows who asked about which property, and whom to call next." },
    ],
    services: ["business-websites", "web-apps-and-crm"],
  },
];
