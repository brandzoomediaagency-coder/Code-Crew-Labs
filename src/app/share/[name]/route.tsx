import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { delhiPages } from "@/content/delhi-pages";
import { markParts } from "@/content/mark";
import { hero } from "@/content/market";
import { about, contact, delivery, privacy, refunds, terms, work } from "@/content/pages";
import { products } from "@/content/products";
import { servicePages } from "@/content/service-pages";
import { tradePages } from "@/content/trade-pages";

/** E19. Share pictures: the page's headline painted on the signboard (D1). Made once, while the site is built. */
const headlines: Record<string, string> = {
  home: hero.h1.join(" "),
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

const ink = "#0B1B2A";
const gold = "#FFB31A";
const onLight = { marigold: gold, peacock: "#00707B", ink } as const;
/** Letters that fill the board, whatever the length of the headline. */
const sizeFor = (length: number) => (length > 66 ? 72 : length > 52 ? 80 : length > 40 ? 92 : length > 26 ? 108 : 132);

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const headline = headlines[name.replace(/\.png$/, "")];
  const [painted, plain] = await Promise.all(["board-share.ttf", "anek-latin-share.ttf"].map((f) => readFile(join(process.cwd(), "src/fonts", f))));
  const strap = (left: number) => <div style={{ position: "absolute", left, top: 26, width: 26, height: 476, background: "#8D9DA5" }} />;
  const corner = (turn: number, at: object) => (
    <svg width={62} height={62} viewBox="0 0 40 40" style={{ position: "absolute", ...at, transform: `rotate(${turn}deg)` }}>
      <path fill={ink} d="M0 0h34q-2 12-12 13 6 8-2 9-1 8-9 2-1 10-11 10z" /><circle fill={ink} cx="29" cy="24" r="3" /><circle fill={ink} cx="24" cy="29" r="3" />
    </svg>
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#DBE6E2" }}>
        <div style={{ position: "absolute", left: 300, top: 22, width: 600, height: 16, background: "#fff", display: "flex" }} />
        <div style={{ position: "absolute", left: 290, top: 14, width: 20, height: 44, background: "#5D6D75", display: "flex" }} />
        <div style={{ position: "absolute", left: 890, top: 14, width: 20, height: 44, background: "#5D6D75", display: "flex" }} />
        {strap(150)}{strap(1024)}
        <div style={{ position: "absolute", left: 72, top: 80, width: 1084, height: 420, background: "#B4C1BF", display: "flex" }} />
        <div style={{ position: "absolute", left: 58, top: 56, width: 1084, height: 420, background: gold, border: `12px solid ${ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", left: 12, top: 12, right: 12, bottom: 12, border: `5px solid ${ink}`, display: "flex" }} />
          {corner(0, { left: 12, top: 12 })}{corner(90, { right: 12, top: 12 })}{corner(180, { right: 12, bottom: 12 })}{corner(270, { left: 12, bottom: 12 })}
          <div style={{ width: 940, display: "flex", justifyContent: "center", textAlign: "center", fontFamily: "Baloo", fontSize: sizeFor(headline.length), lineHeight: 1.02, letterSpacing: "-0.01em", color: ink, textShadow: "5px 6px 0 #C8321F", textWrap: "balance" }}>{headline}</div>
        </div>
        <div style={{ position: "absolute", left: 58, bottom: 34, display: "flex", alignItems: "center", fontFamily: "Anek", fontSize: 38, color: ink }}>
          <svg width={62} height={62} viewBox="0 0 200 200">
            {(Object.keys(onLight) as (keyof typeof onLight)[]).map((k) => <path key={k} d={markParts[k]} fill={onLight[k]} />)}
          </svg>
          <div style={{ marginLeft: 18, display: "flex" }}>Code Crew Labs, New Delhi</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Baloo", data: painted, weight: 800 }, { name: "Anek", data: plain, weight: 700 }] },
  );
}
