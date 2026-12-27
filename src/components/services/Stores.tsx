import { bill, inner, storeTry } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import type { ServicePage } from "@/content/service-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing, Wood } from "../inner/parts";
import { Turn } from "../inner/Turn";
import { Handset, Tablet } from "../market/frames";
import { Preview, StoreWide } from "../market/Preview";
import { Opening } from "./Opening";

const shop = tradeInfo.shop.example;

export function Stores({ page: s }: { page: ServicePage }) {
  return (
    <>
      <Opening page={s} kind="store">
        <Turn><Thing id="store" /><Tablet name={shop} trade="shop"><StoreWide /></Tablet></Turn>
        <Wood />
      </Opening>
      {s.detail.kind === "steps" && (
        <section className="buy">
          <div className="wrap buy-in">
            <div className="bill">
              <span className="tag">Example</span>
              <p className="bill-name">{shop}</p>
              <ul>{[...bill.items, bill.total].map(([a, b]) => <li key={a}><span>{a}</span><b>{b}</b></li>)}</ul>
              <ol>{s.detail.steps.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
            <div className="buy-words"><h2>{s.detail.title}</h2><p className="lead">{s.detail.intro}</p><Handset name={shop} trade="shop"><Preview trade="shop" view="app" id="buy" /></Handset></div>
          </div>
        </section>
      )}
      <section className="shelves"><div className="wrap"><h2>{inner.get}</h2><Pairs items={s.get} /></div></section>
      <section className="try">
        <div className="wrap try-in">
          <Handset name={shop} trade="shop"><Preview trade="shop" view="website" id="try" /></Handset>
          <div><h2>{storeTry.h2}</h2><p className="lead">{storeTry.text}</p><Built text={s.built} /></div>
        </div>
      </section>
      <section className="rates rates-teal"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message} /></div></section>
      <Faqs items={s.questions} className="faqs-below"><Skip {...s.skip} /></Faqs>
    </>
  );
}
