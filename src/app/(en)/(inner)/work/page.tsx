import Image from "next/image";
import Link from "next/link";
import { Clip } from "@/components/home/Clip";
import { Crumbs } from "@/components/inner/Crumbs";
import { LastWord } from "@/components/inner/parts";
import { Icon } from "@/components/market/Icon";
import { SiteWide } from "@/components/market/Preview";
import { SiteHead } from "@/components/market/SiteHead";
import { WorkCard } from "@/components/market/WorkCard";
import { evening, exampleWork, work as card } from "@/content/elements";
import { ownProducts } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import { work } from "@/content/pages";
import { products, wallpapers } from "@/content/products";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/seo";
import "@/styles/company.css";

export const metadata = pageMeta({ path: "/work", title: work.title, description: work.description, share: "work" });

const [bhakti, clip] = products;

/** Both sides of one lane. Clients stand first, as soon as one has agreed. */
export default function Work() {
  return (
    <main>
      <div className="op lane-op" data-hero="">
        <SiteHead />
        <div className="wrap lane-words"><Crumbs items={[["/", "Home"], ["/work", "Our work"]]} /><h1>{work.h1}</h1><p className="lead">{work.answer}</p></div>
        {projects.length > 0 && (
          <section className="side"><h2 className="wrap">{work.clients}</h2><div className="side-row">
            {projects.map((p) => (
              <WorkCard key={p.slug} trade="shop" name={p.name} title={p.kind} need={p.problem} href={`/work/${p.slug}`} link={`${work.see} ${p.name}`}>{p.screens[0] && <Image {...p.screens[0]} alt={p.screens[0].alt} sizes="(min-width: 900px) 640px, 90vw" />}</WorkCard>
            ))}
          </div></section>
        )}
        <section className="side">
          <h2 className={projects.length ? "wrap" : "sr-only"}>{card.examples}</h2>
          <div className="side-row">
            {exampleWork.map((w, i) => (
              <WorkCard key={w.trade} trade={w.trade} name={tradeInfo[w.trade].example} title={tradeInfo[w.trade].name} need={w.need} href={w.href} link={card.link} example="Example" open={i < 2 || undefined}>
                <SiteWide trade={w.trade} sizes="(min-width: 900px) 700px, 90vw" />
              </WorkCard>
            ))}
          </div>
        </section>
      </div>
      <section className="ours">
        <div className="wrap ours-head"><h2>{work.own.h2}</h2><p>{work.own.text}</p></div>
        <article className="ours-bhakti">
          <div className="ours-walls" aria-hidden="true">{wallpapers.map((w) => <Image key={w.src} src={w.src} alt="" width={600} height={1067} sizes="(min-width: 900px) 14vw, 40vw" />)}</div>
          <div className="wrap"><h3>{bhakti.name}</h3><p>{bhakti.answer}</p><p className="status">{bhakti.kind}. {bhakti.status}.</p><Link href={`/products/${bhakti.slug}`} className="go">{work.see} {bhakti.name}<Icon name="arrow" size={20} /></Link></div>
        </article>
        <article className="wrap ours-clip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="film-screens"><img src="/clipgenius/editor-1440.webp" alt={ownProducts.editor} width={1440} height={900} loading="lazy" decoding="async" /><Clip label={ownProducts.clip} /></div>
          <div><h3>{clip.name}</h3><p>{clip.answer}</p><p className="status">{clip.kind}. {clip.status}.</p><Link href={`/products/${clip.slug}`} className="go">{work.see} {clip.name}<Icon name="arrow" size={20} /></Link></div>
        </article>
      </section>
      <LastWord sample={evening.board} />
    </main>
  );
}
