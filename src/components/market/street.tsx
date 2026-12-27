import { Box, Cast, SHADE, Two, Word, paint, type Paint } from "./ink";

/* Things that stand in the lane. The ground line is y = 0, so each one is placed with a translate. */

export function Shutter({ x, y, w, h, tone = "#c9d6d1", line = "#a9bab4", lock = true }: { x: number; y: number; w: number; h: number; tone?: string; line?: string; lock?: boolean }) {
  const slats = Array.from({ length: Math.floor((h - 16) / 12) }, (_, i) => y + 10 + i * 12);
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
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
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

export function Wires({ w, y, sag = 26 }: { w: number; y: number; sag?: number }) {
  return (
    <g fill="none" stroke="#0b1b2a">
      <path strokeWidth="2.4" d={`M0 ${y}Q${w * 0.3} ${y + sag} ${w * 0.55} ${y - 4}T${w} ${y - 10}`} />
      <path strokeWidth="1.6" d={`M0 ${y + 8}Q${w * 0.26} ${y + sag * 1.9} ${w * 0.55} ${y}T${w} ${y + 2}`} />
      <path strokeWidth="1.6" d={`M0 ${y - 10}Q${w * 0.34} ${y + sag * 0.7} ${w * 0.55} ${y - 8}T${w} ${y - 24}`} />
    </g>
  );
}

export function Pigeon({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return <path transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} fill="#5d6f7a" d="M0 0q-2-12 8-14 2-6 8-6 5 0 6 4l4 2-4 1q-1 12-10 14l-3 0-14 5z" />;
}

/** The upper floor every building has: a barred window, a washing line, a parapet. */
export function UpperFloor({ x, w, y, h, wall, trim, wash = true }: { x: number; w: number; y: number; h: number; wall: [string, string]; trim: string; wash?: boolean }) {
  const win = (wx: number, id: number) => (
    <g key={id}>
      <path fill={SHADE} d={`M${wx + 6} ${y + 34 + 10}h74v${h - 56}h-74z`} />
      <path fill="#fff" d={`M${wx} ${y + 34}h74v${h - 58}h-74z`} />
      <path fill="#21414d" d={`M${wx + 6} ${y + 40}h62v${h - 70}h-62z`} /><path fill="#3a606b" d={`M${wx + 6} ${y + 40}h30v${h - 70}h-30z`} />
      <path stroke="#c3ced2" strokeWidth="2" d={[16, 26, 36, 46, 56].map((b) => `M${wx + b + 1} ${y + 40}v${h - 70}`).join("")} />
      <path fill={trim} d={`M${wx - 8} ${y + 26}h90v8h-90z`} />
    </g>
  );
  return (
    <g>
      <path fill={wall[0]} d={`M${x} ${y}h${w}v${h}h-${w}z`} />
      <path fill={trim} d={`M${x - 6} ${y - 8}h${w + 12}v14h-${w + 12}z`} /><path fill={wall[1]} d={`M${x} ${y + 6}h${w}v8h-${w}z`} />
      {w > 420 ? [win(x + 50, 0), win(x + w - 124, 1)] : win(x + w / 2 - 37, 0)}
      {wash && w > 420 && (
        <g>
          <path stroke="#5d6f7a" strokeWidth="1.6" d={`M${x + 140} ${y + 40}h${w - 280}`} />
          <path fill="#fff" d={`M${x + 160} ${y + 40}h46v52h-46z`} /><path fill="#dfe8e5" d={`M${x + 192} ${y + 40}h14v52h-14z`} />
          <path fill="#c8321f" d={`M${x + 220} ${y + 40}h36l-3 40h-30z`} /><path fill="#97200f" d={`M${x + 243} ${y + 40}h13l-3 40h-10z`} />
          <path fill="#ffb31a" d={`M${x + 272} ${y + 40}h70v34h-70z`} /><path fill="#d98d00" d={`M${x + 272} ${y + 66}h70v8h-70z`} />
          <path fill="#00707b" d={`M${x + 356} ${y + 40}h22v58h-22zM${x + 380} ${y + 40}h22v58h-22z`} />
        </g>
      )}
    </g>
  );
}

type NeighbourProps = { x: number; w: number; top: number; board: [ground: string, letters: string, shade: string]; word: string; hindi?: boolean; wall: [string, string]; trim: string; open?: "cloth" | "books" | "shoes" };

/** A quiet shop next door. `top` is its height above the ground line at y = 0. */
export function Neighbour({ x, w, top, board, word, hindi = false, wall, trim, open }: NeighbourProps) {
  const bh = 62;
  const by = -246;
  const s = hindi ? 42 : Math.min(38, (w - 40) / (word.length * 0.56));
  return (
    <g>
      <path fill={wall[0]} d={`M${x} ${-top}h${w}v${top}h-${w}z`} /><path fill={wall[1]} d={`M${x + w - 12} ${-top}h12v${top}h-12z`} />
      {top > 372 && <UpperFloor x={x} w={w - 12} y={-top} h={Math.min(150, top - 266)} wall={wall} trim={trim} wash={false} />}
      {top <= 372 && <path fill={trim} d={`M${x - 4} ${-top - 8}h${w + 8}v12h-${w + 8}z`} />}
      {open ? <Goods x={x + 16} w={w - 44} kind={open} /> : <Shutter x={x + 16} y={by + bh + 10} w={w - 44} h={-by - bh - 10} tone="#cfdad6" line="#b3c2bc" />}
      <Cast x={x + 6} y={by} w={w - 24} h={bh} d={14} />
      <path fill="#22343f" d={`M${x + 6} ${by}h${w - 24}v${bh}h-${w - 24}z`} /><path fill={board[0]} d={`M${x + 10} ${by + 4}h${w - 32}v${bh - 8}h-${w - 32}z`} />
      <Word x={x + w / 2 - 4} y={by + (hindi ? 46 : 45)} s={s} c={board[2]} hindi={hindi}>{word}</Word>
      <Word x={x + w / 2 - 6} y={by + (hindi ? 43 : 42)} s={s} c={board[1]} hindi={hindi}>{word}</Word>
    </g>
  );
}

function Goods({ x, w, kind }: { x: number; w: number; kind: "cloth" | "books" | "shoes" }) {
  const colours = ["#c8321f", "#00707b", "#ffb31a", "#3f7a5c", "#d8a870", "#7d4d2a", "#8fbab1"];
  const n = Math.floor(w / 26);
  return (
    <g>
      <path fill="#3a4f59" d={`M${x} -174h${w}V0h-${w}z`} /><path fill="#2a3d47" d={`M${x} -174h${w}v18h-${w}z`} />
      {kind === "cloth" && Array.from({ length: n }, (_, i) => (
        <g key={i}><path fill={colours[i % 7]} d={`M${x + 8 + i * 26} -156h20v${70 + (i % 3) * 14}h-20z`} /><path fill="#0b1b2a" opacity=".2" d={`M${x + 21 + i * 26} -156h7v${70 + (i % 3) * 14}h-7z`} /></g>
      ))}
      {kind === "books" && [-120, -76].flatMap((y) => [
        <path key={`s${y}`} fill="#8a5629" d={`M${x + 4} ${y}h${w - 8}v6h-${w - 8}z`} />,
        ...Array.from({ length: Math.floor((w - 16) / 11) }, (_, i) => <path key={`${y}${i}`} fill={colours[(i * 3 + (y > -100 ? 2 : 0)) % 7]} d={`M${x + 8 + i * 11} ${y - 28 - (i % 3) * 4}h9v${28 + (i % 3) * 4}h-9z`} />),
      ])}
      {kind === "shoes" && [-124, -88].flatMap((y) => Array.from({ length: Math.floor(w / 38) }, (_, i) => (
        <path key={`${y}${i}`} fill={colours[(i + (y > -100 ? 3 : 0)) % 7]} d={`M${x + 8 + i * 38} ${y}h28v-6q-12-2-16-12h-12z`} />
      )))}
      <Box x={x + 6} y={-46} w={w - 12} h={46} c="dark" side={0.14} /><Box x={x + 2} y={-52} w={w - 4} h={8} c="wood" side={0.14} />
    </g>
  );
}

export function StoneStep({ x, y, w }: { x: number; y: number; w: number }) {
  return <><path fill="#c7d3ce" d={`M${x} ${y}h${w}v16h-${w}z`} /><path fill="#9fb0a9" d={`M${x} ${y + 16}h${w}v8h-${w}z`} /></>;
}

export { Two };
