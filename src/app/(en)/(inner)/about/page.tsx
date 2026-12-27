import Link from "next/link";
import { Crumbs } from "@/components/inner/Crumbs";
import { LastWord, Pairs } from "@/components/inner/parts";
import { JsonLd } from "@/components/JsonLd";
import { FounderCard } from "@/components/market/FounderCard";
import { Icon } from "@/components/market/Icon";
import { FoldedMark } from "@/components/market/objects";
import { SiteHead } from "@/components/market/SiteHead";
import { evening } from "@/content/elements";
import { about } from "@/content/pages";
import { pageMeta, studioData } from "@/lib/seo";
import "@/styles/company.css";

export const metadata = pageMeta({ path: "/about", title: about.title, description: about.description, share: "about" });

export default function About() {
  const [mark, own] = about.body;
  return (
    <main>
      <div className="op gold" data-hero="">
        <SiteHead />
        <div className="gold-top"><div className="wrap gold-in"><Crumbs items={[["/", "Home"], ["/about", "About"]]} /><h1>{about.h1}</h1><p className="lead">{about.answer}</p></div></div>
        <section className="who"><div className="wrap"><FounderCard /></div></section>
      </div>
      <section className="reason">
        <div className="wrap reason-in">
          <div><h2>{about.why.own}</h2><p>{own}</p><p className="reason-links">{about.why.links.map(([href, name]) => <Link key={href} href={href} className="go">{name}<Icon name="arrow" size={20} /></Link>)}</p></div>
          <div className="reason-mark"><FoldedMark away={0} /><div><h3>{about.why.mark}</h3><p>{mark}</p></div></div>
        </div>
      </section>
      <section className="promise"><div className="wrap"><h2>{about.promises.title}</h2><Pairs items={about.promises.items} /></div></section>
      <section className="papers">
        <div className="wrap papers-in"><h2>{about.factsTitle}</h2><dl>{about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </section>
      <LastWord sample={evening.board} />
      <JsonLd data={studioData} />
    </main>
  );
}
