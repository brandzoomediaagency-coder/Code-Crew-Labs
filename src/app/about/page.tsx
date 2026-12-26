import { Block, Rows } from "@/components/blocks";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { about } from "@/content/pages";
import { pageMeta, studioData } from "@/lib/seo";

export const metadata = pageMeta({ path: "/about", title: about.title, description: about.description, share: "about" });

export default function About() {
  return (
    <main>
      <PageHero wall="marigold" crumbs={[["/", "Home"], ["/about", "About"]]} h1={about.h1} answer={about.answer} />
      <section className="band band-white">
        <div className="wrap story">
          {about.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>
      <Block title={about.promises.title} tone="day"><Rows items={about.promises.items} /></Block>
      <Block title="The facts"><Rows items={about.facts} /></Block>
      <Closing />
      <JsonLd data={studioData} />
    </main>
  );
}
