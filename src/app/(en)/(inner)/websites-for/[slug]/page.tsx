import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LastWord, OtherThings } from "@/components/inner/parts";
import { OtherBoards, tradeOf } from "@/components/inner/TradeStreet";
import { JsonLd } from "@/components/JsonLd";
import { Clinics, CoachingCentres, PropertyDealers, Restaurants } from "@/components/trades/pages";
import { inner } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import { tradePages, tradePath } from "@/content/trade-pages";
import { pageMeta, serviceData } from "@/lib/seo";
import "@/styles/trades.css";

type Props = { params: Promise<{ slug: string }> };

const bodies = { restaurants: Restaurants, clinics: Clinics, "coaching-centres": CoachingCentres, "property-dealers": PropertyDealers };

export const dynamicParams = false;
export const generateStaticParams = () => tradePages.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return tradePages.find((t) => t.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const t = await find(props);
  return pageMeta({ path: tradePath(t.slug), title: t.title, description: t.description, share: t.slug });
}

export default async function Page(props: Props) {
  const t = await find(props);
  const Body = bodies[t.slug];
  const trade = tradeOf[t.slug];
  return (
    <main>
      <Body page={t} />
      <OtherThings slugs={t.services} title={inner.services} />
      <OtherBoards except={t.slug} title={inner.otherTrades} />
      <LastWord message={t.message} trade={trade} sample={tradeInfo[trade].example} />
      <JsonLd data={serviceData(t.title, t.description, tradePath(t.slug))} />
    </main>
  );
}
