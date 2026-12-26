"use client";

import Link from "next/link";
import { useRef } from "react";
import { mainNav } from "@/content/nav";
import { quoteLabel } from "@/content/home";
import { WhatsAppLink } from "./WhatsAppLink";

/** Phone menu. The browser's own popover handles opening, Escape and tapping outside. */
export function Menu() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <>
      <button type="button" className="menu-button lg:hidden" popoverTarget="menu">Menu</button>
      <div ref={ref} id="menu" popover="auto" className="menu">
        <button type="button" className="menu-button" popoverTarget="menu" popoverTargetAction="hide">Close</button>
        <nav aria-label="Menu">
          {[["/", "Home"] as const, ...mainNav].map(([href, label]) => (
            <Link key={href} href={href} onClick={() => ref.current?.hidePopover()}>{label}</Link>
          ))}
        </nav>
        <div className="mt-8" onClick={() => ref.current?.hidePopover()}>
          <WhatsAppLink>{quoteLabel}</WhatsAppLink>
        </div>
      </div>
    </>
  );
}
