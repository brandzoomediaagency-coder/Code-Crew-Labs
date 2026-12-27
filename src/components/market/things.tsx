import type { ReactNode } from "react";
import type { Stage } from "@/content/stages";
import { AlarmClock, DeskCalculator, KeypadPhone, PackedParcel, ReceiptBook, Register, Spike, VisitingCard } from "./objects";

/** What lies on the counter today, for each service. */
export const things: Record<Stage["object"], { w: number; x: number; draw: (says: Stage["says"]) => ReactNode }> = {
  card: { w: 230, x: 24, draw: ([name, line] = ["", ""]) => <VisitingCard name={name} line={line} /> },
  parcel: { w: 250, x: 24, draw: () => <PackedParcel /> },
  keypad: { w: 140, x: 28, draw: (says) => <KeypadPhone lines={says} /> },
  receipts: { w: 226, x: 14, draw: () => <ReceiptBook /> },
  calculator: { w: 214, x: 14, draw: () => <DeskCalculator /> },
  clock: { w: 224, x: 26, draw: () => <AlarmClock /> },
  register: { w: 330, x: 16, draw: () => <><Register /><g transform="translate(246 0)"><Spike /></g></> },
};
