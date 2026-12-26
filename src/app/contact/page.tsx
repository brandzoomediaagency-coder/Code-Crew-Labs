import { Steps } from "@/components/blocks";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { contact } from "@/content/pages";
import { phoneText, site } from "@/content/site";
import { pageMeta, studioData } from "@/lib/seo";

export const metadata = pageMeta({ path: "/contact", title: contact.title, description: contact.description, share: "contact" });

export default function Contact() {
  return (
    <main>
      <PageHero wall="peacock" crumbs={[["/", "Home"], ["/contact", "Contact"]]} h1={contact.h1} answer={contact.answer} />
      <section className="contact" data-cta>
        <div className="wrap contact-in">
          <EnquiryForm />
          <aside>
            <h2>{contact.next.title}</h2>
            <Steps steps={contact.next.steps} />
            {(site.whatsapp || site.phone || site.email) && (
              <div className="mt-8 grid justify-items-start gap-4 font-[650]">
                {site.whatsapp && <WhatsAppLink>Message us on WhatsApp</WhatsAppLink>}
                {site.phone && <a href={`tel:+${site.phone}`} data-event="call_click">Call {phoneText}</a>}
                {site.email && <a href={`mailto:${site.email}`} data-event="email_click">{site.email}</a>}
              </div>
            )}
            <p className="mt-8">{site.name}<br />{site.location}</p>
          </aside>
        </div>
      </section>
      <JsonLd data={studioData} />
    </main>
  );
}
