export const needs = ["Business website", "Online store", "Android app", "Web app or CRM", "Support or changes"] as const;
export type Need = (typeof needs)[number];

export const sizes: Record<Need, readonly string[]> = {
  "Business website": ["One page", "Up to 10 pages", "More than 10 pages"],
  "Online store": ["Up to 50 products", "More than 50 products", "Not sure yet"],
  "Android app": ["A simple first version", "A full product", "Not sure yet"],
  "Web app or CRM": ["Only my team", "My team and customers", "Not sure yet"],
  "Support or changes": ["A small change", "Regular support", "Something is broken"],
};

export const times = ["This month", "In 1 to 3 months", "No rush"] as const;
export type Time = (typeof times)[number];

const phrase: Record<Need, string> = {
  "Business website": "a business website",
  "Online store": "an online store",
  "Android app": "an Android app",
  "Web app or CRM": "a web app or CRM",
  "Support or changes": "support for my website or app",
};
const when: Record<Time, string> = {
  "This month": "I want to start this month.",
  "In 1 to 3 months": "I want to start in 1 to 3 months.",
  "No rush": "There is no rush.",
};

export function writeMessage(need: Need, size: string, time: Time): string {
  return `Hello, I need ${phrase[need]}. ${size}. ${when[time]}`;
}
