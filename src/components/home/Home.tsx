import type { ReactNode } from "react";
import { Closing } from "./Closing";
import { Cost } from "./Cost";
import { Counter } from "./Counter";
import { OwnApps } from "./OwnApps";
import { Questions } from "./Questions";
import { Steps } from "./Steps";
import { Street } from "./Street";
import { ActionBar } from "../market/ActionBar";
import { EveningFooter } from "../market/EveningFooter";
import { FounderCard } from "../market/FounderCard";
import { MarketHero } from "../market/MarketHero";
import { Preview } from "../market/Preview";
import { LaneBefore, LaneBehind, LaneShop, NightBefore, NightBehind, NightShop } from "../market/scenes";
import { SiteHead } from "../market/SiteHead";
import { trades, views, type Trade, type View } from "@/content/market";
import type { Words } from "@/content/words";
import "@/styles/home.css";

const each = <T,>(make: (t: Trade) => T) => Object.fromEntries(trades.map((t) => [t, make(t)])) as Record<Trade, T>;

/** One day in the market, from the morning lane to the lit board in the evening. */
export function Home({ t, children }: { t: Words; /** Facts for search engines. */ children?: ReactNode }) {
  return (
    <div className="home">
      {/* The first picture a browser draws includes the headline and the name field, not only the header. */}
      <link rel="expect" href="#shop-name" blocking="render" />
      <main>
        <MarketHero
          header={<SiteHead language />}
          back={<LaneBehind />}
          front={<LaneBefore />}
          shops={each((trade) => <LaneShop trade={trade} />)}
          previews={each((trade) => Object.fromEntries(views.map((v) => [v, <Preview key={v} trade={trade} view={v} id="hero" w={t.previews} />])) as Record<View, ReactNode>)}
        />
        <Street t={t} />
        <Counter t={t} />
        <Cost t={t} />
        <OwnApps t={t} />
        <Steps t={t} />
        <section id="about-us" className="keys"><div className="wrap"><FounderCard t={t} /></div></section>
        <Questions t={t} />
        <Closing back={<NightBehind />} front={<NightBefore />} shops={each((trade) => <NightShop trade={trade} />)} />
        {children}
      </main>
      <EveningFooter lane={false} t={t} />
      <ActionBar />
    </div>
  );
}
