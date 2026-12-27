import Link from "next/link";
import { en, type Words } from "@/content/words";
import { WhatsAppLink } from "../WhatsAppLink";
import { Board } from "../market/Board";
import { Handset, Laptop } from "../market/frames";
import { Icon } from "../market/Icon";
import { Preview, SiteWide } from "../market/Preview";
import { LaneBefore, LaneBehind, LaneShop } from "../market/scenes";
import { SiteHead } from "../market/SiteHead";

/** Scene 1. The banner says what we do, how it helps, and what there is to choose. Below it one shop, and what it can have. */
export function Hero({ t = en }: { t?: Words }) {
  const { hero, head, names, example, board, quote, hello } = t.spoken;
  const shop = names.restaurant.example;
  return (
    <section className="hero" data-hero="">
      <SiteHead language />
      <div className="wrap hero-words">
        <h1>{hero.h1[0]} <span>{hero.h1[1]}</span></h1>
        <p className="hero-lead">{hero.lead}</p>
        <div id="start" className="hero-go" data-cta=""><WhatsAppLink message={hello}>{quote}</WhatsAppLink><a href="#services" className="hero-see">{hero.see}<Icon name="arrow" size={20} /></a></div>
      </div>
      <nav className="hero-bar" aria-label={head.services.label}>
        <ul className="wrap">{head.services.items.map((s) => <li key={s.id}><Link href={s.href}><Icon name={s.id} size={26} /><span>{s.name}</span></Link></li>)}</ul>
      </nav>
      <div className="hero-lane">
        <svg viewBox="0 0 1760 584" className="draw" aria-hidden="true"><LaneBehind /><LaneShop trade="restaurant" /><LaneBefore /></svg>
        <Board text={shop} says={board} />
        <div className="hero-screens">
          <Laptop name={shop} trade="restaurant" example={false}><SiteWide trade="restaurant" w={t.previews} sizes="30vw" /></Laptop>
          <Handset name={shop} trade="restaurant" example={example}><Preview trade="restaurant" view="app" id="hero" w={t.previews} /></Handset>
        </div>
      </div>
    </section>
  );
}
