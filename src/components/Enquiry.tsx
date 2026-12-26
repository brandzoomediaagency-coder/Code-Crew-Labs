"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { needs, sizes, times, writeMessage, type Need, type Time } from "@/content/enquiry";
import { site, whatsappHref } from "@/content/site";
import { track } from "@/lib/track";
import { closing, home } from "@/content/home";
import { WhatsAppIcon } from "./WhatsAppLink";

export function Enquiry() {
  const [need, setNeed] = useState<Need>(needs[0]);
  const [size, setSize] = useState(sizes[needs[0]][0]);
  const [time, setTime] = useState<Time>(times[0]);
  const message = writeMessage(need, size, time);

  // The written message is added at the moment of the click. The link itself stays plain,
  // because analytics tools record link addresses and must never see the visitor's choices.
  function open(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    track("quote_guide_complete");
    const url = whatsappHref(message);
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url; // browsers inside other apps often block new tabs
  }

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
                <a href={whatsappHref()} target="_blank" rel="noopener" className="btn btn-marigold w-full" data-event="whatsapp_click" onClick={open}>
                  <WhatsAppIcon />
                  Send on WhatsApp
                </a>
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
