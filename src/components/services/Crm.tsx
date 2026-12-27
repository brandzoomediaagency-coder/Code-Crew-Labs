import { inner, stageWords } from "@/content/inner";
import { tradeInfo, type Trade } from "@/content/market";
import { crms } from "@/content/previews";
import type { ServicePage } from "@/content/service-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing, Wood } from "../inner/parts";
import { Turn } from "../inner/Turn";
import { Handset, Laptop } from "../market/frames";
import { CrmWide, Preview } from "../market/Preview";
import { Opening } from "./Opening";

export function Crm({ page: s }: { page: ServicePage }) {
  return (
    <>
      <Opening page={s} kind="crm">
        <Turn><Thing id="crm" /><Laptop name={tradeInfo.property.example} trade="property"><CrmWide trade="property" /></Laptop></Turn>
        <Wood />
      </Opening>
      {s.detail.kind === "table" && (
        <section className="ledger">
          <div className="wrap">
            <div className="two-heads"><h2>{s.detail.title}</h2><p>{s.detail.intro}</p></div>
            <table>
              <caption className="sr-only">{s.detail.title}</caption>
              <thead><tr>{s.detail.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{s.detail.rows.map(([now, after]) => <tr key={now}><td><span>{now}</span></td><td><span>{after}</span></td></tr>)}</tbody>
            </table>
          </div>
        </section>
      )}
      <section className="words">
        <div className="wrap words-in">
          <div><h2>{stageWords.h2}</h2><p className="lead">{stageWords.text}</p></div>
          <ul>
            {(Object.keys(stageWords.names) as (keyof typeof stageWords.names)[]).map((t) => (
              <li key={t}><h3>{stageWords.names[t]}</h3><ol>{crms[t as Trade].stages.map(([name, n]) => <li key={name}><b>{n}</b>{name}</li>)}</ol></li>
            ))}
          </ul>
          <span className="tag">Example</span>
        </div>
      </section>
      <section className="gets-crm">
        <div className="wrap gets-crm-in">
          <Handset name={tradeInfo.coaching.example} trade="coaching"><Preview trade="coaching" view="crm" id="gets" /></Handset>
          <div><h2>{inner.get}</h2><Pairs items={s.get.slice(1)} /></div>
        </div>
      </section>
      <section className="rates rates-crm"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message} /></div></section>
      <section className="skip-band skip-band-crm"><div className="wrap"><Skip {...s.skip} /><Built text={s.built} /></div></section>
      <Faqs items={s.questions} className="faqs-below" />
    </>
  );
}
