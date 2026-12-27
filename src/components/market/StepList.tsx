import { steps, type Step } from "@/content/process";

/** E11. A real sequence, so it carries numbers. */
export function StepList({ items = steps, from = "From you" }: { items?: readonly Step[]; from?: string }) {
  return (
    <ol className="step-list">
      {items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.we}</p><p><b>{from}</b> {s.you}</p></li>)}
    </ol>
  );
}
