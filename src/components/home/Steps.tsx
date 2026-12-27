import { en, type Words } from "@/content/words";
import { FoldedMark } from "../market/objects";
import { StepList } from "../market/StepList";
import { StepsMotion } from "./StepsMotion";

/** Scene 6. The three parts of the logo lock together as the steps go by (M7). */
export function Steps({ t = en }: { t?: Words }) {
  return (
    <section id="process" className="how">
      <StepsMotion>
        <div className="how-mark"><h2>{t.home.process}</h2><FoldedMark /></div>
        <StepList items={t.steps} from={t.fromYou} />
      </StepsMotion>
    </section>
  );
}
