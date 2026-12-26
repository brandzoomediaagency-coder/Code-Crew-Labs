import Link from "next/link";
import { servicePages } from "@/content/service-pages";
import { services } from "@/content/services";
import { tradePages, tradePath } from "@/content/trade-pages";
import { home } from "@/content/home";
import { InView } from "./InView";
import { scenes } from "./scenes/scenes";
import { WhatsAppLink } from "./WhatsAppLink";

/** Lower-case first letter, except in names such as Android. */
const inSentence = (t: string) => (t.startsWith("Android") ? t : t.charAt(0).toLowerCase() + t.slice(1));

export function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap pt-20 pb-10 md:pt-32 md:pb-16">
        <h2 className="max-w-[13em]">{home.services}</h2>
      </div>
      {services.map((s) => {
        const Scene = scenes[s.id];
        const page = servicePages.find((p) => p.scene === s.id);
        return (
          <article key={s.id} className={`sheet sheet-${s.id}`}>
            <div className="wrap sheet-in">
              <div>
                <h3>{s.name}</h3>
                <p className="lead mt-3">{s.line}</p>
                <ul className="ticks">
                  {s.get.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
                <p className="mt-5"><span className="font-[650]">Good for:</span> {inSentence(s.who)}</p>
                {s.id === "website" && (
                  <p className="sheet-trades">
                    <span className="font-[650]">See examples for</span>
                    {tradePages.map((t) => <Link key={t.slug} href={tradePath(t.slug)}>{inSentence(t.name)}</Link>)}
                  </p>
                )}
                <div className="sheet-links">
                  <WhatsAppLink message={s.message} tone={s.id === "store" ? "ink" : "marigold"}>Ask about this</WhatsAppLink>
                  {page && <Link href={`/services/${page.slug}`} className="text-link">More about {inSentence(s.name)}</Link>}
                </div>
              </div>
              <InView className="scene" label={s.sceneLabel}>
                <Scene />
              </InView>
            </div>
          </article>
        );
      })}
    </section>
  );
}
