import Link from "next/link";
import { markParts } from "@/content/mark";
import { phoneText, site } from "@/content/site";
import { closing, quoteLabel } from "@/content/home";
import { WhatsAppLink } from "./WhatsAppLink";

export function Closing({ message }: { message?: string }) {
  return (
    <section className="closing" data-cta>
      <svg className="closing-mark" viewBox="0 0 200 200" aria-hidden="true">
        {Object.entries(markParts).map(([name, d]) => (
          <path key={name} d={d} />
        ))}
      </svg>
      <div className="wrap">
        <h2>{closing.h2}</h2>
        <p className="lead mt-4 max-w-[30em]">{closing.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppLink message={message}>{quoteLabel}</WhatsAppLink>
          <Link href="/contact" className="btn btn-line">{closing.form}</Link>
        </div>
        {(site.phone || site.email) && (
          <p className="mt-6 flex flex-wrap gap-6 font-[650]">
            {site.phone && <a href={`tel:+${site.phone}`} data-event="call_click">Call {phoneText}</a>}
            {site.email && <a href={`mailto:${site.email}`} data-event="email_click">{site.email}</a>}
          </p>
        )}
      </div>
    </section>
  );
}
