import { faqs } from "@/content/faqs";
import { home } from "@/content/home";
import { FaqRow } from "../market/FaqRow";

/** Scene 8. Plain on purpose. Two columns of their own, so an answer that opens never moves the other side. */
export function Questions() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <section id="questions" className="ask-us">
      <div className="wrap">
        <h2>{home.questions}</h2>
        <div className="ask-in">{[faqs.slice(0, half), faqs.slice(half)].map((side) => <div key={side[0].q}>{side.map((f) => <FaqRow key={f.q} {...f} />)}</div>)}</div>
      </div>
    </section>
  );
}
