import Image from "next/image";
import Link from "next/link";
import { evening } from "@/content/elements";
import { phoneText, site } from "@/content/site";
import type { Trade } from "@/content/market";
import { en, type Words } from "@/content/words";
import { CookieChoice } from "../Analytics";
import { Board } from "./Board";
import { NightBefore, NightBehind, NightShop } from "./scenes";

/** D5 in the evening with the only lit board on it. */
export function EveningLane({ name = evening.board, trade = "shop" }: { name?: string; trade?: Trade }) {
  return <div className="evening"><div className="evening-in"><svg viewBox="0 0 1760 584" className="draw night-lane" aria-hidden="true"><NightBehind /><NightShop trade={trade} /><NightBefore /></svg><Board text={name} lit /></div></div>;
}

/** E15. The day ends: the lane is shut, one board is lit, and every way to reach us stands on the road below it. The homepage draws the lane itself, in its closing scene. */
export function EveningFooter({ lane = true, t = en }: { lane?: boolean; t?: Words }) {
  const f = t.footer;
  return (
    <footer className="end">
      {lane && <EveningLane />}
      <div className="wrap end-in">
        <div>
          <Image src="/brand/ccl-logo-on-dark.svg" alt="Code Crew Labs" width={1017} height={160} unoptimized />
          <p>{f.place}</p>
          <p><a href={`tel:+${site.phone}`} data-event="call_click">{phoneText}</a></p>
          <p><a href={`mailto:${site.email}`} data-event="email_click">{site.email}</a></p>
        </div>
        {f.groups.map((g) => <nav key={g.title} aria-label={g.title}><p>{g.title}</p>{g.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>)}
      </div>
      <div className="wrap end-foot">
        {f.note && <p className="end-note">{f.note}</p>}
        <p>{f.udyam}: <span>{site.udyam}</span></p>
        <p>{f.policies.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}<CookieChoice /></p>
      </div>
    </footer>
  );
}
