import { Painted, type Fit } from "./Painted";

/** How the letters fit each painted thing, and the width of the sample name before the page can measure it. */
export const boardFit: Fit = { ratio: 4.3, one: 0.7, two: 0.4 };
export const headFit: Fit = { ratio: 5, one: 0.62, two: 0.37 };
export const SEED = 6.25;

/**
 * D1. The painted board: two steel straps, a tube light, a painted border with corner flowers, and live text.
 * It fills its positioned parent or its own CSS size. `lit` is the evening version.
 */
export function Board({ text, lit = false, hidden = false, className = "", says = "Painted signboard" }: { text: string; lit?: boolean; hidden?: boolean; className?: string; /** What a screen reader hears before the name. */ says?: string }) {
  return (
    <div className={`board ${className}`} data-lit={lit ? "" : undefined} role={hidden ? undefined : "img"} aria-label={hidden ? undefined : `${says}: ${text}`} aria-hidden={hidden || undefined}>
      <i className="board-strap" /><i className="board-strap" />
      <i className="board-tube" />
      <div className="board-face" data-face={hidden ? undefined : ""}>
        <i className="board-line" />
        <Corner /><Corner /><Corner /><Corner />
        <Painted text={text} seed={SEED} fit={boardFit} />
      </div>
    </div>
  );
}

/** Painted corner: half a lotus, the way sign-painters fill the space beside the name. */
function Corner() {
  return (
    <svg className="board-corner" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M0 0h34q-2 12-12 13 6 8-2 9-1 8-9 2-1 10-11 10z" /><circle cx="29" cy="24" r="3" /><circle cx="24" cy="29" r="3" />
    </svg>
  );
}
