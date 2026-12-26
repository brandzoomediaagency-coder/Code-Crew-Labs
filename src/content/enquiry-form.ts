/** Text and rules for the contact form. Used by the page and by the server, so both agree. */
export const formNeeds = ["Business website", "Online store", "Android app", "Web app or CRM", "Support or changes", "Something else"] as const;

export type EnquiryValues = { name: string; phone: string; email: string; need: string; message: string };
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const formText = {
  sent: { title: "Your message has reached us.", text: "We reply on WhatsApp or by phone. If you gave an email address, we may write there too." },
  notSent: { title: "Your message was not sent.", text: "Something went wrong on our side, not yours. Please try again in a few minutes." },
  /** Offered after a failure on our side, with what the visitor typed. */
  whatsapp: "Send it on WhatsApp",
  /** For visitors without JavaScript, where the page cannot say which field was wrong. */
  notSentPage: { title: "Your message was not sent.", text: "Go back, check that your phone number is complete, and send it again in a few minutes." },
  offline: "You seem to be offline. Your message is still here. Try again when you are connected.",
  tooMany: "You have sent several messages in a short time. Please wait ten minutes and try again.",
  check: "Please check the marked fields.",
} as const;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.normalize("NFC").trim().slice(0, max + 1) : "");
const oneLine = (v: string) => v.replace(/[\r\n\t]+/g, " ");

export function readEnquiry(data: FormData): { values: EnquiryValues; errors: EnquiryErrors } {
  const values: EnquiryValues = {
    name: oneLine(clean(data.get("name"), 80)),
    phone: oneLine(clean(data.get("phone"), 25)),
    email: oneLine(clean(data.get("email"), 120)),
    need: clean(data.get("need"), 40),
    message: clean(data.get("message"), 2000),
  };
  const errors: EnquiryErrors = {};
  const digits = values.phone.replace(/\D/g, "");

  if (values.name.length < 2) errors.name = "Enter your name.";
  else if (values.name.length > 80) errors.name = "Use a shorter name, up to 80 letters.";

  if (!digits) errors.phone = "Enter a phone number we can reply to.";
  else if (/[^\d\s()+.-]/.test(values.phone) || digits.length < 10 || digits.length > 15) errors.phone = "Enter the full number with at least 10 digits, for example 98000 00000.";

  if (values.email && (values.email.length > 120 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;".]{2,}$/.test(values.email))) errors.email = "Check the email address, for example name@example.com. You can also leave it empty.";

  if (!formNeeds.some((n) => n === values.need)) errors.need = "Choose what you need.";

  if (values.message.length < 10) errors.message = "Tell us a little about the project, at least a few words.";
  else if (values.message.length > 2000) errors.message = "Please shorten the message to 2,000 characters.";

  return { values, errors };
}
