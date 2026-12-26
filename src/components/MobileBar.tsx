"use client";

import { useEffect, useRef } from "react";
import { WhatsAppLink } from "./WhatsAppLink";

/** Appears once the hero buttons are gone. Steps aside while the enquiry guide is on screen. */
export function MobileBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seen = new Set<Element>();
    const watched = [...document.querySelectorAll(".hero-copy, #enquiry, .closing")];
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
  }, []);
  return (
    <div ref={ref} className="mobile-bar">
      <WhatsAppLink className="w-full">Get a quote on WhatsApp</WhatsAppLink>
    </div>
  );
}
