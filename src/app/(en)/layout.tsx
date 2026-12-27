import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { englishFonts } from "@/components/market/fonts";
import { site } from "@/content/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
};

export const viewport: Viewport = { themeColor: "#00707A" };

/** English pages. The Hindi homepage has its own root in `(hi)`, so each page names its language to browsers and screen readers. */
export default function EnglishRoot({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={englishFonts}>
      <body className="paint">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
