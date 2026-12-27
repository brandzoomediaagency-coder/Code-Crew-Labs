"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Trade } from "@/content/market";
import { helloFrom } from "@/content/spoken";
import { WhatsAppDraft } from "../WhatsAppDraft";
import { Board } from "../market/Board";
import { Bubble } from "../market/controls";
import { MessageBuilder } from "../market/MessageBuilder";
import { useSpoken } from "../market/Speak";
import { useVisitor } from "../market/visitor";

type Props = { back: ReactNode; front: ReactNode; shops: Record<Trade, ReactNode> };

/**
 * Scene 9. The lane is dark and only the visitor's own board is lit. M8: the first time the lane is in view, the sky
 * darkens and then the light on the board comes up in two steps. The page is sent with the light on.
 */
export function Closing({ back, front, shops }: Props) {
  const { name, trade } = useVisitor();
  const t = useSpoken();
  const message = helloFrom(t, name, trade);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const lane = el.querySelector(".evening")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.light = "off";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.light = "on"; io.disconnect(); } }, { threshold: 0.45 });
    io.observe(lane);
    return () => { io.disconnect(); delete el.dataset.light; };
  }, []);
  return (
    <section ref={ref} id="enquiry" className="dusk" data-own={name ? "" : undefined}>
      <div className="wrap dusk-in" data-cta="">
        {name ? (
          <div className="dusk-own">
            <h2>{name} {t.evening.ready}</h2>
            <div><Bubble note={t.copy.note}>{message}</Bubble><WhatsAppDraft message={message}>{t.copy.send}</WhatsAppDraft></div>
          </div>
        ) : (
          <><h2>{t.evening.h2}</h2><MessageBuilder /></>
        )}
      </div>
      <div className="evening">
        <div className="evening-in">
          <svg viewBox="0 0 1760 584" className="draw night-lane" aria-hidden="true">{back}{shops[trade]}{front}</svg>
          <Board text={name || t.evening.board} says={t.board} lit />
        </div>
      </div>
    </section>
  );
}
