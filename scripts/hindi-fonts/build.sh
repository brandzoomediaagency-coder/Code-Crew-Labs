#!/usr/bin/env bash
# Cuts Anek Devanagari down to what the Hindi homepage needs. Run it again when the Hindi headline changes,
# because the headline font holds only the letters of that headline.
#
#   pip install fonttools brotli uharfbuzz
#   bash scripts/hindi-fonts/build.sh anek-devanagari.ttf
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
ls -l "$fonts"/anek-devanagari-*.woff2
