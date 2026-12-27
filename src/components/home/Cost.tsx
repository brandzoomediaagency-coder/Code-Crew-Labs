import { en, type Words } from "@/content/words";
import { RateBoard } from "../market/RateBoard";
import { WhatsAppLink } from "../WhatsAppLink";

/** Scene 4. The only full teal section. */
export function Cost({ t = en }: { t?: Words }) {
  const { cost } = t.home;
  return (
    <section id="cost" className="cost">
      <div className="wrap cost-in">
        <div className="cost-words">
          <h2>{cost.h2}</h2>
          <p>{cost.text}</p>
          <p>{cost.time}</p>
          <div data-cta=""><WhatsAppLink message={t.spoken.hello}>{t.spoken.quote}</WhatsAppLink></div>
        </div>
        <RateBoard />
      </div>
    </section>
  );
}
