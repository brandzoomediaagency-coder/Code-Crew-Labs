import { home } from "@/content/home";
import { FoldedMark } from "../market/objects";
import { StepList } from "../market/StepList";
import { StepsMotion } from "./StepsMotion";

/** Scene 6. The three parts of the logo lock together as the steps go by (M7). */
export function Steps() {
  return (
    <section id="process" className="how">
      <StepsMotion>
        <div className="how-mark"><h2>{home.process}</h2><FoldedMark /></div>
        <StepList />
      </StepsMotion>
    </section>
  );
}
