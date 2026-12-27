"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

/** One painted line and its width, in units of its own font size. */
type Line = { text: string; w: number; /** How far the lowest mark hangs below the letters. */ deep?: number; /** Height of the highest mark, and where the line puts its letters, both from its middle line. */ high?: number; base?: number };
/** `ratio`: the sign's painted width divided by its height. `one` and `two`: the tallest letters on one line and on two, as a share of its height. */
export type Fit = { ratio: number; one: number; two: number };

let brush: CanvasRenderingContext2D | null = null;
function measure(text: string, font: string): Line {
  brush ??= document.createElement("canvas").getContext("2d");
  if (!brush) return { text, w: text.length * 0.55 };
  brush.font = font;
  const m = brush.measureText(text);
  return { text, w: Math.max(0.5, m.width / 100), deep: m.actualBoundingBoxDescent / 100, high: m.actualBoundingBoxAscent / 100, base: (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 200 };
}

/** Hindi letters carry marks above and below, so they are painted a little smaller to stay inside the border. */
const roomFor = (text: string, fit: Fit): Fit => (/[\u0900-\u097f]/.test(text) ? { ratio: fit.ratio * 0.96, one: fit.one * 0.88, two: fit.two * 0.92 } : fit);

/** One line, or the best split into two: whichever gives the bigger letters. Of two equal splits, the more even one. */
function arrange(text: string, font: string, fit: Fit): Line[] {
  const line = (t: string) => measure(t, font);
  const whole = line(text);
  const size = (h: number, w: number) => Math.min(h, fit.ratio / w);
  let best = [whole];
  let bestSize = 0;
  let bestWidth = Infinity;
  const words = text.split(" ");
  for (let i = 1; i < words.length; i++) {
    const pair = [line(words.slice(0, i).join(" ")), line(words.slice(i).join(" "))];
    const width = Math.max(pair[0].w, pair[1].w);
    const s = size(fit.two, width);
    if ((s > bestSize || (s === bestSize && width < bestWidth)) && s > size(fit.one, whole.w) * 1.12) { best = pair; bestSize = s; bestWidth = width; }
  }
  return best;
}

const never = () => () => {};
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A name in sign-painter's letters that always fills its sign. The new part wipes on from left to right, and its
 * shade follows 60 ms later (M1). The parent must be positioned and have a size.
 */
export function Painted({ text, seed, fit: sign, className = "" }: { text: string; seed: number; fit: Fit; className?: string }) {
  const fit = roomFor(text, sign);
  const box = useRef<HTMLSpanElement>(null);
  const before = useRef(text);
  const inBrowser = useSyncExternalStore(never, () => true, () => false);
  const [font, setFont] = useState("");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let live = true;
    const { fontFamily, fontWeight } = getComputedStyle(el);
    const name = `${fontWeight} 100px ${fontFamily}`;
    // Waits for the letters this name needs, then measures again.
    document.fonts.load(name, text).catch(() => {}).then(() => live && setFont(`${name}/*${text}*/`));
    return () => { live = false; };
  }, [text]);

  const face = font.split("/*")[0];
  const lines = inBrowser && face ? arrange(text, face, fit) : [{ text, w: seed }];
  const widest = Math.max(...lines.map((l) => l.w));
  // Stacked letters such as ड्डू hang low. One line of them is centred by its painted height; two lines get smaller until they clear the border.
  const deepest = Math.max(...lines.map((l) => l.deep ?? 0));
  const { deep = 0, high = 0, base = 0 } = lines[0];
  const hangs = lines.length === 1 && deep > 0.32;
  const tall = hangs ? Math.min(fit.one, 0.63 / (high + deep)) : (lines.length > 1 ? fit.two : fit.one) * Math.min(1, 0.32 / Math.max(0.32, deepest));

  useLayoutEffect(() => {
    const old = before.current;
    before.current = text;
    const el = box.current;
    if (!el || old === text || still()) return;
    let same = 0;
    while (same < old.length && old[same] === text[same]) same++;
    if (same >= text.length) return; // letters were rubbed out
    const rows = [...el.querySelectorAll<HTMLElement>("[data-line]")];
    let start = 0;
    for (const row of rows) {
      const own = row.dataset.line ?? "";
      const from = Math.min(1, Math.max(0, (same - start) / own.length));
      start += own.length + 1;
      if (from >= 1) continue;
      const wipe = [{ clipPath: `inset(-25% ${(1 - from) * 100}% -45% -8%)` }, { clipPath: "inset(-25% -12% -45% -8%)" }];
      // A new letter replaces the stroke still being painted, so fast typing never queues.
      row.querySelectorAll<HTMLElement>("span").forEach((layer, i) => {
        layer.getAnimations().forEach((a) => a.cancel());
        layer.animate(wipe, { duration: 140, delay: i === 0 ? 60 : 0, fill: "backwards", easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      });
    }
  }, [text]);

  return (
    <span ref={box} className={`painted ${className}`} style={{ "--fs": `min(${tall * 100}cqh, calc(var(--wide, 88cqw) / ${widest.toFixed(3)}))`, ...(hangs && { "--lift": `${((high - deep) / 2 - base).toFixed(3)}em` }) } as React.CSSProperties} aria-hidden="true">
      {lines.map((l, i) => (
        <span key={i} data-line={l.text} className="painted-line">
          <span className="painted-shade">{l.text}</span>
          <span className="painted-top">{l.text}</span>
        </span>
      ))}
    </span>
  );
}
