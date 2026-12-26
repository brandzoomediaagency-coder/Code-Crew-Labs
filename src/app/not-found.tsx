import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { markParts } from "@/content/mark";
import { notFound } from "@/content/pages";

export const metadata: Metadata = { title: "Page not found" };

/** The sign has come apart. */
export default function NotFound() {
  return (
    <main className="wall wall-peacock lost">
      <Header />
      <div className="wrap wall-in wall-two">
        <div>
          <h1>{notFound.h1}</h1>
          <p className="lead mt-5">{notFound.answer}</p>
          <nav aria-label="Useful pages" className="lost-links">
            <Link href="/">Homepage</Link>
            <Link href="/#services">What we build</Link>
            <Link href="/work">Our work</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <WhatsAppLink>Ask us on WhatsApp</WhatsAppLink>
        </div>
        <svg className="pieces" viewBox="-20 -20 240 260" aria-hidden="true">
          {Object.entries(markParts).map(([name, d]) => (
            <path key={name} d={d} />
          ))}
        </svg>
      </div>
    </main>
  );
}
