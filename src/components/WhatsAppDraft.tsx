"use client";

import { useEffect, type ReactNode } from "react";
import { whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "./WhatsAppLink";

const LINK = "a[data-draft]";
/** Links whose address is swapped at this moment, with the address to put back and the timer that does it. */
const swapped = new Map<HTMLAnchorElement, { full: string; timer: number }>();

/**
 * A WhatsApp link that carries what the visitor chose or typed. The address always matches the message on
 * screen, so a long press, a copied link and a new tab all work.
 *
 * Analytics tools read link addresses when a link is clicked, and must never see the visitor's words. So the
 * address is swapped for the plain one before any other script hears the click, and put back afterwards.
 */
function openDraft(e: MouseEvent) {
  const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>(LINK) : null;
  if (!link || (e.type === "auxclick" && e.button !== 1)) return;
  const plain = whatsappHref();
  // A quick second tap finds the plain address still there. A new choice in between has already replaced it.
  const before = swapped.get(link);
  const full = link.getAttribute("href") === plain ? (before?.full ?? plain) : link.href;
  e.preventDefault();
  // Only the last tap puts its address back, or an earlier name would return.
  if (before) clearTimeout(before.timer);
  link.setAttribute("href", plain);
  const timer = window.setTimeout(() => {
    if (link.getAttribute("href") === plain) link.setAttribute("href", full);
    swapped.delete(link);
  }, 1000);
  swapped.set(link, { full, timer });
  const tab = window.open(full, "_blank");
  if (tab) tab.opener = null;
  else window.location.href = full; // browsers inside other apps often block new tabs
}

export function WhatsAppDraft({ message, children, className = "", onOpen }: { message: string; children: ReactNode; className?: string; onOpen?: () => void }) {
  useEffect(() => {
    // The same function is only ever added once, however many of these links are on the page.
    window.addEventListener("click", openDraft, true);
    window.addEventListener("auxclick", openDraft, true);
  }, []);

  return (
    <a data-draft href={whatsappHref(message)} target="_blank" rel="noopener" className={`btn btn-marigold ${className}`} data-event="whatsapp_click" onClick={onOpen}>
      <WhatsAppIcon />
      {children}
    </a>
  );
}
