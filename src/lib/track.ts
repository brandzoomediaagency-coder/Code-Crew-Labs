/** Events for Google Analytics and the Meta Pixel. Both exist only after the visitor allows them. */
export type EventName = "whatsapp_click" | "call_click" | "email_click" | "form_submit" | "quote_guide_complete";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown; callMethod?: (...args: unknown[]) => void };
    _fbq?: unknown;
  }
}

const meta: Record<EventName, string> = { whatsapp_click: "Contact", call_click: "Contact", email_click: "Contact", form_submit: "Lead", quote_guide_complete: "CustomizeProduct" };

/** Only the event's name is sent. Never add what the visitor typed or chose. */
export function track(name: EventName): void {
  window.gtag?.("event", name);
  window.fbq?.("track", meta[name]);
}
