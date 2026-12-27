import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LastWord, OtherThings } from "@/components/inner/parts";
import { JsonLd } from "@/components/JsonLd";
import { Apps } from "@/components/services/Apps";
import { Crm } from "@/components/services/Crm";
import { Stores } from "@/components/services/Stores";
import { Websites } from "@/components/services/Websites";
import { tradeInfo } from "@/content/market";
import { servicePages } from "@/content/service-pages";
import { stages } from "@/content/stages";
import { pageMeta, serviceData } from "@/lib/seo";
import "@/styles/services.css";

type Props = { params: Promise<{ slug: string }> };

/** Each service has a page of its own shape. The texts are in `service-pages.ts`. */
const bodies = { "business-websites": Websites, "online-stores": Stores, "android-apps": Apps, "web-apps-and-crm": Crm };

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
  const Body = bodies[s.slug as keyof typeof bodies];
  const stage = stages.find((x) => x.href.endsWith(s.slug))!;
  return (
    <main>
      <Body page={s} />
      <OtherThings slugs={servicePages.map((x) => x.slug).filter((x) => x !== s.slug)} />
      <LastWord message={s.message} trade={stage.trade} sample={tradeInfo[stage.trade].example} />
      <JsonLd data={serviceData(s.name, s.description, `/services/${s.slug}`)} />
    </main>
  );
}
