import { rateBoard, type Rate } from "@/content/rate-board";

/** E10 on D6. A painted list in a wooden frame, and a real table for screen readers. The price column appears when prices exist. */
export function RateBoard({ rows = rateBoard.rows }: { rows?: readonly Rate[] }) {
  const priced = rows.some((r) => r.price);
  return (
    <div className="rate">
      <i className="rate-nail" /><i className="rate-nail" />
      <table>
        <caption>{rateBoard.title}</caption>
        <thead className="sr-only"><tr>{rateBoard.head.slice(0, priced ? 3 : 2).map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.item}><th scope="row">{r.item}</th><td>{r.note}</td>{priced && <td>{r.price}</td>}</tr>)}</tbody>
      </table>
    </div>
  );
}
