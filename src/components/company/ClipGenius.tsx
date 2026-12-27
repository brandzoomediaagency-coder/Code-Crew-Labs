import { ownProducts } from "@/content/inner";
import { clipSteps, type ProductPage } from "@/content/products";
import { Clip } from "../home/Clip";
import { Crumbs } from "../inner/Crumbs";
import { Pairs } from "../inner/parts";
import { SiteHead } from "../market/SiteHead";
import { CutText } from "./CutText";
import { EditorShot } from "./EditorShot";
import { Status } from "./Status";

/* eslint-disable @next/next/no-img-element */

/** Real screens of the tool, and a small copy of the one idea it is built on. */
export function ClipGenius({ page: p }: { page: ProductPage }) {
  return (
    <>
      <div className="op film" data-hero="">
        <SiteHead dark />
        <div className="wrap film-in">
          <div className="film-words">
            <Crumbs items={[["/", "Home"], ["/work", "Our work"], [`/products/${p.slug}`, p.name]]} />
            <h1>{p.h1}</h1>
            <div><p className="lead">{p.answer}</p><p className="status">{p.kind}. {p.status}.</p></div>
          </div>
          <div className="film-screens"><EditorShot alt={ownProducts.editor} sizes="(min-width: 900px) 60vw, (min-width: 600px) 92vw, 132vw" first /><Clip label={ownProducts.clip} /></div>
        </div>
      </div>
      <section className="cutting"><div className="wrap cutting-in"><div><h2>{ownProducts.cut.h2}</h2><p>{ownProducts.cut.text}</p></div><CutText /></div></section>
      <section className="reel">
        <div className="wrap"><h2>{ownProducts.steps}</h2><ol>{clipSteps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div>
      </section>
      <Status page={p} />
      <section className="found">
        <div className="wrap found-in">
          <figure><img src="/clipgenius/results-1192.webp" alt={ownProducts.results.alt} width={1192} height={860} loading="lazy" decoding="async" /><figcaption>{ownProducts.results.note}</figcaption></figure>
          <div><h2>{ownProducts.know}</h2><Pairs items={p.facts} /></div>
        </div>
      </section>
    </>
  );
}
