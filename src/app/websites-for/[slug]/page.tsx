import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, DetailBlock, Lists, MoreServices, Questions, Rows } from "@/components/blocks";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { TradeDemo } from "@/components/TradeDemo";
import { TradeLinks } from "@/components/TradeLinks";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { quoteLabel } from "@/content/home";
import { tradePages, tradePath } from "@/content/trade-pages";
import { pageMeta, serviceData } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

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
  const path = tradePath(t.slug);
  return (
    <main>
      <PageHero
        wall={t.wall}
        crumbs={[["/", "Home"], ["/services/business-websites", "Business websites"], [path, t.name]]}
        h1={t.h1}
        answer={t.answer}
        actions={<WhatsAppLink message={t.message} tone={t.wall === "marigold" ? "ink" : "marigold"}>{quoteLabel}</WhatsAppLink>}
      >
        <TradeDemo trade={t.slug} />
      </PageHero>
      <Block title={t.checks.title} tone={t.wall === "white" ? "day" : "white"}><Rows items={t.checks.items} /></Block>
      <Block title={t.rules.title} intro={t.rules.intro} tone="ink">
        {t.rules.items && <Rows items={t.rules.items} />}
        {t.rules.lists && <Lists lists={t.rules.lists} />}
        <p className="fineprint">{t.rules.note}</p>
        <ul className="fineprint-links">
          {t.rules.links.map(([label, href]) => (
            <li key={href}><a href={href} target="_blank" rel="noopener">{label}</a></li>
          ))}
        </ul>
      </Block>
      <DetailBlock detail={t.plan} tone="day" />
      <section className="skip">
        <div className="wrap">
          <h2>{t.skip.title}</h2>
          <p>{t.skip.text}</p>
        </div>
      </section>
      <Questions items={t.questions} />
      <TradeLinks except={t.slug} title="Other kinds of business" />
      <MoreServices title="Services" slugs={t.services} />
      <Closing message={t.message} />
      <JsonLd data={serviceData(t.title, t.description, path)} />
    </main>
  );
}
