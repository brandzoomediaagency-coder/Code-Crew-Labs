import type { IconName } from "@/components/market/Icon";
import type { Trade } from "./market";

/* Sample content for the example app and CRM screens. Names, prices and times are made up, and the screens say "Example". */

type AppScreen = {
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

type CrmScreen = { title: string; stages: readonly (readonly [string, number])[]; rows: readonly (readonly [name: string, need: string, when: string, stage: 0 | 1 | 2])[] };

export const crms: Record<Trade, CrmScreen> = {
  restaurant: {
    title: "Table requests",
    stages: [["New", 3], ["Confirmed", 5], ["Seated", 2]],
    rows: [["Anita", "Table for 4", "Today, 8 pm", 0], ["Farhan", "Birthday, 20 people", "Saturday", 0], ["Joseph", "Table for 2", "Today, 9 pm", 1], ["Pooja", "Regular, window seat", "Sunday, 1 pm", 1], ["Harpreet", "Office lunch, 12", "Friday", 2]],
  },
  clinic: {
    title: "Visit requests",
    stages: [["New", 4], ["Confirmed", 6], ["Visited", 9]],
    rows: [["Imran", "Evening sitting", "Today, 5.30 pm", 0], ["Sunita", "Morning sitting", "Tomorrow, 11 am", 0], ["David", "Evening sitting", "Today, 6 pm", 1], ["Kavita", "Morning sitting", "Friday, 10 am", 1], ["Rahul", "Morning sitting", "Today, 10.30 am", 2]],
  },
  coaching: {
    title: "Admission enquiries",
    stages: [["Demo booked", 4], ["Visited", 3], ["Joined", 8]],
    rows: [["Riya", "Class 11, Physics", "Demo today, 5 pm", 0], ["Aman", "Class 10, Maths", "Demo tomorrow", 0], ["Sana", "Class 12, Chemistry", "Came on Monday", 1], ["Vikas", "Class 10, Science", "Call back today", 1], ["Neha", "Class 11, Maths", "Starts on the 1st", 2]],
  },
  property: {
    title: "Buyers",
    stages: [["New need", 5], ["Visit done", 3], ["In discussion", 2]],
    rows: [["Karan", "3 BHK, with a lift", "Visit on Sunday", 0], ["Meher", "2 BHK, near a school", "Call today", 0], ["Suresh", "3 BHK, ground floor", "Visited Saturday", 1], ["Anjali", "Shop, 200 sq ft", "Visited Monday", 1], ["Tarun", "2 BHK, for rent", "Second meeting", 2]],
  },
  shop: {
    title: "Orders",
    stages: [["New", 6], ["Packed", 4], ["Delivered", 11]],
    rows: [["Meena", "Clay cups, 2 sets", "₹560", 0], ["Arjun", "Brass lamp", "₹1,250", 0], ["Lata", "Cotton bags, 3", "₹450", 1], ["Yusuf", "Steel boxes, 4", "₹980", 1], ["Rekha", "Clay cups, 1 set", "₹280", 2]],
  },
};
