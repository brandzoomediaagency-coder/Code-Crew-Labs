# Assets

Every drawing, photo and screenshot for the redesign, with its source. IDs come from `docs/redesign-brief.md`.
Updated: 27 December 2026, Phase 2.

**Status**

- **Ready**: the file exists and may be used.
- **Owner**: only the owner can supply it.
- **To make**: drawn in code, or generated from the brief's prompt.

**Rule:** a generated or stock image appears only inside a preview marked "Example". It never stands in for a client, our office, our team, a customer or a finished project.

## Drawings, made in code

| ID | Drawing | Status | Notes |
|---|---|---|---|
| D1 | Signboard | Draft | Three styles, live text: `Painted.tsx` and `.board` in `market.css`. One stays after Phase 2 |
| D2 | Five shopfronts | Draft | `insides.tsx` and `scenes.tsx`. Polish in Phase 3 |
| D3 | Rolling shutter | To make | Must stretch to any width |
| D4 | Phone, laptop, tablet frames | Phone ready | Thin ink frame, sized from one number. Laptop and tablet to make |
| D5 | Market lane, morning and evening | Morning drafted | `Lane` in `scenes.tsx`. Evening to make |
| D6 | Rate board | To make | Rows depend on the price answer |
| D7 | Counter objects | To make | Register, slips on a spike, visiting card, calculator, keypad phone, parcel |
| D8 | Key ring | To make | Code, Domain, Accounts |
| D9 | Hexagon parts | To make | The three logo shapes are ready in `src/content/mark.ts`. Folding is new. The logo itself is not redrawn |
| D10 | Icon set, 25 icons | 16 drafted | `Icon.tsx`, 24 px grid |
| D11 | Painted border and slat tiles | To make | Two places at most |

## Real photos and screenshots

| ID | Image | Status | Notes |
|---|---|---|---|
| P1 | Founder portrait | Owner | At least 2000 px tall |
| P2 | At work | Owner | Landscape |
| P3 | Client at the shop | Owner | Needs the client's written permission |
| P4 | Client sites | Owner | Needs permission, then we capture them at 390 and 1440 px. Candidates are in `docs/portfolio.md` |
| P5 | BhaktiNagari screens | Owner | Mala, panchang, darshan and diary, Hindi and English. The project has no phone screenshots. Wallpapers are ready but are not screens |
| P6 | ClipGenius AI | Partly ready | Editor: `docs/screenshots/editor.png` in the product's own project. Clip: 12 seconds, no sound track, 432 x 768. To be cut to 6 seconds with a still first frame |

## Example images, inside previews only

Made on 26 December 2026 with Canva's image generator from the brief's prompts, in the owner's account. Each was checked at full size: no lettering, no faces, no brands. The first clinic picture had false lettering and was rejected. Files are in `public/market/`, AVIF and WebP: scenes at 640 and 960 px, small pictures at 160 and 320 px. `shop-shelf` carries a small mark from the generator in its lower right corner.

| ID | File | Status |
|---|---|---|
| G1 | `restaurant-thali` | Ready |
| G2 | `restaurant-dish-1` to `-3` | Ready |
| G3 | `clinic-reception` | Ready |
| G4 | `coaching-room` | Ready |
| G5 | `flat-living-room` | Ready |
| G6 | `shop-shelf` | Ready |
| G7 | `product-1` to `-3` | Ready |

## On the site today

| Files | Source | In the redesign |
|---|---|---|
| `public/brand/*.svg`, `src/content/mark.ts` | Logo files from the owner | Stay |
| `public/bhaktinagari/*.webp` | Wallpapers from the owner's BhaktiNagari project | Product page only |
| `public/clipgenius/editor.webp` | The product's own screenshot | Stays, captured again at double density |
| `public/clipgenius/clip.mp4`, `clip-poster.webp` | Made with ClipGenius AI | Stay, shorter |
| `public/clipgenius/desk-wide.webp`, `desk-tall.webp` | Rendered by us around the real screens | Go |
| `public/hero/*` | Rendered by us. The temple is a BhaktiNagari wallpaper | Go |
| Share pictures at `/share/*` | Drawn in code | Replaced by E19 |

## Fonts for painted objects

All under the SIL Open Font License, from Google Fonts, cut down to the letters needed. In `src/fonts/`.

| Files | Face |
|---|---|
| `board-rozha-one-*`, `board-yatra-one-*`, `board-baloo-2-*` | Board lettering under test. Two of the three go after Phase 2 |
| `shop-words` | Yatra One, only the words painted on the drawn shops |
| `anek-narrow` | Anek Latin, narrow cut, for the headline of version C |
