import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { formText } from "@/content/enquiry-form";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const text = formText.notSentPage;

/** Shown only when the form is used without JavaScript. */
export const metadata = pageMeta({ path: "/contact/not-sent", title: text.title, description: text.text, share: "contact", index: false });

export default function Page() {
  return (
    <main className="wall-page">
      <PageHero
        wall="peacock"
        crumbs={[["/", "Home"], ["/contact", "Contact"], ["/contact/not-sent", "Message"]]}
        h1={text.title}
        answer={text.text}
        actions={
          <>
            {site.whatsapp && <WhatsAppLink>Message us on WhatsApp</WhatsAppLink>}
            <Link href="/contact" className="btn btn-line">Back to the form</Link>
          </>
        }
      />
    </main>
  );
}
