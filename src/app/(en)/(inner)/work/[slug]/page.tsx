import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/inner/Crumbs";
import { Built, LastWord } from "@/components/inner/parts";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/market/Icon";
import { SiteHead } from "@/components/market/SiteHead";
import { evening } from "@/content/elements";
import { inner } from "@/content/inner";
import { projects } from "@/content/projects";
import { pageMeta, workData } from "@/lib/seo";
import "@/styles/company.css";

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
      <div className="op lane-op client" data-hero="">
        <SiteHead />
        <div className="wrap lane-words"><Crumbs items={[["/", "Home"], ["/work", "Our work"], [`/work/${p.slug}`, p.name]]} /><h1>{p.name}</h1><p className="lead">{p.problem}</p><a href={p.url} target="_blank" rel="noopener" className="btn btn-ink">Open the website</a></div>
      </div>
      {p.screens.map((s) => <Image key={s.src} {...s} alt={s.alt} sizes="100vw" className="client-screen" />)}
      <section className="state">
        <div className="wrap state-in"><div><h2>{inner.get}</h2><ul>{p.built.map((b) => <li key={b}><Icon name="tick" size={24} />{b}</li>)}</ul></div>{p.tech && <Built text={p.tech} />}</div>
      </section>
      <LastWord sample={evening.board} />
      <JsonLd data={workData(p.name, p.problem, `/work/${p.slug}`, p.kind)} />
    </main>
  );
}
