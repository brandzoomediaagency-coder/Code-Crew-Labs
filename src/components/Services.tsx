import { services } from "@/content/services";
import { InView } from "./InView";
import { scenes } from "./scenes/scenes";
import { WhatsAppLink } from "./WhatsAppLink";

export function Services() {
  return (
    <section id="services" className="services">
      <div className="wrap pt-20 pb-10 md:pt-32 md:pb-16">
        <h2 className="max-w-[13em]">Five things we build, and what each one does for you.</h2>
      </div>
      {services.map((s) => {
        const Scene = scenes[s.id];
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
                <p className="mt-5"><span className="font-[650]">Good for:</span> {s.who.charAt(0).toLowerCase() + s.who.slice(1)}</p>
                <WhatsAppLink message={s.message} className="mt-7" tone={s.id === "store" ? "ink" : "marigold"}>Ask about this</WhatsAppLink>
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
