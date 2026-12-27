import Link from "next/link";
import { Note } from "@/components/company/Note";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { formText } from "@/content/enquiry-form";
import { contact } from "@/content/pages";
import { pageMeta } from "@/lib/seo";

const text = formText.notSentPage;

/** Shown only when the form is used without JavaScript. */
export const metadata = pageMeta({ path: "/contact/not-sent", title: text.title, description: text.text, share: "contact", index: false });

export default function Page() {
  return <Note path="/contact/not-sent" board="Not sent yet" h1={text.title} text={text.text} shut><WhatsAppLink>{contact.ways.whatsapp.action}</WhatsAppLink><Link href="/contact" className="btn btn-ink">Back to the form</Link></Note>;
}
