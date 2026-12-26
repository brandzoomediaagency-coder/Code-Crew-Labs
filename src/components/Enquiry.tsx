"use client";

import Link from "next/link";
import { useState } from "react";
import { needs, sizes, times, writeMessage, type Need, type Time } from "@/content/enquiry";
import { site } from "@/content/site";
import { track } from "@/lib/track";
import { closing, home } from "@/content/home";
import { WhatsAppDraft } from "./WhatsAppDraft";

export function Enquiry() {
  const [need, setNeed] = useState<Need>(needs[0]);
  const [size, setSize] = useState(sizes[needs[0]][0]);
  const [time, setTime] = useState<Time>(times[0]);
  const message = writeMessage(need, size, time);

  return (
    <section id="enquiry" className="enquiry" data-cta>
      <div className="wrap">
        <h2 className="max-w-[14em]">{home.enquiry}</h2>
        <div className="enquiry-in">
          <form onSubmit={(e) => e.preventDefault()}>
            <Choice legend="What do you need?" name="need" options={needs} value={need} onPick={(v) => { setNeed(v); setSize(sizes[v][0]); }} />
            <Choice legend="How big is it?" name="size" options={sizes[need]} value={size} onPick={setSize} />
            <Choice legend="How soon?" name="time" options={times} value={time} onPick={setTime} />
          </form>
          <div className="chat">
            <p className="chat-head">Your message to {site.name}</p>
            <div className="chat-body" aria-live="polite">
              <p key={message} className="bubble">{message}</p>
            </div>
            <div className="chat-foot">
              {site.whatsapp ? (
                <WhatsAppDraft message={message} className="w-full" onOpen={() => track("quote_guide_complete")}>
                  Send on WhatsApp
                </WhatsAppDraft>
              ) : (
                <Link href="/contact" className="btn btn-marigold w-full">{closing.form}</Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ChoiceProps<T extends string> = { legend: string; name: string; options: readonly T[]; value: T; onPick: (v: T) => void };

function Choice<T extends string>({ legend, name, options, value, onPick }: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="choices">
        {options.map((o) => (
          <label key={o}>
            <input type="radio" name={name} value={o} checked={o === value} onChange={() => onPick(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
