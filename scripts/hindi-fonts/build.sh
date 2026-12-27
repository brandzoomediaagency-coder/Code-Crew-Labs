#!/usr/bin/env bash
# Cuts Anek Devanagari down to what the Hindi homepage needs. Run it again when the Hindi headline changes,
# because the headline font holds only the letters of that headline.
#
#   pip install fonttools brotli uharfbuzz
#   bash scripts/hindi-fonts/build.sh anek-devanagari.ttf [yatra-one.ttf]
#
# The source is the variable font (weight and width) as a plain .ttf, under the SIL Open Font License.
# We used the Hindi file of the npm package @fontsource-variable/anek-devanagari, saved again as .ttf.
set -euo pipefail
source_font=$(realpath "$1")
here=$(cd "$(dirname "$0")" && pwd)
fonts=$here/../../src/fonts
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
flags=(--no-layout-closure "--layout-features=*" --flavor=woff2 --no-hinting --desubroutinize)

cut_font() { # name, weight, width, letters to keep, "h1" for the headline only
  fonttools varLib.instancer "$source_font" "wght=$2" "wdth=$3" -o "$work/$1.ttf" -q
  python3 "$here/glyphs.py" "$work/$1.ttf" ${5:-} > "$work/$1.txt"
  pyftsubset "$work/$1.ttf" --glyphs-file="$work/$1.txt" --unicodes="$4" "${flags[@]}" --output-file="$fonts/anek-devanagari-$1.woff2"
}
script="U+0900-097F,U+200C,U+200D,U+25CC"
cut_font text 430 100 "$script" &
cut_font bold 700 100 "$script" &
cut_font headline 700 82 "U+20" h1 &
wait
# The headline goes inside the page's own CSS, so the biggest text on the page never waits for a font file.
printf '/* Written by scripts/hindi-fonts/build.sh. The letters of the Hindi headline, Anek Devanagari 700, width 82. */\n@font-face { font-family: "Hindi headline"; font-weight: 700; font-display: swap; src: url("data:font/woff2;base64,%s") format("woff2"); }\nhtml:lang(hi) { --font-narrow: "Hindi headline"; }\n' \
  "$(base64 -w0 "$fonts/anek-devanagari-headline.woff2")" > "$here/../../src/styles/hindi-headline.css"
rm "$fonts/anek-devanagari-headline.woff2"

# The words on the drawn shops (Yatra One): only the letters of the words found in the drawings. Run again when a sign changes.
if [ -n "${2:-}" ]; then
  python3 "$here/glyphs.py" "$2" signs > "$work/signs.txt"
  pyftsubset "$2" --glyphs-file="$work/signs.txt" --unicodes="U+20" "${flags[@]}" --output-file="$fonts/shop-words.woff2"
fi
ls -l "$fonts"/anek-devanagari-*.woff2 "$fonts"/shop-words.woff2
