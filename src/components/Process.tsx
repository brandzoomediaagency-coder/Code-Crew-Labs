"use client";

import { useEffect, useRef } from "react";
import { markParts } from "@/content/mark";
import { steps } from "@/content/process";
import { home } from "@/content/home";

/** The logo is put together as the visitor reads the steps: loose, planned, coloured, built, locked. */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-i]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) root.dataset.step = (e.target as HTMLElement).dataset.i;
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="process" className="process" data-step="6">
      <div className="wrap">
        <h2 className="max-w-[12em]">{home.process}</h2>
        <div className="process-in">
          <div className="process-mark">
            <svg viewBox="-24 -24 248 248" aria-hidden="true">
              {Object.entries(markParts).map(([name, d]) => (
                <path key={name} className={`pm pm-${name}`} d={d} />
              ))}
            </svg>
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} data-i={i + 1}>
                <span className="num" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.we}</p>
                <p className="you"><b>From you:</b> {s.you}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
