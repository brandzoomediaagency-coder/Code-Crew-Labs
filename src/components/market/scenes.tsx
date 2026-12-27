import type { Trade } from "@/content/market";
import { ClinicInside, CoachingInside, PropertyInside, RestaurantInside, ShopInside } from "./insides";
import { Cast, SHADE, Word } from "./ink";
import { Cart, Charm, Neighbour, Pigeon, Scooter, Shutter, StoneStep, UpperFloor, Wires } from "./street";

const inside: Record<Trade, () => React.JSX.Element> = { restaurant: RestaurantInside, clinic: ClinicInside, coaching: CoachingInside, property: PropertyInside, shop: ShopInside };
export function Inside({ trade }: { trade: Trade }) {
  const Draw = inside[trade];
  return <Draw />;
}

/** Pillar and trim colours, so each trade's building is its own. */
export const trim: Record<Trade, [string, string]> = {
  restaurant: ["#b9482e", "#93331d"],
  clinic: ["#00707b", "#00535c"],
  coaching: ["#3f7a5c", "#2c5a43"],
  property: ["#d8a870", "#b98549"],
  shop: ["#ffb31a", "#d98d00"],
};

/** Version A: one corner shop, seen straight on, running off the right edge. 1040 x 800, pavement at 716. */
export function CornerShop({ trade }: { trade: Trade }) {
  const [a, b] = trim[trade];
  return (
    <svg viewBox="0 0 1040 800" className="draw" aria-hidden="true">
      <g transform="translate(0 716)"><Neighbour x={740} w={330} top={560} board={["#0b1b2a", "#ffb31a", "#c8321f"]} word="किताब" hindi wall={["#f3e8d5", "#dccba9"]} trim="#c56f45" open="books" /></g>
      <path fill={SHADE} d="M740 40l54 94v582h-54z" />
      <path fill="#e9efec" d="M40 40h700v676H40z" /><path fill="#cfdbd6" d="M40 52h700v8H40z" />
      <path fill={a} d="M32 34h716v20H32z" /><path fill={b} d="M560 34h188v20H560z" />
      <path fill={a} d="M40 238h50v478H40zM690 238h50v478h-50z" /><path fill={b} d="M76 238h14v478H76zM726 238h14v478h-14z" /><path fill="#fff" opacity=".85" d="M40 600h50v8H40zM690 600h50v8h-50z" />
      <g transform="translate(90 264)"><svg width="600" height="380" viewBox="0 0 600 380"><Inside trade={trade} /></svg></g>
      <path fill="#7f938c" d="M84 242h612v22H84z" /><path fill="#a9bab4" d="M84 242h612v9H84z" /><path fill={SHADE} d="M90 264h600v16H90z" />
      <Wires w={1040} y={20} sag={20} />
      <Pigeon x={150} y={28} /><Pigeon x={196} y={28} flip />
      <path fill="#cfd8d4" d="M36 716h1010v90H-13z" /><path fill="#b4c2bc" d="M36 716h1010v7H32z" />
      <StoneStep x={78} y={644} w={624} /><StoneStep x={62} y={668} w={656} /><StoneStep x={46} y={692} w={688} />
      <Charm x={112} y={264} s={0.92} />
    </svg>
  );
}

/** Version B: standing at the counter. Only the inside, with the pillars. 900 x 470. */
export function CounterView({ trade }: { trade: Trade }) {
  return (
    <svg viewBox="0 0 600 380" preserveAspectRatio="xMidYMax slice" className="draw" aria-hidden="true">
      <Inside trade={trade} />
    </svg>
  );
}

/** Version C: the whole lane, the visitor's shop in the middle. 1760 x 560, ground at 500. */
export function Lane({ trade }: { trade: Trade }) {
  const [a, b] = trim[trade];
  return (
    <svg viewBox="0 0 1760 584" className="draw" aria-hidden="true">
      <g transform="translate(0 500)">
        <Neighbour x={-40} w={250} top={420} board={["#c8321f", "#fff", "#7a170a"]} word="मिठाई" hindi wall={["#f3e3cf", "#dcc4a0"]} trim="#c56f45" />
        <Neighbour x={210} w={230} top={318} board={["#fff", "#00535c", "#8fbab1"]} word="Tailor" wall={["#d5e4df", "#b6cbc4"]} trim="#00707b" open="cloth" />
        <Neighbour x={440} w={190} top={460} board={["#0b1b2a", "#fff", "#c8321f"]} word="चाय" hindi wall={["#ecd9d0", "#d3b3a5"]} trim="#93331d" />
        <Neighbour x={1130} w={260} top={390} board={["#fff", "#c8321f", "#0b1b2a"]} word="Stationery" wall={["#e6e9d6", "#c8cfae"]} trim="#3f7a5c" open="books" />
        <Neighbour x={1390} w={200} top={470} board={["#00707b", "#ffd27a", "#0b1b2a"]} word="जूते" hindi wall={["#f1e4cf", "#d8c39a"]} trim="#b98549" open="shoes" />
        <Neighbour x={1590} w={260} top={340} board={["#97200f", "#fff", "#0b1b2a"]} word="Cycle works" wall={["#d9e3e6", "#b9c9ce"]} trim="#4d6a78" />
      </g>
      {/* the visitor's shop: 500 wide */}
      <path fill={SHADE} d="M1130 40l30 52v408h-30z" />
      <path fill="#f4f7f5" d="M630 24h500v476H630z" />
      <UpperFloor x={630} w={500} y={24} h={112} wall={["#f4f7f5", "#d5e0dc"]} trim={a} wash />
      <path fill={a} d="M630 136h34v364h-34zM1096 136h34v364h-34z" /><path fill={b} d="M654 136h10v364h-10zM1120 136h10v364h-10z" />
      <g transform="translate(664 226)"><svg width="432" height="274" viewBox="0 0 600 380"><Inside trade={trade} /></svg></g>
      <path fill="#7f938c" d="M660 214h440v14H660z" /><path fill={SHADE} d="M664 228h432v12H664z" />
      <Wires w={1760} y={26} sag={34} />
      <path fill="#cfd8d4" d="M0 500h1760v90H0z" /><path fill="#b4c2bc" d="M0 500h1760v6H0z" />
      <StoneStep x={644} y={494} w={472} />
      <Charm x={684} y={228} s={0.7} />
      <Cart x={250} y={530} s={0.86} />
      <Scooter x={1400} y={528} s={0.78} c="teal" />
    </svg>
  );
}

/** Folded shutter box and bracket shadow used under the big board in version B. */
export function ShutterRoll() {
  return (
    <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="draw" aria-hidden="true">
      <Shutter x={0} y={0} w={1440} h={40} lock={false} />
    </svg>
  );
}

export { Cast, Word };
