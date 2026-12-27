import Link from "next/link";
import { Note } from "@/components/company/Note";
import { closedShop } from "@/content/elements";
import { formText } from "@/content/enquiry-form";
import { pageMeta } from "@/lib/seo";

const text = formText.sent;

/** Shown only when the form is used without JavaScript. */
export const metadata = pageMeta({ path: "/contact/sent", title: text.title, description: text.text, share: "contact", index: false });

export default function Page() {
  return <Note path="/contact/sent" board="Thank you" h1={text.title} text={text.text}><Link href="/" className="btn btn-ink">{closedShop.home}</Link></Note>;
}
