import type { IconName } from "@/components/market/Icon";
import type { Trade } from "./market";

/* Sample content for the example websites, apps and CRMs. Names, prices and times are made up, and every screen that
   shows them carries the word "Example". Never add ratings, reviews, results, cures or real brand names here. */

/** What the customer's message to the shop would say. Shown when someone taps the main button in an example website. */
export const sentNote = "This message would reach you on WhatsApp.";

/** Words of the example screens that are the same for every trade, and what their pictures show. */
export const previewWords = {
  call: "Call", way: "Directions", chat: "WhatsApp", menu: "Menu", sitting: "Sitting", class: "Class", veg: "Veg", nonveg: "Non-veg",
  plan: { label: "Floor plan with three bedrooms, a hall, a kitchen and a balcony", hall: "Hall", bed: "Bed", kitchen: "Kitchen", balcony: "Balcony" },
} as const;

export const sites = {
  restaurant: {
    open: "Open now, until 11 pm",
    vegOnly: "Veg only",
    dishes: [
      ["restaurant-dish-1", "Dal makhani", "₹240", true],
      ["restaurant-dish-2", "Butter chicken", "₹380", false],
      ["restaurant-dish-4", "Paneer masala", "₹290", true],
      ["restaurant-dish-5", "Jeera rice", "₹160", true],
      ["restaurant-dish-3", "Mutton seekh", "₹340", false],
      ["restaurant-dish-6", "Tandoori roti", "₹20", true],
    ],
    table: "Table for",
    guests: ["2", "4", "6"],
    action: "Book a table",
    message: ["Hello, I want a table for ", ", today at 8 pm. Is one free?"],
    fine: "Parking behind the shop. FSSAI number here.",
  },
  clinic: {
    doctor: "Dr. Your Name",
    degree: "MBBS, MD (Medicine)",
    sittings: [["Morning", "10 to 1"], ["Evening", "5 to 8"]],
    services: ["General check-up", "Blood pressure and sugar", "Child vaccination"],
    bring: "Bring old reports and a list of your medicines.",
    action: "Ask for a visit",
    message: ["Hello, I would like a visit on Friday ", ". What time should I come?"],
    fine: "Registration number here. Closed on Sunday.",
  },
  coaching: {
    title: "New batches start on the 1st",
    sub: "Class 10, 11 and 12. Small groups.",
    filter: ["All", "10", "11", "12"],
    head: ["Class", "Subject", "Time", "Seats"],
    batches: [["10", "Maths", "4 pm", "6"], ["11", "Physics", "5 pm", "4"], ["11", "Chemistry", "6.30 pm", "9"], ["12", "Maths", "6.30 pm", "3"]],
    teachers: "Teachers: name and degree shown here.",
    action: "Book a demo class",
    message: ["Hello, my child is in class ", ". Is there a demo class this week?"],
    fine: "First class is free to sit in.",
  },
  property: {
    photos: "1 of 8 photos",
    title: "3 BHK, second floor",
    sub: "970 sq ft carpet area. Lift, parking, balcony.",
    place: "Near the park and the metro",
    price: "₹32,000 a month",
    visit: "Visit on",
    days: ["Sat", "Sun"],
    full: { Sat: "Saturday", Sun: "Sunday" },
    action: "Book a visit",
    message: ["Hello, I saw the 3 BHK on your website. Can I visit on ", "?"],
    fine: "RERA number here.",
  },
  shop: {
    open: "Open until 9 pm",
    title: "New on the shelf",
    goods: [["product-1", "Brass lamp", "₹1,250"], ["product-2", "Clay cups, 2", "₹280"], ["product-3", "Cotton bag", "₹160"]],
    lines: [["pin", "Delivery within 3 km"], ["clock", "Order by 4 pm, get it today"]],
    action: "Order on WhatsApp",
    message: ["Hello, I want to order: ", ". Can you deliver today?"],
  },
} as const;

/** The same websites on a wide screen: one line, one sentence, three facts. */
export const wides: Record<Trade, { photo: string; alt: string; title: string; text: string; facts: readonly [string, string, string] }> = {
  restaurant: { photo: "restaurant-thali", alt: "Thali with dal makhani, paneer, rice and rotis on a steel plate", title: "Dinner is ready at 7.", text: "Dal makhani from the slow fire, rotis from the tandoor, and a table for the whole family.", facts: ["Open until 11 pm", "Veg and non-veg", "Parking behind"] },
  clinic: { photo: "clinic-reception", alt: "Waiting area with steel chairs, a plant and a wooden desk", title: "Doctor is in, morning and evening.", text: "Ask for a visit on your phone, and wait less when you come.", facts: ["10 to 1", "5 to 8", "Closed on Sunday"] },
  coaching: { photo: "coaching-room", alt: "Classroom with a green board, wooden benches and a ceiling fan", title: "New batches start on the 1st.", text: "Maths, Physics and Chemistry for class 10, 11 and 12, in small groups.", facts: ["From 4 pm", "Small groups", "Free demo class"] },
  property: { photo: "flat-living-room", alt: "Living room with a grey sofa, tiled floor and an open balcony door", title: "See the flat before you travel.", text: "Photos, floor plan and carpet area for every home, and a visit on the day you choose.", facts: ["2 and 3 BHK", "Rent or buy", "Visits all week"] },
  shop: { photo: "shop-shelf", alt: "Wooden shelves with brass lamps, clay cups and steel boxes", title: "Brass, clay and cotton.", text: "Things for the home, packed the same day and sent within 3 km.", facts: ["Open until 9 pm", "Same day", "Pay on delivery"] },
};

export type AppScreen = {
  hello: string;
  card: { title: string; big: string; text: string; action: string };
  rows: readonly (readonly [icon: IconName, title: string, text: string])[];
  tabs: readonly (readonly [IconName, string])[];
};

export const apps: Record<Trade, AppScreen> = {
  restaurant: {
    hello: "Good evening, Anita",
    card: { title: "Today's special", big: "Thali, ₹260", text: "Ready from 7 pm", action: "Order now" },
    rows: [["cart", "Order again", "Dal makhani, 2 rotis"], ["table", "Your table", "Saturday 8 pm, for 4"], ["pin", "Directions", "Parking behind the shop"]],
    tabs: [["home", "Home"], ["list", "Menu"], ["table", "Tables"], ["person", "You"]],
  },
  clinic: {
    hello: "Hello, Imran",
    card: { title: "Your token", big: "No. 14", text: "Now seeing no. 9", action: "Get directions" },
    rows: [["bell", "Next visit", "Friday, evening sitting"], ["clock", "Timings", "10 am to 1 pm, 5 to 8 pm"], ["call", "Call the clinic", "Answered until 8 pm"]],
    tabs: [["home", "Home"], ["calendar", "Visits"], ["clock", "Timings"], ["person", "You"]],
  },
  coaching: {
    hello: "Hello, Riya",
    card: { title: "Next class", big: "Physics, 5 pm", text: "Class 11, room 2", action: "See timetable" },
    rows: [["book", "Homework", "Chapter 4, questions 1 to 12"], ["bell", "Fee reminder", "Due on the 5th"], ["calendar", "This week", "Test on Saturday"]],
    tabs: [["home", "Home"], ["calendar", "Classes"], ["book", "Work"], ["person", "You"]],
  },
  property: {
    hello: "Hello, Karan",
    card: { title: "Your visit", big: "Sunday, 11 am", text: "3 BHK, second floor", action: "Get directions" },
    rows: [["plan", "Saved flats", "4 saved, 1 new photo"], ["bell", "New today", "2 BHK, 645 sq ft"], ["call", "Call the office", "Open until 7 pm"]],
    tabs: [["home", "Home"], ["plan", "Flats"], ["calendar", "Visits"], ["person", "You"]],
  },
  shop: {
    hello: "Hello, Meena",
    card: { title: "Your order", big: "Packed", text: "Arriving today by 6 pm", action: "See order" },
    rows: [["cart", "Order again", "Clay cups, set of 2"], ["parcel", "This week's offer", "Cotton bags, 3 for ₹450"], ["pin", "Delivery", "Within 3 km of the shop"]],
    tabs: [["home", "Home"], ["list", "Shelf"], ["parcel", "Orders"], ["person", "You"]],
  },
};

export type CrmScreen = { title: string; action: string; stages: readonly (readonly [string, number])[]; rows: readonly (readonly [name: string, need: string, when: string, stage: 0 | 1 | 2])[] };

export const crms: Record<Trade, CrmScreen> = {
  restaurant: {
    title: "Table requests",
    action: "Confirm Anita's table",
    stages: [["New", 3], ["Confirmed", 5], ["Seated", 2]],
    rows: [["Anita", "Table for 4", "Today, 8 pm", 0], ["Farhan", "Birthday, 20 people", "Saturday", 0], ["Joseph", "Table for 2", "Today, 9 pm", 1], ["Pooja", "Regular, window seat", "Sunday, 1 pm", 1], ["Harpreet", "Office lunch, 12", "Friday", 2]],
  },
  clinic: {
    title: "Visit requests",
    action: "Confirm Imran's visit",
    stages: [["New", 4], ["Confirmed", 6], ["Visited", 9]],
    rows: [["Imran", "Evening sitting", "Today, 5.30 pm", 0], ["Sunita", "Morning sitting", "Tomorrow, 11 am", 0], ["David", "Evening sitting", "Today, 6 pm", 1], ["Kavita", "Morning sitting", "Friday, 10 am", 1], ["Rahul", "Morning sitting", "Today, 10.30 am", 2]],
  },
  coaching: {
    title: "Admission enquiries",
    action: "Remind Riya about the demo",
    stages: [["Demo booked", 4], ["Visited", 3], ["Joined", 8]],
    rows: [["Riya", "Class 11, Physics", "Demo today, 5 pm", 0], ["Aman", "Class 10, Maths", "Demo tomorrow", 0], ["Sana", "Class 12, Chemistry", "Came on Monday", 1], ["Vikas", "Class 10, Science", "Call back today", 1], ["Neha", "Class 11, Maths", "Starts on the 1st", 2]],
  },
  property: {
    title: "Buyers",
    action: "Call Meher",
    stages: [["New need", 5], ["Visit done", 3], ["In discussion", 2]],
    rows: [["Karan", "3 BHK, with a lift", "Visit on Sunday", 0], ["Meher", "2 BHK, near a school", "Call today", 0], ["Suresh", "3 BHK, ground floor", "Visited Saturday", 1], ["Anjali", "Shop, 200 sq ft", "Visited Monday", 1], ["Tarun", "2 BHK, for rent", "Second meeting", 2]],
  },
  shop: {
    title: "Orders",
    action: "Pack Meena's order",
    stages: [["New order", 6], ["Packed", 4], ["Delivered", 11]],
    rows: [["Meena", "Clay cups, 2 sets", "₹560", 0], ["Arjun", "Brass lamp", "₹1,250", 0], ["Lata", "Cotton bags, 3", "₹450", 1], ["Yusuf", "Steel boxes, 4", "₹980", 1], ["Rekha", "Clay cups, 1 set", "₹280", 2]],
  },
};

/** A web app: the fee register of the example coaching centre. */
export const tool = {
  title: "Fees, December",
  sums: [["Paid", "42"], ["Due", "6"]],
  dueOnly: "Due only",
  /** `true` means paid. */
  rows: [["Riya", "Class 11, Physics", "Paid 3 Dec", true], ["Aman", "Class 10, Maths", "Due 5 Dec", false], ["Sana", "Class 12, Chemistry", "Paid 2 Dec", true], ["Vikas", "Class 10, Science", "Due 5 Dec", false], ["Neha", "Class 11, Maths", "Paid 1 Dec", true]],
  action: "Make a receipt",
  menu: ["Students", "Fees", "Batches", "Reports"],
} as const;

/** A dashboard: one evening in the example shop. */
export const dash = {
  title: "Today",
  time: "Updated 8.05 pm",
  sums: [["Sales", "₹18,450"], ["Orders", "26"], ["Still to collect", "₹2,300"]],
  week: "Sales this week",
  /** Day, and thousands of rupees. The last one is today. */
  days: [["Fri", 12.1], ["Sat", 21.4], ["Sun", 24.2], ["Mon", 9.8], ["Tue", 11.6], ["Wed", 14.3], ["Thu", 18.4]],
  value: "₹{n}k",
  low: "Running low",
  stock: [["Brass lamp", "2 left"], ["Clay cups", "4 sets left"], ["Cotton bag", "7 left"]],
} as const;

/** Workflow automation: one visit at the example clinic. `true` means it runs by itself. */
export const flow = {
  title: "One visit, five steps",
  steps: [["10.05 am", "Imran asks for a visit on the website", true], ["10.05 am", "The name goes into the evening list", true], ["10.06 am", "A message confirms the time", true], ["Next day, 4 pm", "A reminder goes out", true], ["5.30 pm", "The doctor sees the patient", false]],
  auto: "By itself",
  you: "You",
  foot: "Every step can be switched off.",
} as const;
