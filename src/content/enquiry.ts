export const needs = ["Android app", "Business website", "Online store", "Web app", "Dashboard", "CRM", "Workflow automation", "Support or changes"] as const;
export type Need = (typeof needs)[number];

export const sizes: Record<Need, readonly string[]> = {
  "Android app": ["A simple first version", "A full product", "Not sure yet"],
  "Business website": ["One page", "Up to 10 pages", "More than 10 pages"],
  "Online store": ["Up to 50 products", "More than 50 products", "Not sure yet"],
  "Web app": ["Only my team", "My team and customers", "Not sure yet"],
  "Dashboard": ["Numbers from one place", "Numbers from several tools", "Not sure yet"],
  "CRM": ["Only me", "Me and my team", "Not sure yet"],
  "Workflow automation": ["One small job", "Several steps", "Not sure yet"],
  "Support or changes": ["A small change", "Regular support", "Something is broken"],
};

export const times = ["This month", "In 1 to 3 months", "No rush"] as const;
export type Time = (typeof times)[number];

export const phrase: Record<Need, string> = {
  "Android app": "an Android app",
  "Business website": "a business website",
  "Online store": "an online store",
  "Web app": "a web app",
  "Dashboard": "a dashboard",
  "CRM": "a CRM",
  "Workflow automation": "workflow automation",
  "Support or changes": "support for my website or app",
};
export const when: Record<Time, string> = {
  "This month": "I want to start this month.",
  "In 1 to 3 months": "I want to start in 1 to 3 months.",
  "No rush": "There is no rush.",
};
