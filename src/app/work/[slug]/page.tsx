import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Block } from "@/components/blocks";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { projects } from "@/content/projects";
import { pageMeta, workData } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only published projects exist here. Everything else is a 404, whoever guesses the address.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  return pageMeta({ path: `/work/${p.slug}`, title: `${p.name}, ${p.kind.toLowerCase()}`, description: p.problem, share: "work" });
}

export default async function ProjectPage(props: Props) {
  const p = await find(props);
  return (
    <main>
      <PageHero
        wall="peacock"
        crumbs={[["/", "Home"], ["/work", "Our work"], [`/work/${p.slug}`, p.name]]}
        h1={p.name}
        answer={p.problem}
        actions={<a href={p.url} target="_blank" rel="noopener" className="btn btn-marigold">Open the website</a>}
      />
      <Block title="What we built">
        <ul className="ticks">{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
      </Block>
      {p.screens.length > 0 && (
        <section className="band band-day">
          <div className="wrap grid gap-8 md:grid-cols-2">
            {p.screens.map((s) => (
              <Image key={s.src} {...s} alt={s.alt} sizes="(min-width: 900px) 600px, 100vw" className="h-auto w-full" />
            ))}
          </div>
        </section>
      )}
      {p.tech && <Block title="Built with"><p className="lead">{p.tech}</p></Block>}
      <Closing />
      <JsonLd data={workData(p.name, p.problem, `/work/${p.slug}`, p.kind)} />
    </main>
  );
}
