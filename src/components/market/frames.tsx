import type { CSSProperties, ReactNode } from "react";
import { tradeInfo, type Trade } from "@/content/market";
import { headFit, SEED } from "./Board";
import { Painted } from "./Painted";

/* D4. Phone, tablet and laptop: thin, flat, no brand details. The size comes from one number, `--pw`, `--tw` or `--lw`. */

export const accentOf = (trade: Trade) => ({ "--accent": tradeInfo[trade].accent, "--on-accent": tradeInfo[trade].on }) as CSSProperties;

/** The painted strip on top of every example: the shop's board, now a website header. */
export function Head({ name }: { name: string }) {
  return <div className="phone-head" data-head=""><i className="board-line" /><Painted text={name} seed={SEED} fit={headFit} /></div>;
}

export function Handset({ name, children, trade, example = "Example" }: { name: string; children: ReactNode; trade?: Trade; example?: string | false }) {
  return (
    <div className="phone-stand" style={trade && accentOf(trade)}>
      <div className="handset" data-phone=""><div className="phone-in"><Head name={name} /><div className="phone-screen">{children}</div></div></div>
      {example && <p className="mk-example">{example}</p>}
    </div>
  );
}

export function Tablet({ name, children, trade }: { name: string; children: ReactNode; trade?: Trade }) {
  return (
    <div className="tablet" style={trade && accentOf(trade)}>
      <div className="tablet-in"><Head name={name} /><div className="tablet-screen">{children}</div></div>
      <p className="mk-example">Example</p>
    </div>
  );
}

export function Laptop({ name, children, trade, example = "Example" }: { name: string; children: ReactNode; trade?: Trade; example?: string | false }) {
  return (
    <div className="laptop" style={trade && accentOf(trade)}>
      <div className="laptop-lid"><div className="laptop-in"><Head name={name} /><div className="laptop-screen">{children}</div></div></div>
      <div className="laptop-base" />
      {example && <p className="mk-example">{example}</p>}
    </div>
  );
}
