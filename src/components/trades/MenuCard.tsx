"use client";

import { useState } from "react";
import { restaurant as r } from "@/content/trade-demos";
import { Diet, Photo } from "../market/Preview";
import { Answer, OwnHead, Pick } from "./controls";

type Guests = (typeof r.guests)[number];

/** The menu lies open. Three tables stand beside it, and one of them can be asked for. */
export function MenuCard({ ours }: { ours: string }) {
  const [veg, setVeg] = useState(false);
  const [guests, setGuests] = useState<Guests>("4");
  const [when, setWhen] = useState<(typeof r.when)[number]>(r.when[0]);
  return (
    <form className="menu-in" onSubmit={(e) => e.preventDefault()}>
      <div className="menu-card">
        <OwnHead trade="restaurant" />
        <span className="tag">Example</span>
        <div className="menu-top"><p>{r.hours}</p><label className="toggle"><input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} /><i /><Diet veg />{r.vegOnly}</label></div>
        <div className="menu-pages" data-veg={veg ? "" : undefined}>
          {r.menu.map((g) => (
            <section key={g.name}>
              <h3>{g.name}</h3>
              <ul>
                {g.dishes.map(([dish, price, isVeg, contains]) => {
                  const img = r.photo[dish];
                  return (
                    <li key={dish} hidden={veg && !isVeg} data-photo={img ? "" : undefined}>
                      {img && <Photo name={img} alt="" size={/[456]$/.test(img) ? "crop" : "small"} sizes="76px" />}
                      <span><Diet veg={isVeg} /> <b>{dish}</b>{contains && <small>{r.contains} {contains.toLowerCase()}</small>}</span>
                      <b>{price}</b>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="menu-foot">{r.licence}</p>
      </div>
      <div className="menu-side">
        <Pick className="tables" legend={r.table} options={r.guests} value={guests} onPick={setGuests} face={(o) => <><TableFor n={+o} />{o}</>} />
        <Pick legend={r.time} options={r.when} value={when} onPick={setWhen} />
        <Answer message={r.message(guests, when)} ours={ours} />
      </div>
    </form>
  );
}

/** A table with a chair for each guest. The wider the family, the wider the cloth. */
function TableFor({ n }: { n: number }) {
  const w = 34 + n * 21;
  const left = 100 - w / 2;
  return (
    <svg viewBox="0 0 200 104" className="draw" aria-hidden="true">
      <path fill="#0b1b2a26" d={`M${left + 4} 92h${w}l8 10H${left + 12}z`} />
      {Array.from({ length: n }, (_, i) => left + 10 + ((w - 20) / n) * (i + 0.5)).map((x) => <g key={x}><path fill="#8a5629" d={`M${x - 8} 10h16v36h-16z`} /><path fill="#b57a45" d={`M${x - 8} 10h11v36h-11z`} /><path fill="#5b3519" d={`M${x - 4.500} 17h9v4h-9zM${x - 4.500} 26h9v4h-9z`} /></g>)}
      <path fill="#5d6d75" d={`M${left + 12} 70h6v28h-6zM${left + w - 18} 70h6v28h-6z`} />
      <path fill="#c8321f" d={`M${left} 42h${w}v32H${left}z`} /><path fill="#97200f" d={`M${left + w * 0.76} 42h${w * 0.24}v32h-${w * 0.24}z`} />
      <path fill="#fff" d={`M${left} 42h${w}v5H${left}zM${left} 67h${w}v3H${left}z`} />
      <path fill="#c3ced2" d={`M${100 - 17} 34h34l-3 8h-28z`} /><path fill="#ffb31a" d={`M${100 - 13} 30h26v5h-26z`} />
    </svg>
  );
}
