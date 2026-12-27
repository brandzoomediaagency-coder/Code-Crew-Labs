"use client";

import { useId, useState } from "react";
import { coaching as c } from "@/content/trade-demos";
import { Answer, OwnHead, Pick } from "./controls";

type Subject = (typeof c.subjects)[number];

/** The classroom's own board: the batches as a table that can be tapped, and a drawing for the chosen subject. */
export function Blackboard({ ours }: { ours: string }) {
  const [cls, setCls] = useState<(typeof c.classes)[number]>(c.classes[0]);
  const [subject, setSubject] = useState<Subject>("Physics");
  const name = useId();
  const at = c.classes.indexOf(cls);
  return (
    <form className="bb" onSubmit={(e) => e.preventDefault()}>
      <div className="bb-frame">
        <div className="bb-name"><OwnHead trade="coaching" /></div>
        <span className="tag">Example</span>
        <div className="bb-in">
          <div className="bb-list">
            <Pick className="bb-class" legend="Class" hide options={c.classes} value={cls} onPick={setCls} />
            <fieldset>
              <legend className="sr-only">Subject</legend>
              <p aria-hidden="true">{c.head.map((h) => <span key={h}>{h}</span>)}</p>
              {c.subjects.map((s) => <label key={s}><input type="radio" name={name} checked={s === subject} onChange={() => setSubject(s)} /><span><b>{s}</b><span>{c.batches[s].days}</span><span>{c.batches[s].time[at]}</span></span></label>)}
            </fieldset>
            <dl>{[c.teacher, c.size].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
          <Chalk key={subject} subject={subject} />
        </div>
      </div>
      <div className="bb-ledge" aria-hidden="true"><i /><i /><i /></div>
      <div className="bb-foot"><Answer message={c.message(cls, subject, c.batches[subject].days, c.batches[subject].time[at])} ours={ours} /></div>
    </form>
  );
}

/** Drawn stroke by stroke when the subject changes. */
export function Chalk({ subject }: { subject: Subject }) {
  return (
    <svg className="chalk" viewBox="20 6 262 126" aria-hidden="true">
      {subject === "Maths" && <><path pathLength="1" d="M40 112H176" /><path pathLength="1" d="M106 122V22" /><path pathLength="1" className="key" d="M62 32Q106 192 150 32" /><path pathLength="1" className="thin" d="M114 117.500 156 41" /><text x="196" y="52">y = x²</text><text x="196" y="84">dy/dx = 2x</text></>}
      {subject === "Physics" && <><path pathLength="1" d="M36 116H190L36 40Z" /><path pathLength="1" className="key" d="M92 44 122 59 109 85 79 70Z" /><path pathLength="1" className="thin" d="M100 65V104M100 104l-5-8M100 104l5-8" /><path pathLength="1" className="thin" d="M100 65 122 26M122 26l-8 5M122 26v9" /><text x="128" y="32">N</text><text x="106" y="105">mg</text><text x="142" y="111">θ</text><text x="186" y="62">N = mg cos θ</text></>}
      {subject === "Chemistry" && <><path pathLength="1" d="M92 28 126 48V88L92 108 58 88V48Z" /><path pathLength="1" className="thin" d="M92 38 117 53M117 83 92 98M67 83V53" /><path pathLength="1" className="key" d="M126 48 152 33" /><text x="157" y="36">OH</text><text x="196" y="80">C₆H₅OH</text></>}
    </svg>
  );
}
