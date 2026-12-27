# Design

The visual rules for the redesign. The owner's words are in `docs/redesign-brief.md`; this file holds what we decided from them.
Updated: 27 December 2026, Phase 2. The hero version is not chosen yet: see "Three hero versions".

## Idea

The visitor types his shop's name, and the board on screen becomes his website. Every object on the page is one a shop owner already knows. The hero is the one memorable thing; each later section has one object and quiet space around it.

The board is copied, not moved: his board stays on the shop, and a copy of it folds into the phone. The finished picture shows both, the board he has and the one he can have.

## Colour

| Name | Value | Use |
|---|---|---|
| Ink | `#0B1B2A` | Text, dark surfaces, evening |
| White | `#FFFFFF` | Main ground, about 60% of a page |
| Peacock teal | `#00707B` | Paint on boards, one or two full sections |
| Marigold | `#FFB31A` | Main button, paint on boards. Ink text only, never white |
| Mist | `#DBE6E2` | Quiet surfaces, chips, shutter slats |
| Signal red | `#C8321F` | Lettering shade, painted borders, the "Example" flag |

Drawings use two tones of each colour. The full list is `paint` in `src/components/market/ink.tsx`. Each trade has one accent, in `tradeInfo` in `src/content/market.ts`: brick for restaurants, teal for clinics, board green for coaching, sand for property, marigold for shops.

## Type

| Role | Face | Setting |
|---|---|---|
| Headlines | Anek Latin 700 | Width depends on the hero version, 41 to 146 px, line height 0.86 to 1.02, tracking about -0.02em |
| Body | Anek Latin 400 to 600 | 17 to 20 px, line height 1.45 |
| Labels and controls | Anek Latin 600 | 16 px or more, sentence case |
| Hindi text | Anek Devanagari, the same family | Comes with `/hi` in Phase 5. Line height 1.6 or more, so vowel marks are never clipped |
| Board lettering | One of the three below | Painted objects only, never in text or fields |

Board fonts, tried with real shop names in both scripts:

| Face | In Hindi | In English | Used in |
|---|---|---|---|
| Rozha One | Thick and thin strokes, closest to a sign-painter's poster hand | Elegant; thin strokes get busy with a shade below about 30 px | A |
| Yatra One | Real brush character | Lively, a little quirky | B |
| Baloo 2, weight 800 | Heavy and very clear at small sizes | Friendly, sturdy | C |

The Hindi half of a board font (69 to 111 KB) loads only when someone types Hindi.

## Shape and drawing

- Angles come from the logo: cuts and shadows at 60 degrees. Two corner radii: 4 px for controls and pictures, and the phone's own corner.
- Straight front view. The folding board is the only thing with perspective.
- Two flat tones per object and one hard shadow to the lower right. No outlines, no gradients (evening light is the exception), no faces.
- One or two details from an Indian market in each scene, and only where they belong: lemon and chillies at the door, a cart, a washing line, pigeons on the wire.
- A painted board has an ink edge, a painted border, four corner flowers, and a name with a solid shade. The name always fills the board: one line, or two when that makes the letters at least 12% bigger.

## Layout

12 columns on desktop, 4 on a phone, page width 1240 px, margins 20 px on a phone. No two neighbouring sections share a composition. Scenes may run off the page edge; text never does.

## Motion

| ID | What | How |
|---|---|---|
| M1 | A letter is painted | The new part wipes on left to right in 140 ms, its shade 60 ms later. A new letter replaces the stroke still running, so typing never queues |
| M2 | Board becomes website | 1150 ms in the four steps of the brief. Runs once for a visitor's own name, after 900 ms without typing or when he picks a trade. After that only the last step |
| M3 | Website, App, CRM | The marker slides in 320 ms; name and frame stay still |

- Things that arrive use `cubic-bezier(0.22, 1, 0.36, 1)`; things that move use `cubic-bezier(0.65, 0, 0.35, 1)`.
- Only `transform` and `opacity` move. `clip-path` is for M1 and M6.
- The example plays once after loading, on wide screens only. On a phone it is finished from the start, so the photo is not held back. Any touch or key ends whatever is playing.
- With reduced motion nothing folds or wipes, and every finished state is shown.

How M2 is built (`src/components/market/fold.ts`): flat colour rectangles are stretched with transforms from the board to the phone, the lower half turns down from the crease, and the name travels on its own so it stays readable. No library.

## Rules for the previews

- Real layouts with real photos. No grey bars and no blank boxes.
- The word "Example" stays visible, because people, prices and times in them are made up.
- Never: ratings, reviews, results, cures, "No. 1", brand names, or a red cross on white.
- Places for legal numbers (FSSAI, medical registration, RERA) say "number here".
- The CRM for clinics never shows a medical detail.

## Privacy

The typed name stays in the browser. It is not stored, not in our addresses, and not in any request except the WhatsApp message the visitor sends himself, through `WhatsAppDraft`.

## Three hero versions

Private routes, not linked and hidden from search: `/lab/hero/a`, `/lab/hero/b`, `/lab/hero/c`. All share one engine, `HeroLab.tsx`.

| | A. Corner shop | B. The board is the roof | C. Poster and lane |
|---|---|---|---|
| Composition | Words left, one large shop right, running off the edge | The visitor's board runs across the whole page; everything stands under it | Headline across the page, a dark strip of controls, then a full market lane |
| Board | White, red letters, teal shade | Teal, white letters, red shade, marigold border | Marigold, ink letters, red shade |
| Headline at 1440 x 900 | 85 px, three lines | 66 px, three lines | 119 px, two lines, narrow cut |
| Headline at 390 | 41 px | 36 px | 55 px |
| Strongest point | Calm, closest to the layout in the brief | The biggest name. On a phone the board stays on top while typing | Every control in one row, visible even at 1280 x 720 |
| Weakest point | The least surprising of the three | Tight on a small laptop: the cookie notice covers the name field until it is answered | The visitor's shop is smaller on desktop |

**Recommended: C, with B's board that stays at the top of the phone while typing.**

### Scores for C

| Part | Score | Why |
|---|---|---|
| Idea | 9 | His own name on a board in a real market. Nobody else's hero |
| Typography | 9 | 119 px and 55 px headlines that hold two and three lines; board lettering is clearly a different voice |
| Composition | 9 | Three clear bands, and the phone breaks out of the lane |
| Drawing | 8 | One hand throughout. The neighbours still need more variety |
| Image craft | 8 | Photos are sharp and believable. The clinic photo is the plainest |
| Motion | 8 | The fold reads clearly in rough form. Shading on the falling half comes in Phase 3 |
| Phone experience | 8 | Headline, field and board fit the first screen. The fold is partly below it |
| Speed | 9 | Headline after 1.0 s on a slow 4G profile, 425 KB in all |
| Clarity of offer | 8 | The line and the Website, App, CRM switch explain it. Price is still open |

### Measured, production build, 390 x 844, 1.6 Mbps, processor slowed four times

| | A | B | C | Limit |
|---|---|---|---|---|
| Main content visible (LCP) | 0.9 s | 1.1 s | 1.0 s | 2.5 s |
| Layout shift | 0.02 | 0.01 | 0.02 | 0.1 |
| First load | 406 KB | 400 KB | 425 KB | 1.2 MB |
| JavaScript | 182 KB | 182 KB | 182 KB | 180 KB |

JavaScript is 2 KB over the limit. The app and CRM screens will load only when asked for in Phase 4, which brings it under.

## Later

- The हिन्दी / English switch in the header comes with `/hi` in Phase 5.
- `/lab` is removed before the redesign goes live.
