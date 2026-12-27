import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppIcon, WhatsAppLink } from "@/components/WhatsAppLink";
import { ActionBar } from "@/components/market/ActionBar";
import { Board } from "@/components/market/Board";
import { ClosedShop } from "@/components/market/ClosedShop";
import { EveningFooter, EveningLane } from "@/components/market/EveningFooter";
import { FaqRow } from "@/components/market/FaqRow";
import { FounderCard } from "@/components/market/FounderCard";
import { Handset, Laptop, Tablet } from "@/components/market/frames";
import { Icon, iconNames } from "@/components/market/Icon";
import { MessageBuilder } from "@/components/market/MessageBuilder";
import { CounterTop, FoldedMark, KeyRing } from "@/components/market/objects";
import { CrmWide, Preview, SiteWide, StoreWide } from "@/components/market/Preview";
import { ProductStage } from "@/components/market/ProductStage";
import { RateBoard } from "@/components/market/RateBoard";
import { Lane, Shopfront } from "@/components/market/scenes";
import { SiteHead } from "@/components/market/SiteHead";
import { StepList } from "@/components/market/StepList";
import { WorkCard } from "@/components/market/WorkCard";
import { exampleWork, work } from "@/content/elements";
import { faqs } from "@/content/faqs";
import { quoteLabel } from "@/content/home";
import { tradeInfo, trades, viewName, views } from "@/content/market";
import { stages } from "@/content/stages";
import { FieldStates, FoldToggle, KitBubble, NoticeSample, PickStates, ShutterToggle } from "./live";
import "./kit-page.css";

export const metadata: Metadata = { title: "Kit" };

const Part = ({ id, title, note, children }: { id: string; title: string; note?: string; children: ReactNode }) => (
  <section className="k-part" id={id}><div className="k-title"><h2>{title}</h2>{note && <p>{note}</p>}</div>{children}</section>
);
const Item = ({ id, name, children, wide = false }: { id: string; name: string; children: ReactNode; wide?: boolean }) => (
  <div className="k-item" data-wide={wide ? "" : undefined}><p className="k-name"><b>{id}</b> {name}</p>{children}</div>
);
const State = ({ name, children }: { name: string; children: ReactNode }) => <div className="k-state">{children}<p>{name}</p></div>;

/** Every drawing, preview and element of the redesign on one private page, so mismatches show. */
export default function Kit() {
  return (
    <main className="kit">
      <header className="wrap k-top"><h1>The kit</h1><p>Every drawing, example and element of the new site, side by side. Private page.</p>
        <nav aria-label="Parts of the kit"><a href="#drawings">Drawings</a><a href="#previews">Examples</a><a href="#elements">Elements</a><a href="#share">Share pictures and icons</a></nav>
      </header>

      <Part id="drawings" title="Drawings">
        <Item id="D5" name="Market lane, morning" wide><Lane trade="shop" /></Item>
        <Item id="D5, D1" name="Market lane, evening, with the lit board" wide><EveningLane name="Gupta Store" /></Item>
        <Item id="D1" name="Signboard, any name in English or Hindi" wide>
          <div className="k-boards">{["Sharma Rasoi", "मेहता क्लिनिक", "Verma Homes and Properties"].map((n) => <div key={n}><Board text={n} /></div>)}</div>
        </Item>
        <Item id="D2" name="Five shopfronts" wide><div className="k-fronts">{trades.map((t) => <figure key={t}><div className="k-front"><Shopfront trade={t} /><Board text={tradeInfo[t].example} /></div><figcaption>{tradeInfo[t].name}</figcaption></figure>)}</div></Item>
        <Item id="D3" name="Rolling shutter, any width"><ShutterToggle><SiteWide trade="property" /></ShutterToggle></Item>
        <Item id="D8" name="Key ring"><div className="k-keys"><KeyRing /></div></Item>
        <Item id="D7" name="Counter objects" wide><CounterTop /></Item>
        <Item id="D6" name="Rate board"><RateBoard /></Item>
        <Item id="D9" name="Logo parts, folded, then locked"><FoldToggle><FoldedMark /></FoldToggle></Item>
        <Item id="D10" name={`Icons, ${iconNames.length}`} wide><ul className="k-icons">{iconNames.map((n) => <li key={n} data-icon={n}><Icon name={n} size={32} /><Icon name={n} size={20} />{n}</li>)}</ul></Item>
        <Item id="D11" name="Painted strip and slats, two places at most" wide><div className="painted-strip" /><div className="slats" /></Item>
      </Part>

      <Part id="previews" title="Five examples" note="Every control in the phones works, without a script. Tap the main button to see the message the shop would get.">
        {views.map((v) => <Item key={v} id={viewName[v]} name="" wide><div className="k-phones" tabIndex={0} role="group" aria-label={`${viewName[v]} examples`}>{trades.map((t) => <Handset key={t} name={tradeInfo[t].example} trade={t}><Preview trade={t} view={v} id={`kit-${v}`} /></Handset>)}</div></Item>)}
        <Item id="D4" name="Laptop and tablet frames" wide>
          <div className="k-frames"><Laptop name="Verma Homes" trade="property"><CrmWide trade="property" /></Laptop><Tablet name="Gupta Store" trade="shop"><StoreWide /></Tablet></div>
        </Item>
      </Part>

      <Part id="elements" title="Elements">
        <Item id="E1" name="Header, and the slim one after the hero" wide><div className="k-frame"><SiteHead slim={false} language id="menu-a" /></div><div className="k-frame"><SiteHead slim language id="menu-b" /></div></Item>
        <Item id="E2" name="Phone bar"><div className="k-phone-wide"><ActionBar still /></div></Item>
        <Item id="E5" name="WhatsApp button">
          <div className="k-states">
            <State name="Default"><WhatsAppLink>{quoteLabel}</WhatsAppLink></State>
            {(["hover", "focus", "pressed"] as const).map((s) => <State key={s} name={s[0].toUpperCase() + s.slice(1)}><span className="btn btn-marigold" data-state={s}><WhatsAppIcon />{quoteLabel}</span></State>)}
            <State name="Not available"><span className="btn btn-marigold" aria-disabled="true"><WhatsAppIcon />{quoteLabel}</span></State>
          </div>
        </Item>
        <Item id="E3" name="Name field" wide><FieldStates /></Item>
        <Item id="E4, E6" name="Trade chips and view switch" wide><PickStates /></Item>
        <Item id="E7" name="Message bubble"><KitBubble /></Item>
        <Item id="E17" name="Cookie notice"><div data-static=""><NoticeSample /></div></Item>
        <Item id="E8" name={`Work cards: ${work.examples.toLowerCase()}`} wide><div className="k-works">{exampleWork.map((w) => <WorkCard key={w.trade} trade={w.trade} name={tradeInfo[w.trade].example} need={w.need} href={w.href} link={work.link} example="Example"><SiteWide trade={w.trade} /></WorkCard>)}</div></Item>
        <Item id="E9" name="Product stage: what lies on the counter, and the screen it becomes" wide><div className="k-stages">{[0, 2, 1, 3].map((i) => <ProductStage key={i} stage={stages[i]} />)}</div></Item>
        <Item id="E10" name="Rate board, on the only teal section" wide><div className="k-teal"><RateBoard /></div></Item>
        <Item id="E11" name="Steps"><StepList /></Item>
        <Item id="E13" name="Questions">{faqs.slice(0, 4).map((f, i) => <FaqRow key={f.q} {...f} open={i === 0} />)}</Item>
        <Item id="E12" name="Founder card, waiting for your photo and name" wide><FounderCard /></Item>
        <Item id="E14" name="Message builder" wide><MessageBuilder /></Item>
        <Item id="E16" name="Contact form, live"><EnquiryForm id="-a" /></Item>
        <Item id="E16" name="With errors, sending, and sent">
          <EnquiryForm id="-b" initial={{ step: "ready", notice: "Please check the marked fields.", errors: { phone: "Enter the full number with at least 10 digits, for example 98000 00000.", need: "Choose what you need." } }} />
          <div className="k-states form"><button type="button" className="btn btn-ink" disabled>Sending…</button></div>
          <EnquiryForm id="-c" initial={{ step: "sent", errors: {}, notice: "" }} />
        </Item>
        <Item id="E18" name="Page not found" wide><ClosedShop /></Item>
      </Part>

      <Part id="share" title="Share pictures and icons">
        <Item id="E19" name="Share pictures, 1200 x 630" wide>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="k-shares">{["home", "business-websites", "restaurants", "clinics"].map((n) => <img key={n} src={`/share/${n}.png`} alt={`Share picture for ${n}`} width={1200} height={630} loading="lazy" />)}</div>
        </Item>
        <Item id="E20" name="Icon at 16, 32, 64 and 180 px" wide>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="k-favs">{[16, 32, 64, 180].map((s) => <img key={s} src="/icon.svg" width={s} height={s} alt="" />)}<span>{[16, 32, 64, 180].map((s) => <img key={s} src="/brand/ccl-mark-on-dark.svg" width={s} height={s} alt="" />)}</span></div>
        </Item>
      </Part>
      <Item id="E15" name="Footer over the evening lane" wide><EveningFooter /></Item>
    </main>
  );
}
