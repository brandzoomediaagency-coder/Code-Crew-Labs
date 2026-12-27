import { ownProducts } from "@/content/inner";
import { bhaktiGroups, wallpapers, type ProductPage } from "@/content/products";
import { Crumbs } from "../inner/Crumbs";
import { Pairs } from "../inner/parts";
import { SiteHead } from "../market/SiteHead";
import { Status } from "./Status";

/* eslint-disable @next/next/no-img-element */

/** A day of the app: its own wallpapers from the first light to the lamps at night. The phone waits for a real screen. */
export function Bhakti({ page: p }: { page: ProductPage }) {
  return (
    <>
      <div className="op day" data-hero="">
        <SiteHead dark />
        <div className="wrap day-in">
          <div className="day-words">
            <Crumbs items={[["/", "Home"], ["/work", "Our work"], [`/products/${p.slug}`, p.name]]} />
            <p className="day-name" lang="hi">{p.hindi}</p>
            <h1>{p.h1}</h1>
            <p className="lead">{p.answer}</p>
            <p className="status">{p.kind}. {p.status}.</p>
          </div>
          <div className="day-phone" data-missing=""><p>{ownProducts.missing}</p></div>
        </div>
        <figure>
          <div className="day-row">{wallpapers.map((w, i) => <img key={w.src} src={w.src} alt={w.alt} width={600} height={1067} loading={i < 2 ? "eager" : "lazy"} decoding="async" />)}</div>
          <figcaption className="wrap">{ownProducts.walls}</figcaption>
        </figure>
      </div>
      <section className="inside">
        <div className="wrap"><h2>{ownProducts.inside}</h2><dl>{bhaktiGroups.map((g) => <div key={g.name}><dt>{g.name}</dt><dd>{g.tools.join(", ")}</dd></div>)}</dl></div>
      </section>
      <Status page={p} />
      <section className="know"><div className="wrap know-in"><h2>{ownProducts.know}</h2><Pairs items={p.facts} /></div></section>
    </>
  );
}
