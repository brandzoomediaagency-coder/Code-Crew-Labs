import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { ActionBar } from "@/components/market/ActionBar";
import { ClosedShop } from "@/components/market/ClosedShop";
import { EveningFooter } from "@/components/market/EveningFooter";
import { englishFonts } from "@/components/market/fonts";
import { SiteHead } from "@/components/market/SiteHead";
import { site } from "@/content/site";
import "./globals.css";
import "@/styles/inner.css";

export const metadata: Metadata = { metadataBase: new URL(site.url), title: `Page not found | ${site.name}` };

export const viewport: Viewport = { themeColor: "#00707A" };

/** E18, for every address that no page has. With two root layouts there is no shared one for a plain `not-found.tsx`, so this file writes the whole document. */
export default function GlobalNotFound() {
  return (
    <html lang="en-IN" className={englishFonts}>
      <body className="paint">
        <main className="lost" data-hero=""><SiteHead /><ClosedShop /></main>
        <EveningFooter lane={false} />
        <ActionBar />
        <Analytics />
      </body>
    </html>
  );
}
