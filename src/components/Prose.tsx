import Link from "next/link";
import { site } from "@/content/site";
import { PageHero } from "./PageHero";

type Props = { path: string; name: string; h1: string; updated: string; sections: readonly { title: string; text: readonly string[]; links?: readonly (readonly [href: string, label: string])[] }[] };

/** Counted like the same links elsewhere on the site. */
const events: Record<string, string> = { tel: "call_click", mailto: "email_click", https: "whatsapp_click" };

/** Keeps the registration number on one line. */
function unbroken(text: string) {
  const [before, after] = text.split(site.udyam);
  return after === undefined ? text : <>{before}<span className="whitespace-nowrap">{site.udyam}</span>{after}</>;
}

export function Prose({ path, name, h1, updated, sections }: Props) {
  return (
    <main>
      <PageHero wall="white" crumbs={[["/", "Home"], [path, name]]} h1={h1} answer={`Last updated ${updated}.`} />
      <article className="wrap prose">
        {sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.text.map((t) => (
              <p key={t}>{unbroken(t)}</p>
            ))}
            {s.links && (
              <p className="prose-links">
                {s.links.map(([href, label]) => (
                  <Link key={href} href={href} data-event={events[href.split(":")[0]]}>{label}</Link>
                ))}
              </p>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
