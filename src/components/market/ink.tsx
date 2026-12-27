import type { ReactNode } from "react";

/** Paint for every drawing. Two tones per object, light first. */
export const paint = {
  ink: ["#1b3145", "#0b1b2a"],
  steel: ["#c3ced2", "#8d9da5"],
  wood: ["#b57a45", "#8a5629"],
  dark: ["#7d4d2a", "#5b3519"],
  red: ["#c8321f", "#97200f"],
  brick: ["#b9482e", "#93331d"],
  teal: ["#00707b", "#00535c"],
  gold: ["#ffb31a", "#d98d00"],
  green: ["#3f7a5c", "#2c5a43"],
  sand: ["#d8a870", "#b98549"],
  white: ["#ffffff", "#dfe8e5"],
  mist: ["#dbe6e2", "#bccdc7"],
  clay: ["#c56f45", "#9c4f2b"],
  brass: ["#d9a63a", "#a97a1b"],
} as const;
export type Paint = keyof typeof paint;

export const SHADE = "#0b1b2a33";

/** The hard shadow of a flat object: falls to the lower right at 60 degrees. */
export function Cast({ x, y, w, h, d }: { x: number; y: number; w: number; h: number; d: number }) {
  const a = d / 2;
  const b = +(d * 0.866).toFixed(1);
  return <path d={`M${x + w} ${y}l${a} ${b}v${h}h${-w}l${-a} ${-b}z`} fill={SHADE} />;
}

type BoxProps = { x: number; y: number; w: number; h: number; c: Paint; d?: number; side?: number; r?: number; children?: ReactNode };

/** A box seen from the front: light face, darker strip on the right. */
export function Box({ x, y, w, h, c, d = 0, side = 0.24, r = 0 }: BoxProps) {
  const s = w * side;
  return (
    <>
      {d > 0 && <Cast x={x} y={y} w={w} h={h} d={d} />}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={paint[c][0]} />
      {s > 0 && <rect x={x + w - s} y={y} width={s} height={h} rx={r} fill={paint[c][1]} />}
    </>
  );
}

/** Any shape in two tones: the whole in light, its right part again in dark. */
export function Two({ d, c, cut, id }: { d: string; c: Paint; cut: number; id: string }) {
  return (
    <>
      <path d={d} fill={paint[c][0]} />
      <clipPath id={id}><path d={d} /></clipPath>
      <rect x={cut} y={-50} width={900} height={900} fill={paint[c][1]} clipPath={`url(#${id})`} />
    </>
  );
}

/** A word painted on a wall or a small board. */
export function Word({ x, y, s, children, c = "#fff", hindi = false, anchor = "middle" }: { x: number; y: number; s: number; children: string; c?: string; hindi?: boolean; anchor?: "start" | "middle" | "end" }) {
  return <text x={x} y={y} fontSize={s} fill={c} textAnchor={anchor} className={hindi ? "word-hindi" : "word"}>{children}</text>;
}
