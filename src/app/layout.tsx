import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { OldFrame } from "@/components/OldFrame";
import { site } from "@/content/site";
import "./globals.css";

const anek = localFont({
  src: "../fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "400 750",
  declarations: [{ prop: "font-stretch", value: "92% 120%" }],
  display: "swap",
});
const anekHindi = localFont({ src: "../fonts/anek-devanagari-name.woff2", variable: "--font-anek-hindi", weight: "650", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
};

export const viewport: Viewport = { themeColor: "#00707A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${anekHindi.variable}`}>
      <body>
        {children}
        <OldFrame>
          <Footer />
          <MobileBar />
        </OldFrame>
        <Analytics />
      </body>
    </html>
  );
}
