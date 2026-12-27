import type { ReactNode } from "react";
import { tradeInfo, type Trade } from "@/content/market";
import { demo } from "@/content/trade-demos";
import { tradePath, type TradePage } from "@/content/trade-pages";
import { Crumbs } from "../inner/Crumbs";
import { OwnBoard } from "../inner/OwnBoard";
import { Quote } from "../inner/parts";
import { accentOf } from "../market/frames";
import { Shopfront } from "../market/scenes";
import { SiteHead } from "../market/SiteHead";
import { OwnName } from "./controls";

/** The first screen of a trade page: its own shopfront, on its own ground. trades.css places the parts differently for each. */
export function Opening({ page: t, trade, dark = false }: { page: TradePage; trade: Trade; dark?: boolean }) {
  return (
    <div className={`op top top-${trade}`} data-hero="" style={accentOf(trade)}>
      <SiteHead dark={dark} />
      <div className="wrap top-in">
        <Crumbs items={[["/", "Home"], ["/services/business-websites", "Business websites"], [tradePath(t.slug), t.name]]} />
        <h1>{t.h1}</h1>
        <div className="top-say"><p className="lead">{t.answer}</p><Quote message={t.message} /></div>
        <div className="front top-shop"><Shopfront trade={trade} /><OwnBoard sample={tradeInfo[trade].example} /></div>
      </div>
    </div>
  );
}

/** The working example, with the field that puts the visitor's name on it. */
export function Show({ page: t, trade, h2, text, children }: { page: TradePage; trade: Trade; h2: string; text: string; children: ReactNode }) {
  return (
    <section className={`show show-${trade}`} style={accentOf(trade)}>
      <div className="wrap">
        <div className="show-head"><div><h2>{h2}</h2><p>{text}</p></div><OwnName trade={trade} label={demo.field[t.slug]} /></div>
        {children}
      </div>
    </section>
  );
}

/** Where the rule was read, and that it is no legal advice. */
export function Sources({ rules }: { rules: TradePage["rules"] }) {
  return (
    <div className="sources">
      <p>{rules.note}</p>
      <ul>{rules.links.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener">{label}</a></li>)}</ul>
    </div>
  );
}
