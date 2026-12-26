import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/content/nav";
import { policyNav } from "@/content/pages";
import { phoneText, site } from "@/content/site";
import { CookieChoice } from "./Analytics";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-in">
          <div>
            <Image src="/brand/ccl-logo-on-dark.svg" alt="Code Crew Labs" width={1017} height={160} className="h-8 w-auto" unoptimized />
            <p className="mt-5">{site.location}</p>
            {site.phone && <p><a href={`tel:+${site.phone}`} data-event="call_click">{phoneText}</a></p>}
            {site.email && <p><a href={`mailto:${site.email}`} data-event="email_click">{site.email}</a></p>}
          </div>
          {footerNav.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="footer-title">{g.title}</p>
              {g.links.map(([href, label]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="footer-end">
          <p>Registered micro enterprise (Udyam), Government of India: <span className="whitespace-nowrap">{site.udyam}</span></p>
          <p className="footer-small">
            {policyNav.map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
            <CookieChoice />
          </p>
        </div>
      </div>
    </footer>
  );
}
