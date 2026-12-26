import { site } from "./site";

export const work = {
  title: "Our work",
  description: "The apps we are building ourselves: BhaktiNagari for Android and ClipGenius AI for video. Client work appears once the client agrees to be shown.",
  h1: "Work we can show you.",
  answer: "We start with our own apps, because we can open them up and tell you everything. Client work appears here only when the client has agreed.",
} as const;

export const about = {
  title: "About",
  description: "Code Crew Labs is a web and app studio in New Delhi, established in August 2025 and registered with the Government of India as a micro enterprise.",
  h1: "A small studio that builds its own apps, and yours.",
  answer: "Code Crew Labs designs and builds websites, online stores, Android apps and CRMs in New Delhi. We work with small and growing businesses.",
  body: [
    "We started in August 2025. The logo is three equal parts that lock into one shape: a crew, a pair of code brackets, and a finished build.",
    "Between client projects we build our own products. That keeps us honest. When a screen is confusing or an app is slow, we are the ones who have to live with it.",
  ],
  promises: {
    title: "How we work with you",
    items: [
      ["In writing first", "You approve the scope and the cost before we start. If something changes, we tell you before we do it."],
      ["You own it", "The code, the domain and the accounts are in your name."],
      ["Plain words", "If we use a term you do not know, stop us. Explaining it is our job."],
      ["Honest answers", "If you do not need what we sell, we say so. If we are not the right team, we say that too."],
    ],
  },
  facts: [
    ["Name", site.name],
    ["Based in", site.location],
    ["Established", "1 August 2025"],
    ["Registered as", "Micro enterprise, services (Udyam, Government of India)"],
    ["Udyam number", site.udyam],
    ["What we are registered for", "Custom software, web design, software support, business applications, IT consultancy, web hosting and web portals"],
  ],
} as const;

export const contact = {
  title: "Contact",
  description: "Tell us what you want to build. Send a WhatsApp message or use the form, and we reply to arrange a short call.",
  h1: "Tell us what you want to build.",
  answer: "A few lines are enough. We read every message ourselves and reply to arrange a short call.",
  next: {
    title: "What happens next",
    steps: ["We read your message and reply on WhatsApp or by phone.", "We have a short call about what you need.", "You get a written scope and quote. No work starts until you approve it."],
  },
} as const;

type Section = { title: string; text: readonly string[] };

export const privacy: { title: string; description: string; h1: string; updated: string; sections: readonly Section[] } = {
  title: "Privacy",
  description: "What Code Crew Labs collects on this website, why, and how to have it deleted.",
  h1: "Privacy, in plain words.",
  updated: "26 December 2026",
  sections: [
    { title: "What you send us", text: ["When you use the contact form, we receive your name, phone number, email address if you give it, and your message. It arrives in our mailbox by email. The website itself does not keep a copy.", "When you message us on WhatsApp, WhatsApp handles the message under its own privacy policy, and we see your number and what you write."] },
    { title: "What we use it for", text: ["To reply to you, to prepare a quote, and to do the work if you hire us. We do not sell your details or add you to a mailing list."] },
    { title: "Who else sees it", text: ["Our email and hosting companies carry the message for us. We share your details with nobody else unless the law requires it."] },
    { title: "Visitor counting", text: ["We may use Google Analytics and the Meta Pixel to see which pages are useful. They load only if you allow it, and they set cookies when they do. We never send them what you type in a form or choose in the enquiry guide.", "Your choice is saved in your own browser. You can change it with the cookie link at the bottom of the page whenever these tools are in use."] },
    { title: "Protection against spam", text: ["For a short time the server remembers the internet address a form was sent from, to stop repeated messages. This stays in memory and is not written to a file."] },
    { title: "How long we keep it", text: ["We keep your enquiry while we are talking about your project, and project records for as long as tax and business law requires. If nothing comes of it, ask and we delete it."] },
    { title: "Your rights", text: ["You can ask to see the details we hold about you, correct them, or have them deleted. Write to us through the contact page and we will do it."] },
  ],
};

export const terms: { title: string; description: string; h1: string; updated: string; sections: readonly Section[] } = {
  title: "Terms",
  description: "The terms for using the Code Crew Labs website, and how project agreements work.",
  h1: "Terms, in plain words.",
  updated: "26 December 2026",
  sections: [
    { title: "This website", text: ["This website describes what Code Crew Labs does. We keep it accurate, but it is general information, not an offer or a contract."] },
    { title: "Project agreements", text: ["Every project has its own written scope and quote. That document says what we build, what it costs, how it is paid for and when it is delivered. If it differs from this website, the document you approved applies."] },
    { title: "Who owns the work", text: ["Once a project is complete and paid for as agreed, the code and design made for you are yours. Open-source tools and services from other companies keep their own licences."] },
    { title: "Products in development", text: ["BhaktiNagari and ClipGenius AI are still being built. Features may change before release, and nothing on this website is a promise of a launch date."] },
    { title: "Our name and logo", text: ["The Code Crew Labs name, logo, text and pictures belong to us. Please ask before you use them."] },
    { title: "Links to other websites", text: ["We link to other websites where they help. We do not control them and are not responsible for what they publish."] },
    { title: "Law", text: ["These terms follow the laws of India. The courts in New Delhi have jurisdiction."] },
  ],
};

export const notFound = {
  h1: "This page is not here.",
  answer: "The address may have changed, or it was typed slightly wrong. Try one of these.",
} as const;
