import localFont from "next/font/local";

/* Lettering for painted objects only, one face per version. The Hindi half loads when someone types Hindi. */
const balooLatin = localFont({ src: "../../fonts/board-baloo-2-latin.woff2", variable: "--board-latin", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0-2FF, U+2010-2022, U+20B9" }] });
const balooHindi = localFont({ src: "../../fonts/board-baloo-2-hindi.woff2", variable: "--board-hindi", weight: "400 800", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }] });
const yatraLatin = localFont({ src: "../../fonts/board-yatra-one-latin.woff2", variable: "--board-latin", weight: "400", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0-2FF, U+2010-2022, U+20B9" }] });
const yatraHindi = localFont({ src: "../../fonts/board-yatra-one-hindi.woff2", variable: "--board-hindi", weight: "400", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }] });
const rozhaLatin = localFont({ src: "../../fonts/board-rozha-one-latin.woff2", variable: "--board-latin", weight: "400", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0-2FF, U+2010-2022, U+20B9" }] });
const rozhaHindi = localFont({ src: "../../fonts/board-rozha-one-hindi.woff2", variable: "--board-hindi", weight: "400", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+900-97F, U+200C-200D, U+25CC" }] });
const narrow = localFont({ src: "../../fonts/anek-narrow.woff2", variable: "--font-narrow", weight: "700", display: "swap", preload: true, adjustFontFallback: "Arial" });

export const versionFonts = {
  a: `${rozhaLatin.variable} ${rozhaHindi.variable}`,
  b: `${yatraLatin.variable} ${yatraHindi.variable}`,
  c: `${balooLatin.variable} ${balooHindi.variable} ${narrow.variable}`,
};
