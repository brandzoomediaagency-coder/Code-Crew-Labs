"use client";

import { useId, useState } from "react";
import { clinic as c } from "@/content/trade-demos";
import { Icon } from "../market/Icon";
import { Answer, OwnHead } from "./controls";

type Day = (typeof c.days)[number];

/** The board beside the clinic's door. The switch below it belongs to the reception, and changes the board for everyone. */
export function Week({ ours }: { ours: string }) {
  const [slot, setSlot] = useState<`${Day} ${string}`>("Thu Evening");
  const [away, setAway] = useState(false);
  const name = useId();
  const mark = (on: boolean) => { setAway(on); if (on && slot.startsWith(c.away.day)) setSlot("Fri Evening"); };
  const [day, session] = slot.split(" ") as [Day, string];
  return (
    <form className="week" onSubmit={(e) => e.preventDefault()}>
      <div className="week-board">
        <OwnHead trade="clinic" />
        <span className="tag">Example</span>
        <div className="week-who"><p><b>{c.doctor}</b>{c.degree}</p><p>{c.registration}</p></div>
        <fieldset>
          <legend className="sr-only">{c.week}</legend>
          <ul>
            <li aria-hidden="true"><b>{c.week}</b>{c.sessions.map((s) => <span key={s.name}>{s.name}</span>)}</li>
            {c.days.map((d) => (
              <li key={d}>
                <b aria-hidden="true">{d}</b>
                {c.sessions.map((s) => {
                  const open = (s.days as readonly string[]).includes(d);
                  const gone = away && d === c.away.day;
                  const id = `${d} ${s.name}` as const;
                  if (!open || gone) return <span key={s.name} className="week-none" data-away={open ? "" : undefined}>{open ? c.away.cell : <><i /><em className="sr-only">{c.full[d]} {s.name.toLowerCase()}: {c.none}</em></>}</span>;
                  return <label key={s.name}><input type="radio" name={name} checked={slot === id} onChange={() => setSlot(id)} aria-label={`${c.full[d]} ${s.name.toLowerCase()}, ${s.hours}`} /><span><Icon name="tick" size={20} />{s.hours}</span></label>;
                })}
              </li>
            ))}
          </ul>
        </fieldset>
        <p className="week-news" data-on={away ? "" : undefined} aria-live="polite">{away ? c.away.text : c.bring}</p>
      </div>
      <div className="week-foot">
        <div className="week-away"><label className="toggle"><input type="checkbox" checked={away} onChange={(e) => mark(e.target.checked)} /><i />{c.away.label}</label><p>{c.away.who}</p></div>
        <Answer message={c.message(c.full[day], session)} ours={ours} />
      </div>
    </form>
  );
}
