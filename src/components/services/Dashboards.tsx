import { inner, sources } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import type { ServicePage } from "@/content/service-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing } from "../inner/parts";
import { Turn } from "../inner/Turn";
import { Handset, Laptop } from "../market/frames";
import { DashWide, Preview } from "../market/Preview";
import { Opening } from "./Opening";

const shop = tradeInfo.shop.example;

/** After closing time: a dark shop, a calculator, and one bright screen. */
export function Dashboards({ page: s }: { page: ServicePage }) {
  return (
    <>
      <Opening page={s} kind="dash" dark>
        <Turn><Thing id="dashboard" /><Laptop name={shop} trade="shop"><DashWide /></Laptop></Turn>
      </Opening>
      <section className="sources-in">
        <div className="wrap">
          <div className="two-heads"><h2>{sources.h2}</h2><p>{sources.text}</p></div>
          <div className="flowing">
            <ul>{sources.items.map(([from, what]) => <li key={from}><b>{from}</b><span>{what}</span></li>)}</ul>
            <div className="flowing-to"><Handset name={shop} trade="shop"><Preview trade="shop" view="dash" id="to" /></Handset><p>{sources.to}</p></div>
          </div>
        </div>
      </section>
      {s.detail.kind === "lists" && (
        <section className="daily">
          <div className="wrap">
            <div className="two-heads"><h2>{s.detail.title}</h2><p>{s.detail.intro}</p></div>
            <div className="daily-in">{s.detail.lists.map((l) => <div key={l.name}><h3>{l.name}</h3><ul>{l.items.map((t) => <li key={t}>{t}</li>)}</ul></div>)}</div>
          </div>
        </section>
      )}
      <section className="gets-dash"><div className="wrap gets-dash-in"><h2>{inner.get}</h2><Pairs items={s.get} /></div></section>
      <section className="rates rates-web"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message}><Built text={s.built} /></Rates></div></section>
      <Faqs items={s.questions} />
      <section className="skip-band"><div className="wrap"><Skip {...s.skip} /></div></section>
    </>
  );
}
