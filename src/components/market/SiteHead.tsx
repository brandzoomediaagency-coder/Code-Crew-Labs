"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { quoteLabel } from "@/content/home";
import { head } from "@/content/elements";
import { WhatsAppLink } from "../WhatsAppLink";
import { Icon } from "./Icon";

/**
 * E1. Stands in the page above the hero. Once the hero (`[data-hero]`) is gone it comes back as a slim bar, so nothing
 * ever lies over the visitor's board. `slim` forces that state for the kit; `hindi` adds the language switch.
 */
export function SiteHead({ slim, hindi = false, id = "menu" }: { slim?: boolean; hindi?: boolean; id?: string }) {
  const [small, setSmall] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const shut = () => menu.current?.hidePopover();
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero || slim !== undefined) return;
    const io = new IntersectionObserver(([e]) => setSmall(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
  }, [slim]);

  const language = hindi && <Link href={head.language.href} lang={head.language.lang} aria-label={head.language.say} className="head-lang" prefetch={false}><Icon name="language" size={20} /><span>{head.language.label}</span></Link>;
  return (
    <header className="head" data-small={slim ?? small ? "" : undefined} data-static={slim === undefined ? undefined : ""}>
      <div className="head-bar">
        <div className="wrap head-in">
          <Link href="/" className="head-logo"><Image src="/brand/ccl-logo.svg" alt="Code Crew Labs, home" width={1017} height={160} unoptimized priority /></Link>
          <nav aria-label="Main">{head.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          {language}
          <WhatsAppLink tone="ink" className="head-quote">{head.quote}</WhatsAppLink>
          <button type="button" className="head-menu" popoverTarget={id}><Icon name="menu" />{head.menu}</button>
        </div>
      </div>
      <div ref={menu} id={id} popover="auto" className="sheet-menu">
        <button type="button" className="head-menu" popoverTarget={id} popoverTargetAction="hide"><Icon name="close" />{head.close}</button>
        <nav aria-label="Menu">{[...head.links, ["/contact", "Contact"] as const].map(([href, label]) => <Link key={href} href={href} onClick={shut}>{label}</Link>)}</nav>
        <div onClick={shut}>{language}<WhatsAppLink>{quoteLabel}</WhatsAppLink></div>
      </div>
    </header>
  );
}
