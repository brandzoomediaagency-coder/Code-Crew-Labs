import Link from "next/link";
import { tradePages, tradePath, trades, type TradeId } from "@/content/trade-pages";
import { Block } from "./blocks";

/** The kinds of business that have a page of their own. */
export function TradeLinks({ except, title = trades.title, intro, tone }: { except?: TradeId; title?: string; intro?: string; tone?: "white" | "day" }) {
  return (
    <Block title={title} intro={intro} tone={tone}>
      <ul className="trades">
        {tradePages.filter((t) => t.slug !== except).map((t) => (
          <li key={t.slug}>
            <Link href={tradePath(t.slug)}>{t.name}</Link>
            <p>{t.line}</p>
          </li>
        ))}
      </ul>
    </Block>
  );
}
