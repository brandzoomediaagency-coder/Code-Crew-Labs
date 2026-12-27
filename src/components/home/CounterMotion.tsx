"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { scrollMotion } from "@/lib/scroll-motion";

/**
 * M5. On a wide screen one phone stands still while the text passes. The thing on the counter slides under it and comes
 * up as rows on the screen, tied to the scroll bar, so the visitor can also scroll it back. On a phone the same happens
 * once for the card that has been swiped into view. With reduced motion the screens simply change.
 */
export function CounterMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const items = [...row.querySelectorAll<HTMLElement>(".ct-item")];
    const parts = items.map((item) => {
      const get = (s: string) => item.querySelector<HTMLElement>(s)!;
      return { item, words: get(".ct-words"), stage: get(".ct-stage"), thing: get(".ct-thing"), phone: get(".handset"), page: get(".phone-screen > *"), rows: [...item.querySelectorAll<HTMLElement>(".phone-screen > * > *")] };
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const wide = matchMedia("(min-width: 900px)");
    const oneStage = matchMedia("(min-width: 900px) and (scripting: enabled)");

    const start = (): (() => void) => {
      if (oneStage.matches) {
        const line = new IntersectionObserver((seen) => {
          for (const e of seen) if (e.isIntersecting) row.dataset.now = String(parts.findIndex((p) => p.words === e.target));
        }, { rootMargin: "-55% 0px -44% 0px" });
        parts.forEach((p) => line.observe(p.words));
        const stop = still.matches ? () => {} : scrollMotion(row, (gsap) => {
          parts.forEach(({ words, thing, phone, page, rows }, i) => {
            const under = phone.getBoundingClientRect().left - thing.getBoundingClientRect().left - thing.offsetWidth * 0.3;
            const [slide, show, rowsEnd] = i ? [0.13, 0.22, 0.44] : [0.28, 0.36, 0.56];
            const t = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: words, start: "top 55%", end: "bottom 55%", scrub: true } });
            t.set({}, {}, 1);
            if (i) t.fromTo(thing, { y: -46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.1, ease: "power1.in" }, 0);
            t.fromTo(thing, { x: 0 }, { x: under, duration: 0.2, ease: "power1.inOut" }, slide);
            t.fromTo(page, { opacity: 0 }, { opacity: 1, duration: 0.03 }, show);
            t.fromTo(rows, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.08, stagger: (rowsEnd - show - 0.08) / Math.max(1, rows.length - 1) }, show + 0.02);
            if (i < parts.length - 1) t.to(page, { opacity: 0, duration: 0.04 }, 0.96).to(thing, { opacity: 0, duration: 0.03 }, 0.95);
          });
        });
        return () => { line.disconnect(); stop(); };
      }
      if (wide.matches || still.matches) return () => {};
      row.dataset.swipe = "";
      const seen = new IntersectionObserver((list) => list.forEach((e) => (e.target as HTMLElement).closest(".ct-item")!.toggleAttribute("data-on", e.isIntersecting)), { threshold: 0.6 });
      parts.forEach((p) => seen.observe(p.stage));
      return () => { seen.disconnect(); delete row.dataset.swipe; };
    };

    let stop = start();
    const again = () => { stop(); stop = start(); };
    // A new width moves the phone, so the distances are measured again. The address bar of a phone changes only the height.
    let width = innerWidth;
    let wait: ReturnType<typeof setTimeout>;
    const resized = () => { if (innerWidth === width) return; width = innerWidth; clearTimeout(wait); wait = setTimeout(again, 200); };
    still.addEventListener("change", again);
    addEventListener("resize", resized);
    return () => { clearTimeout(wait); still.removeEventListener("change", again); removeEventListener("resize", resized); stop(); };
  }, []);

  return <div ref={ref} className="ct-row" data-now="0">{children}</div>;
}
