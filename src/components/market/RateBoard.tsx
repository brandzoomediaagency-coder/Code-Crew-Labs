"use client";

import { useState } from "react";
import type { Rate } from "@/content/rate-board";
import { useSpoken } from "./Speak";

/**
 * E10 on D6. A painted list in a wooden frame, and a real table for screen readers. Pointing at a row or tapping it
 * paints a line under it and opens what to tell us (M6). The price column appears when prices exist.
 */
export function RateBoard({ rows: own }: { rows?: readonly Rate[] }) {
  const { rates } = useSpoken();
  const rows = own ?? rates.rows;
  const [open, setOpen] = useState("");
  const priced = rows.some((r) => r.price);
  return (
    <div className="rate">
      <i className="rate-nail" /><i className="rate-nail" />
      <table>
        <caption>{rates.title}</caption>
        <thead className="sr-only"><tr>{rates.head.slice(0, priced ? 3 : 2).map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} data-open={open === r.item ? "" : undefined}>
              <th scope="row"><button type="button" aria-expanded={open === r.item} onClick={() => setOpen(open === r.item ? "" : r.item)}>{r.item}</button></th>
              <td><span className="rate-note">{r.note}</span><span className="rate-tell">{r.tell}</span></td>
              {priced && <td>{r.price}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
