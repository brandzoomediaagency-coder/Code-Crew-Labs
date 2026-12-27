import Link from "next/link";
import { site } from "@/content/site";
import { Crumbs } from "./inner/Crumbs";
import { SiteHead } from "./market/SiteHead";
import "@/styles/company.css";

type Props = { path: string; name: string; h1: string; updated: string; sections: readonly { title: string; text: readonly string[]; links?: readonly (readonly [href: string, label: string])[] }[] };

/** Counted like the same links elsewhere on the site. */
const events: Record<string, string> = { tel: "call_click", mailto: "email_click", https: "whatsapp_click" };
const idOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Keeps the registration number on one line. */
function unbroken(text: string) {
  const [before, after] = text.split(site.udyam);
  return after === undefined ? text : <>{before}<span className="whitespace-nowrap">{site.udyam}</span>{after}</>;
}

/** The four policy pages: plain text, with a list of what is on the page. */
export function Prose({ path, name, h1, updated, sections }: Props) {
  return (
    <main data-hero="">
      <SiteHead />
      <div className="wrap paper-head"><Crumbs items={[["/", "Home"], [path, name]]} /><h1>{h1}</h1><p>Last updated {updated}.</p></div>
      <div className="wrap paper">
        <nav aria-label="On this page"><ul>{sections.map((s) => <li key={s.title}><a href={`#${idOf(s.title)}`}>{s.title}</a></li>)}</ul></nav>
        <article>
          {sections.map((s) => (
            <section key={s.title} id={idOf(s.title)}>
              <h2>{s.title}</h2>
              {s.text.map((t) => <p key={t}>{unbroken(t)}</p>)}
              {s.links && <p className="paper-links">{s.links.map(([href, label]) => <Link key={href} href={href} data-event={events[href.split(":")[0]]}>{label}</Link>)}</p>}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
