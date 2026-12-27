"use client";

import { useState } from "react";
import { say } from "@/content/spoken";
import { track } from "@/lib/track";
import { WhatsAppDraft } from "../WhatsAppDraft";
import { Bubble } from "./controls";
import { useSpoken } from "./Speak";

/** E14. Three taps. The link carries exactly the message in the bubble. */
export function MessageBuilder() {
  const { ask, builder } = useSpoken();
  const [need, setNeed] = useState(0);
  const [size, setSize] = useState(0);
  const [time, setTime] = useState(0);
  const message = say(ask.line, { need: ask.phrases[need], size: ask.sizes[need][size], when: ask.whens[time] });
  return (
    <div className="builder" data-cta="">
      <form onSubmit={(e) => e.preventDefault()}>
        <Row legend={builder.questions[0]} name="b-need" options={ask.needs} value={need} onPick={(v) => { setNeed(v); setSize(0); }} />
        <Row legend={builder.questions[1]} name="b-size" options={ask.sizes[need]} value={size} onPick={setSize} />
        <Row legend={builder.questions[2]} name="b-time" options={ask.times} value={time} onPick={setTime} />
      </form>
      <div className="builder-out">
        <p>{builder.title}</p>
        <div aria-live="polite"><Bubble key={message}>{message}</Bubble></div>
        <WhatsAppDraft message={message} onOpen={() => track("quote_guide_complete")}>{builder.send}</WhatsAppDraft>
      </div>
    </div>
  );
}

function Row({ legend, name, options, value, onPick }: { legend: string; name: string; options: readonly string[]; value: number; onPick: (v: number) => void }) {
  return (
    <fieldset className="chips">
      <legend>{legend}</legend>
      <div>{options.map((o, i) => <label key={o} className="chip"><input type="radio" name={name} value={o} checked={i === value} onChange={() => onPick(i)} /><span>{o}</span></label>)}</div>
    </fieldset>
  );
}
