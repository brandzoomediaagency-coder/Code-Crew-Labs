import localFont from "next/font/local";

const anek = localFont({
  src: "../../fonts/anek-latin.woff2",
  variable: "--font-anek",
  weight: "400 750",
  declarations: [{ prop: "font-stretch", value: "92% 120%" }],
  display: "swap",
});
/** Only the letters of भक्तिनगरी and हिन्दी, for those two words. */
const hindiName = localFont({ src: "../../fonts/anek-devanagari-name.woff2", variable: "--font-hindi-name", weight: "650", display: "swap", preload: false });
/** The whole script. A browser fetches it only when a visitor types Hindi. */
const anekHindi = localFont({
  src: [{ path: "../../fonts/anek-devanagari-text.woff2", weight: "400 549" }, { path: "../../fonts/anek-devanagari-bold.woff2", weight: "550 800" }],
  variable: "--font-anek-hindi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }],
});
const narrow = localFont({ src: "../../fonts/anek-narrow.woff2", variable: "--font-narrow", weight: "700", display: "swap", preload: true, adjustFontFallback: "Arial" });

/* Baloo 2 is for painted objects only. Its Hindi half loads when a board has Hindi on it. */
const balooLatin = localFont({ src: "../../fonts/board-baloo-2-latin.woff2", variable: "--board-latin", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0-2FF, U+2010-2022, U+20B9" }] });
const balooHindi = localFont({ src: "../../fonts/board-baloo-2-hindi-800.woff2", variable: "--board-hindi", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }] });

/** The words on the drawn shops: Yatra One, only the letters used. */
const words = localFont({ src: "../../fonts/shop-words.woff2", variable: "--font-words", weight: "400", display: "swap", preload: false });

const painted = `${balooLatin.variable} ${balooHindi.variable} ${words.variable}`;
export const englishFonts = `${anek.variable} ${hindiName.variable} ${anekHindi.variable} ${narrow.variable} ${painted}`;
