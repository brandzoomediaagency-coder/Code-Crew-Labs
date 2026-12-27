import { bar, builder, evening, head } from "./elements";
import { needs, phrase, sizes, times, when } from "./enquiry";
import { home, quoteLabel } from "./home";
import { copy, hero, trades, tradeInfo, viewName, type Trade } from "./market";
import { rateBoard, type Rate } from "./rate-board";
import type { MenuItem } from "./services";
import { defaultMessage } from "./site";

/** The same shape with any words in it, so a second language must have every line of the first. */
export type Loose<T> = T extends string ? string : T extends number ? number : T extends boolean ? boolean : { [K in keyof T]: Loose<T[K]> };

const names = Object.fromEntries(trades.map((t) => [t, { name: tradeInfo[t].name, example: tradeInfo[t].example }])) as Record<Trade, { name: string; example: string }>;

/** What the parts that run in the browser say. Plain data only, because it is sent with the page. */
export const spokenEn = {
  head,
  /** Where the logo leads. */
  top: "/",
  toHome: "Code Crew Labs, home",
  bar: { ...bar, label: "Quick contact" },
  quote: quoteLabel,
  /** The message of every plain WhatsApp button. */
  hello: defaultMessage,
  /** The message once a name is on the board. */
  made: "Hello, I made a preview for {name} ({trade}) on your website. I want to talk about building it.",
  hero,
  copy,
  names,
  views: viewName,
  example: "Example",
  board: "Painted signboard",
  left: "letters left",
  as: "Show it as",
  ready: "Preview ready for {name}",
  preview: "{name} preview",
  saved: "Saved to your downloads",
  /** Under the board in the saved picture. */
  credit: "Preview by Code Crew Labs",
  evening: { ...home.evening, board: evening.board },
  builder,
  ask: { needs, sizes: needs.map((n) => sizes[n]) as readonly (readonly string[])[], times, phrases: needs.map((n) => phrase[n]), whens: times.map((t) => when[t]), line: "Hello, I need {need}. {size}. {when}" },
  rates: { title: rateBoard.title, head: rateBoard.head, rows: rateBoard.rows as readonly Rate[] },
  cookies: { label: "Cookies", text: "May we count visits with cookies? It shows us which pages help. We never send what you type.", privacy: "Privacy", no: "No, thanks", yes: "Yes, allow", change: "Cookie choice" },
} as const;
type Head = Loose<Omit<typeof head, "services">> & { services: Loose<Omit<typeof head.services, "items">> & { items: readonly MenuItem[] } };
export type Spoken = Loose<Omit<typeof spokenEn, "rates" | "ask" | "head">> & { head: Head; rates: Loose<{ title: string; head: readonly string[] }> & { rows: readonly Rate[] }; ask: { needs: readonly string[]; sizes: readonly (readonly string[])[]; times: readonly string[]; phrases: readonly string[]; whens: readonly string[]; line: string } };

/** Puts the visitor's own words into a sentence. */
export const say = (line: string, words: Record<string, string>) => line.replace(/\{(\w+)\}/g, (_, k: string) => words[k] ?? "");

export const helloFrom = (t: Spoken, name: string, trade: Trade) => (name ? say(t.made, { name, trade: t.names[trade].name }) : t.hello);
