import { phoneText, site, whatsappHref } from "./site";

export const work = {
  title: "Our work",
  description: "The apps we are building ourselves: BhaktiNagari for Android and ClipGenius AI for video. Client work appears once the client agrees to be shown.",
  h1: "Work we can show you.",
  answer: "Four example shops you can try, and two apps of our own. Client work appears here only when the client has agreed.",
  clients: "Built for our clients",
  own: { h2: "Two apps of our own", text: "Nobody asked us to build these. We wanted them to exist, and we can open them up and tell you everything." },
  see: "See",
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
  why: { mark: "Three equal parts, one shape", own: "Why we build our own apps", links: [["/products/bhaktinagari", "BhaktiNagari"], ["/products/clipgenius-ai", "ClipGenius AI"]] },
  factsTitle: "The facts",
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
  ways: {
    whatsapp: { name: "WhatsApp", text: "Write in Hindi or English. One line is enough.", action: "Message us on WhatsApp" },
    call: { name: "Call", text: "Tell us in your own words. No technical terms needed.", action: "Call us" },
    form: { name: "Form", text: "Good for a longer note. It reaches our mailbox.", action: "Use the form" },
  },
  /** The owner's real reply time. Empty until the owner gives it, and then the page shows a marked space. */
  reply: "",
  replyMissing: "Our usual reply time goes here",
  mail: "Or write to",
  form: "Write to us here",
  next: {
    title: "What happens next",
    steps: ["We read your message and reply on WhatsApp or by phone.", "We have a short call about what you need.", "You get a written scope and quote. No work starts until you approve it."],
  },
} as const;

type Section = { title: string; text: readonly string[]; links?: readonly (readonly [href: string, label: string])[] };
type Policy = { title: string; description: string; h1: string; updated: string; sections: readonly Section[] };

const updated = "27 December 2026";
const write = [`mailto:${site.email}`, site.email] as const;
const call = [`tel:+${site.phone}`, `Call ${phoneText}`] as const;
const message = [whatsappHref("Hello, I want to cancel my project."), "Message us on WhatsApp"] as const;

export const privacy: Policy = {
  title: "Privacy policy",
  description: "What Code Crew Labs collects on this website, why, and how to have it deleted.",
  h1: "Privacy policy, in plain words.",
  updated,
  sections: [
    { title: "What you send us", text: ["When you use the contact form, we receive your name, phone number, email address if you give it, and your message. It arrives in our mailbox by email. The website itself does not keep a copy.", "When you message us on WhatsApp, WhatsApp handles the message under its own privacy policy, and we see your number and what you write."] },
    { title: "What we use it for", text: ["To reply to you, to prepare a quote, and to do the work if you hire us. We do not sell your details or add you to a mailing list."] },
    { title: "When you pay online", text: ["A payment company takes the payment and handles your card, UPI or bank details under its own privacy policy. We see your name and contact details, the amount, and whether the payment went through. We never see or keep your full card number, UPI PIN or bank password."] },
    { title: "Who else sees it", text: ["Our email and hosting companies carry the message for us, and the payment company sees what it needs to take a payment. We share your details with nobody else unless the law requires it."] },
    { title: "Visitor counting", text: ["We may use Google Tag Manager, Google Analytics and the Meta Pixel to see which pages are useful. They load only if you allow it, and they set cookies when they do. We never send them what you type in a form or choose in the enquiry guide.", "Your choice is saved in your own browser. You can change it with the cookie link at the bottom of the page whenever these tools are in use."] },
    { title: "Protection against spam", text: ["For a short time the server remembers the internet address a form was sent from, to stop repeated messages. This stays in memory and is not written to a file."] },
    { title: "How long we keep it", text: ["We keep your enquiry while we are talking about your project, and project and payment records for as long as tax and business law requires. If nothing comes of it, ask and we delete it."] },
    { title: "Your rights", text: ["You can ask to see the details we hold about you, correct them, or have them deleted. You can also write to us with a complaint about how we used them."], links: [write] },
  ],
};

export const terms: Policy = {
  title: "Terms and conditions",
  description: "The terms for using the Code Crew Labs website, and how project agreements and payments work.",
  h1: "Terms and conditions, in plain words.",
  updated,
  sections: [
    { title: "Who we are", text: [`This website is run by Code Crew Labs, a registered micro enterprise in ${site.location}. Our Udyam registration number is ${site.udyam}.`] },
    { title: "This website", text: ["This website describes what Code Crew Labs does. We keep it accurate, but it is general information, not an offer or a contract."] },
    { title: "Project agreements", text: ["Every project has its own written scope and quote. That document says what we build, what it costs, how it is paid for and when it is delivered. If it differs from this website, the document you approved applies."] },
    { title: "Payments", text: ["Quotes are in Indian rupees, and work starts only after you approve one. When you pay online, a payment company takes the payment under its own terms.", "If you are ever unsure whether a payment request came from us, call or write to us before you pay."], links: [call, write] },
    { title: "Cancellations and refunds", text: ["You can cancel a project. What you get back depends on how much of the work is done."], links: [["/refund-policy", "Read the refund and cancellation policy"]] },
    { title: "Delivery", text: ["Everything we make is delivered online."], links: [["/delivery-policy", "Read the shipping and delivery policy"]] },
    { title: "Who owns the work", text: ["Once a project is complete and paid for as agreed, the code and design made for you are yours. Open-source tools and services from other companies keep their own licences."] },
    { title: "Products in development", text: ["BhaktiNagari and ClipGenius AI are still being built. Features may change before release, and nothing on this website is a promise of a launch date."] },
    { title: "Our name and logo", text: ["The Code Crew Labs name, logo, text and pictures belong to us. Please ask before you use them."] },
    { title: "Links to other websites", text: ["We link to other websites where they help. We do not control them and are not responsible for what they publish."] },
    { title: "Complaints", text: ["If something is wrong, write to us or call. Tell us which project or payment it is about."], links: [write, call] },
    { title: "Law", text: ["These terms follow the laws of India. The courts in New Delhi have jurisdiction."] },
  ],
};

export const refunds: Policy = {
  title: "Refund and cancellation policy",
  description: "What you get back if you cancel a Code Crew Labs project, how to ask, and when the money reaches you.",
  h1: "Refund and cancellation policy, in plain words.",
  updated,
  sections: [
    { title: "If you cancel before work starts", text: ["You get back everything you have paid."] },
    { title: "If you cancel after work starts", text: ["We keep the part that pays for the work already done and return the rest. We send you a written list of what is finished and what it comes to under your approved quote, so you can check it."] },
    { title: "How to cancel", text: ["Write to us by email or on WhatsApp. Say which project it is and that you want to cancel. We confirm the cancellation in writing."], links: [write, message] },
    { title: "When the money reaches you", text: ["We send the refund within 7 working days of confirming the cancellation. It goes back the same way you paid. Your bank or card company may need a few more days to show it."] },
    { title: "If you were charged twice", text: ["If one payment was taken twice by mistake, tell us and we return the extra amount in full."] },
  ],
};

export const delivery: Policy = {
  title: "Shipping and delivery policy",
  description: "Code Crew Labs delivers websites, apps and software online. How you receive the work, and when.",
  h1: "Shipping and delivery policy, in plain words.",
  updated,
  sections: [
    { title: "Nothing comes by post", text: ["We make websites, apps and software. All of it is delivered online, so there is no courier and no shipping charge."] },
    { title: "How you receive it", text: ["While we build, you follow the work on a private link. Nothing goes live until you give the final yes.", "A website goes live on your own domain. An Android app is released through the Google Play developer account in your name. The code is yours once the project is complete and paid for as agreed."] },
    { title: "When you receive it", text: ["The delivery date is written in your quote, because it depends on what we are building. The date can move if we are waiting for something from you, such as photos, text or an approval."] },
    { title: "If something is late or missing", text: ["Write to us or call, and tell us which project it is."], links: [write, call] },
  ],
};

/** The policy links at the end of the footer. */
export const policyNav = [
  ["/privacy", privacy.title],
  ["/terms", terms.title],
  ["/refund-policy", "Refunds and cancellations"],
  ["/delivery-policy", "Shipping and delivery"],
] as const;

export const notFound = {
  h1: "This page is not here.",
  answer: "The address may have changed, or it was typed slightly wrong. Try one of these.",
} as const;
