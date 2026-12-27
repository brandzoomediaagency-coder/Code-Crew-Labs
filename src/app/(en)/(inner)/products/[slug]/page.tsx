import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bhakti } from "@/components/company/Bhakti";
import { ClipGenius } from "@/components/company/ClipGenius";
import { LastWord, Pairs } from "@/components/inner/parts";
import { JsonLd } from "@/components/JsonLd";
import { evening } from "@/content/elements";
import { ownProducts } from "@/content/inner";
import { products } from "@/content/products";
import { pageMeta, workData } from "@/lib/seo";
import "@/styles/company.css";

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
  return (
    <main className={`product product-${p.slug}`}>
      {p.slug === "bhaktinagari" ? <Bhakti page={p} /> : <ClipGenius page={p} />}
      <section className="lesson">
        <div className="wrap"><h2>{p.lessons.title}</h2><Pairs items={p.lessons.items} /><p className="lesson-tech"><b>{ownProducts.built}</b> {p.tech}</p></div>
      </section>
      <LastWord message={p.message} sample={evening.board} />
      <JsonLd data={workData(p.name, p.description, `/products/${p.slug}`, p.kind)} />
    </main>
  );
}
