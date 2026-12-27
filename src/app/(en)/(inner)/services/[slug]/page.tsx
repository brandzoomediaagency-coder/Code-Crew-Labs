import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LastWord, OtherThings } from "@/components/inner/parts";
import { JsonLd } from "@/components/JsonLd";
import { Apps } from "@/components/services/Apps";
import { Automation } from "@/components/services/Automation";
import { Crm } from "@/components/services/Crm";
import { Dashboards } from "@/components/services/Dashboards";
import { Stores } from "@/components/services/Stores";
import { WebApps } from "@/components/services/WebApps";
import { Websites } from "@/components/services/Websites";
import { tradeInfo } from "@/content/market";
import { servicePages } from "@/content/service-pages";
import { service } from "@/content/services";
import { stages } from "@/content/stages";
import { pageMeta, serviceData } from "@/lib/seo";
import "@/styles/services.css";

type Props = { params: Promise<{ slug: string }> };

/** Each service has a page of its own shape. The texts are in `service-pages.ts`. */
const bodies = { "android-apps": Apps, "business-websites": Websites, "online-stores": Stores, "web-apps": WebApps, "dashboards": Dashboards, "web-apps-and-crm": Crm, "workflow-automation": Automation };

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
  const stage = stages.find((x) => service(x.id).href === `/services/${s.slug}`)!;
  // The three that follow in the menu. All of them are in the header and at the foot of every page.
  const at = servicePages.indexOf(s);
  const next = [1, 2, 3].map((n) => servicePages[(at + n) % servicePages.length].slug);
  return (
    <main>
      <Body page={s} />
      <OtherThings slugs={next} />
      <LastWord message={s.message} trade={stage.trade} sample={tradeInfo[stage.trade].example} />
      <JsonLd data={serviceData(s.name, s.description, `/services/${s.slug}`)} />
    </main>
  );
}
