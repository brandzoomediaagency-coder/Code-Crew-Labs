import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Block, Rows, Steps } from "@/components/blocks";
import { Closing } from "@/components/Closing";
import { DeskPicture } from "@/components/DeskPicture";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { WallpaperStrip } from "@/components/WallpaperStrip";
import { bhaktiGroups, clipSteps, products, type ProductPage } from "@/content/products";
import { pageMeta, workData } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  return pageMeta({ path: `/products/${p.slug}`, title: p.title, description: p.description, share: p.slug });
}

export default async function ProductPageView(props: Props) {
  const p = await find(props);
  const crumbs = [["/", "Home"], ["/work", "Our work"], [`/products/${p.slug}`, p.name]] as const;
  const status = (
    <p className="status">
      {p.hindi && <span lang="hi" className="hindi">{p.hindi}</span>}
      <span>{p.kind}</span>
      <span>{p.status}</span>
    </p>
  );
  return (
    <main>
      <div className={`product-hero product-${p.slug}`}>
        <PageHero wall="ink" crumbs={crumbs} h1={p.h1} answer={p.answer} actions={status} />
      </div>
      {p.slug === "bhaktinagari" ? <Bhakti /> : <Clip />}
      <Block title="Worth knowing"><Rows items={p.facts} /></Block>
      <Lessons page={p} />
      <Block title="Built with"><p className="lead">{p.tech}</p></Block>
      <Closing message={p.message} />
      <JsonLd data={workData(p.name, p.description, `/products/${p.slug}`, p.kind)} />
    </main>
  );
}

function Bhakti() {
  return (
    <>
      <section className="strip-section bg-ink pt-6 pb-20 text-white"><WallpaperStrip /></section>
      <Block title="What is inside" tone="day">
        <div className="groups">
          {bhaktiGroups.map((g) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              <ul>{g.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          ))}
        </div>
      </Block>
    </>
  );
}

function Clip() {
  return (
    <>
      <div className="desk desk-alone"><DeskPicture /></div>
      <Block title="From a long video to short clips" tone="day"><Steps steps={clipSteps} /></Block>
      <section className="bg-ink py-16 md:py-24">
        <figure className="wrap text-white">
          <Image src="/clipgenius/editor.webp" alt="The ClipGenius editor: transcript on the left, the vertical clip in the middle, clip settings on the right and a timeline below" width={1200} height={750} sizes="(min-width: 1280px) 1240px, 100vw" className="h-auto w-full rounded-md" />
          <figcaption className="mt-4 text-mist">The editor, with our own sample video open.</figcaption>
        </figure>
      </section>
    </>
  );
}

function Lessons({ page }: { page: ProductPage }) {
  return (
    <section className="lessons">
      <div className="wrap">
        <h2>{page.lessons.title}</h2>
        <ol>
          {page.lessons.items.map(([t, d]) => (
            <li key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
