import type { ReactNode } from "react";
import type { ServicePage } from "@/content/service-pages";
import { Crumbs } from "../inner/Crumbs";
import { Quote } from "../inner/parts";
import { SiteHead } from "../market/SiteHead";

/** The first screen of a service. `kind` places the words, the old thing and the screen. */
export function Opening({ page: s, kind, dark = false, children }: { page: ServicePage; kind: string; dark?: boolean; children: ReactNode }) {
  return (
    <div className={`op op-${kind}`} data-hero="">
      <SiteHead dark={dark} />
      <div className="wrap op-in">
        <div className="op-words">
          <Crumbs items={[["/", "Home"], [`/services/${s.slug}`, s.name]]} />
          <h1>{s.h1}</h1>
          <p className="lead">{s.answer}</p>
          <Quote message={s.message} />
        </div>
        {children}
      </div>
    </div>
  );
}
