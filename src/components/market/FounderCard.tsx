import Image from "next/image";
import { founder } from "@/content/elements";
import { site } from "@/content/site";
import { en, type Words } from "@/content/words";
import { WhatsAppLink } from "../WhatsAppLink";
import { KeyRing } from "./objects";

/** E12 with D8. Real details only. Until the owner sends them, the card shows marked spaces and must not go live. */
export function FounderCard({ t = en }: { t?: Words }) {
  const w = t.founder;
  return (
    <div className="founder">
      <div className="founder-photo" data-missing={founder.photo ? undefined : ""}>
        {founder.photo ? <Image src={founder.photo} alt={`${founder.name}, Code Crew Labs`} fill sizes="(min-width: 900px) 560px, 90vw" /> : <p>{w.missingPhoto}</p>}
      </div>
      <div className="founder-keys"><KeyRing words={w.keys} /></div>
      <div className="founder-words">
        <h2>{w.own}</h2>
        <h3 data-missing={founder.name ? undefined : ""}>{founder.name || w.missingName}</h3>
        <p data-missing={founder.line ? undefined : ""}>{founder.line || w.missingLine}</p>
        <p>{w.place}<br />{w.udyam}: <span>{site.udyam}</span></p>
        <div data-cta=""><WhatsAppLink message={t.spoken.hello}>{w.talk}</WhatsAppLink></div>
      </div>
    </div>
  );
}
