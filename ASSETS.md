# Assets

Every drawing, photo and screenshot for the redesign, with its source. IDs come from `docs/redesign-brief.md`.
Updated: 27 December 2026, Phase 1.

**Status**

- **Ready**: the file exists and may be used.
- **Owner**: only the owner can supply it.
- **To make**: drawn in code, or generated from the brief's prompt.

**Rule:** a generated or stock image appears only inside a preview marked "Example". It never stands in for a client, our office, our team, a customer or a finished project.

## Drawings, made in code

| ID | Drawing | Status | Notes |
|---|---|---|---|
| D1 | Signboard | To make | Three styles in Phase 2. The name is live text |
| D2 | Five shopfronts | To make | Restaurant, clinic, coaching, property, shop |
| D3 | Rolling shutter | To make | Must stretch to any width |
| D4 | Phone, laptop, tablet frames | To make | The current phone frame has a heavy black border and will not be reused |
| D5 | Market lane, morning and evening | To make | First to be cut if weight runs out |
| D6 | Rate board | To make | Rows depend on the price answer |
| D7 | Counter objects | To make | Register, slips on a spike, visiting card, calculator, keypad phone, parcel |
| D8 | Key ring | To make | Code, Domain, Accounts |
| D9 | Hexagon parts | To make | The three logo shapes are ready in `src/content/mark.ts`. Folding is new. The logo itself is not redrawn |
| D10 | Icon set, 25 icons | To make | Only the WhatsApp glyph exists |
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

An image generator is connected (Canva), so these can be made from the brief's prompts in Phase 3. Each one is checked before use.

| ID | File | Status |
|---|---|---|
| G1 | `restaurant-thali.avif` | To make |
| G2 | `restaurant-dish-1` to `-3` | To make |
| G3 | `clinic-reception.avif` | To make |
| G4 | `coaching-room.avif` | To make |
| G5 | `flat-living-room.avif` | To make |
| G6 | `shop-shelf.avif` | To make |
| G7 | `product-1` to `-3` | To make |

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
