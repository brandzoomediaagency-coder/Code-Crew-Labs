import Link from "next/link";
import { tradeInfo, type Trade } from "@/content/market";
import { tradePages, tradePath, type TradeId } from "@/content/trade-pages";
import { Board } from "../market/Board";
import { Icon } from "../market/Icon";
import { Shopfront } from "../market/scenes";

export const tradeOf: Record<TradeId, Trade> = { restaurants: "restaurant", clinics: "clinic", "coaching-centres": "coaching", "property-dealers": "property" };

/** The four shopfronts beside each other on one road. Each one is the way into its own page. */
export function TradeStreet({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="fronts">
      <div className="wrap two-heads"><h2>{title}</h2><p>{intro}</p></div>
      <ul className="fronts-row">
        {tradePages.map((t) => (
          <li key={t.slug}>
            <Link href={tradePath(t.slug)}>
              <div className="front"><Shopfront trade={tradeOf[t.slug]} /><Board text={tradeInfo[tradeOf[t.slug]].example} hidden /></div>
              <b>{t.name}<Icon name="arrow" size={20} /></b><span>{t.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** For the trade pages: the boards of the other three, hanging on one steel pipe. */
export function OtherBoards({ except, title }: { except: TradeId; title: string }) {
  return (
    <nav className="boards" aria-label={title}>
      <div className="wrap">
        <h2>{title}</h2>
        <ul>{tradePages.filter((t) => t.slug !== except).map((t) => <li key={t.slug}><Link href={tradePath(t.slug)}><div className="boards-one"><Board text={t.name} hidden /></div><span className="sr-only">{t.name}. </span><span>{t.line}</span></Link></li>)}</ul>
      </div>
    </nav>
  );
}
