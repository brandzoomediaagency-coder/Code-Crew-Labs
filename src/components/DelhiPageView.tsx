import type { Metadata } from "next";
import { delhiPages, type DelhiPage } from "@/content/delhi-pages";
import { pageMeta, serviceData } from "@/lib/seo";
import { Block, MoreServices, Questions, Rows, Table } from "./blocks";
import { Closing } from "./Closing";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./PageHero";
import { WhatsAppLink } from "./WhatsAppLink";

export function delhiPage(slug: string): DelhiPage {
  const page = delhiPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`No Delhi page named ${slug}`);
  return page;
}

export const delhiMeta = (p: DelhiPage): Metadata => pageMeta({ path: `/${p.slug}`, title: p.title, description: p.description, share: p.slug });

export function DelhiPageView({ page: p }: { page: DelhiPage }) {
  return (
    <main>
      <PageHero
        wall={p.wall}
        crumbs={[["/", "Home"], [`/${p.slug}`, p.name]]}
        h1={p.h1}
        answer={p.answer}
        actions={<WhatsAppLink message={p.message}>Get a quote on WhatsApp</WhatsAppLink>}
      />
      {p.compare && (
        <section className="band band-white">
          <div className="wrap">
            <h2 className="max-w-[14em]">{p.compare.title}</h2>
            <p className="lead mt-4 mb-10 max-w-[34em]">{p.compare.intro}</p>
            <Table head={p.compare.head} rows={p.compare.rows} caption={p.compare.title} />
          </div>
        </section>
      )}
      <section className="band band-day">
        <div className="wrap">
          <h2 className="max-w-[14em]">{p.ask.title}</h2>
          <p className="lead mt-4 max-w-[34em]">{p.ask.intro}</p>
          <ol className="ask">
            {p.ask.items.map((i) => (
              <li key={i.q}>
                <h3>{i.q}</h3>
                <p><b>A good answer:</b> {i.good}</p>
                <p className="ours"><b>Ours:</b> {i.ours}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Block title={p.needs.title} intro={p.needs.intro}>
        <Rows items={p.needs.items} />
        {p.needs.note && <p className="fineprint">{p.needs.note}</p>}
        {p.needs.links && (
          <ul className="fineprint-links">
            {p.needs.links.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noopener">{label}</a></li>
            ))}
          </ul>
        )}
      </Block>
      <Questions items={p.questions} />
      <MoreServices title="Services" slugs={p.services} />
      <Closing message={p.message} />
      <JsonLd data={serviceData(p.name, p.description, `/${p.slug}`)} />
    </main>
  );
}
