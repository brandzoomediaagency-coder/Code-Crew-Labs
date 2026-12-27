import { useSyncExternalStore } from "react";
import type { Trade } from "@/content/market";

/** What the visitor told the hero, so the closing scene can greet his shop. Kept in this tab's memory only: never stored, never sent. */
type Visitor = { name: string; trade: Trade };
const nobody: Visitor = { name: "", trade: "shop" };
let now = nobody;
const listeners = new Set<() => void>();

export function tellVisitor(name: string, trade: Trade) {
  now = name ? { name, trade } : nobody;
  listeners.forEach((l) => l());
}
const listen = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const useVisitor = () => useSyncExternalStore(listen, () => now, () => nobody);
