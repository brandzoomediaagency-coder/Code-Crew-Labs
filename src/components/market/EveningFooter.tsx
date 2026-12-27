import Image from "next/image";
import Link from "next/link";
import { evening } from "@/content/elements";
import { footerNav } from "@/content/nav";
import { policyNav } from "@/content/pages";
import { phoneText, site } from "@/content/site";
import type { Trade } from "@/content/market";
import { CookieChoice } from "../Analytics";
import { Board } from "./Board";
import { NightLane } from "./scenes";

/** D5 in the evening with the only lit board on it. */
export function EveningLane({ name = evening.board, trade = "shop" }: { name?: string; trade?: Trade }) {
  return <div className="evening"><div className="evening-in"><NightLane trade={trade} /><Board text={name} lit /></div></div>;
}

/** E15. The day ends: the lane is shut, one board is lit, and every way to reach us stands on the road below it. */
export function EveningFooter({ name, trade }: { name?: string; trade?: Trade }) {
  return (
    <footer className="end">
      <EveningLane name={name} trade={trade} />
      <div className="wrap end-in">
        <div>
          <Image src="/brand/ccl-logo-on-dark.svg" alt="Code Crew Labs" width={1017} height={160} unoptimized />
          <p>{site.location}</p>
          <p><a href={`tel:+${site.phone}`} data-event="call_click">{phoneText}</a></p>
          <p><a href={`mailto:${site.email}`} data-event="email_click">{site.email}</a></p>
        </div>
        {footerNav.map((g) => <nav key={g.title} aria-label={g.title}><p>{g.title}</p>{g.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>)}
      </div>
      <div className="wrap end-foot">
        <p>Registered micro enterprise (Udyam), Government of India: <span>{site.udyam}</span></p>
        <p>{policyNav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}<CookieChoice /></p>
      </div>
    </footer>
  );
}
