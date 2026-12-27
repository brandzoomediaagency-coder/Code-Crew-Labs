import type { Metadata } from "next";

/** Private pages for the redesign. Not linked, not in the sitemap, and removed before the site goes live. */
export const metadata: Metadata = { title: "Redesign", robots: { index: false, follow: false } };

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className="lab">{children}</div>;
}
