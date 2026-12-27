import type { ReactNode } from "react";
import { markParts } from "@/content/mark";
import { Box, SHADE, Word, paint } from "./ink";

/* D7. What lies on a shop's counter today. Each one stands on y = 0 and is drawn to the same scale: 1 unit is about 1 mm. */

const rep = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));

/** Red cloth account book, the kind tied shut with a string, lying on a second one. */
export function Register() {
  return (
    <g>
      <path fill={SHADE} d="M-4 0h196l16 14H16z" />
      <path fill={paint.red[1]} d="M-4-24h200V0H-4z" /><path fill="#f3ead2" d="M8-19h188v14H8z" /><path fill="#d9caa0" d="M8-14.500h188v1.800H8zM8-9.500h188v1.800H8z" /><path fill={paint.red[0]} d="M-4-24h200v5H-4z" />
      <path fill={paint.red[0]} d="M10-250h168v226H10z" /><path fill={paint.red[1]} d="M10-250h22v226H10zM150-250h28v226h-28z" /><path fill="#b52a19" d="M32-250h4v226h-4z" />
      <path fill="#f7efd9" d="M48-214h96v64H48z" /><path fill="#e2d4ae" d="M130-214h14v64h-14z" />
      <Word x={90} y={-171} s={31} c="#97200f" hindi>खाता</Word>
      {/* the loops of white running stitch every such book has */}
      <g fill="none" stroke="#fff" strokeWidth="2.600" strokeDasharray="7 5"><path d="M44-240v206M54-34h84M144-34v-206M138-240H54" /><path d="M58-128h22a12 12 0 0112 12 12 12 0 0112-12h28M58-52h22a12 12 0 0012-12 12 12 0 0012 12h28" /></g>
      <path fill="#fff" d="M10-94h168v7H10z" /><path fill="#dfe0d0" d="M150-94h28v7h-28z" />
      <path fill="none" stroke="#fff" strokeWidth="5" d="M92-90q-26-26-34-6 2 14 34 6 26-26 36-8 0 16-36 8l-12 34M94-90l18 30" />
    </g>
  );
}

/** Loose slips pushed down on a spike. */
export function Spike() {
  const slips: readonly [number, number, number, string][] = [[-14, 5, -8, "#ffe9b8"], [-34, -4, 6, "#f7f3e6"], [-55, 3, -4, "#f6d2cb"], [-76, -3, 9, "#f7f3e6"], [-98, 2, -10, "#d6ebe6"]];
  return (
    <g>
      <path fill={SHADE} d="M-52 0h104l14 11H-40z" /><Box x={-52} y={-12} w={104} h={12} c="wood" side={0.26} />
      {slips.map(([y, x, r, c], i) => (
        <g key={i} transform={`translate(${x} ${y - 34}) rotate(${r})`}>
          <path fill={SHADE} d="M-47-24h100l4 7v44h-100z" /><path fill={c} d="M-50-28h100v50H-50z" />
          <path stroke="#0b1b2a" strokeOpacity=".5" strokeWidth="2.500" d={`M-40-15h${[52, 64, 40, 58, 46][i]}M-40-5h${[70, 44, 66, 50, 72][i]}M-40 5h${[34, 58, 48, 30, 40][i]}`} /><path stroke="#97200f" strokeWidth="2.500" d="M24 14h18" />
        </g>
      ))}
      <path fill={paint.steel[1]} d="M-2-214h4v62h-4z" /><path fill={paint.steel[0]} d="M-2-214h2v62h-2z" /><path fill={paint.steel[1]} d="M-2-213L0-228l2 15z" /><circle cy="-152" r="5" fill="#0b1b2a" opacity=".25" />
    </g>
  );
}

/** A visiting card in its stand. The name is a sample. */
export function VisitingCard({ name = "Gupta Store", line = "Home goods and gifts" }: { name?: string; line?: string }) {
  return (
    <g>
      <path fill={SHADE} d="M-12 0h204l14 12H2z" />
      <path fill={SHADE} d="M6-128h180v118H6z" /><path fill="#fff" d="M0-136h180v124H0z" /><path fill={paint.teal[0]} d="M0-136h15v124H0z" /><path fill={paint.gold[0]} d="M15-136h5v124h-5z" />
      <Word x={34} y={-98} s={26} c="#0b1b2a" anchor="start">{name}</Word>
      <text x="34" y="-74" fontSize="14" fill="#41535f" className="word word-text">{line}</text><text x="34" y="-38" fontSize="17" fill="#0b1b2a" className="word">98000 00000</text>
      <Box x={-12} y={-20} w={204} h={20} c="dark" side={0.2} />
    </g>
  );
}

export function Calculator() {
  return (
    <g>
      <path fill={SHADE} d="M2 0h118l14 12H18z" />
      <path fill={paint.ink[0]} d="M0-172q0-6 6-6h108q6 0 6 6V0H0z" /><path fill={paint.ink[1]} d="M100-178h14q6 0 6 6V0h-20z" />
      <path fill="#cfdcc4" d="M12-164h88v36H12z" /><path fill="#b2c3a4" d="M86-164h14v36H86z" /><text x="94" y="-137" fontSize="25" textAnchor="end" fill="#22343f" className="word word-num">4,860</text>
      {rep(20, (i) => {
        const x = 12 + (i % 4) * 25;
        const y = -116 + Math.floor(i / 4) * 22;
        const c = i === 19 ? paint.gold[0] : i % 4 === 3 ? paint.steel[1] : i < 3 ? paint.red[0] : "#f4f7f5";
        return <path key={i} fill={c} d={`M${x} ${y}h20v15h-20z`} />;
      })}
    </g>
  );
}

/** The old phone behind every counter. */
export function KeypadPhone({ lines = ["3 missed", "calls"] }: { lines?: readonly [string, string] }) {
  const size = Math.max(...lines.map((l) => l.length)) > 9 ? 10 : 12.5;
  return (
    <g>
      <path fill={SHADE} d="M2 0h76l14 12H18z" />
      <path fill={paint.ink[0]} d="M0-176q0-14 14-14h52q14 0 14 14v162q0 14-14 14H14Q0 0 0-14z" /><path fill={paint.ink[1]} d="M62-190h4q14 0 14 14v162q0 14-14 14h-4z" />
      <path fill="#5d6d75" d="M28-182h24v4H28z" /><path fill="#bfe3c8" d="M9-168h62v52H9z" /><path fill="#9fcdac" d="M60-168h11v52H60z" />
      <text x="13" y="-146" fontSize={size} fill="#12301e" className="word">{lines[0]}</text><text x="13" y="-130" fontSize={size} fill="#12301e" className="word">{lines[1]}</text>
      <path fill={paint.steel[0]} d="M30-106h20v14H30z" /><path fill="#3f9a50" d="M9-106h17v10H9z" /><path fill={paint.red[0]} d="M54-106h17v10H54z" />
      {rep(12, (i) => <path key={i} fill="#e9f0ef" d={`M${9 + (i % 3) * 22.5} ${-84 + Math.floor(i / 3) * 18}h17v11h-17z`} />)}
    </g>
  );
}

/** Packed, taped, tied, and ready to go out. */
export function PackedParcel() {
  return (
    <g>
      <path fill={SHADE} d="M4 0h196l18 15H24z" />
      <path fill={paint.sand[0]} d="M0-132h196V0H0z" /><path fill={paint.sand[1]} d="M152-132h44V0h-44z" /><path fill="#c08d53" d="M0-132h196v7H0z" />
      <path fill="#efdcbb" d="M84-132h26V0H84z" /><path fill="#dcc294" d="M84-132h26v7H84z" />
      <path fill="#fff" d="M14-102h62v44H14z" /><path stroke="#0b1b2a" strokeOpacity=".6" strokeWidth="3" d="M21-91h34M21-81h46M21-71h28" />
      <path fill="none" stroke={paint.red[0]} strokeWidth="4" d="M0-44h196M130-132V0" /><path fill="none" stroke={paint.red[0]} strokeWidth="4" d="M130-44q-20-20-24-4 4 8 24 4 20-20 26-5-2 11-26 5M130-44l-10 22M130-44l12 20" />
    </g>
  );
}

/** One counter object on its own, for a product stage or a card. */
export function Counter({ children, w = 240, h = 270, x = 20 }: { children: ReactNode; w?: number; h?: number; x?: number }) {
  return <svg viewBox={`${-x} ${-h} ${w} ${h + 18}`} className="draw" aria-hidden="true">{children}</svg>;
}

/** The whole counter with everything on it, as in scene 3. */
export function CounterTop() {
  return (
    <svg viewBox="0 0 1200 420" className="draw" aria-hidden="true">
      <g transform="translate(0 300)"><Box x={0} y={0} w={1200} h={22} c="wood" side={0} /><path fill={paint.wood[1]} d="M0 22h1200v10H0z" /><path fill={paint.dark[0]} d="M0 32h1200v90H0z" /><path fill={paint.dark[1]} d={rep(6, (i) => `M${i * 200 + 188} 32h12v90h-12z`).join("")} /><path fill={SHADE} d="M0 32h1200v14H0z" /></g>
      <g transform="translate(46 300)"><VisitingCard /></g><g transform="translate(286 300)"><KeypadPhone /></g>
      <g transform="translate(420 300)"><PackedParcel /></g><g transform="translate(680 300)"><Register /></g><g transform="translate(944 300)"><Spike /></g><g transform="translate(1046 300)"><Calculator /></g>
    </svg>
  );
}

/* ---- D8. Three keys on a hexagon ring ---- */

const hex = (r: number) => rep(6, (i) => { const a = (Math.PI / 180) * (60 * i); return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`; }).join("L");
/** One key hanging from the ring: a tab with the hole, a six-sided plastic head that carries the word, and the blade. */
const HEAD = "M-13 0h26v34h17l25 43-25 43h-60l-25-43 25-43h17z";
const blade = ["M-9 116h18v72l-6 10h-8l-4-10zM9 150h10v9H14v8H9zM9 175h7v7H9z", "M-9 116h18v72l-6 10h-8l-4-10zM9 144h8v8H9zM9 160h11v9H9zM9 176h6v7H9z", "M-9 116h18v72l-6 10h-8l-4-10zM9 152h11v8H9zM9 170h8v12H9z"];
const TURN = 51;

function Key({ word, c, turn, i }: { word: string; c: readonly [string, string]; turn: number; i: number }) {
  return (
    <g transform={`rotate(${turn}) translate(0 47)`}>
      <path fill={paint.brass[0]} d={blade[i]} /><path fill={paint.brass[1]} d="M3 116h6v72l-6 10z" />
      <path fill={c[0]} fillRule="evenodd" d={`${HEAD}M0 7a10 10 0 100 20 10 10 0 000-20z`} /><path fill={c[1]} d="M20 34h10l25 43-25 43H20l25-43z" />
      <text y="84" fontSize="21" textAnchor="middle" fill={i === 1 ? "#0b1b2a" : "#fff"} className="word">{word}</text>
    </g>
  );
}

export function KeyRing({ words = ["Code", "Domain", "Accounts"] }: { words?: readonly [string, string, string] }) {
  return (
    <svg viewBox="-212 -86 424 340" className="draw key-ring" role="img" aria-label={`Three keys on a ring: ${words.join(", ")}`}>
      <g opacity=".2" fill="#0b1b2a" transform="translate(7 12)">
        {[TURN, 0, -TURN].map((t, i) => <path key={t} transform={`rotate(${t}) translate(0 47)`} d={HEAD + blade[i]} />)}
        <path fill="none" stroke="#0b1b2a" strokeWidth="10" d={`M${hex(74)}Z`} />
      </g>
      <Key word={words[0]} c={paint.teal} turn={TURN} i={0} /><Key word={words[1]} c={paint.gold} turn={0} i={1} /><Key word={words[2]} c={paint.red} turn={-TURN} i={2} />
      <path fill="none" stroke={paint.steel[1]} strokeWidth="10" d={`M${hex(74)}Z`} /><path fill="none" stroke="#e4ebed" strokeWidth="4" d={`M${hex(75.500)}Z`} />
    </svg>
  );
}

/* ---- D9. The three parts of the logo, folded, then locked. The last frame is the logo itself. ---- */

/** `away`: 0 is the finished logo, 1 is fully apart. Phase 4 moves it with the scroll through `--away`. */
export function FoldedMark({ away }: { away?: number }) {
  const fold = { marigold: "M100 -20H220V120L100 42Z", peacock: "M140 60H220V170L140 128Z", ink: "M-20 120L50 128L100 157V200H-20Z" } as const;
  const dark = { marigold: "#d98d00", peacock: "#00535c", ink: "#2a4359" } as const;
  return (
    <svg viewBox="-70 -60 340 320" className="draw folded" aria-hidden="true" style={away === undefined ? undefined : ({ "--away": away } as React.CSSProperties)}>
      {(["ink", "peacock", "marigold"] as const).map((k) => (
        <g key={k} className={`part part-${k}`}>
          <path className="part-shade" fill={SHADE} d={markParts[k]} transform="translate(7 12)" />
          <path fill={k === "ink" ? "#0b1b2a" : k === "peacock" ? "#00707a" : "#ffb31a"} d={markParts[k]} />
          <clipPath id={`cut-${k}`}><path d={markParts[k]} /></clipPath>
          <path className="part-fold" fill={dark[k]} d={fold[k]} clipPath={`url(#cut-${k})`} />
        </g>
      ))}
    </svg>
  );
}

/* ---- D3. A rolling shutter for any width: an HTML box, so it can cover a real screenshot. ---- */

export function RollingShutter({ children, open = false, className = "" }: { children: ReactNode; open?: boolean; className?: string }) {
  return (
    <div className={`roller ${className}`} data-open={open ? "" : undefined}>
      <div className="roller-in">{children}</div>
      <div className="roller-door" aria-hidden="true">
        <svg className="roller-wear" viewBox="0 0 240 60" preserveAspectRatio="xMinYMax meet"><path fill="#9fb0a9" d="M14 38h26l-4 3H18zM60 20h15l3 2H62zM168 44h30l-6 3h-20zM120 26h9v2h-9z" /><path fill="#b98549" opacity=".7" d="M96 49h20l-5 3H99zM206 30h10l-3 3h-6z" /></svg>
        <div className="roller-foot"><i /><b><svg viewBox="0 0 26 34"><path fill="none" stroke="#5d6d75" strokeWidth="4" d="M7 15V9a6 6 0 0112 0v6" /><path fill={paint.brass[0]} d="M2 14h22v19H2z" /><path fill={paint.brass[1]} d="M17 14h7v19h-7z" /><path fill="#0b1b2a" d="M11.500 20h3v6h-3z" /></svg></b><i /></div>
      </div>
    </div>
  );
}
