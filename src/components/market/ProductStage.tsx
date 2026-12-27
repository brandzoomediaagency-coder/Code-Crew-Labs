import Link from "next/link";
import type { ReactNode } from "react";
import { tradeInfo } from "@/content/market";
import { services } from "@/content/services";
import type { Stage } from "@/content/stages";
import { Handset, Laptop, Tablet } from "./frames";
import { Icon } from "./Icon";
import { Box, paint, SHADE } from "./ink";
import { KeypadPhone, PackedParcel, Register, Spike, VisitingCard } from "./objects";
import { CrmWide, Preview, StoreWide } from "./Preview";

export const things: Record<Stage["object"], { w: number; x: number; draw: (says: Stage["says"]) => ReactNode }> = {
  card: { w: 230, x: 24, draw: ([name, line] = ["", ""]) => <VisitingCard name={name} line={line} /> },
  parcel: { w: 250, x: 24, draw: () => <PackedParcel /> },
  keypad: { w: 140, x: 28, draw: (says) => <KeypadPhone lines={says} /> },
  register: { w: 330, x: 16, draw: () => <><Register /><g transform="translate(246 0)"><Spike /></g></> },
};

/** E9. What lies on the counter today, the screen it becomes, and three facts. */
export function ProductStage({ stage }: { stage: Stage }) {
  const service = services.find((s) => s.id === stage.id)!;
  const thing = things[stage.object];
  const name = tradeInfo[stage.trade].example;
  const screen = stage.device === "laptop" ? <Laptop name={name} trade={stage.trade}><CrmWide trade={stage.trade} /></Laptop>
    : stage.device === "tablet" ? <Tablet name={name} trade={stage.trade}><StoreWide /></Tablet>
    : <Handset name={name} trade={stage.trade}><Preview trade={stage.trade} view={stage.view} id={`stage-${stage.id}`} /></Handset>;
  return (
    <article className="stage" data-device={stage.device}>
      <div className="stage-counter">
        <div className="stage-thing">
          <svg viewBox={`${-thing.x} -262 ${thing.w} 278`} style={{ width: `${thing.w * 0.92}px` }} className="draw" aria-hidden="true">{thing.draw(stage.says)}</svg>
          <p>{stage.today}</p>
        </div>
        <div className="stage-screen">{screen}</div>
        <svg className="stage-wood" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><Box x={0} y={0} w={1200} h={16} c="wood" side={0} /><path fill={paint.wood[1]} d="M0 16h1200v8H0z" /><path fill={paint.dark[0]} d="M0 24h1200v70H0z" /><path fill={SHADE} d="M0 24h1200v10H0z" /></svg>
      </div>
      <div className="stage-words">
        <h3>{service.name}</h3>
        <p>{service.line}</p>
        <ul>{service.get.map((g) => <li key={g}><Icon name="tick" size={20} />{g}</li>)}</ul>
        <Link href={stage.href} className="go">{stage.link}<Icon name="arrow" size={20} /></Link>
      </div>
    </article>
  );
}
