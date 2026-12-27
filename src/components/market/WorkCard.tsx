import Link from "next/link";
import type { ReactNode } from "react";
import type { Trade } from "@/content/market";
import { Board } from "./Board";
import { Reveal } from "./controls";
import { accentOf } from "./frames";
import { Icon } from "./Icon";
import { RollingShutter } from "./objects";
import { trim } from "./scenes";

type Props = { trade: Trade; /** On the board. */ name: string; /** Under the shop, if it should say something else than the board. */ title?: string; need: string; href: string; link: string; children: ReactNode; /** The word on the tag, for a shop we made up. */ example?: string; says?: string; open?: boolean };

/** E8. A shop whose shutter rolls up to show the website inside. `children` is the real screenshot, or an example site. */
export function WorkCard({ trade, name, title = name, need, href, link, children, example, says, open }: Props) {
  const [a, b] = trim[trade];
  const shop = (
    <>
      <div className="work-shop" style={{ ...accentOf(trade), "--pillar": a, "--pillar-dark": b } as React.CSSProperties}>
        <div className="work-board"><Board text={name} says={says} /></div>
        <Link href={href} className="work-door" aria-hidden="true" tabIndex={-1}><RollingShutter open={open}>{children}</RollingShutter>{example && <span className="tag">{example}</span>}</Link>
        <i className="work-step" />
      </div>
      <div className="work-words">
        <h3>{title}</h3>
        <p>{need}</p>
        <Link href={href} className="go">{link}<Icon name="arrow" size={20} /></Link>
      </div>
    </>
  );
  return open === undefined ? <Reveal className="work">{shop}</Reveal> : <article className="work">{shop}</article>;
}
