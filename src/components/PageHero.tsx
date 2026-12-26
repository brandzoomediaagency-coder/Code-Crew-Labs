import Link from "next/link";
import type { ReactNode } from "react";
import { crumbData, type Crumb } from "@/lib/seo";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";

export type Wall = "peacock" | "marigold" | "ink" | "white";

type Props = { wall: Wall; crumbs: readonly Crumb[]; h1: ReactNode; answer?: string; actions?: ReactNode; children?: ReactNode };

/** Every page opens on a painted wall in the same window light as the homepage. */
export function PageHero({ wall, crumbs, h1, answer, actions, children }: Props) {
  const light = wall === "white" || wall === "marigold";
  return (
    <div className={`wall wall-${wall}`} data-cta={actions ? "" : undefined}>
      <Header light={light} button={wall === "marigold" ? "ink" : "marigold"} />
      <div className={`wrap wall-in ${children ? "wall-two" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              {crumbs.map(([path, name], i) => (
                <li key={path}>{i < crumbs.length - 1 ? <Link href={path}>{name}</Link> : <span aria-current="page">{name}</span>}</li>
              ))}
            </ol>
          </nav>
          <h1>{h1}</h1>
          {answer && <p className="lead mt-5 max-w-[34em]">{answer}</p>}
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {children}
      </div>
      <JsonLd data={crumbData(crumbs)} />
    </div>
  );
}
