type Rect = { x: number; y: number; w: number; h: number };

const ARRIVE = "cubic-bezier(0.22, 1, 0.36, 1)";
const MOVE = "cubic-bezier(0.65, 0, 0.35, 1)";
const TOTAL = 1150;
const at = (ms: number) => ms / TOTAL;

export const wantsStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function rectOf(el: Element, stage: DOMRect): Rect {
  const r = el.getBoundingClientRect();
  return { x: r.x - stage.x, y: r.y - stage.y, w: r.width, h: r.height };
}
const inset = (r: Rect, n: number): Rect => ({ x: r.x + n, y: r.y + n, w: r.w - 2 * n, h: r.h - 2 * n });

/** The photo, timings and list of the website settle one after another. This part alone is frame 4 of M2. */
export function settle(stage: HTMLElement, delay = 0): Animation[] {
  return [...stage.querySelectorAll<HTMLElement>("[data-settle]")].map((el, i) =>
    el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 170, delay: delay + i * 40, easing: ARRIVE, fill: "backwards" }),
  );
}

/**
 * M2. A copy of the board drops, folds down along its lower edge, narrows into the phone, and its name becomes the
 * website's header. Everything is flat colour, so it can be stretched with transforms alone and never looks distorted.
 */
export function fold(stage: HTMLElement): { finish: () => void; done: Promise<void> } | null {
  const face = stage.querySelector<HTMLElement>("[data-face]");
  const phone = stage.querySelector<HTMLElement>("[data-phone]");
  const head = stage.querySelector<HTMLElement>("[data-head]");
  if (!face || !phone || !head) return null;

  const box = stage.getBoundingClientRect();
  const B = rectOf(face, box);
  const P = rectOf(phone, box);
  const H = rectOf(head, box);
  const paint = getComputedStyle(face);
  const line = paint.getPropertyValue("--line").trim();
  const ground = paint.backgroundColor;
  const frame = H.x - P.x;
  const F: Rect = { x: B.x, y: B.y + B.h, w: B.w, h: Math.min(B.w * 0.62, P.h * 0.72) };
  const headBottom = H.y + H.h;

  const layer = document.createElement("div");
  layer.className = "fold";
  const sheet = document.createElement("div");
  sheet.className = "fold-sheet";
  const flap = document.createElement("div");
  flap.className = "fold-flap";
  Object.assign(flap.style, { left: `${F.x}px`, top: `${F.y}px`, width: `${F.w}px`, height: `${F.h}px` });
  sheet.append(flap);
  layer.append(sheet);
  const running: Animation[] = [];
  const play = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions = {}) => {
    const a = el.animate(frames, { duration: TOTAL, fill: "both", ...options });
    running.push(a);
    return a;
  };

  /** One flat rectangle that goes from `a` to `b` while the sign narrows. */
  const piece = (color: string, a: Rect, b: Rect, home: HTMLElement = sheet) => {
    const el = document.createElement("i");
    const [ox, oy] = home === flap ? [F.x, F.y] : [0, 0];
    Object.assign(el.style, { left: `${a.x - ox}px`, top: `${a.y - oy}px`, width: `${a.w}px`, height: `${a.h}px`, background: color });
    home.append(el);
    const end = `translate(${b.x - a.x}px, ${b.y - a.y}px) scale(${b.w / a.w}, ${b.h / a.h})`;
    play(el, [
      { transform: "none", easing: "ease-out", offset: 0 },
      { transform: "translateY(6px)", offset: at(120) },
      { transform: "translateY(6px)", easing: MOVE, offset: at(520) },
      { transform: end, offset: at(820) },
      { transform: end, offset: 1 },
    ]);
    return el;
  };

  const border = face.querySelector(".board-line");
  const gap = border ? border.getBoundingClientRect().y - face.getBoundingClientRect().y : 10;
  const t = border ? parseFloat(getComputedStyle(border).borderTopWidth) : 6;
  const bi = inset(B, gap);
  piece("#0b1b2a", F, { x: P.x, y: headBottom - 1, w: P.w, h: P.y + P.h - headBottom + 1 }, flap);
  piece("#fff", { x: F.x + 6, y: F.y, w: F.w - 12, h: F.h - 6 }, { x: H.x, y: headBottom - 1, w: H.w, h: P.y + P.h - headBottom - frame + 1 }, flap);
  piece(line, { x: bi.x, y: F.y, w: t, h: F.h - gap }, { x: P.x, y: headBottom - 1, w: frame, h: P.y + P.h - headBottom + 1 }, flap);
  piece(line, { x: bi.x + bi.w - t, y: F.y, w: t, h: F.h - gap }, { x: P.x + P.w - frame, y: headBottom - 1, w: frame, h: P.y + P.h - headBottom + 1 }, flap);
  piece(line, { x: bi.x, y: F.y + F.h - gap - t, w: bi.w, h: t }, { x: P.x, y: P.y + P.h - frame, w: P.w, h: frame }, flap);
  piece("#0b1b2a", B, { x: P.x, y: P.y, w: P.w, h: headBottom - P.y });
  piece(ground, inset(B, 4), H);
  piece(line, { x: bi.x, y: bi.y, w: bi.w, h: t }, { x: P.x, y: P.y, w: P.w, h: frame });
  piece(line, { x: bi.x, y: bi.y, w: t, h: B.y + B.h - bi.y }, { x: P.x, y: P.y, w: frame, h: headBottom - P.y });
  piece(line, { x: bi.x + bi.w - t, y: bi.y, w: t, h: B.y + B.h - bi.y }, { x: P.x + P.w - frame, y: P.y, w: frame, h: headBottom - P.y });

  play(flap, [
    { transform: "perspective(1100px) rotateX(-92deg)", opacity: 0, offset: 0 },
    { transform: "perspective(1100px) rotateX(-92deg)", opacity: 1, easing: ARRIVE, offset: at(121) },
    { transform: "perspective(1100px) rotateX(0deg)", opacity: 1, offset: at(520) },
    { transform: "perspective(1100px) rotateX(0deg)", opacity: 1, offset: 1 },
  ]);

  // The falling half is in shade until it faces the light.
  const shade = piece("#0b1b2a", F, { x: P.x, y: headBottom - 1, w: P.w, h: P.y + P.h - headBottom + 1 }, flap);
  play(shade, [{ opacity: 0.55, offset: 0 }, { opacity: 0.55, easing: ARRIVE, offset: at(121) }, { opacity: 0, offset: at(520) }, { opacity: 0, offset: 1 }]);

  // The painted name travels on its own, so it stays readable from start to end.
  const T = B;
  const name = document.createElement("div");
  name.className = "fold-name";
  Object.assign(name.style, { left: `${T.x}px`, top: `${T.y}px`, width: `${T.w}px`, height: `${T.h}px` });
  const letters = face.querySelector(".painted");
  if (letters) name.append(letters.cloneNode(true));
  layer.append(name);
  const longest = (el: Element) => Math.max(1, ...[...el.querySelectorAll(".painted-line")].map((l) => l.getBoundingClientRect().width));
  stage.append(layer);
  const small = longest(head) / longest(name);
  const move = (s: number) => `translate(${H.x + H.w / 2 - (T.x + T.w / 2)}px, ${H.y + H.h / 2 - (T.y + T.h / 2)}px) scale(${s})`;
  const mid = Math.min(small * 1.18, small + 0.12);
  play(name, [
    { transform: "none", easing: "ease-out", offset: 0 },
    { transform: "translateY(6px)", offset: at(120) },
    { transform: "translateY(6px)", easing: MOVE, offset: at(520) },
    { transform: move(mid), easing: ARRIVE, offset: at(820) },
    { transform: move(small), offset: 1 },
  ]);

  play(sheet, [{ opacity: 1, offset: 0 }, { opacity: 1, easing: "ease-out", offset: at(830) }, { opacity: 0, offset: at(960) }, { opacity: 0, offset: 1 }]);
  play(phone, [{ opacity: 0, offset: 0 }, { opacity: 0, offset: at(815) }, { opacity: 1, offset: at(820) }, { opacity: 1, offset: 1 }], { fill: "backwards" });
  const headName = head.querySelector(".painted");
  if (headName) play(headName, [{ opacity: 0 }, { opacity: 0 }], { fill: "backwards" });
  running.push(...settle(stage, 820));

  const all = Promise.allSettled(running.map((a) => a.finished));
  return {
    finish: () => running.forEach((a) => { try { a.finish(); } catch {} }),
    done: all.then(() => layer.remove()),
  };
}
