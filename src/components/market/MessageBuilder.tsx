"use client";

import { useState } from "react";
import { builder } from "@/content/elements";
import { needs, sizes, times, writeMessage, type Need, type Time } from "@/content/enquiry";
import { track } from "@/lib/track";
import { WhatsAppDraft } from "../WhatsAppDraft";
import { Bubble } from "./controls";

/** E14. Three taps. The link carries exactly the message in the bubble. */
export function MessageBuilder() {
  const [need, setNeed] = useState<Need>(needs[0]);
  const [size, setSize] = useState(sizes[needs[0]][0]);
  const [time, setTime] = useState<Time>(times[0]);
  const message = writeMessage(need, size, time);
  return (
    <div className="builder" data-cta="">
      <form onSubmit={(e) => e.preventDefault()}>
        <Row legend={builder.questions[0]} name="b-need" options={needs} value={need} onPick={(v) => { setNeed(v); setSize(sizes[v][0]); }} />
        <Row legend={builder.questions[1]} name="b-size" options={sizes[need]} value={size} onPick={setSize} />
        <Row legend={builder.questions[2]} name="b-time" options={times} value={time} onPick={setTime} />
      </form>
      <div className="builder-out">
        <p>{builder.title}</p>
        <div aria-live="polite"><Bubble key={message}>{message}</Bubble></div>
        <WhatsAppDraft message={message} onOpen={() => track("quote_guide_complete")}>{builder.send}</WhatsAppDraft>
      </div>
    </div>
  );
}

function Row<T extends string>({ legend, name, options, value, onPick }: { legend: string; name: string; options: readonly T[]; value: T; onPick: (v: T) => void }) {
  return (
    <fieldset className="chips">
      <legend>{legend}</legend>
      <div>{options.map((o) => <label key={o} className="chip"><input type="radio" name={name} value={o} checked={o === value} onChange={() => onPick(o)} /><span>{o}</span></label>)}</div>
    </fieldset>
  );
}
