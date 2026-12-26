import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, MoreServices, Questions, Rows, Steps, Table } from "@/components/blocks";
import { Closing } from "@/components/Closing";
import { InView } from "@/components/InView";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { scenes } from "@/components/scenes/scenes";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { servicePages, type Detail } from "@/content/service-pages";
import { services } from "@/content/services";
import { pageMeta, serviceData } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return servicePages.find((s) => s.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await find(props);
  return pageMeta({ path: `/services/${s.slug}`, title: s.title, description: s.description, share: s.slug });
}

export default async function ServicePage(props: Props) {
  const s = await find(props);
  const Scene = scenes[s.scene];
  const label = services.find((x) => x.id === s.scene)?.sceneLabel;
  return (
    <main>
      <PageHero
        wall={s.wall}
        crumbs={[["/", "Home"], [`/services/${s.slug}`, s.name]]}
        h1={s.h1}
        answer={s.answer}
        actions={<WhatsAppLink message={s.message} tone={s.wall === "marigold" ? "ink" : "marigold"}>Get a quote on WhatsApp</WhatsAppLink>}
      >
        <InView className="scene" label={label}><Scene /></InView>
      </PageHero>
      <Block title="What you get" tone={s.wall === "white" ? "day" : "white"}><Rows items={s.get} /></Block>
      <DetailBlock detail={s.detail} tone={s.wall === "white" ? "white" : "day"} />
      <section className="skip">
        <div className="wrap">
          <h2>{s.skip.title}</h2>
          <p>{s.skip.text}</p>
        </div>
      </section>
      <Block title="How it is built"><p className="lead">{s.built}</p></Block>
      <Questions items={s.questions} />
      <MoreServices title="Other things we build" slugs={servicePages.map((x) => x.slug).filter((x) => x !== s.slug)} />
      <Closing message={s.message} />
      <JsonLd data={serviceData(s.name, s.description, `/services/${s.slug}`)} />
    </main>
  );
}

function DetailBlock({ detail: d, tone }: { detail: Detail; tone: "white" | "day" }) {
  return (
    <Block title={d.title} intro={d.intro} tone={tone}>
      {d.kind === "table" && <Table head={d.head} rows={d.rows} caption={d.title} />}
      {d.kind === "steps" && <Steps steps={d.steps} />}
      {d.kind === "lists" && (
        <div className="lists">
          {d.lists.map((l) => (
            <div key={l.name}>
              <h3>{l.name}</h3>
              <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
    </Block>
  );
}
