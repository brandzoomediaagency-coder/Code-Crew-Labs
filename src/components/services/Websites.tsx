import { fourPages, inner } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import { sites, wides } from "@/content/previews";
import type { ServicePage } from "@/content/service-pages";
import { trades } from "@/content/trade-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing, Wood } from "../inner/parts";
import { TradeStreet } from "../inner/TradeStreet";
import { Turn } from "../inner/Turn";
import { accentOf, Handset, Head } from "../market/frames";
import { Icon } from "../market/Icon";
import { ClinicInside } from "../market/insides";
import { Photo, Preview } from "../market/Preview";
import { Opening } from "./Opening";

const shop = tradeInfo.clinic.example;

export function Websites({ page: s }: { page: ServicePage }) {
  return (
    <>
      <Opening page={s} kind="web">
        <Turn><Thing id="website" /><Handset name={shop} trade="clinic"><Preview trade="clinic" view="website" id="op" /></Handset></Turn>
        <Wood />
      </Opening>
      {s.detail.kind === "table" && (
        <section className="four">
          <div className="wrap">
            <div className="two-heads"><h2>{s.detail.title}</h2><p>{s.detail.intro}</p></div>
            <ol className="four-row" style={accentOf("clinic")}>
              {s.detail.rows.map(([name, job], i) => <li key={name}><div className="page-card"><Head name={shop} /><MiniPage n={i} />{i === 0 && <span className="tag">Example</span>}</div><h3>{name}</h3><p>{job}</p></li>)}
            </ol>
          </div>
        </section>
      )}
      <section className="gets-web"><div className="wrap"><h2>{inner.get}</h2><Pairs items={s.get} /></div></section>
      <TradeStreet title={trades.title} intro={trades.intro} />
      <section className="rates rates-web"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message} /></div></section>
      <Faqs items={s.questions}><Built text={s.built} /></Faqs>
      <section className="skip-band"><div className="wrap"><Skip {...s.skip} /></div></section>
    </>
  );
}

/** One screen of each page, with sample content. */
function MiniPage({ n }: { n: number }) {
  const c = sites.clinic;
  if (n === 0) return <div className="mini"><Photo name="clinic-reception" alt={wides.clinic.alt} sizes="300px" /><b>{wides.clinic.title}</b><p>{c.services.join(", ")}</p><i>{c.action}</i></div>;
  if (n === 1) return <div className="mini mini-service"><b>{fourPages.service.title}</b><ul>{fourPages.service.rows.map((r) => <li key={r}>{r}<Icon name="arrow" size={16} /></li>)}</ul><i>{c.action}</i></div>;
  if (n === 2) return <div className="mini"><svg viewBox="0 0 600 380" className="draw" aria-hidden="true"><ClinicInside /></svg><b>{c.doctor}</b><p>{c.degree}</p><p>{fourPages.about[1]}</p></div>;
  return <div className="mini"><StreetMap /><ul>{fourPages.contact.map((t) => <li key={t}>{t}</li>)}</ul><i>WhatsApp</i></div>;
}

function StreetMap() {
  return (
    <svg viewBox="0 0 300 190" className="draw" aria-hidden="true">
      <path fill="#e6ece2" d="M0 0h300v190H0z" /><path fill="#c9ddc0" d="M0 122h84v68H0zM214 0h86v52h-86z" />
      <path fill="none" stroke="#fff" strokeWidth="17" d="M-6 74L306 128M112-6l-34 204M236-6l-34 204" /><path fill="none" stroke="#fff" strokeWidth="8" d="M100 30l126 22M88 132l110 20M160 40l-26 108" />
      <path fill="#00707b" d="M186 92l-19-30 9-21h20l9 21z" /><circle cx="186" cy="62" r="7" fill="#fff" />
    </svg>
  );
}
