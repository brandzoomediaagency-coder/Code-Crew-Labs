import localFont from "next/font/local";

/* The Hindi homepage. Anek Devanagari is the same family as the English text, so both scripts match in one line.
   Two fixed weights are lighter to load than the full variable font. Latin letters come from the English files.
   The names differ from those in `fonts.ts`: two families of one name on a page make a browser fetch both. */
const hiLatin = localFont({ src: "../../fonts/anek-latin.woff2", variable: "--font-anek", weight: "400 750", declarations: [{ prop: "font-stretch", value: "92% 120%" }], display: "swap" });
const hiText = localFont({
  src: [{ path: "../../fonts/anek-devanagari-text.woff2", weight: "400 549" }, { path: "../../fonts/anek-devanagari-bold.woff2", weight: "550 800" }],
  variable: "--font-anek-hindi",
  display: "swap",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }],
});
/** Only the letters of the headline, narrower. Other letters fall back to the bold cut. */
const hiHeadline = localFont({ src: "../../fonts/anek-devanagari-headline.woff2", variable: "--font-narrow", weight: "700", display: "swap", adjustFontFallback: false });

const hiBoardLatin = localFont({ src: "../../fonts/board-baloo-2-latin.woff2", variable: "--board-latin", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0-2FF, U+2010-2022, U+20B9" }] });
const hiBoard = localFont({ src: "../../fonts/board-baloo-2-hindi-800.woff2", variable: "--board-hindi", weight: "400 800", display: "swap", adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }] });
const hiWords = localFont({ src: "../../fonts/shop-words.woff2", variable: "--font-words", weight: "400", display: "swap", preload: false });

export const hindiFonts = [hiLatin, hiText, hiHeadline, hiBoardLatin, hiBoard, hiWords].map((f) => f.variable).join(" ");
