import { ActionBar } from "@/components/market/ActionBar";
import { EveningFooter } from "@/components/market/EveningFooter";
import { MarketHero } from "@/components/market/MarketHero";
import { Preview } from "@/components/market/Preview";
import { LaneBefore, LaneBehind, LaneShop } from "@/components/market/scenes";
import { SiteHead } from "@/components/market/SiteHead";
import { trades, views, type Trade, type View } from "@/content/market";

const each = <T,>(make: (t: Trade) => T) => Object.fromEntries(trades.map((t) => [t, make(t)])) as Record<Trade, T>;

export default function HeroPage() {
  return (
    <main>
      <MarketHero
        header={<SiteHead />}
        back={<LaneBehind />}
        front={<LaneBefore />}
        shops={each((t) => <LaneShop trade={t} />)}
        previews={each((t) => Object.fromEntries(views.map((v) => [v, <Preview key={v} trade={t} view={v} id="hero" />])) as Record<View, React.ReactNode>)}
      />
      <EveningFooter />
      <ActionBar />
    </main>
  );
}
