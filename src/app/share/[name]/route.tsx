import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { delhiPages } from "@/content/delhi-pages";
import { home } from "@/content/home";
import { markParts } from "@/content/mark";
import { about, contact, delivery, privacy, refunds, terms, work } from "@/content/pages";
import { products } from "@/content/products";
import { servicePages } from "@/content/service-pages";
import { tradePages } from "@/content/trade-pages";

/** Share pictures: the page's headline beside the sign. Made once, while the site is built. */
const headlines: Record<string, string> = {
  home: home.hero.h1,
  work: work.h1,
  about: about.h1,
  contact: contact.h1,
  privacy: privacy.h1,
  terms: terms.h1,
  "refund-policy": refunds.h1,
  "delivery-policy": delivery.h1,
  ...Object.fromEntries([...servicePages, ...products, ...delhiPages, ...tradePages].map((p) => [p.slug, p.h1])),
};

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(headlines).map((n) => ({ name: `${n}.png` }));

const onDark = { marigold: "#FFB31A", peacock: "#19A7B0", ink: "#F3F7F8" } as const;

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const headline = headlines[name.replace(/\.png$/, "")];
  const font = await readFile(join(process.cwd(), "src/fonts/anek-latin-share.ttf"));
  const mark = (size: number) => (
    <svg width={size} height={size} viewBox="0 0 200 200">
      {(Object.keys(onDark) as (keyof typeof onDark)[]).map((k) => (
        <path key={k} d={markParts[k]} fill={onDark[k]} />
      ))}
    </svg>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 72px", background: "#00606A", color: "#fff", fontFamily: "Anek" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ fontSize: headline.length > 60 ? 54 : 66, lineHeight: 1.06, letterSpacing: "-0.018em" }}>{headline}</div>
          <div style={{ marginTop: 36, fontSize: 30, color: "#D5E6E8" }}>Code Crew Labs, New Delhi</div>
        </div>
        {mark(360)}
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Anek", data: font, weight: 700 }] },
  );
}
