import type { ReactNode } from "react";
import { Crumbs } from "../inner/Crumbs";
import { Board } from "../market/Board";
import { Shopfront } from "../market/scenes";
import { SiteHead } from "../market/SiteHead";

/** What happened to a message sent without JavaScript: the shop is open, or it is shut. */
export function Note({ path, board, h1, text, shut = false, children }: { path: string; board: string; h1: string; text: string; shut?: boolean; children: ReactNode }) {
  return (
    <main className="lost" data-hero="">
      <SiteHead />
      <div className="wrap"><Crumbs items={[["/", "Home"], ["/contact", "Contact"], [path, "Message"]]} /></div>
      <div className="wrap closed"><div className="closed-shop"><Shopfront trade="shop" shut={shut} /><Board text={board} hidden /></div><div><h1>{h1}</h1><p>{text}</p><div>{children}</div></div></div>
    </main>
  );
}
