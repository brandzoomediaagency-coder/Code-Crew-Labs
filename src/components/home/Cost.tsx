import { home, quoteLabel } from "@/content/home";
import { RateBoard } from "../market/RateBoard";
import { WhatsAppLink } from "../WhatsAppLink";

/** Scene 4. The only full teal section. */
export function Cost() {
  return (
    <section id="cost" className="cost">
      <div className="wrap cost-in">
        <div className="cost-words">
          <h2>{home.cost.h2}</h2>
          <p>{home.cost.text}</p>
          <p>{home.cost.time}</p>
          <div data-cta=""><WhatsAppLink>{quoteLabel}</WhatsAppLink></div>
        </div>
        <RateBoard />
      </div>
    </section>
  );
}
