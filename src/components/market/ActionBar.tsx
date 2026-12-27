"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { bar } from "@/content/elements";
import { site } from "@/content/site";
import { WhatsAppLink } from "../WhatsAppLink";
import { Icon } from "./Icon";

/** E2. Phones only. It appears after the first scene and goes away while a main button (`[data-cta]`) is in view, and CSS takes it away while someone types. `still` keeps it in place for the kit. */
export function ActionBar({ still = false }: { still?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (still) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }
      ref.current?.toggleAttribute("data-show", seen.size === 0);
    }, { rootMargin: "-80px 0px 0px" }); // What lies under the header is not in view.
    document.querySelectorAll("[data-cta]").forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, [path, still]);
  return (
    <aside ref={ref} aria-label="Quick contact" className="action-bar" data-show={still ? "" : undefined} data-static={still ? "" : undefined}>
      <WhatsAppLink>{bar.whatsapp}</WhatsAppLink>
      <a href={`tel:+${site.phone}`} className="btn btn-ink" data-event="call_click"><Icon name="call" size={22} />{bar.call}</a>
    </aside>
  );
}
