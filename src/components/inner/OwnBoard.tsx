"use client";

import { Board } from "../market/Board";
import { useVisitor } from "../market/visitor";

/** The board shows the name the visitor typed on the homepage, and a sample until then. */
export function OwnBoard({ sample, lit = false }: { sample: string; lit?: boolean }) {
  return <Board text={useVisitor().name || sample} lit={lit} />;
}
