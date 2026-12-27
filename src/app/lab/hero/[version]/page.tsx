import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { versionFonts } from "@/components/market/fonts";
import { HeroLab, type Version } from "@/components/market/HeroLab";
import { CornerShop, CounterView, Lane } from "@/components/market/scenes";
import { trades, type Trade } from "@/content/market";

export const dynamicParams = false;
export const generateStaticParams = () => [{ version: "a" }, { version: "b" }, { version: "c" }];

const drawing = { a: CornerShop, b: CounterView, c: Lane } as const;

export default async function HeroVersion({ params }: { params: Promise<{ version: string }> }) {
  const { version } = await params;
  if (!(version in drawing)) notFound();
  const v = version as Version;
  const Scene = drawing[v];
  const scenes = Object.fromEntries(trades.map((t) => [t, <Scene key={t} trade={t} />])) as Record<Trade, React.ReactNode>;
  return (
    <main className={versionFonts[v]}>
      <HeroLab version={v} scenes={scenes} header={<Header light button="ink" />} />
    </main>
  );
}
