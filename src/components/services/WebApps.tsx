import { inner, logins } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import type { ServicePage } from "@/content/service-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing, Wood } from "../inner/parts";
import { Turn } from "../inner/Turn";
import { Handset, Laptop } from "../market/frames";
import { Icon } from "../market/Icon";
import { Preview, ToolWide } from "../market/Preview";
import { Opening } from "./Opening";

const place = tradeInfo.coaching.example;

/** One tool on two screens. */
export function WebApps({ page: s }: { page: ServicePage }) {
  return (
    <>
      <Opening page={s} kind="tool">
        <Turn><Thing id="webapp" /><Laptop name={place} trade="coaching"><ToolWide /></Laptop><Handset name={place} trade="coaching"><Preview trade="coaching" view="tool" id="op" /></Handset></Turn>
        <Wood />
      </Opening>
      {s.detail.kind === "table" && (
        <section className="jobs">
          <div className="wrap jobs-in">
            <div><h2>{s.detail.title}</h2><p className="lead">{s.detail.intro}</p></div>
            <Pairs items={s.detail.rows as readonly (readonly [string, string])[]} />
          </div>
        </section>
      )}
      <section className="logins">
        <div className="wrap">
          <div className="two-heads"><h2>{logins.h2}</h2><p>{logins.text}</p></div>
          <table>
            <caption className="sr-only">{logins.h2}</caption>
            <thead><tr>{logins.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{logins.rows.map(([what, ...who]) => <tr key={what}><th scope="row">{what}</th>{who.map((v, i) => <td key={i} data-no={v ? undefined : ""}><Icon name={v ? "tick" : "close"} size={20} />{v || logins.no}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="gets-tool"><div className="wrap"><h2>{inner.get}</h2><Pairs items={s.get} /></div></section>
      <section className="rates rates-teal"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message} /></div></section>
      <Faqs items={s.questions} className="faqs-below"><Skip {...s.skip} /><Built text={s.built} /></Faqs>
    </>
  );
}
