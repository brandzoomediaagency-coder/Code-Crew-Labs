/** Business details. Empty strings are details the owner has not given yet: never guess them. */
export const site = {
  name: "Code Crew Labs",
  url: "https://codecrewlabs.online",
  location: "New Delhi, India",
  /** International format, digits only, for example 919800000000. */
  whatsapp: "919910550679",
  phone: "919910550679",
  email: "support@codecrewlabs.online",
  udyam: "UDYAM-DL-08-0104421",
  /** Google Tag Manager. Google Analytics runs inside it. Not a secret: every page shows this ID. */
  tagManager: "GTM-5L27Q68K",
} as const;

/** The phone number as people write it. */
export const phoneText = site.phone.replace(/^91(\d{5})(\d{5})$/, "+91 $1 $2");

export const defaultMessage = "Hello, I saw your website and I want to talk about a project.";

/** Opens WhatsApp once a number exists. Until then, buttons lead to the enquiry guide on the homepage. */
export function whatsappHref(message: string = defaultMessage): string {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
    : "/#enquiry";
}
