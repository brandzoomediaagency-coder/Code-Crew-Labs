import Image from "next/image";
import Link from "next/link";
import { appReasons, firstVersionIcons, inner, ownApp } from "@/content/inner";
import { tradeInfo } from "@/content/market";
import { products, wallpapers } from "@/content/products";
import type { ServicePage } from "@/content/service-pages";
import { Built, Faqs, Pairs, Rates, Skip, Thing } from "../inner/parts";
import { Turn } from "../inner/Turn";
import { Handset } from "../market/frames";
import { Icon } from "../market/Icon";
import { Preview } from "../market/Preview";
import { Opening } from "./Opening";

export function Apps({ page: s }: { page: ServicePage }) {
  const own = products[0];
  return (
    <>
      <Opening page={s} kind="app" dark>
        <Turn><Thing id="app" /><Handset name={tradeInfo.restaurant.example} trade="restaurant"><Preview trade="restaurant" view="app" id="op" /></Handset></Turn>
      </Opening>
      <section className="reasons">
        <div className="wrap">
          <h2>{appReasons.h2}</h2>
          <ul tabIndex={0} aria-label={appReasons.h2}>{appReasons.items.map(([trade, why]) => <li key={trade}><Handset name={tradeInfo[trade].example} trade={trade}><Preview trade={trade} view="app" id={`why-${trade}`} /></Handset><p>{why}</p></li>)}</ul>
        </div>
      </section>
      {s.detail.kind === "lists" && (
        <section className="less">
          <div className="wrap">
            <div className="two-heads"><h2>{s.detail.title}</h2><p>{s.detail.intro}</p></div>
            <div className="less-in">
              {s.detail.lists.map((l, i) => <div key={l.name} data-later={i ? "" : undefined}><h3>{l.name}</h3><ul>{l.items.map((t, k) => <li key={t}><i><Icon name={firstVersionIcons[i][k]} size={30} /></i>{t}</li>)}</ul></div>)}
            </div>
          </div>
        </section>
      )}
      <section className="gets-app">
        <div className="wrap gets-app-in">
          <div><h2>{inner.get}</h2><Pairs items={s.get} /></div>
          <div className="own-app">
            <div className="own-app-walls">{wallpapers.slice(0, 3).map((w) => <Image key={w.src} src={w.src} alt={w.alt} width={360} height={760} sizes="180px" />)}</div>
            <h3>{ownApp.h2}</h3><p>{own.answer}</p><p className="status">{own.status}</p>
            <Link href={`/products/${own.slug}`} className="go">{ownApp.link}<Icon name="arrow" size={20} /></Link>
          </div>
        </div>
      </section>
      <section className="skip-band"><div className="wrap"><Skip {...s.skip} /></div></section>
      <section className="rates rates-app"><div className="wrap rates-in"><Rates slug={s.slug} message={s.message}><Built text={s.built} /></Rates></div></section>
      <Faqs items={s.questions} />
    </>
  );
}
