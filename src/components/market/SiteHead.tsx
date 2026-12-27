"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WhatsAppLink } from "../WhatsAppLink";
import { Icon } from "./Icon";
import { useSpoken } from "./Speak";

/**
 * E1. Stands in the page above the hero. Once the hero (`[data-hero]`) is gone it comes back as a slim bar, so nothing
 * ever lies over the visitor's board. `slim` forces that state for the kit; `language` adds the language switch, on the one page that exists in both; `dark` is for
 * openings on teal, ink or the chalkboard.
 */
export function SiteHead({ slim, language: both = false, dark = false, id = "menu" }: { slim?: boolean; language?: boolean; dark?: boolean; id?: string }) {
  const t = useSpoken();
  const { head } = t;
  const [small, setSmall] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const shut = () => { menu.current?.hidePopover(); drop.current?.hidePopover(); };
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero || slim !== undefined) return;
    const io = new IntersectionObserver(([e]) => setSmall(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(hero);
    return () => io.disconnect();
  }, [slim]);

  const { services } = head;
  const list = (size: number) => <ul>{services.items.map((s) => <li key={s.id}><Link href={s.href} onClick={shut}><Icon name={s.id} size={size} /><span><b>{s.name}</b><span>{s.line}</span></span></Link></li>)}</ul>;
  const onDark = dark && !(slim ?? small);
  const language = both && <Link href={head.language.href} hrefLang={head.language.lang} lang={head.language.lang} className="head-lang" prefetch={false}><Icon name="language" size={20} /><span>{head.language.label}</span></Link>;
  return (
    <header className="head" data-small={slim ?? small ? "" : undefined} data-static={slim === undefined ? undefined : ""} data-dark={onDark ? "" : undefined}>
      <div className="head-bar">
        <div className="wrap head-in">
          <Link href={t.top} className="head-logo"><Image src={onDark ? "/brand/ccl-logo-on-dark.svg" : "/brand/ccl-logo.svg"} alt={t.toHome} width={1017} height={160} unoptimized priority /></Link>
          <nav aria-label={head.main}><button type="button" className="head-services" popoverTarget={`${id}-services`}>{services.label}<Icon name="down" size={18} /></button>{head.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
          {language}
          <WhatsAppLink tone={onDark ? "marigold" : "ink"} message={t.hello} className="head-quote">{head.quote}</WhatsAppLink>
          <button type="button" className="head-menu" popoverTarget={id}><Icon name="menu" />{head.menu}</button>
        </div>
      </div>
      {/* The services, on a wide screen. A native popover: Escape, a click outside and the Tab key work without a script. */}
      <div ref={drop} id={`${id}-services`} popover="auto" className="drop-menu">
        <nav aria-label={services.label} className="wrap">
          {list(30)}
          <div>
            <p>{services.more.text} <Link href={services.more.href} onClick={shut}>{services.more.link}</Link></p>
            <p>{services.ask.text} <WhatsAppLink tone="plain" message={services.ask.message}>{services.ask.link}</WhatsAppLink></p>
          </div>
        </nav>
      </div>
      <div ref={menu} id={id} popover="auto" className="sheet-menu">
        <button type="button" className="head-menu" popoverTarget={id} popoverTargetAction="hide"><Icon name="close" />{head.close}</button>
        <nav aria-label={services.label} className="sheet-services"><p>{services.label}</p>{list(26)}</nav>
        <nav aria-label={head.menu}>{[...head.links, head.contact].map(([href, label]) => <Link key={href} href={href} onClick={shut}>{label}</Link>)}</nav>
        <div onClick={shut}>{language}<WhatsAppLink message={t.hello}>{t.quote}</WhatsAppLink></div>
      </div>
    </header>
  );
}
