import type { Trade } from "@/content/market";
import { ClinicInside, CoachingInside, PropertyInside, RestaurantInside, ShopInside } from "./insides";
import { SHADE } from "./ink";
import { Cart, Charm, Crates, Cylinder, Dog, Neighbour, OwnStorey, PavementBoard, Pigeon, PlantPot, Pole, Ramp, Scooter, Shutter, StoneStep, TeaBench, Wires } from "./street";

const inside: Record<Trade, () => React.JSX.Element> = { restaurant: RestaurantInside, clinic: ClinicInside, coaching: CoachingInside, property: PropertyInside, shop: ShopInside };

/** Pillar and trim colours, so each trade's building is its own. */
export const trim: Record<Trade, [string, string]> = {
  restaurant: ["#b9482e", "#93331d"],
  clinic: ["#00707b", "#00535c"],
  coaching: ["#3f7a5c", "#2c5a43"],
  property: ["#d8a870", "#b98549"],
  shop: ["#ffb31a", "#d98d00"],
};
const walls: Record<Trade, [string, string]> = {
  restaurant: ["#fbeee0", "#e6cfb4"],
  clinic: ["#eef5f2", "#cfdfd9"],
  coaching: ["#f3efdf", "#dbd3b4"],
  property: ["#faf4ea", "#e2d2b6"],
  shop: ["#f4f7f5", "#d5e0dc"],
};

/**
 * D2. One shopfront: 500 wide, ground at y = 476. The painted board hangs in front of it, at x 10 to 490 and y 110
 * to 196. `shut` pulls the shutter down for the evening.
 */
export function Front({ trade, shut = false }: { trade: Trade; shut?: boolean }) {
  const [a, b] = trim[trade];
  const Inside = inside[trade];
  return (
    <g>
      <path fill={walls[trade][0]} d="M0 0h500v476H0z" />
      <OwnStorey trade={trade} wall={walls[trade]} trim={a} />
      <path fill={a} d="M0 112h34v364H0zM466 112h34v364h-34z" /><path fill={b} d="M24 112h10v364H24zM490 112h10v364h-10z" /><path fill="#fff" opacity=".85" d="M0 404h34v6H0zM466 404h34v6h-34z" />
      {shut ? <Shutter x={34} y={200} w={432} h={276} /> : <svg x="34" y="202" width="432" height="274" viewBox="0 0 600 380"><Inside /></svg>}
      <path fill="#7f938c" d="M30 190h440v14H30z" /><path fill="#a9bab4" d="M30 190h440v6H30z" /><path fill={SHADE} d="M34 204h432v12H34z" />
      <StoneStep x={14} y={470} w={472} />
      {trade !== "property" && <Charm x={54} y={204} s={0.7} />}
      {!shut && trade === "restaurant" && <Cylinder x={452} y={500} />}
      {!shut && trade === "clinic" && <><Ramp x={486} y={494} /><PlantPot x={6} y={500} s={0.8} /></>}
      {!shut && trade === "coaching" && <PavementBoard x={-26} y={506} words={["नए", "बैच"]} hindi c="#2f5d46" />}
      {!shut && trade === "property" && <><PlantPot x={2} y={500} s={0.9} /><PlantPot x={460} y={500} s={0.9} /></>}
      {!shut && trade === "shop" && <Crates x={-8} y={504} />}
    </g>
  );
}

/** The other shops, left and right of the visitor's own. Ground at y = 0. */
export function LaneBack({ shut = false }: { shut?: boolean }) {
  return (
    <g>
      <Neighbour x={-40} w={250} top={420} board={["#c8321f", "#fff", "#7a170a"]} word="मिठाई" hindi wall={["#f3e3cf", "#dcc4a0"]} trim="#c56f45" floor="balcony" open="sweets" shut={shut} />
      <Neighbour x={210} w={230} top={332} board={["#fff", "#00535c", "#8fbab1"]} word="Tailor" wall={["#d5e4df", "#b6cbc4"]} trim="#00707b" roof="tank" open="cloth" shut={shut} />
      <Neighbour x={440} w={190} top={452} board={["#0b1b2a", "#fff", "#c8321f"]} word="चाय" hindi wall={["#ecd9d0", "#d3b3a5"]} trim="#93331d" floor="bars" open="tea" shut={shut} />
      <Neighbour x={1130} w={260} top={392} board={["#fff", "#c8321f", "#0b1b2a"]} word="Stationery" wall={["#e6e9d6", "#c8cfae"]} trim="#3f7a5c" floor="lattice" open="books" shut={shut} />
      <Neighbour x={1390} w={200} top={462} board={["#00707b", "#ffd27a", "#0b1b2a"]} word="जूते" hindi wall={["#f1e4cf", "#d8c39a"]} trim="#b98549" floor="cooler" shut={shut} />
      <Neighbour x={1590} w={260} top={346} board={["#97200f", "#fff", "#0b1b2a"]} word="Cycle works" wall={["#d9e3e6", "#b9c9ce"]} trim="#4d6a78" roof="dish" open="cycles" shut={shut} />
    </g>
  );
}

/* D5, morning, in three layers so that only the visitor's shop changes with the trade: 1760 x 584, ground at 500. */

export function LaneBehind() {
  return (
    <>
      <g className="lane-back" transform="translate(0 500)"><LaneBack /></g>
      <path fill={SHADE} d="M1130 40l30 52v408h-30z" />
      <path fill="#cfd8d4" d="M0 500h1760v90H0z" /><path fill="#b4c2bc" d="M0 500h1760v6H0z" />
    </>
  );
}
export const LaneShop = ({ trade }: { trade: Trade }) => <g transform="translate(630 24)"><Front trade={trade} /></g>;
export function LaneBefore() {
  return (
    <g className="lane-front">
      <g transform="translate(1142 512)"><Pole x={0} top={500} /></g>
      <Wires w={1760} y={36} sag={34} />
      <Pigeon x={318} y={73} /><Pigeon x={362} y={76} flip />
      <Cart x={196} y={536} s={0.86} /><TeaBench x={470} y={522} />
      <Scooter x={1400} y={530} s={0.78} c="teal" />
    </g>
  );
}

/** The whole morning lane as one picture. */
export function Lane({ trade }: { trade: Trade }) {
  return <svg viewBox="0 0 1760 584" className="draw" aria-hidden="true"><LaneBehind /><LaneShop trade={trade} /><LaneBefore /></svg>;
}

/**
 * D5, evening. The same lane with its shutters down, under a dark layer. The page's own board lies above it and is the
 * only lit thing. `.night` is the layer M8 fades out when the tube comes on.
 */
export function NightLane({ trade }: { trade: Trade }) {
  return (
    <svg viewBox="0 0 1760 584" className="draw night-lane" aria-hidden="true">
      <defs>
        {/* Multiplied over the day: near the tube the paint keeps its colour, further out only night blue is left. */}
        <radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(880 140) scale(620 430)"><stop offset="0" stopColor="#ffe2a6" /><stop offset=".3" stopColor="#e2a75c" /><stop offset=".55" stopColor="#7c6757" /><stop offset=".8" stopColor="#34435a" /><stop offset="1" stopColor="#22354f" /></radialGradient>
      </defs>
      <g transform="translate(0 500)"><LaneBack shut /></g>
      <path fill="#cfd8d4" d="M0 500h1760v90H0z" /><path fill="#b4c2bc" d="M0 500h1760v6H0z" />
      <g transform="translate(630 24)"><Front trade={trade} shut /></g>
      <g transform="translate(1142 512)"><Pole x={0} top={500} /></g>
      <Wires w={1760} y={36} sag={34} /><Scooter x={1400} y={530} s={0.78} c="teal" />
      <g transform="translate(1012 516)"><Dog x={0} y={0} s={0.72} /></g>
      <path className="lit" fill="url(#lamp)" d="M0 0h1760v584H0z" /><path className="night" fill="#22354f" d="M0 0h1760v584H0z" />
    </svg>
  );
}

/** One shopfront on its own, for the trade pages. */
export function Shopfront({ trade, shut = false }: { trade: Trade; shut?: boolean }) {
  return (
    <svg viewBox="-60 -34 640 560" className="draw" aria-hidden="true">
      <path fill="#cfd8d4" d="M-60 476h640v60H-60z" /><path fill="#b4c2bc" d="M-60 476h640v6H-60z" /><path fill={SHADE} d="M500 16l30 52v408h-30z" />
      <Front trade={trade} shut={shut} />
      <Wires w={640} y={-14} sag={16} />
    </svg>
  );
}
