"use client";

import { useId, useState, type ReactNode } from "react";
import { quoteLabel } from "@/content/home";
import { tradeInfo, type Trade } from "@/content/market";
import { demo } from "@/content/trade-demos";
import { Bubble, NameField } from "../market/controls";
import { Head } from "../market/frames";
import { tellVisitor, useVisitor } from "../market/visitor";
import { WhatsAppDraft } from "../WhatsAppDraft";

/** The visitor's own name on this page's board and example. It stays in this tab. */
export function OwnName({ trade, label }: { trade: Trade; label: string }) {
  const { name } = useVisitor();
  const [typed, setTyped] = useState<string>();
  return <NameField id={useId()} className="own-name" label={label} value={typed ?? name} placeholder={tradeInfo[trade].example} onType={(v) => { setTyped(v); tellVisitor(v.trim(), trade); }} />;
}

export function OwnHead({ trade }: { trade: Trade }) {
  return <Head name={useVisitor().name || tradeInfo[trade].example} />;
}

type PickProps<T extends string> = { legend: string; hide?: boolean; options: readonly T[]; value: T; onPick: (v: T) => void; face?: (o: T) => ReactNode; className?: string };

export function Pick<T extends string>({ legend, hide, options, value, onPick, face, className = "chips" }: PickProps<T>) {
  const name = useId();
  return (
    <fieldset className={className}>
      <legend className={hide ? "sr-only" : undefined}>{legend}</legend>
      <div>{options.map((o) => <label key={o} className="chip"><input type="radio" name={name} checked={o === value} onChange={() => onPick(o)} /><span>{face ? face(o) : o}</span></label>)}</div>
    </fieldset>
  );
}

/** What the owner receives, and the way to have one like it. Our own message carries the name, if there is one. */
export function Answer({ message, ours }: { message: string; ours: string }) {
  const { name } = useVisitor();
  return (
    <div className="answer">
      <p className="answer-note">{demo.note}</p>
      <div aria-live="polite"><Bubble>{message}</Bubble></div>
      <WhatsAppDraft message={demo.named(ours, name)}>{quoteLabel}</WhatsAppDraft>
    </div>
  );
}
