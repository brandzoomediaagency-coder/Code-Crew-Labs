import localFont from "next/font/local";

/* Baloo 2 is for painted objects only. Its Hindi half loads when someone types Hindi. */
const balooLatin = localFont({ src: "../../fonts/board-baloo-2-latin.woff2", variable: "--board-latin", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0-2FF, U+2010-2022, U+20B9" }] });
const balooHindi = localFont({ src: "../../fonts/board-baloo-2-hindi.woff2", variable: "--board-hindi", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }] });
const narrow = localFont({ src: "../../fonts/anek-narrow.woff2", variable: "--font-narrow", weight: "700", display: "swap", preload: true, adjustFontFallback: "Arial" });

/** The narrow cut for headlines, and the words on the drawn shops (Yatra One, only the letters used). */
const words = localFont({ src: "../../fonts/shop-words.woff2", variable: "--font-words", weight: "400", display: "swap", preload: false });

export const marketFonts = `${balooLatin.variable} ${balooHindi.variable} ${narrow.variable} ${words.variable}`;
