import Image from "next/image";
import { founder } from "@/content/elements";
import { site } from "@/content/site";
import { en, type Words } from "@/content/words";
import { showGaps } from "@/lib/gaps";
import { WhatsAppLink } from "../WhatsAppLink";
import { KeyRing } from "./objects";

/** E12 with D8. Real details only. Until the owner sends them, a preview build shows marked spaces, and on the live site the keys stand alone. */
export function FounderCard({ t = en }: { t?: Words }) {
  const w = t.founder;
  const picture = founder.photo || showGaps;
  return (
    <div className="founder" data-keys={picture ? undefined : ""}>
      {picture && <div className="founder-photo" data-missing={founder.photo ? undefined : ""}>
        {founder.photo ? <Image src={founder.photo} alt={`${founder.name}, Code Crew Labs`} fill sizes="(min-width: 900px) 560px, 90vw" /> : <p>{w.missingPhoto}</p>}
      </div>}
      <div className="founder-keys"><KeyRing words={w.keys} /></div>
      <div className="founder-words">
        <h2>{w.own}</h2>
        {(founder.name || showGaps) && <h3 data-missing={founder.name ? undefined : ""}>{founder.name || w.missingName}</h3>}
        {(founder.line || showGaps) && <p data-missing={founder.line ? undefined : ""}>{founder.line || w.missingLine}</p>}
        <p>{w.place}<br />{w.udyam}: <span>{site.udyam}</span></p>
        <div data-cta=""><WhatsAppLink message={t.spoken.hello}>{w.talk}</WhatsAppLink></div>
      </div>
    </div>
  );
}
