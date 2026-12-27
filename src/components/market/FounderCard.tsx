import Image from "next/image";
import { founder, founderText } from "@/content/elements";
import { site } from "@/content/site";
import { WhatsAppLink } from "../WhatsAppLink";
import { KeyRing } from "./objects";

/** E12. Real details only. Until the owner sends them, the card shows marked spaces and must not go live. */
export function FounderCard() {
  return (
    <div className="founder">
      <div className="founder-photo" data-missing={founder.photo ? undefined : ""}>
        {founder.photo ? <Image src={founder.photo} alt={`${founder.name}, Code Crew Labs`} fill sizes="(min-width: 900px) 480px, 90vw" /> : <p>{founderText.missingPhoto}</p>}
      </div>
      <div className="founder-keys"><KeyRing /></div>
      <div className="founder-words">
        <h3 data-missing={founder.name ? undefined : ""}>{founder.name || founderText.missingName}</h3>
        <p data-missing={founder.line ? undefined : ""}>{founder.line || founderText.missingLine}</p>
        <p>{site.location}</p>
        <p><b>{founderText.own}</b></p>
        <WhatsAppLink>{founderText.talk}</WhatsAppLink>
      </div>
    </div>
  );
}
