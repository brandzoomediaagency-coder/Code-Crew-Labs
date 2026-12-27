# Design

The visual rules for the redesign. The owner's words are in `docs/redesign-brief.md`; this file holds what we decided from them.
Updated: 27 December 2026, Phase 3. The owner chose hero version C, with the board of version B that stays at the top of a phone. All parts are on the private page `/lab/kit`.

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
| Headlines | Anek Latin 700 | The hero uses the narrow cut, 55 px on a phone and 119 px at 1440. Other headings use the normal width, 27 to 64 px |
| Body | Anek Latin 400 to 600 | 17 to 20 px, line height 1.45 |
| Labels and controls | Anek Latin 600 | 16 px or more, sentence case |
| Hindi text | Anek Devanagari, the same family | Comes with `/hi` in Phase 5. Line height 1.6 or more, so vowel marks are never clipped |
| Board lettering | Baloo 2, weight 800 | Painted objects only, never in text or fields |

Rozha One and Yatra One were tried with real shop names and dropped. Baloo 2 is the clearest at small sizes in both scripts. Its Hindi half loads only when someone types Hindi. Yatra One remains for the few fixed Hindi words painted on the drawn shops (39 KB, to be made smaller in Phase 6).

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
| M4 | Shutter opens | The door moves up behind the board in 480 ms, or as far as the page is scrolled |
| M7 | Logo parts lock | Three folded parts slide in and lie flat, 900 ms. Used once, never as a loop |
| M8 | Evening | Night and tube light fade in over the lane. Opacity only |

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

## The hero

One component, `MarketHero.tsx`, on the private page `/lab/hero`.

- **Wide screens:** headline across the page, a dark strip with every control in one row, then the market lane. The visitor's board hangs on the middle shop and folds into the phone beside it.
- **Phones:** the visitor's board is the roof of the page and stays at the top while he types. The field comes straight after the headline. When he scrolls on, a second copy waits in the shop doorway and folds into the phone in front of him.
- The board keeps the marigold paint of version C in both places, so it is one object.

Versions A and B were removed after the choice. They are in the git history, commit `ab8968a`.

## Parts

| Part | File in `src/components/market/` | Rule |
|---|---|---|
| E1 header, slim after the hero | `SiteHead.tsx` | On a phone it hides behind the board until the hero has passed |
| E2 phone bar | `ActionBar.tsx` | Appears after the hero, never over the cookie notice |
| E3 to E7 field, chips, button, switch, bubble | `controls.tsx`, `market.css` | At least 44 px high. Every state is on the kit page |
| E8 work card | `WorkCard.tsx` | A shop with a shutter. Open without a script. "Example" on our own demos; a real client gets a real capture |
| E9 product stage | `ProductStage.tsx` | The old object on the counter, the screen it becomes beside it. On a phone the old object lies on the shelf below |
| E10 rate board | `RateBoard.tsx` | Lists what decides the cost. No price until the owner gives one |
| E11 steps, E13 questions | `StepList.tsx`, `FaqRow.tsx` | Lines and space, no cards |
| E12 founder card | `FounderCard.tsx` | Shows marked spaces until the owner sends a name, a line and a photo. Not to be published like that |
| E14 message builder | `MessageBuilder.tsx` | Three choices write one WhatsApp message |
| E15 footer | `EveningFooter.tsx` | The same lane at night. One lit board: "Your shop here" |
| E16 form, E17 cookie notice | `EnquiryForm.tsx`, `Analytics.tsx` | Same behaviour as today, new clothes. Both cookie buttons look the same |
| E18 page not found | `ClosedShop.tsx` | A closed shop with a paper notice |
| E19 share picture | `src/app/share/[name]/route.tsx` | The page's headline on the board |

The controls inside the example screens (veg only, class, bag, book a table) are plain form controls and CSS. They work without a script.

## Scores after Phase 3

| Part | Score | Why |
|---|---|---|
| Idea | 9 | One lane from the first screen to the footer, and every object is one a shop owner knows |
| Typography | 9 | Three clear voices: narrow headline, calm text, painted board |
| Composition | 8 | Each part has its own shape. How they follow each other is Phase 4's work |
| Drawing | 8 | One hand in all scenes and objects. The calculator and the keypad phone are the simplest |
| Image craft | 8 | Real photos in every screen, sharp and small. The clinic photo is still the plainest |
| Motion | 8 | Fold, shutter and evening light read clearly. Not yet tried on a real, slow phone |
| Phone experience | 9 | The board stays in sight while typing, and the fold now happens in view |
| Speed | 9 | Headline after 1.2 s on a slow 4G profile, 454 KB in all |
| Clarity of offer | 8 | Four objects, four products. Price and proof still wait for the owner |

### Measured, `/lab/hero`, production build, 390 x 844, 1.6 Mbps, processor slowed four times

| | Now | Limit |
|---|---|---|
| Main content visible (LCP) | 1.2 s | 2.5 s |
| Layout shift | 0.01 | 0.1 |
| First load | 454 KB | 1.2 MB |
| JavaScript | 180 KB | 180 KB |
| Page with all its drawings | 49 KB | 120 KB for drawings |
| Largest preview picture | 40 KB | 40 KB |

JavaScript is exactly at the limit. Phase 4 must not add a library to the first load.

## Later

- The हिन्दी / English switch in the header comes with `/hi` in Phase 5.
- `/lab` is removed before the redesign goes live.
