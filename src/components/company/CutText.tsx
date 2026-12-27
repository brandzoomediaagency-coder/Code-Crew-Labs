"use client";

import { useState } from "react";
import { ownProducts } from "@/content/inner";

const { lines, left } = ownProducts.cut;

/** What ClipGenius does, in one small copy of it: a crossed-out sentence leaves the video too. */
export function CutText() {
  const [cut, setCut] = useState<readonly number[]>([]);
  const seconds = lines.reduce((sum, [, s], i) => (cut.includes(i) ? sum : sum + s), 0);
  const turn = (i: number) => setCut((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));
  return (
    <div className="cut">
      <p className="cut-text">{lines.map(([text], i) => <button key={text} type="button" aria-pressed={cut.includes(i)} onClick={() => turn(i)}><span>{text}</span> </button>)}</p>
      <div className="cut-film" aria-hidden="true">{lines.map(([text, s], i) => <i key={text} style={{ flexGrow: cut.includes(i) ? 0 : s }} data-cut={cut.includes(i) ? "" : undefined} />)}</div>
      <p className="cut-left" role="status">{left(seconds)}</p>
      <span className="tag">Example</span>
    </div>
  );
}
