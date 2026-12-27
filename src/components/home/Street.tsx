import Link from "next/link";
import { en, type Words } from "@/content/words";
import { Icon } from "../market/Icon";
import { SiteWide } from "../market/Preview";
import { WorkCard } from "../market/WorkCard";

/** Scene 2. The shutters open. Our own examples until a client agrees in writing to be shown. */
export function Street({ t = en }: { t?: Words }) {
  const { home, work, spoken } = t;
  return (
    <section id="work" className="street">
      <div className="wrap street-head">
        <h2>{home.work.h2}</h2>
        <div><p>{home.work.text}</p><Link href="/work" className="go">{home.work.all}<Icon name="arrow" size={20} /></Link></div>
      </div>
      <div className="street-row">
        {work.shops.slice(0, 3).map((w) => (
          <WorkCard key={w.trade} trade={w.trade} name={spoken.names[w.trade].example} title={spoken.names[w.trade].name} need={w.need} href={w.href} link={work.link} example={spoken.example} says={spoken.board}>
            <SiteWide trade={w.trade} w={t.previews} sizes="(min-width: 900px) 500px, 84vw" />
          </WorkCard>
        ))}
      </div>
    </section>
  );
}
