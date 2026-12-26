import type { MouseEvent } from "react";
import { whatsappHref } from "@/content/site";

/**
 * Adds the visitor's words at the moment of the click. The link itself stays plain,
 * because analytics tools record link addresses and must never see what a visitor chose or typed.
 */
export function openWhatsApp(e: MouseEvent<HTMLAnchorElement>, message: string) {
  e.preventDefault();
  const url = whatsappHref(message);
  const tab = window.open(url, "_blank");
  if (tab) tab.opener = null;
  else window.location.href = url; // browsers inside other apps often block new tabs
}
