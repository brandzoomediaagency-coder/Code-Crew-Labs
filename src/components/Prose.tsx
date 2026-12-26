import { PageHero } from "./PageHero";

type Props = { path: string; name: string; h1: string; updated: string; sections: readonly { title: string; text: readonly string[] }[] };

export function Prose({ path, name, h1, updated, sections }: Props) {
  return (
    <main>
      <PageHero wall="white" crumbs={[["/", "Home"], [path, name]]} h1={h1} answer={`Last updated ${updated}.`} />
      <article className="wrap prose">
        {sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
