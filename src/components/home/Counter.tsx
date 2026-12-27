import Link from "next/link";
import type { CSSProperties } from "react";
import { en, type Words } from "@/content/words";
import { Handset } from "../market/frames";
import { Icon } from "../market/Icon";
import { Box, paint, SHADE } from "../market/ink";
import { Preview } from "../market/Preview";
import { things } from "../market/things";
import { CounterMotion } from "./CounterMotion";

/** Scene 2. The six services in the order of the menu. One counter and one phone. What lies on the counter today goes under the phone and comes up on its screen (M5). */
export function Counter({ t = en }: { t?: Words }) {
  const { home, services, stages, spoken } = t;
  return (
    <section id="services" className="ct">
      <div className="wrap ct-head"><h2>{home.build.h2}</h2></div>
      <CounterMotion>
        {stages.map((s, i) => {
          const service = services.find((x) => x.id === s.id)!;
          const thing = things[s.object];
          return (
            <article key={s.id} className="ct-item" style={{ "--i": i } as CSSProperties}>
              <div className="ct-stage">
                <div className="ct-thing" data-thing="">
                  <svg viewBox={`${-thing.x} -262 ${thing.w} 278`} style={{ "--w": thing.w } as CSSProperties} className="draw" aria-hidden="true">{thing.draw(s.says)}</svg>
                </div>
                <Handset name={spoken.names[s.trade].example} trade={s.trade} example={spoken.example}><Preview w={t.previews} trade={s.trade} view={s.view} id={`counter-${s.id}`} /></Handset>
                <dl className="ct-swap"><div><dt>{home.build.today}</dt><dd>{s.today}</dd></div><div><dt>{home.build.then}</dt><dd>{s.then}</dd></div></dl>
              </div>
              <div className="ct-words">
                <h3>{service.name}</h3>
                <p>{service.line}</p>
                <ul>{service.get.map((g) => <li key={g}><Icon name="tick" size={20} />{g}</li>)}</ul>
                <p className="ct-links"><Link href={service.href} className="go">{s.link}<Icon name="arrow" size={20} /></Link>{s.also && <Link href={s.also[0]} className="go">{s.also[1]}</Link>}</p>
              </div>
            </article>
          );
        })}
        <div className="ct-table" aria-hidden="true">
          <svg viewBox="0 0 1200 110" preserveAspectRatio="none"><Box x={0} y={0} w={1200} h={14} c="wood" side={0} /><path fill={paint.wood[1]} d="M0 14h1200v8H0z" /><path fill={paint.dark[0]} d="M0 22h1200v90H0z" /><path fill={SHADE} d="M0 22h1200v10H0z" /></svg>
        </div>
      </CounterMotion>
    </section>
  );
}
