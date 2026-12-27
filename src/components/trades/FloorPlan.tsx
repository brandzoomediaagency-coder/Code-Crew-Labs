"use client";

import { useState } from "react";
import { plans, property as p } from "@/content/trade-demos";
import { Answer, OwnHead, Pick } from "./controls";

type Home = (typeof p.homes)[number];
const tone = { bed: "#f6e3cf", wet: "#d3e6e4", cook: "#e6ead4" } as const;

/** Three keys on hooks. Each one opens its own plan. */
export function FloorPlan({ ours }: { ours: string }) {
  const [deal, setDeal] = useState<(typeof p.deals)[number]>(p.deals[0]);
  const [home, setHome] = useState<Home>("2 BHK");
  const [day, setDay] = useState<(typeof p.visit)[number]>(p.visit[0]);
  return (
    <form className="flat" onSubmit={(e) => e.preventDefault()}>
      <Pick className="hooks" legend="Size" hide options={p.homes} value={home} onPick={setHome} face={(o) => <><Hook />{o}</>} />
      <div className="flat-sheet"><OwnHead trade="property" /><span className="tag">Example</span><Drawing key={home} home={home} /></div>
      <div className="flat-side">
        <Pick legend="Rent or buy" hide options={p.deals} value={deal} onPick={setDeal} />
        <dl>{[p.area[home], p.floor, p.registration].map((d, i) => <div key={p.facts[i]}><dt>{p.facts[i]}</dt><dd>{d}</dd></div>)}</dl>
        <Pick legend={p.day} options={p.visit} value={day} onPick={setDay} />
        <Answer message={p.message(home, deal, day)} ours={ours} />
      </div>
    </form>
  );
}

function Hook() {
  return <svg viewBox="0 0 40 62" aria-hidden="true"><path fill="none" stroke="#5d6d75" strokeWidth="3" d="M20 0v7a5 5 0 005 5" /><path fill="none" stroke="#8d9da5" strokeWidth="5" d="M14 14h12l6 10-6 10H14L8 24z" /><path fill="#8d9da5" d="M17 34h6v28h-6zM23 46h7v5h-7zM23 55h5v5h-5z" /></svg>;
}

function Drawing({ home }: { home: Home }) {
  const d = plans[home];
  const [sx, sy, sw, sh] = d.sofa;
  const [cx, cy, cw, ch] = d.counter;
  const [tx, ty, tw, th] = d.table;
  return (
    <svg className="plan" viewBox="0 0 300 190" role="img" aria-label={`Floor plan of a ${home}: ${d.rooms.map(([r]) => r.toLowerCase()).join(", ")}`}>
      <path fill="#fffaf0" d={d.outer} />
      {d.floors.map(([t, x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={tone[t]} />)}
      {d.beds.map(([x, y, w, h]) => <g key={`${x}-${y}`}><rect x={x} y={y} width={w} height={h} fill="#fff" stroke="#b98549" /><path fill="#00707b" d={`M${x + 0.5} ${y + h * 0.42}h${w - 1}v${h * 0.58 - 0.5}h${1 - w}z`} /><path fill="#dbe6e2" d={`M${x + 4} ${y + 4}h${w / 2 - 6}v${h * 0.24}h${6 - w / 2}zM${x + w / 2 + 2} ${y + 4}h${w / 2 - 6}v${h * 0.24}h${6 - w / 2}z`} /></g>)}
      <rect x={sx} y={sy} width={sw} height={sh} fill="#c8321f" /><path fill="#97200f" d={sw > sh ? `M${sx} ${sy}h${sw}v4h-${sw}z` : `M${sx} ${sy}h4v${sh}h-4z`} /><rect x={tx} y={ty} width={tw} height={th} fill="#b57a45" />
      <rect x={cx} y={cy} width={cw} height={ch} fill="#8d9da5" /><circle cx={cx + 6} cy={cy + ch / 2} r="2.6" fill="#0b1b2a" /><circle cx={cx + 13} cy={cy + ch / 2} r="2.6" fill="#0b1b2a" /><rect x={cx + cw - 11} y={cy + 2.500} width="8" height={ch - 5} fill="#eef3f1" />
      {d.toilets.map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="4.6" fill="#fff" stroke="#8d9da5" /><path fill="#8d9da5" d={`M${x - 5} ${y + 5}h10v3h-10z`} /></g>)}
      <path className="doors" d={d.doors} />
      <path pathLength="1" className="walls inner" d={d.inner} /><path pathLength="1" className="walls" d={d.outer} /><path className="glass" d={d.windows} />
      {d.rooms.map(([room, x, y], i) => <text key={i} x={x} y={y}>{room}</text>)}
    </svg>
  );
}
