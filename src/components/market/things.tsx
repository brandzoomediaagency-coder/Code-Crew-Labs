import type { ReactNode } from "react";
import type { Stage } from "@/content/stages";
import { KeypadPhone, PackedParcel, Register, Spike, VisitingCard } from "./objects";

/** What lies on the counter today, for each service. */
export const things: Record<Stage["object"], { w: number; x: number; draw: (says: Stage["says"]) => ReactNode }> = {
  card: { w: 230, x: 24, draw: ([name, line] = ["", ""]) => <VisitingCard name={name} line={line} /> },
  parcel: { w: 250, x: 24, draw: () => <PackedParcel /> },
  keypad: { w: 140, x: 28, draw: (says) => <KeypadPhone lines={says} /> },
  register: { w: 330, x: 16, draw: () => <><Register /><g transform="translate(246 0)"><Spike /></g></> },
};
