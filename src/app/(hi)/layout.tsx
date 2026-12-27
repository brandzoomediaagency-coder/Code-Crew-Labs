import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { hindiFonts } from "@/components/market/fonts-hindi";
import { Speak } from "@/components/market/Speak";
import { hindi } from "@/content/hindi";
import { site } from "@/content/site";
import "../globals.css";
import "@/styles/hindi-headline.css";
import "@/styles/hindi.css";

export const metadata: Metadata = { metadataBase: new URL(site.url) };

export const viewport: Viewport = { themeColor: "#00707A" };

/** The Hindi homepage has its own root, so browsers and screen readers know the language from the first line. */
export default function HindiRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={hindiFonts}>
      <body className="paint">
        <Speak words={hindi.spoken}>
          {children}
          <Analytics />
        </Speak>
      </body>
    </html>
  );
}
