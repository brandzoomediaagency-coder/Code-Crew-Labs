import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/market.css";

const words = localFont({ src: "../../fonts/shop-words.woff2", variable: "--font-words", weight: "400", display: "swap", preload: false });

/** Private pages for the redesign. Not linked, not in the sitemap, and removed before the site goes live. */
export const metadata: Metadata = { title: "Redesign tests", robots: { index: false, follow: false } };

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className={`lab ${words.variable}`}>{children}</div>;
}
