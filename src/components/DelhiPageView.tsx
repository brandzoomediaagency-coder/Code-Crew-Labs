import type { Metadata } from "next";
import { delhiPages, type DelhiPage } from "@/content/delhi-pages";
import { evening } from "@/content/elements";
import { inner } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import { pageMeta, serviceData } from "@/lib/seo";
import { Crumbs } from "./inner/Crumbs";
import { OwnBoard } from "./inner/OwnBoard";
import { Faqs, LastWord, OtherThings, Pairs, Quote } from "./inner/parts";
import { JsonLd } from "./JsonLd";
import { Handset, Laptop, Tablet } from "./market/frames";
import { CrmWide, Photo, Preview, SiteWide } from "./market/Preview";
import { Lane } from "./market/scenes";
import { SiteHead } from "./market/SiteHead";
import "@/styles/company.css";

export function delhiPage(slug: string): DelhiPage {
  const page = delhiPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`No Delhi page named ${slug}`);
  return page;
}

export const delhiMeta = (p: DelhiPage): Metadata => pageMeta({ path: `/${p.slug}`, title: p.title, description: p.description, share: p.slug });

/** Two pages for people comparing companies. One opens on the lane and its questions, the other on three devices and what each is good for. */
export function DelhiPageView({ page: p }: { page: DelhiPage }) {
  return (
    <main>
      {p.compare ? <Devices page={p} compare={p.compare} /> : <LaneTop page={p} />}
      {p.compare && <Needs page={p} />}
      <section className={`ask ${p.compare ? "ask-few" : ""}`}>
        <div className="wrap">
          <div className="two-heads"><h2>{p.ask.title}</h2><p>{p.ask.intro}</p></div>
          <ol>{p.ask.items.map((i) => <li key={i.q}><h3>{i.q}</h3><p><b>A good answer</b>{i.good}</p><p className="ask-ours"><b>Ours</b>{i.ours}</p></li>)}</ol>
        </div>
      </section>
      {!p.compare && <Needs page={p} photo />}
      <Faqs items={p.questions} className={p.compare ? "" : "faqs-below"} />
      <OtherThings slugs={p.services} title={inner.services} />
      <LastWord message={p.message} sample={evening.board} />
      <JsonLd data={serviceData(p.name, p.description, `/${p.slug}`)} />
    </main>
  );
}

function LaneTop({ page: p }: { page: DelhiPage }) {
  return (
    <div className="op town" data-hero="">
      <SiteHead />
      <div className="wrap town-in"><Crumbs items={[["/", "Home"], [`/${p.slug}`, p.name]]} /><h1>{p.h1}</h1><div><p className="lead">{p.answer}</p><Quote message={p.message} /></div></div>
      <div className="evening town-lane"><div className="evening-in"><Lane trade="shop" /><OwnBoard sample={evening.board} /></div></div>
    </div>
  );
}

function Devices({ page: p, compare: c }: { page: DelhiPage; compare: NonNullable<DelhiPage["compare"]> }) {
  const screens = [
    <Handset key="app" name={tradeInfo.coaching.example} trade="coaching"><Preview trade="coaching" view="app" id="d1" /></Handset>,
    <Laptop key="crm" name={tradeInfo.property.example} trade="property"><CrmWide trade="property" /></Laptop>,
    <Tablet key="site" name={tradeInfo.restaurant.example} trade="restaurant"><SiteWide trade="restaurant" sizes="320px" /></Tablet>,
  ];
  return (
    <>
      <div className="op pick" data-hero="">
        <SiteHead />
        <div className="wrap pick-in"><Crumbs items={[["/", "Home"], [`/${p.slug}`, p.name]]} /><h1>{p.h1}</h1><div><p className="lead">{p.answer}</p><Quote message={p.message} /></div></div>
        <div className="wrap pick-row" aria-hidden="true">{screens}<span className="tag">Example</span></div>
      </div>
      <section className="which">
        <div className="wrap">
          <div className="two-heads"><h2>{c.title}</h2><p>{c.intro}</p></div>
          <div className="which-in">
            {c.head.slice(1).map((name, i) => (
              <div key={name} className="which-one">
                <h3>{name}</h3>
                <dl>{c.rows.map((r) => <div key={r[0]}><dt>{r[0]}</dt><dd>{r[i + 1]}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Needs({ page: p, photo = false }: { page: DelhiPage; photo?: boolean }) {
  return (
    <section className={`needs ${photo ? "needs-photo" : "needs-steps"}`}>
      {photo && <div className="needs-look"><Photo name="shop-shelf" alt="Shelves in a small shop with lamps, cups and baskets" sizes="(min-width: 900px) 42vw, 100vw" /><span className="tag">Example</span></div>}
      <div className="needs-in">
        <h2>{p.needs.title}</h2><p className="lead">{p.needs.intro}</p>
        <Pairs items={p.needs.items} />
        {p.needs.note && <div className="sources"><p>{p.needs.note}</p><ul>{p.needs.links?.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noopener">{label}</a></li>)}</ul></div>}
      </div>
    </section>
  );
}
