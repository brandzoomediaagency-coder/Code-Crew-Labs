"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { quoteLabel } from "@/content/home";
import { WhatsAppLink } from "./WhatsAppLink";

/** Appears once the hero buttons are gone. Steps aside while the enquiry guide is on screen. */
export function MobileBar() {
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => {
    const seen = new Set<Element>();
    const watched = [...document.querySelectorAll("[data-cta]")];
    // On a wide screen every service already shows its own button.
    if (matchMedia("(min-width: 900px)").matches) watched.push(...document.querySelectorAll(".sheet"));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      ref.current?.toggleAttribute("data-show", seen.size === 0);
    });
    watched.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, [path]);
  return (
    <aside aria-label="Quick contact" ref={ref} className="mobile-bar">
      <WhatsAppLink className="w-full">{quoteLabel}</WhatsAppLink>
    </aside>
  );
}
