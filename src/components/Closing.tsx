import Image from "next/image";
import { markParts } from "@/content/mark";
import { site } from "@/content/site";
import { WhatsAppLink } from "./WhatsAppLink";

export function Closing() {
  return (
    <>
      <section className="closing">
        <svg className="closing-mark" viewBox="0 0 200 200" aria-hidden="true">
          {Object.entries(markParts).map(([name, d]) => (
            <path key={name} d={d} />
          ))}
        </svg>
        <div className="wrap">
          <h2>Tell us what you want to build.</h2>
          <p className="lead mt-4 max-w-[30em]">One message is enough to start. We ask the rest on a call.</p>
          <WhatsAppLink className="mt-8">Get a quote on WhatsApp</WhatsAppLink>
          {(site.phone || site.email) && (
            <p className="mt-6 flex flex-wrap gap-6 font-[650]">
              {site.phone && <a href={`tel:+${site.phone}`}>Call +{site.phone}</a>}
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            </p>
          )}
        </div>
      </section>
      <footer className="bg-ink pt-14 pb-28 text-mist md:pb-14">
        <div className="wrap">
          <Image src="/brand/ccl-logo-on-dark.svg" alt="Code Crew Labs" width={1017} height={160} className="h-8 w-auto" unoptimized />
          <p className="mt-5">{site.location}</p>
          <p>Registered micro enterprise (Udyam), Government of India: {site.udyam}</p>
        </div>
      </footer>
    </>
  );
}
