import type { Metadata } from "next";
import { marketFonts } from "@/components/market/fonts";
import "@/styles/market.css";
import "@/styles/kit.css";

/** Private pages for the redesign. Not linked, not in the sitemap, and removed before the site goes live. */
export const metadata: Metadata = { title: "Redesign", robots: { index: false, follow: false } };

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className={`lab paint ${marketFonts}`}>{children}</div>;
}
