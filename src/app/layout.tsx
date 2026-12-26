import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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
  title: "Code Crew Labs: websites and apps, built in New Delhi",
  description: "Business websites, online stores, Android apps and CRMs, designed and built in New Delhi. You own the code. Get a quote on WhatsApp.",
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#00707A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${anekHindi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
