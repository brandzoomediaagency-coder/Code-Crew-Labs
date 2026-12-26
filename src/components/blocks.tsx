import Link from "next/link";
import type { ReactNode } from "react";
import { servicePages, type Detail } from "@/content/service-pages";

type Tone = "white" | "day" | "ink";

/** Heading on the left, content on the right. */
export function Block({ title, intro, tone = "white", children }: { title: string; intro?: string; tone?: Tone; children: ReactNode }) {
  return (
    <section className={`band band-${tone}`}>
      <div className="wrap band-in">
        <div>
          <h2>{title}</h2>
          {intro && <p className="lead mt-4">{intro}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function Rows({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="rows">
      {items.map(([t, d]) => (
        <div key={t}>
          <dt>{t}</dt>
          <dd>{d}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ steps }: { steps: readonly (string | readonly [string, string])[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={i}>
          <span className="num" aria-hidden="true">{i + 1}</span>
          {typeof s === "string" ? <p>{s}</p> : <p><b>{s[0]}</b> {s[1]}</p>}
        </li>
      ))}
    </ol>
  );
}

/** On a phone each row becomes a small card, with the column names repeated beside the values. */
export function Table({ head, rows, caption }: { head: readonly string[]; rows: readonly (readonly string[])[]; caption: string }) {
  return (
    <table className={`table table-${head.length}`}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>{head.map((h, i) => (h ? <th key={h} scope="col">{h}</th> : <td key={i} />))}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (i ? <td key={i} data-label={head[i]}>{c}</td> : <th key={i} scope="row" data-label={head[0]}>{c}</th>))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Lists({ lists }: { lists: readonly { name: string; items: readonly string[] }[] }) {
  return (
    <div className="lists">
      {lists.map((l) => (
        <div key={l.name}>
          <h3>{l.name}</h3>
          <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function DetailBlock({ detail: d, tone }: { detail: Detail; tone: Tone }) {
  return (
    <Block title={d.title} intro={d.intro} tone={tone}>
      {d.kind === "table" && <Table head={d.head} rows={d.rows} caption={d.title} />}
      {d.kind === "steps" && <Steps steps={d.steps} />}
      {d.kind === "lists" && <Lists lists={d.lists} />}
    </Block>
  );
}

export function Questions({ title = "Questions people ask.", items }: { title?: string; items: readonly { q: string; a: string }[] }) {
  return (
    <Block title={title}>
      <div className="faq">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </Block>
  );
}

/** Links to other services, named by what they are for. */
export function MoreServices({ slugs, title }: { slugs: readonly string[]; title: string }) {
  const pages = servicePages.filter((s) => slugs.includes(s.slug));
  return (
    <nav className="more" aria-label={title}>
      {pages.map((s) => (
        <Link key={s.slug} href={`/services/${s.slug}`} className={`wall-${s.wall}`}>
          <span>{s.name}</span>
          <small>{s.h1}</small>
        </Link>
      ))}
    </nav>
  );
}
