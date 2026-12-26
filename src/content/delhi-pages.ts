/** Two pages for people comparing companies in Delhi. Useful even to someone who hires another company. */
export type DelhiPage = {
  slug: string;
  wall: "peacock" | "ink";
  name: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  message: string;
  ask: { title: string; intro: string; items: readonly { q: string; good: string; ours: string }[] };
  compare?: { title: string; intro: string; head: readonly string[]; rows: readonly (readonly string[])[] };
  needs: { title: string; intro: string; items: readonly (readonly [string, string])[]; note?: string; links?: readonly (readonly [string, string])[] };
  questions: readonly { q: string; a: string }[];
  services: readonly string[];
};

export const delhiPages: readonly DelhiPage[] = [
  {
    slug: "website-development-company-delhi",
    wall: "peacock",
    name: "Website development in Delhi",
    title: "Website development company in Delhi",
    description: "A website studio in New Delhi for small and growing businesses. What we build, and seven questions to ask any website company before you pay.",
    h1: "Website development company in Delhi, for small and growing businesses.",
    answer: "Code Crew Labs is a web studio in New Delhi. We design, build and look after websites and online stores, and we put the scope and the cost in writing before we start.",
    message: "Hello, I am looking for a website development company in Delhi.",
    ask: {
      title: "Seven questions to ask any website company before you pay",
      intro: "Company websites look alike, ours included. These questions show the difference.",
      items: [
        { q: "Whose name will the domain be in?", good: "Yours, with your own login.", ours: "Yours. We help you buy it in your name." },
        { q: "Do I get the code at the end?", good: "Yes, in full, with nothing held back.", ours: "Yes. The code is yours." },
        { q: "What exactly is included?", good: "A written list of pages and features, and of what is left out.", ours: "You approve a written scope before work starts." },
        { q: "Can I open websites you built?", good: "Working links you can try on your own phone.", ours: "This website is one. We add client work once the client agrees." },
        { q: "Who writes the text and finds the photos?", good: "A clear answer, before the work starts.", ours: "We draft the text. You send photos and approve every word." },
        { q: "Can you promise the first position on Google?", good: "No. Nobody can.", ours: "No. We build it so Google can read it, and we explain the rest." },
        { q: "What happens after launch?", good: "A plain plan for changes, hosting and problems.", ours: "Keep us for support, or take the code elsewhere." },
      ],
    },
    needs: {
      title: "What a local business website needs",
      intro: "Someone nearby is comparing you with two others, on a phone. They look for these things.",
      items: [
        ["Your area, in plain words", "Name the places you serve. “Laptop repair in Lajpat Nagar” says more than “complete IT solutions”."],
        ["A map and real opening hours", "The same details as on your Google Business Profile."],
        ["WhatsApp and a phone number", "On the first screen, without searching."],
        ["Photos you took yourself", "Your counter, your work, your people. Visitors notice stock photos."],
        ["The language your customers use", "Hindi, English or both."],
      ],
    },
    questions: [
      { q: "Do you work only with businesses in Delhi?", a: "No. We are based in New Delhi, but the work happens over calls, WhatsApp and a private link, so your business can be anywhere in India." },
      { q: "What do you need from me to start?", a: "Your logo if you have one, some photos, and a short call about what you do. We take care of the rest." },
      { q: "Can you take over a website another company built?", a: "Usually, yes. We need access to the domain, the hosting and the code. We look at it first and tell you whether to repair it or rebuild it." },
    ],
    services: ["business-websites", "online-stores", "web-apps-and-crm"],
  },
  {
    slug: "app-development-company-delhi",
    wall: "ink",
    name: "App development in Delhi",
    title: "App development company in Delhi",
    description: "An Android app studio in New Delhi with an app of its own in the making. How to choose between an app and a website, and what Google asks for before launch.",
    h1: "App development company in Delhi, with an app of its own in the making.",
    answer: "Code Crew Labs builds Android apps, web apps and CRMs in New Delhi. We are building BhaktiNagari, our own Android app, so we meet the same problems you will.",
    message: "Hello, I am looking for an app development company in Delhi.",
    compare: {
      title: "Do you need an app at all?",
      intro: "Many people who ask for an app need a website or a web app. Check this first.",
      head: ["", "Android app", "Web app or CRM", "Website"],
      rows: [
        ["Best when", "Customers open it daily or weekly", "Your team works in it all day", "People visit once, then contact you"],
        ["How people get it", "Install from the Play Store", "Open a link and sign in", "Open a link or search on Google"],
        ["Works without a network", "Yes, if planned for", "Mostly no", "Mostly no"],
        ["Updates", "A new version, checked by Google", "The same day", "The same day"],
      ],
    },
    needs: {
      title: "What Google asks for before an app goes live",
      intro: "These steps take time and have nothing to do with code, so start them early.",
      items: [
        ["A developer account in your name", "Personal or organisation. The account decides who owns the app on the Play Store, so it should never be your developer's."],
        ["A D-U-N-S number, for an organisation", "Google needs it to check your business. It is free and can take up to 30 days."],
        ["A closed test, for a new personal account", "Accounts created after 13 November 2023 need at least 12 testers who stay in the test for 14 days in a row."],
        ["A privacy policy and a data form", "What the app collects, why, and how someone can ask you to delete it."],
      ],
      note: "Checked on Google's help pages in December 2026. Google changes these rules, so read the current version.",
      links: [
        ["Google's testing rules for new personal accounts", "https://support.google.com/googleplay/android-developer/answer/14151465"],
        ["What you need to open a developer account", "https://support.google.com/googleplay/android-developer/answer/13628312"],
      ],
    },
    ask: {
      title: "Four questions to ask any app company",
      intro: "Ask these before you talk about features.",
      items: [
        { q: "Whose Play Store account will it be published from?", good: "Yours.", ours: "Yours. We work as a user on your account." },
        { q: "What is it built with?", good: "Tools another developer can pick up.", ours: "Kotlin and Jetpack Compose, Google's own tools for Android." },
        { q: "What does the app do when the network drops?", good: "They have thought about it for each screen.", ours: "We plan it screen by screen before we build." },
        { q: "What will you leave out of the first version?", good: "A real list. A yes to everything is a warning.", ours: "We suggest a small first version and write down the rest for later." },
      ],
    },
    questions: [
      { q: "Do you build iPhone apps?", a: "We build for Android. If you need an iPhone app too, tell us on the call and we will say honestly whether we are the right team." },
      { q: "Can you take over an app another company built?", a: "Sometimes. We need the full source code and the Play Store access. We read the code first and tell you what we find." },
      { q: "Is my idea safe with you?", a: "We do not share what you tell us. If you want a non-disclosure agreement signed before you explain the idea, send it to us." },
    ],
    services: ["android-apps", "web-apps-and-crm"],
  },
];
