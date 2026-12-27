import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { inner, ratesFor } from "@/content/inner";
import type { Trade } from "@/content/market";
import { stages } from "@/content/stages";
import { services } from "@/content/services";
import { quoteLabel } from "@/content/home";
import { site } from "@/content/site";
import { bar } from "@/content/elements";
import { WhatsAppLink } from "../WhatsAppLink";
import { FaqRow } from "../market/FaqRow";
import { Icon } from "../market/Icon";
import { Box, paint, SHADE } from "../market/ink";
import { things } from "../market/ProductStage";
import { RateBoard } from "../market/RateBoard";
import { NightBefore, NightBehind, NightShop } from "../market/scenes";
import { OwnBoard } from "./OwnBoard";

/** The wooden counter that every old thing lies on. It fills the width of its parent. */
export function Wood({ className = "" }: { className?: string }) {
  return <svg className={`wood ${className}`} viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true"><Box x={0} y={0} w={1200} h={14} c="wood" side={0} /><path fill={paint.wood[1]} d="M0 14h1200v8H0z" /><path fill={paint.dark[0]} d="M0 22h1200v70H0z" /><path fill={SHADE} d="M0 22h1200v10H0z" /></svg>;
}

/** The old thing of a service. `scale` is pixels for one unit of the drawing. */
export function Thing({ id, className = "" }: { id: (typeof stages)[number]["id"]; className?: string }) {
  const stage = stages.find((s) => s.id === id)!;
  const thing = things[stage.object];
  return <div className={`thing ${className}`} style={{ "--w": thing.w } as CSSProperties}><svg viewBox={`${-thing.x} -262 ${thing.w} 278`} className="draw" aria-hidden="true">{thing.draw(stage.says)}</svg></div>;
}

export function Quote({ message, children }: { message: string; children?: ReactNode }) {
  return <div className="quote" data-cta=""><WhatsAppLink message={message}>{quoteLabel}</WhatsAppLink>{children}</div>;
}

/** Pairs of a name and a sentence. How they stand is up to the page. */
export function Pairs({ items, className = "" }: { items: readonly (readonly [string, string])[]; className?: string }) {
  return <dl className={`pairs ${className}`}>{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>;
}

export function Skip({ title, text }: { title: string; text: string }) {
  return <div className="skip-note"><h2>{title}</h2><p>{text}</p></div>;
}

/** The board of the cost, with the rows that matter for this service, and what to do about it. */
export function Rates({ slug, message, children }: { slug: string; message: string; children?: ReactNode }) {
  return (
    <>
      <div className="rates-words"><h2>{inner.cost.h2}</h2><p>{inner.cost.text}</p><Quote message={message} />{children}</div>
      <RateBoard rows={ratesFor[slug]} />
    </>
  );
}

/** Questions, with room beside the heading for one more short text. */
export function Faqs({ items, children, className = "" }: { items: readonly { q: string; a: string }[]; children?: ReactNode; className?: string }) {
  return (
    <section className={`faqs ${className}`}>
      <div className="wrap faqs-in">
        <div><h2>{inner.questions}</h2>{children}</div>
        <div>{items.map((f) => <FaqRow key={f.q} {...f} />)}</div>
      </div>
    </section>
  );
}

export const Built = ({ text }: { text: string }) => <div className="built"><h3>{inner.built}</h3><p>{text}</p></div>;

/** The other things on the same counter, each one a door to its page. */
export function OtherThings({ slugs, title = inner.others }: { slugs: readonly string[]; title?: string }) {
  const list = stages.filter((s) => slugs.some((x) => s.href.endsWith(x)));
  return (
    <nav className="others" aria-label={title} data-count={list.length}>
      <div className="wrap"><h2>{title}</h2></div>
      <ul>
        {list.map((s) => {
          const service = services.find((x) => x.id === s.id)!;
          return <li key={s.id}><Link href={s.href}><Thing id={s.id} /><span><b>{service.name}<Icon name="arrow" size={20} /></b>{service.line}</span></Link></li>;
        })}
      </ul>
    </nav>
  );
}

/** The end of an inner page: evening, one lit board, one clear thing to do. */
export function LastWord({ message, trade = "shop", sample, h2 = inner.last.h2 }: { message?: string; trade?: Trade; sample: string; h2?: string }) {
  return (
    <section className="last">
      <div className="wrap last-in" data-cta="">
        <h2>{h2}</h2>
        <div>
          <p>{inner.last.text}</p>
          <div><WhatsAppLink message={message}>{quoteLabel}</WhatsAppLink><a href={`tel:+${site.phone}`} className="btn btn-pale" data-event="call_click"><Icon name="call" size={22} />{bar.call}</a><Link href="/contact" className="go">{inner.last.form}</Link></div>
        </div>
      </div>
      <div className="evening"><div className="evening-in"><svg viewBox="0 0 1760 584" className="draw night-lane" aria-hidden="true"><NightBehind /><NightShop trade={trade} /><NightBefore /></svg><OwnBoard sample={sample} lit /></div></div>
    </section>
  );
}
