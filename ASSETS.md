# Assets

Every drawing, photo and screenshot for the redesign, with its source. IDs come from `docs/redesign-brief.md`.
Updated: 27 December 2026, Phase 5.

**Status**

- **Ready**: the file exists and may be used.
- **Owner**: only the owner can supply it.
- **To make**: drawn in code, or generated from the brief's prompt.

**Rule:** a generated or stock image appears only inside a preview marked "Example". It never stands in for a client, our office, our team, a customer or a finished project.

## Drawings, made in code

| ID | Drawing | Status | Notes |
|---|---|---|---|
| D1 | Signboard | Ready | `Board.tsx`. Marigold paint, live text, any width |
| D2 | Five shopfronts | Ready | `insides.tsx` and `scenes.tsx` |
| D3 | Rolling shutter | Ready | `RollingShutter` in `objects.tsx`, `.roller` in `kit.css`. Any width |
| D4 | Phone, laptop, tablet frames | Ready | `frames.tsx`. Sized from one number |
| D5 | Market lane, morning and evening | Ready | `scenes.tsx`, `EveningFooter.tsx` |
| D6 | Rate board | Ready | `RateBoard.tsx`. Shows what decides the cost until there is a price |
| D7 | Counter objects | Ready | Visiting card, keypad phone, parcel, register, slips on a spike, receipt book, desk calculator, alarm clock, in `objects.tsx` |
| D8 | Key ring | Ready | Code, Domain, Accounts |
| D9 | Hexagon parts | Ready | `FoldedMark` in `objects.tsx`. Ends as the unchanged logo |
| D10 | Icon set | Ready | 36 icons, `Icon.tsx`. The six service icons are drawn on the same grid, 24 px grid |
| D11 | Painted border and slat tiles | Ready | `.painted-strip`, `.slats`. Two places at most |

## Real photos and screenshots

| ID | Image | Status | Notes |
|---|---|---|---|
| P1 | Founder portrait | Owner | At least 2000 px tall |
| P2 | At work | Owner | Landscape |
| P3 | Client at the shop | Owner | Needs the client's written permission |
| P4 | Client sites | Owner | Needs permission, then we capture them at 390 and 1440 px. Candidates are in `docs/portfolio.md` |
| P5 | BhaktiNagari screens | Owner | Mala, panchang, darshan and diary, Hindi and English. The project has no phone screenshots. Until they come, the phones show a wallpaper from the app, which the page calls a wallpaper |
| P6 | ClipGenius AI | Ready | Editor: `editor-1440` and `editor-960`, each as `.avif` and `.webp`, from `docs/screenshots/editor.png` in the product's own project, 1440 x 900. Clip: `clip-5s.mp4`, five seconds without sound, first frame in `clip-5s.webp`. Finished clips: `results-1192.webp`, from `docs/screenshots/results.png` |

## Example images, inside previews only

Made on 26 December 2026 with Canva's image generator from the brief's prompts, in the owner's account. Each was checked at full size: no lettering, no faces, no brands. The first clinic picture had false lettering and was rejected. Files are in `public/market/`, AVIF and WebP: scenes at 640 and 960 px, small pictures at 160 and 320 px. `shop-shelf` carries a small mark from the generator in its lower right corner.

| ID | File | Status |
|---|---|---|
| G1 | `restaurant-thali` | Ready |
| G2 | `restaurant-dish-1` to `-6` | Ready. 4 to 6 are cut from G1 |
| G3 | `clinic-reception` | Ready |
| G4 | `coaching-room` | Ready |
| G5 | `flat-living-room` | Ready |
| G6 | `shop-shelf` | Ready |
| G7 | `product-1` to `-3` | Ready |

## On the site today

| Files | Source | In the redesign |
|---|---|---|
| `public/brand/*.svg`, `src/content/mark.ts` | Logo files from the owner | Stay |
| `public/brand/share-hindi.png` | Drawn in code, 1200 x 630 | Share picture of `/hi`. The tool behind `/share/*` cannot join Hindi letters, so this one is a file |
| `public/bhaktinagari/` `dawn-temple`, `dawn-arghya`, `dusk-tulsi`, `night-diya`, `night-ghat` | Wallpapers from the owner's BhaktiNagari project, from morning to night | App page, work lane and Android page. Always called wallpapers, never screens |
| Share pictures at `/share/*` | Drawn in code | E19 is ready on this branch, same addresses |

## Fonts

All under the SIL Open Font License, from Google Fonts, cut down to the letters needed. In `src/fonts/`.

| Files | Face |
|---|---|
| `board-baloo-2-latin`, `board-baloo-2-hindi-800` | Board lettering. The Hindi file has the one weight the boards use |
| `anek-devanagari-text`, `anek-devanagari-bold` | Anek Devanagari, all of Hindi. Used on `/hi`, and elsewhere only when a visitor types Hindi |
| `src/styles/hindi-headline.css` | Only the letters of the Hindi headline, narrow, 4 KB, inside the style sheet so the headline is there in the first picture. Made again with `scripts/hindi-fonts/build.sh` when that headline changes |
| `anek-devanagari-name` | Only the letters of भक्तिनगरी and हिन्दी |
| `board-share.ttf` | Baloo 2 as a plain file, for the share pictures |
| `shop-words` | Yatra One, only the words painted on the drawn shops, 4 KB. After painting a new word, run `scripts/hindi-fonts/build.sh` with the full `yatra-one.ttf` |
| `anek-narrow` | Anek Latin, narrow cut, for the hero headline |

## Code from others

| What | Licence | Used for |
|---|---|---|
| GSAP 3.15 with ScrollTrigger | GSAP standard licence, free for commercial use | M5 and M7 only |
