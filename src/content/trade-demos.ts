/** Made-up example data for the phones on the trade pages. No real business, person or registration number. */
export const demoHint = "Example page. Tap it and see the message you would get.";

export const restaurant = {
  name: "Your restaurant",
  hours: "Open now, until 11 pm",
  filters: ["Full menu", "Veg only"],
  menu: {
    "Full menu": [["Dal makhani", true], ["Butter chicken", false], ["Mutton seekh", false]],
    "Veg only": [["Dal makhani", true], ["Palak paneer", true], ["Jeera rice", true]],
  },
  guests: ["2", "4", "6"],
  when: ["Today, 8 pm", "Tomorrow, 1 pm"],
  message: (guests: string, when: string) => `Hello, I want a table for ${guests}, ${when.replace(",", " at").toLowerCase()}. Is one free?`,
} as const;

export const clinic = {
  doctor: "Dr. Your Name",
  degree: "MBBS, MD (Medicine)",
  registration: "Registration no. shown here",
  sessions: [
    { name: "Morning", hours: "10 am to 1 pm", days: ["Mon", "Tue", "Wed", "Fri", "Sat"] },
    { name: "Evening", hours: "5 pm to 8 pm", days: ["Mon", "Wed", "Thu", "Fri"] },
  ],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  full: { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" },
  bring: "Please bring old reports and a list of your medicines.",
  message: (day: string, session: string) => `Hello, I would like a visit on ${day} ${session.toLowerCase()}. What time should I come?`,
} as const;

export const coaching = {
  name: "Your coaching centre",
  classes: ["Class 11", "Class 12"],
  subjects: ["Maths", "Physics", "Chemistry"],
  batches: {
    Maths: { days: "Mon, Wed, Fri", time: ["5 pm", "6.30 pm"], teacher: "Name and degree here" },
    Physics: { days: "Tue, Thu, Sat", time: ["5 pm", "6.30 pm"], teacher: "Name and degree here" },
    Chemistry: { days: "Tue, Thu, Sat", time: ["6.30 pm", "5 pm"], teacher: "Name and degree here" },
  },
  message: (cls: string, subject: string, days: string, time: string) => `Hello, my child is in ${cls}. Is there a demo class for ${subject}, ${days} at ${time}?`,
} as const;

export const property = {
  deals: ["Rent", "Buy"],
  homes: ["1 BHK", "2 BHK", "3 BHK"],
  area: { "1 BHK": "430 sq ft (40 sq m)", "2 BHK": "645 sq ft (60 sq m)", "3 BHK": "970 sq ft (90 sq m)" },
  floor: "Second floor, with a lift",
  registration: "Shown here",
  visit: ["Saturday", "Sunday"],
  message: (home: string, deal: string, day: string) => `Hello, I saw the ${home} ${deal === "Rent" ? "for rent" : "for sale"} on your website. Can I visit on ${day}?`,
} as const;
