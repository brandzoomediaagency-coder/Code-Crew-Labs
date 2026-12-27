import { Box, Cast, SHADE, Two, Word, paint, type Paint } from "./ink";

/* Things that stand in the lane. The ground line is y = 0, so each one is placed with a translate. */

const rep = <T,>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));
const colours = ["#c8321f", "#00707b", "#ffb31a", "#3f7a5c", "#d8a870", "#7d4d2a", "#8fbab1"];

export function Shutter({ x, y, w, h, tone = "#c9d6d1", line = "#a9bab4", lock = true }: { x: number; y: number; w: number; h: number; tone?: string; line?: string; lock?: boolean }) {
  const slats = rep(Math.floor((h - 16) / 12), (i) => y + 10 + i * 12);
  return (
    <g>
      <path fill={tone} d={`M${x} ${y}h${w}v${h}h-${w}z`} />
      <path stroke={line} strokeWidth="3.5" d={slats.map((s) => `M${x} ${s}h${w}`).join("")} />
      <path fill={SHADE} d={`M${x} ${y}h${w}v14h-${w}z`} />
      <path fill="#7f938c" d={`M${x} ${y + h - 12}h${w}v12h-${w}z`} />
      {lock && <><path fill="#5d6f69" d={`M${x + w * 0.24} ${y + h - 26}h26v6h-26zM${x + w * 0.76 - 26} ${y + h - 26}h26v6h-26z`} /><path fill="none" stroke="#5d6f69" strokeWidth="3" d={`M${x + w / 2 - 5} ${y + h - 10}v-5a5 5 0 0110 0v5`} /><path fill={paint.brass[0]} d={`M${x + w / 2 - 9} ${y + h - 11}h18v13h-18z`} /></>}
    </g>
  );
}

/** Lemon and seven chillies on a thread, hung to keep bad luck away. */
export function Charm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path stroke="#0b1b2a" strokeWidth="1.6" d="M0 0v74" />
      <circle cx="0" cy="20" r="9" fill="#ffd23f" /><path fill="#d9a800" d="M2 11.3a9 9 0 010 17.4z" />
      {rep(7, (i) => (
        <path key={i} fill={i % 2 ? "#2f7a3e" : "#3f9a50"} d={i % 2 ? `M0 ${32 + i * 6}q12 0 17 11-13 1-17-5z` : `M0 ${32 + i * 6}q-12 0-17 11 13 1 17-5z`} />
      ))}
    </g>
  );
}

export function Scooter({ x, y, s = 1, c = "teal" }: { x: number; y: number; s?: number; c?: Paint }) {
  const [a, b] = paint[c];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill={SHADE} d="M6 0h176l12 9H18z" />
      {[34, 156].map((cx) => <g key={cx}><circle cx={cx} cy="-22" r="22" fill="#0b1b2a" /><circle cx={cx} cy="-22" r="10" fill="#c3ced2" /></g>)}
      <path fill={b} d="M2-40q6-26 40-26h38v30H64q-4-16-30-16-16 0-20 12z" />
      <path fill={a} d="M6-52q8-30 44-30h44l-6 34H66q-8-16-32-16-18 0-28 12z" />
      <path fill={b} d="M66-32h60l4-10h14l-4 22H66z" />
      <path fill={a} d="M118-20l-8-70h16l18 40q18 0 24 14l-8 4q-8-10-18-6l-4 18z" />
      <path fill="#0b1b2a" d="M34-94h58q8 0 6 12H40q-10 0-6-12z" />
      <path fill="none" stroke="#5d6d75" strokeWidth="5" strokeLinecap="round" d="M112-92l-6-18h-16" />
      <path fill={a} d="M100-122h20l6 22h-18z" /><circle cx="122" cy="-110" r="6" fill="#fff3cf" />
      <path fill="none" stroke="#5d6d75" strokeWidth="3" d="M104-122l-8-16" /><circle cx="94" cy="-142" r="7" fill="#8d9da5" />
      <path fill="#fff" d="M-2-46h12v10H-2z" />
    </g>
  );
}

/** A fruit seller's cart. */
export function Cart({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const fruit = ["#e58a2b", "#e58a2b", "#e58a2b", "#c8321f", "#c8321f", "#c8321f", "#7fae3a", "#7fae3a", "#7fae3a", "#ffd23f", "#ffd23f", "#ffd23f"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill={SHADE} d="M6 0h210l12 9H20z" />
      <path fill="#5b3519" d="M22-66h8V-4h-8zM196-66h8V-4h-8zM26-160h5v80h-5zM196-160h5v80h-5z" />
      <path fill="#fff" d="M6-176h216v24H6z" /><path fill={paint.red[0]} d={[0, 2, 4, 6].map((i) => `M${6 + i * 31}-176h30v24h-30z`).join("")} />
      <path fill={SHADE} d="M6-156h216v4H6z" />
      {fruit.map((c, i) => <circle key={i} cx={20 + i * 17} cy={-88} r="9.5" fill={c} />)}
      {fruit.slice(0, 11).map((c, i) => <circle key={`b${i}`} cx={28.5 + i * 17} cy={-101} r="9.5" fill={c} />)}
      <Box x={2} y={-82} w={224} h={20} c="wood" side={0.2} />
      {[52, 176].map((cx) => <g key={cx} fill="none"><circle cx={cx} cy="-28" r="26" stroke="#0b1b2a" strokeWidth="5" /><path stroke="#8d9da5" strokeWidth="2" d={`M${cx}-54v52M${cx - 26}-28h52`} /></g>)}
    </g>
  );
}

/** Overhead wires from an electric pole: a sagging bundle, never one neat line. `at` is where the pole stands, 0 to 1. */
export function Wires({ w, y, sag = 26, at = 0.65 }: { w: number; y: number; sag?: number; at?: number }) {
  const p = w * at;
  const line = (d: number, s: number, end: number) => `M0 ${y + d}Q${p * 0.5} ${y + d + s} ${p} ${y - 4 + d / 2}Q${p + (w - p) * 0.5} ${y + d + s * 0.8} ${w} ${y + end}`;
  return (
    <g fill="none" stroke="#0b1b2a">
      <path strokeWidth="2.4" d={line(0, sag * 1.5, -8)} />
      <path strokeWidth="1.6" d={line(8, sag * 2.1, 2)} />
      <path strokeWidth="1.6" d={line(-10, sag * 1.2, -20)} />
    </g>
  );
}

/** The pole the wires hang from, with its meter boxes and a coil of spare cable. */
export function Pole({ x, top }: { x: number; top: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path fill={SHADE} d="M0 0h13l16 10H4z" />
      <path fill={paint.steel[0]} d={`M0 ${-top}h8V0H0z`} /><path fill={paint.steel[1]} d={`M8 ${-top}h5V0H8z`} />
      <path fill={paint.wood[1]} d={`M-26 ${-top + 22}h64v7h-64z`} /><path fill="#fff" d={`M-22 ${-top + 13}h7v9h-7zM27 ${-top + 13}h7v9h-7z`} />
      <g fill="none" stroke="#0b1b2a" strokeWidth="2"><circle cx="6" cy={-top + 62} r="15" /><circle cx="8" cy={-top + 65} r="18" /><path d={`M-18 ${-top + 26}q14 26 22 24`} /></g>
      <path fill={paint.ink[0]} d="M-9-206h31v34h-31z" /><path fill={paint.ink[1]} d="M12-206h10v34H12z" /><path fill={paint.gold[0]} d="M-4-198h11v10h-11z" />
    </g>
  );
}

export function Pigeon({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return <path transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill="#5d6f7a" d="M0 0q-2-12 8-14 2-6 8-6 5 0 6 4l4 2-4 1q-1 12-10 14l-3 0-14 5z" />;
}

/** A street dog, asleep. It is there in the morning and still there at night. */
export function Dog({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill={SHADE} d="M4 0h88l12 8H14z" />
      <path fill="#c98d55" d="M8 0q-12-6-6-20Q12-42 44-42q34 0 44 22 8 16-4 20z" /><path fill="#a56d3b" d="M58-40q24 4 30 20 8 16-4 20H60q16-18-2-40z" />
      <path fill="#c98d55" d="M-8 0q-10-2-8-10 2-8 14-10l8-8 4 8q10 4 8 12-2 8-12 8z" /><path fill="#7d4d2a" d="M6-28l5 10-11 2zM-16-8q-3 1-3 4 2 3 6 2z" /><path fill="none" stroke="#5b3519" strokeWidth="1.8" d="M-6-9q3 2 6 0" />
      <path fill="none" stroke="#a56d3b" strokeWidth="6" strokeLinecap="round" d="M88-6Q70 2 42-4" />
    </g>
  );
}

/** A bench outside the tea stall, with two glasses left on it. */
export function TeaBench({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={SHADE} d="M4 0h112l12 8H16z" />
      <path fill={paint.wood[1]} d="M10-28h8V0h-8zM98-28h8V0h-8z" /><Box x={0} y={-36} w={116} h={9} c="wood" />
      {[34, 54].map((g) => <g key={g}><path fill="#e9f0ef" d={`M${g}-54h12l-2 18h-8z`} /><path fill="#a9622f" d={`M${g + 0.5}-49h11l-1.500 13h-8z`} /></g>)}
    </g>
  );
}

export function Cylinder({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={SHADE} d="M2 0h30l10 7H12z" />
      <path fill={paint.red[0]} d="M0-42q0-14 16-14t16 14v38h-32z" /><path fill={paint.red[1]} d="M21-55q11 2 11 13v38H21z" />
      <path fill={paint.red[1]} d="M3-4h26v4H3z" /><path fill="none" stroke={paint.red[1]} strokeWidth="4" d="M7-54v-11h18v11" /><path fill={paint.brass[0]} d="M13-63h6v8h-6z" />
    </g>
  );
}

export function PlantPot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill={SHADE} d="M4 0h30l10 7H14z" />
      <path fill={paint.green[0]} d="M16-26Q-8-40-4-66q16 8 20 26-2-30 6-46 10 20 4 46 6-16 20-22 0 26-24 36z" /><path fill={paint.green[1]} d="M22-86q10 20 4 46 6-16 20-22 0 26-24 36z" />
      <path fill={paint.clay[0]} d="M2-28h36l-5 28H7z" /><path fill={paint.clay[1]} d="M28-28h10l-5 28h-8z" /><path fill={paint.clay[1]} d="M0-32h40v6H0z" />
    </g>
  );
}

/** A folding board on the pavement, two short words. */
export function PavementBoard({ x, y, words, hindi = false, c }: { x: number; y: number; words: [string, string]; hindi?: boolean; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={SHADE} d="M4 0h62l14 9H20z" />
      <path fill={paint.wood[1]} d="M4-88h7L6 0H-2zM59-88h7l6 88h-8z" /><path fill={paint.wood[0]} d="M4-92h62l2 78H2z" /><path fill={c} d="M9-86h52l2 66H7z" />
      <Word x={35} y={-57} s={25} c="#ffd27a" hindi={hindi}>{words[0]}</Word><Word x={35} y={-30} s={25} hindi={hindi}>{words[1]}</Word>
    </g>
  );
}

export function Crates({ x, y }: { x: number; y: number }) {
  const crate = (cx: number, cy: number, c: Paint) => (
    <g key={`${cx}${cy}`}>
      {rep(4, (i) => <path key={i} fill={i % 2 ? "#7d4d2a" : "#3f7a5c"} d={`M${cx + 6 + i * 13} ${cy - 13}h3v-6h4v6h3v14h-10z`} />)}
      <Box x={cx} y={cy} w={58} h={26} c={c} side={0.2} /><path fill="#0b1b2a" opacity=".28" d={`M${cx + 8} ${cy + 8}h12v5h-12zM${cx + 24} ${cy + 8}h12v5h-12z`} />
    </g>
  );
  return <g transform={`translate(${x} ${y})`}><path fill={SHADE} d="M4 0h58l12 8H16z" />{crate(0, -52, "gold")}{crate(0, -26, "red")}</g>;
}

/** A ramp with a rail, beside the steps. */
export function Ramp({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#c7d3ce" d="M0-24L104 0H0z" /><path fill="#9fb0a9" d="M0-24l104 24h-9L0-20z" />
      <path fill="none" stroke={paint.steel[1]} strokeWidth="4" d="M6-22v-44l84 20v44M48-12v-44" />
    </g>
  );
}

/* ---- upper floors ---- */

type Wall = readonly [string, string];
type Storey = { x: number; w: number; y: number; h: number; wall: Wall; trim: string };

function Pane({ x, y, w, h, trim, bars = 0, cill = true }: { x: number; y: number; w: number; h: number; trim: string; bars?: number; cill?: boolean }) {
  return (
    <g>
      <path fill={SHADE} d={`M${x + 5} ${y + 9}h${w}v${h}h-${w}z`} /><path fill="#fff" d={`M${x} ${y}h${w}v${h}h-${w}z`} />
      <path fill="#21414d" d={`M${x + 5} ${y + 5}h${w - 10}v${h - 10}h-${w - 10}z`} /><path fill="#3a606b" d={`M${x + 5} ${y + 5}h${(w - 10) * 0.46}v${h - 10}h-${(w - 10) * 0.46}z`} />
      {bars > 0 && <path stroke="#c3ced2" strokeWidth="2" d={rep(bars, (i) => `M${x + 5 + ((i + 1) * (w - 10)) / (bars + 1)} ${y + 5}v${h - 10}`).join("")} />}
      {cill && <path fill={trim} d={`M${x - 7} ${y - 8}h${w + 14}v8h-${w + 14}z`} />}
    </g>
  );
}

function AirCooler({ x, y }: { x: number; y: number }) {
  return <g><Cast x={x} y={y} w={58} h={36} d={10} /><path fill="#f4f7f5" d={`M${x} ${y}h58v36h-58z`} /><circle cx={x + 22} cy={y + 18} r="13" fill="#b4c2bc" /><path fill="none" stroke="#f4f7f5" strokeWidth="2" d={`M${x + 22} ${y + 5}v26M${x + 9} ${y + 18}h26`} /><path fill="#b4c2bc" d={`M${x + 42} ${y + 7}h11v3h-11zM${x + 42} ${y + 14}h11v3h-11zM${x + 42} ${y + 21}h11v3h-11z`} /><path fill={paint.steel[1]} d={`M${x + 4} ${y + 36}h5v8h-5zM${x + 49} ${y + 36}h5v8h-5z`} /></g>;
}

function Railing({ x, y, w, c }: { x: number; y: number; w: number; c: string }) {
  return <g><path fill="none" stroke={c} strokeWidth="3" d={rep(Math.floor(w / 13), (i) => `M${x + 7 + i * 13} ${y}v30`).join("")} /><path fill={c} d={`M${x} ${y - 4}h${w}v6h-${w}z`} /><path fill="#b4c2bc" d={`M${x - 6} ${y + 28}h${w + 12}v8h-${w + 12}z`} /></g>;
}

/** Roof line and wall that every upper floor stands on. */
function Wall({ x, w, y, h, wall, trim }: Storey) {
  return <><path fill={wall[0]} d={`M${x} ${y}h${w}v${h}h-${w}z`} /><path fill={trim} d={`M${x - 6} ${y - 8}h${w + 12}v14h-${w + 12}z`} /><path fill={wall[1]} d={`M${x} ${y + 6}h${w}v8h-${w}z`} /></>;
}

export type Trade5 = "restaurant" | "clinic" | "coaching" | "property" | "shop";

/** The floor above the visitor's own shop: 500 wide, 112 high, a different one for each trade. */
export function OwnStorey({ trade, wall, trim }: { trade: Trade5; wall: Wall; trim: string }) {
  return (
    <g>
      <Wall x={0} w={500} y={0} h={112} wall={wall} trim={trim} />
      {trade === "restaurant" && (
        <>
          {[52, 196, 340].map((x) => (
            <g key={x}><Pane x={x} y={36} w={72} h={56} trim={trim} cill={false} bars={0} /><path fill="#fff" d={`M${x - 10} 26h92l-6 22h-80z`} /><path fill={paint.red[0]} d={[0, 2, 4].map((i) => `M${x - 10 + i * 18.4} 26h18.400l${i > 1 ? -2 : 0.6} 22h-16z`).join("")} /></g>
          ))}
          <path fill={paint.steel[0]} d="M446-18h20v130h-20z" /><path fill={paint.steel[1]} d="M459-18h7v130h-7z" /><path fill={paint.steel[1]} d="M438-20h36v7h-36zM444 34h24v5h-24zM444 82h24v5h-24z" />
        </>
      )}
      {trade === "clinic" && (
        <>
          <Cast x={44} y={34} w={250} h={54} d={10} /><path fill="#fff" d="M44 34h250v54H44z" /><path fill="#cfe5e0" d={rep(4, (i) => `M${50 + i * 61} 40h55v42h-55z`).join("")} /><path fill="#e6f2ee" d={rep(4, (i) => `M${50 + i * 61} 82v-24l32-18h20z`).join("")} />
          <path fill={trim} d="M36 26h266v8H36z" /><AirCooler x={338} y={42} /><path fill="none" stroke={paint.steel[1]} strokeWidth="3" d="M396 62h20v50" />
          <Pane x={434} y={36} w={40} h={50} trim={trim} bars={3} />
        </>
      )}
      {trade === "coaching" && rep(4, (i) => 34 + i * 114).map((x, i) => (
        <g key={x}><Pane x={x} y={36} w={54} h={54} trim={trim} bars={i === 1 ? 0 : 3} cill={false} /><Box x={x - 21} y={34} w={20} h={58} c="green" side={0.3} /><Box x={x + 55} y={34} w={20} h={58} c="green" side={0.3} /><path fill="#0b1b2a" opacity=".22" d={`M${x - 18} 44h11v3h-11zM${x - 18} 53h11v3h-11zM${x - 18} 62h11v3h-11zM${x - 18} 71h11v3h-11zM${x + 58} 44h11v3h-11zM${x + 58} 53h11v3h-11zM${x + 58} 62h11v3h-11zM${x + 58} 71h11v3h-11z`} /></g>
      ))}
      {trade === "property" && (
        <>
          <Pane x={36} y={34} w={64} h={52} trim={trim} bars={3} />
          <g transform="translate(0 -12)"><Cast x={150} y={26} w={216} h={78} d={10} /><path fill="#21414d" d="M150 26h216v80H150z" /><path fill="#3a606b" d="M156 32h64v74h-64zM296 32h64v74h-64z" /><path fill="#fff" d="M150 26h216v6H150zM222 32h6v74h-6zM290 32h6v74h-6z" />
          <PlantPot x={168} y={102} s={0.5} /><PlantPot x={326} y={102} s={0.5} /><Railing x={138} y={74} w={240} c={paint.ink[0]} />
          <path fill={paint.red[0]} d="M218 66h80v26h-80z" /><Word x={258} y={85} s={19}>To let</Word></g>
          <Pane x={404} y={34} w={64} h={52} trim={trim} bars={3} />
        </>
      )}
      {trade === "shop" && (
        <>
          <Pane x={50} y={34} w={74} h={54} trim={trim} bars={5} /><Pane x={376} y={34} w={74} h={54} trim={trim} bars={5} />
          <path fill="none" stroke="#5d6f7a" strokeWidth="1.6" d="M132 34q118 14 236 0" />
          <path fill="#fff" d="M150 37h46v52h-46z" /><path fill="#dfe8e5" d="M182 38h14v51h-14z" />
          <path fill="#c8321f" d="M208 39h36l-3 40h-30z" /><path fill="#97200f" d="M231 40h13l-3 39h-10z" />
          <path fill="#ffb31a" d="M256 40h56v36h-56z" /><path fill="#d98d00" d="M256 68h56v8h-56z" />
          <path fill="#00707b" d="M324 39h16v56h-16zM342 38h16v57h-16z" />
        </>
      )}
    </g>
  );
}

type NeighbourProps = {
  x: number; w: number; top: number;
  board: [ground: string, letters: string, shade: string];
  word: string; hindi?: boolean; wall: [string, string]; trim: string;
  open?: "cloth" | "books" | "shoes" | "sweets" | "tea" | "cycles";
  floor?: "bars" | "balcony" | "lattice" | "cooler"; roof?: "tank" | "dish"; shut?: boolean;
};

/** A quiet shop next door. `top` is its height above the ground line at y = 0. */
export function Neighbour({ x, w, top, board, word, hindi = false, wall, trim, open, floor, roof, shut = false }: NeighbourProps) {
  const bh = 62;
  const by = -246;
  const s = hindi ? 42 : Math.min(38, (w - 40) / (word.length * 0.56));
  const mid = x + w / 2 - 6;
  return (
    <g>
      {roof === "tank" && <g><path fill={paint.steel[1]} d={`M${x + 38} ${-top - 16}h6v12h-6zM${x + 82} ${-top - 16}h6v12h-6z`} /><path fill={paint.ink[0]} d={`M${x + 34} ${-top - 58}q0-6 8-6h42q8 0 8 6v42h-58z`} /><path fill={paint.ink[1]} d={`M${x + 76} ${-top - 64}h8q8 0 8 6v42h-16z`} /><path fill={paint.ink[1]} d={`M${x + 52} ${-top - 70}h22v6h-22z`} /></g>}
      {roof === "dish" && <g><path fill={paint.steel[1]} d={`M${x + w - 58} ${-top - 34}h5v30h-5z`} /><path fill="#e9efec" d={`M${x + w - 82} ${-top - 56}q2 34 38 36z`} /><path fill="#b4c2bc" d={`M${x + w - 82} ${-top - 56}q14 26 38 36-8-24-38-36z`} /></g>}
      <path fill={wall[0]} d={`M${x} ${-top}h${w}v${top}h-${w}z`} /><path fill={wall[1]} d={`M${x + w - 12} ${-top}h12v${top}h-12z`} />
      <path fill={trim} d={`M${x - 5} ${-top - 8}h${w + 10}v13h-${w + 10}z`} />
      {floor === "bars" && <Pane x={mid - 37} y={-top + 38} w={74} h={Math.min(92, top - 306)} trim={trim} bars={5} />}
      {floor === "lattice" && [mid - 74, mid + 14].map((lx) => <g key={lx}><path fill={wall[1]} d={`M${lx} ${-top + 34}h60v44h-60z`} /><path fill="none" stroke={trim} strokeWidth="5" d={`M${lx} ${-top + 34}h60v44h-60zM${lx} ${-top + 56}l22-22 38 38M${lx + 22} ${-top + 78}l38-38M${lx} ${-top + 56}l22 22M${lx + 38} ${-top + 34}l-38 38`} /></g>)}
      {floor === "balcony" && <g><path fill="#21414d" d={`M${mid - 32} ${-top + 36}h64v92h-64z`} /><path fill={trim} d={`M${mid - 32} ${-top + 36}h30v92h-30z`} /><path fill="#0b1b2a" opacity=".2" d={`M${mid - 26} ${-top + 46}h18v30h-18z`} /><path fill="#c8321f" d={`M${mid + 14} ${-top + 92}h30v42h-30z`} /><path fill="#ffb31a" d={`M${mid + 14} ${-top + 124}h30v5h-30z`} /><Railing x={mid - 70} y={-top + 96} w={140} c={trim} /></g>}
      {floor === "cooler" && <g><Pane x={mid - 58} y={-top + 38} w={60} h={62} trim={trim} bars={4} /><AirCooler x={mid + 18} y={-top + 62} /></g>}
      {open && !shut ? <Goods x={x + 16} w={w - 44} kind={open} /> : <Shutter x={x + 16} y={by + bh + 10} w={w - 44} h={-by - bh - 10} tone="#cfdad6" line="#b3c2bc" />}
      <Cast x={x + 6} y={by} w={w - 24} h={bh} d={14} />
      <path fill="#22343f" d={`M${x + 6} ${by}h${w - 24}v${bh}h-${w - 24}z`} /><path fill={board[0]} d={`M${x + 10} ${by + 4}h${w - 32}v${bh - 8}h-${w - 32}z`} />
      <Word x={x + w / 2 - 4} y={by + (hindi ? 46 : 45)} s={s} c={board[2]} hindi={hindi}>{word}</Word>
      <Word x={x + w / 2 - 6} y={by + (hindi ? 43 : 42)} s={s} c={board[1]} hindi={hindi}>{word}</Word>
    </g>
  );
}

function Goods({ x, w, kind }: { x: number; w: number; kind: NonNullable<NeighbourProps["open"]> }) {
  const n = Math.floor(w / 26);
  const dark = kind === "sweets" ? ["#f3dcc0", "#d8b98f"] : kind === "tea" ? ["#b98d6a", "#93694a"] : ["#3a4f59", "#2a3d47"];
  const counter = kind !== "cycles";
  return (
    <g>
      <path fill={dark[0]} d={`M${x} -174h${w}V0h-${w}z`} /><path fill={dark[1]} d={`M${x} -174h${w}v18h-${w}z`} />
      {kind === "cloth" && rep(n, (i) => (
        <g key={i}><path fill={colours[i % 7]} d={`M${x + 8 + i * 26} -156h20v${70 + (i % 3) * 14}h-20z`} /><path fill="#0b1b2a" opacity=".2" d={`M${x + 21 + i * 26} -156h7v${70 + (i % 3) * 14}h-7z`} /></g>
      ))}
      {kind === "books" && [-120, -76].flatMap((y) => [
        <path key={`s${y}`} fill="#8a5629" d={`M${x + 4} ${y}h${w - 8}v6h-${w - 8}z`} />,
        ...rep(Math.floor((w - 16) / 11), (i) => <path key={`${y}${i}`} fill={colours[(i * 3 + (y > -100 ? 2 : 0)) % 7]} d={`M${x + 8 + i * 11} ${y - 28 - (i % 3) * 4}h9v${28 + (i % 3) * 4}h-9z`} />),
      ])}
      {kind === "shoes" && [-124, -88].flatMap((y) => [
        <path key={`s${y}`} fill="#8a5629" d={`M${x + 4} ${y}h${w - 8}v5h-${w - 8}z`} />,
        ...rep(Math.floor((w - 8) / 38), (i) => <path key={`${y}${i}`} fill={colours[(i + (y > -100 ? 3 : 0)) % 7]} d={`M${x + 8 + i * 38} ${y}h28v-6q-12-2-16-12h-12z`} />),
      ])}
      {kind === "sweets" && (
        <>
          {[-124, -88].flatMap((y, r) => [
            <path key={`s${y}`} fill={paint.steel[1]} d={`M${x + 4} ${y}h${w - 8}v5h-${w - 8}z`} />,
            ...rep(Math.floor((w - 12) / 46), (i) => {
              const c = [["#e58a2b", "#c06a14"], ["#f7f1e2", "#ddd0b2"], ["#7a3d1e", "#552710"], ["#ffd23f", "#d9a800"]][(i + r) % 4];
              const cx = x + 27 + i * 46;
              return (i + r) % 2
                ? <g key={`${y}${i}`}><path fill={c[0]} d={`M${cx - 17} ${y}v-9h34v9zM${cx - 11} ${y - 10}v-9h22v9z`} /><path fill={c[1]} d={`M${cx + 7} ${y}v-9h10v9zM${cx + 4} ${y - 10}v-9h7v9z`} /></g>
                : <g key={`${y}${i}`} fill={c[0]}>{[[-12, -6], [0, -6], [12, -6], [-6, -16], [6, -16], [0, -26]].map(([a, b]) => <circle key={`${a}${b}`} cx={cx + a} cy={y + b} r="6.6" fill={a > 5 ? c[1] : c[0]} />)}</g>;
            }),
          ])}
        </>
      )}
      {kind === "tea" && (
        <>
          <path fill={paint.wood[1]} d={`M${x + 4} -112h${w - 8}v6h-${w - 8}z`} />
          {rep(Math.floor((w - 16) / 19), (i) => <path key={i} fill={i % 2 ? "#f4f7f3" : "#d9e4e0"} d={`M${x + 9 + i * 19} -132h13l-2 20h-9z`} />)}
          <path fill={paint.ink[0]} d={`M${x + 22} -62h44v12h-44z`} /><path fill="#ffb31a" d={`M${x + 30} -62q4-10 8 0zM${x + 44} -62q4-10 8 0z`} />
          <path fill={paint.steel[0]} d={`M${x + 24} -68l5-24q14-8 28 0l5 24z`} /><path fill={paint.steel[1]} d={`M${x + 48} -96q6 1 9 4l5 24h-12zM${x + 60} -84l16-10 2 5-15 14z`} /><path fill="none" stroke="#5c4b3c" strokeWidth="4" d={`M${x + 31} -94q12-20 24 0`} />
        </>
      )}
      {kind === "cycles" && (
        <>
          {[x + 34, x + 92, x + 150].map((cx, i) => <g key={cx} fill="none"><path stroke="#8d9da5" strokeWidth="2" d={`M${cx} -156v12`} /><circle cx={cx} cy={-116} r="26" stroke={i === 1 ? "#5d6d75" : "#0b1b2a"} strokeWidth="6" /><path stroke="#c3ced2" strokeWidth="1.500" d={`M${cx} -142v52M${cx - 26} -116h52M${cx - 18} -134l36 36M${cx + 18} -134l-36 36`} /></g>)}
          <g transform={`translate(${x + 10} -28) scale(.88)`} fill="none"><circle cx="34" cy="0" r="30" stroke="#0b1b2a" strokeWidth="5" /><circle cx="132" cy="0" r="30" stroke="#0b1b2a" strokeWidth="5" /><path stroke={paint.gold[0]} strokeWidth="6" strokeLinejoin="round" d="M34 0l26-46h52M34 0h44l34-46M60-46l18 46M106-56l26 56" /><path stroke="#c3ced2" strokeWidth="5" strokeLinecap="round" d="M92-60h20l4 8" /><path fill="#0b1b2a" d="M44-52h32q4 7-6 8H50z" /></g>
          <Box x={x + w - 34} y={-34} w={28} h={34} c="red" /><path fill={paint.red[1]} d={`M${x + w - 28} -40h16v6h-16z`} />
        </>
      )}
      {counter && <><Box x={x + 6} y={-46} w={w - 12} h={46} c={kind === "tea" ? "brick" : "dark"} side={0.14} /><Box x={x + 2} y={-52} w={w - 4} h={8} c={kind === "sweets" ? "steel" : "wood"} side={0.14} /></>}
      {kind === "cloth" && <g transform={`translate(${x + w - 74} -52)`}><path fill={paint.ink[0]} d="M0 0h50v-6H0zM6-6h10v-24h34v10H22V-6z" /><path fill={paint.ink[1]} d="M40-30h10v12H40z" /><circle cx="54" cy="-24" r="8" fill={paint.brass[0]} /></g>}
    </g>
  );
}

export function StoneStep({ x, y, w }: { x: number; y: number; w: number }) {
  return <><path fill="#c7d3ce" d={`M${x} ${y}h${w}v16h-${w}z`} /><path fill="#9fb0a9" d={`M${x} ${y + 16}h${w}v8h-${w}z`} /></>;
}

export { Two };
