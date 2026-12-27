"use client";

import { createContext, useContext, type ReactNode } from "react";
import { spokenEn, type Spoken } from "@/content/spoken";

const Words = createContext<Spoken>(spokenEn);

/** Gives the parts below it their words. English needs no provider. */
export function Speak({ words, children }: { words: Spoken; children: ReactNode }) {
  return <Words value={words}>{children}</Words>;
}
export const useSpoken = () => useContext(Words);
