import { ChatPhone } from "@/components/company/ChatPhone";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Crumbs } from "@/components/inner/Crumbs";
import { Wood } from "@/components/inner/parts";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/market/Icon";
import { Counter, KeypadPhone, Register } from "@/components/market/objects";
import { SiteHead } from "@/components/market/SiteHead";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { contact } from "@/content/pages";
import { phoneText, site } from "@/content/site";
import { showGaps } from "@/lib/gaps";
import { pageMeta, studioData } from "@/lib/seo";
import "@/styles/company.css";

export const metadata = pageMeta({ path: "/contact", title: contact.title, description: contact.description, share: "contact" });

const { ways } = contact;

/** Three ways, side by side on one counter and equally large. The form itself is below. */
export default function Contact() {
  return (
    <main>
      <div className="op reach" data-hero="" data-cta="">
        <SiteHead dark />
        <div className="wrap reach-words">
          <Crumbs items={[["/", "Home"], ["/contact", "Contact"]]} />
          <h1>{contact.h1}</h1>
          <div><p className="lead">{contact.answer}</p>{(contact.reply || showGaps) && <p className="reach-reply" data-missing={contact.reply ? undefined : ""}>{contact.reply || contact.replyMissing}</p>}</div>
        </div>
        <div className="ways">
          <Wood />
          <ul className="wrap">
            <li><Counter w={170} h={226}><ChatPhone /></Counter><div><h2>{ways.whatsapp.name}</h2><p>{ways.whatsapp.text}</p><WhatsAppLink>{ways.whatsapp.action}</WhatsAppLink></div></li>
            <li><Counter w={120} h={226}><KeypadPhone lines={[phoneText.slice(4, 9), phoneText.slice(10)]} /></Counter><div><h2>{ways.call.name}</h2><p>{ways.call.text}</p><a href={`tel:+${site.phone}`} className="btn btn-pale" data-event="call_click"><Icon name="call" size={22} />{phoneText}</a></div></li>
            <li><Counter w={260} h={226}><Register /></Counter><div><h2>{ways.form.name}</h2><p>{ways.form.text}</p><a href="#form" className="btn btn-pale">{ways.form.action}</a></div></li>
          </ul>
        </div>
      </div>
      <section id="form" className="write" data-cta="">
        <div className="wrap write-in">
          <div><h2>{contact.form}</h2><EnquiryForm /></div>
          <aside>
            <h2>{contact.next.title}</h2>
            <ol>{contact.next.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <p>{contact.mail} <a href={`mailto:${site.email}`} data-event="email_click">{site.email}</a></p>
            <p>{site.name}<br />{site.location}</p>
          </aside>
        </div>
      </section>
      <JsonLd data={studioData} />
    </main>
  );
}
