export type Step = { title: string; we: string; you: string };

export const steps: readonly Step[] = [
  { title: "Call", we: "We ask about your business and what the project must do.", you: "Tell us in your own words. No technical terms needed." },
  { title: "Written scope and quote", we: "We write down what will be built, what will not, and the cost.", you: "Read it, change it, and approve it before work starts." },
  { title: "Design preview", we: "We design the main screens so you can see them on your phone.", you: "Send your logo, photos and text." },
  { title: "Build", we: "We build it and share a private link as it grows.", you: "Try the link and tell us what to change." },
  { title: "Launch", we: "We connect your domain, test every form and link, and put it live.", you: "Give the final yes. Nothing goes live without it." },
  { title: "Support", we: "We stay reachable for changes and fixes.", you: "Message us when your business changes." },
];
