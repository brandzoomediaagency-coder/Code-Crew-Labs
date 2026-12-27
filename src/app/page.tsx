import type { ReactNode } from "react";
import { Closing } from "@/components/home/Closing";
import { Cost } from "@/components/home/Cost";
import { Counter } from "@/components/home/Counter";
import { OwnApps } from "@/components/home/OwnApps";
import { Questions } from "@/components/home/Questions";
import { Steps } from "@/components/home/Steps";
import { Street } from "@/components/home/Street";
import { JsonLd } from "@/components/JsonLd";
import { ActionBar } from "@/components/market/ActionBar";
import { EveningFooter } from "@/components/market/EveningFooter";
import { marketFonts } from "@/components/market/fonts";
import { FounderCard } from "@/components/market/FounderCard";
import { MarketHero } from "@/components/market/MarketHero";
import { Preview } from "@/components/market/Preview";
import { LaneBefore, LaneBehind, LaneShop, NightBefore, NightBehind, NightShop } from "@/components/market/scenes";
import { SiteHead } from "@/components/market/SiteHead";
import { trades, views, type Trade, type View } from "@/content/market";
import { faqData, pageMeta, studioData, websiteData } from "@/lib/seo";
import "@/styles/market.css";
import "@/styles/kit.css";
import "@/styles/home.css";

export const metadata = pageMeta({
  path: "/",
  title: "Code Crew Labs: websites and apps, built in New Delhi",
  description: "Business websites, online stores, Android apps and CRMs, designed and built in New Delhi. You own the code. Get a quote on WhatsApp.",
  share: "home",
});

const each = <T,>(make: (t: Trade) => T) => Object.fromEntries(trades.map((t) => [t, make(t)])) as Record<Trade, T>;

/** One day in the market, from the morning lane to the lit board in the evening. */
export default function Home() {
  return (
    <div className={`home paint ${marketFonts}`}>
      <main>
        <MarketHero
          header={<SiteHead />}
          back={<LaneBehind />}
          front={<LaneBefore />}
          shops={each((t) => <LaneShop trade={t} />)}
          previews={each((t) => Object.fromEntries(views.map((v) => [v, <Preview key={v} trade={t} view={v} id="hero" />])) as Record<View, ReactNode>)}
        />
        <Street />
        <Counter />
        <Cost />
        <OwnApps />
        <Steps />
        <section id="about-us" className="keys"><div className="wrap"><FounderCard /></div></section>
        <Questions />
        <Closing back={<NightBehind />} front={<NightBefore />} shops={each((t) => <NightShop trade={t} />)} />
        <JsonLd data={studioData} />
        <JsonLd data={websiteData} />
        <JsonLd data={faqData} />
      </main>
      <EveningFooter lane={false} />
      <ActionBar />
    </div>
  );
}
