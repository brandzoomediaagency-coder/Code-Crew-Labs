import { inner } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import type { ServicePage } from "@/content/service-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing, Wood } from "../inner/parts";
import { Turn } from "../inner/Turn";
import { Handset } from "../market/frames";
import { Icon } from "../market/Icon";
import { Preview } from "../market/Preview";
import { Opening } from "./Opening";

/** One thing happens, the next follows. The page is a chain of such pairs. */
export function Automation({ page: s }: { page: ServicePage }) {
  return (
    <>
      <Opening page={s} kind="flow">
        <Turn><Thing id="automation" /><Handset name={tradeInfo.clinic.example} trade="clinic"><Preview trade="clinic" view="flow" id="op" /></Handset></Turn>
        <Wood />
      </Opening>
      {s.detail.kind === "table" && (
        <section className="chain">
          <div className="wrap">
            <div className="two-heads"><h2>{s.detail.title}</h2><p>{s.detail.intro}</p></div>
            <table>
              <caption className="sr-only">{s.detail.title}</caption>
              <thead><tr>{s.detail.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{s.detail.rows.map(([when, then]) => <tr key={when}><td>{when}</td><td><Icon name="arrow" size={26} /><span>{then}</span></td></tr>)}</tbody>
            </table>
          </div>
        </section>
      )}
      <section className="gets-flow"><div className="wrap gets-flow-in"><div><h2>{inner.get}</h2><Built text={s.built} /></div><Pairs items={s.get} /></div></section>
      <section className="skip-band"><div className="wrap"><Skip {...s.skip} /></div></section>
      <section className="rates rates-flow"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message} /></div></section>
      <Faqs items={s.questions} />
    </>
  );
}
