# Design

The visual rules for the redesign. The owner's words are in `docs/redesign-brief.md`; this file holds what we decided from them.
Updated: 27 December 2026, after Phase 6. The owner asked for a clearer message: the first screen now says what we build and how it helps, and the header has a Services menu. The look is the same.

## Idea

A visitor must know within one screen what we build and how it helps him. The words say it, and the lane shows it: one shop, and beside it that shop's app and website. Further down he types his own shop's name, and his board becomes an app. Every object on the page is one a shop owner already knows. Each section has one object and quiet space around it.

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
| Hindi text | Anek Devanagari, the same family | Line height 1.75 for text, 1.3 and more for headings, in `src/styles/hindi.css`, so vowel marks are never clipped |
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
| M4 | Shutter opens | When the shutter first reaches the middle of the screen, or when a shut one is tapped. One pull of 480 ms that goes a little too high and settles. In the row, one after the other, 140 ms apart |
| M5 | Counter to screen | GSAP, tied to the scroll bar on wide screens: the old thing slides under the phone, its content comes up as rows, and it runs backwards too. On a phone the same happens once when a card is swiped into view, with CSS |
| M6 | Rate board | 200 ms. A stroke of paint is drawn under the row and one line opens. Pointer, tap or keyboard |
| M7 | Logo parts lock | GSAP, tied to the scroll bar: one part for every two steps. The last one pushes the other two a little, then all three lie still |
| M8 | Evening | Once, when the lane is in view: the sky darkens in 300 ms, then the light on the board comes up in two steps, 700 ms in all. Opacity only, no flashing |

GSAP and ScrollTrigger (`src/lib/scroll-motion.ts`) load only after the visitor has begun to scroll and one of the two scenes is about half a screen away. Everything is sent to the browser in its finished state, so nothing is lost without a script.

- Things that arrive use `cubic-bezier(0.22, 1, 0.36, 1)`; things that move use `cubic-bezier(0.65, 0, 0.35, 1)`.
- Only `transform` and `opacity` move. `clip-path` is for M1 and M6.
- The example plays once when the name scene comes into view, on wide screens only. On a phone it is finished from the start. Any touch or key ends whatever is playing. The first screen does not move.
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

`src/components/home/Hero.tsx`, no script. One headline, two sentences, one button, one link.

- The headline says what we build. The sentences say what changes for the customer, for the team, and what we do.
- Under them a dark strip with the six services, each a link to its page. The order is the owner's: app, website, web app, dashboard, CRM, workflow automation. It is the same in the menu, on the counter, in the footer and in the message builder, and comes from `mainServices` in `src/content/services.ts`.
- Then the lane with one shop, and that shop's website and app in front of it, marked "Example".

## The name scene

`src/components/home/TryIt.tsx`, after the services.

- **Wide screens:** the words, the field and the board on the left, the phone on the right. The example folds once when the scene comes into view.
- **Phones:** his board is the roof of the scene and stays under the header while he types. When he scrolls on, it folds into the phone in front of him.
- App comes first, then website and CRM.
- The board keeps the marigold paint of version C in both places, so it is one object.

Versions A and B were removed after the choice. They are in the git history, commit `ab8968a`.

## The homepage

`src/app/(en)/page.tsx`, `src/components/home/Home.tsx`, `src/components/home/`, `src/styles/home.css`. Ten scenes, one day. The ground moves from cool (`#e3edf1`) through white and a trace of warm (`#fffdf8`, `#fdf8ee`, `#fbf1df`) to ink.

| Scene | Composition | The one object |
|---|---|---|
| 1 What we build | Headline across, the six services in a strip, lane | One shop with its app and website |
| 2 Counter | Six services pass on the left, one phone stands still on the right, a counter from edge to edge | The old thing that becomes a screen |
| 3 Name | Field and board on the left, a phone on the right, pale ground | The visitor's board |
| 4 Shutters | Three shops of different width and height on one pavement | Shutters |
| 5 Rate board | Board on the left, over the edge of the only teal ground; text on the right | Rate board |
| 6 Own apps | A small phone on the left, a large editor that leaves the page on the right | Real screens |
| 7 Steps | The logo stands still on the left, the list passes | Three folded parts |
| 8 Keys | Text on the left, portrait on the right | Key ring |
| 9 Questions | Two columns of lines | None |
| 10 Evening | Words, then the dark lane across the page | The lit board |

- The phone has its own forms: scenes 2 and 4 are swiped with the next one in sight, the logo of scene 7 stays in a thin strip under the header.
- `src/components/market/visitor.ts` carries the typed name from the name scene to the last. It lives in memory only.
- The phone bar comes after the first scene and goes away while one of our own WhatsApp buttons is in view. After the hero, `data-cta` sits on the button, not on the section.
- The tablet and laptop frames are on the service pages. One phone that stays in its place explains the change better than four different devices.

## Parts

| Part | File in `src/components/market/` | Rule |
|---|---|---|
| E1 header, slim after the hero | `SiteHead.tsx` | Services opens a panel with the six services, each with one line (native popover, works without a script). In the phone menu the six come first |
| E2 phone bar | `ActionBar.tsx` | Appears after the hero, never over the cookie notice |
| E3 to E7 field, chips, button, switch, bubble | `controls.tsx`, `market.css` | At least 44 px high. A name may have 28 letters, counted as a reader counts them, so a Hindi vowel mark is not a letter of its own |
| E8 work card | `WorkCard.tsx` | A shop with a shutter that opens once. Open without a script. "Example" on our own demos; a real client gets a real capture |
| E9 product stage | `../home/Counter.tsx`, `things.tsx` | The old object on the counter, the screen it becomes beside it. On a phone the old object lies on the shelf below |
| E10 rate board | `RateBoard.tsx` | Lists what decides the cost. The whole row can be tapped. No price until the owner gives one |
| E11 steps, E13 questions | `StepList.tsx`, `FaqRow.tsx` | Lines and space, no cards |
| E12 founder card | `FounderCard.tsx` | Until the owner sends a name, a line and a photo, the keys stand alone. A build with `SHOW_GAPS=1` marks the spaces that wait |
| E14 message builder | `MessageBuilder.tsx` | Three choices write one WhatsApp message |
| E15 footer | `EveningFooter.tsx` | The same lane at night. One lit board: "Your shop here" |
| E16 form, E17 cookie notice | `EnquiryForm.tsx`, `Analytics.tsx` | Same behaviour as today, new clothes. Both cookie buttons look the same |
| E18 page not found | `ClosedShop.tsx` | A closed shop with a paper notice |
| E19 share picture | `src/app/share/[name]/route.tsx` | The page's headline on the board |

The controls inside the example screens (veg only, class, bag, book a table) are plain form controls and CSS. They work without a script.

## Scores after Phase 4, the homepage

| Part | Score | Why |
|---|---|---|
| Idea | 9 | The day runs from the open lane to the visitor's own lit board, and it carries his name |
| Typography | 9 | One heading size for all scenes, the narrow cut only in the hero, painted letters only on painted things |
| Composition | 9 | No two neighbours share a form, and only one ground is teal |
| Drawing | 8 | One hand throughout. The keypad phone is still the simplest object |
| Image craft | 8 | Real photos and a sharper editor picture. Founder and BhaktiNagari are still marked spaces |
| Motion | 9 | Each movement explains something. The two scroll scenes also run backwards |
| Phone experience | 8 | Swiped cards, a thin strip for the logo, whole rows to tap. Still 12 screens long |
| Speed | 9 | Headline after 1.5 to 1.9 s on a slow 4G profile, no frame over 50 ms on a wide screen |
| Clarity of offer | 8 | Four products with what they replace, cost and time in one scene. Price and client proof still wait for the owner |

### Measured, homepage, production build, 390 x 844, 1.6 Mbps, processor slowed four times

| | Now | Limit |
|---|---|---|
| Main content visible (LCP) | 1.5 to 1.9 s | 2.5 s |
| Layout shift | 0.01 | 0.1 |
| First load | 554 KB | 1.2 MB |
| JavaScript | 177 KB | 180 KB |
| Page with all its drawings | 76 KB, of which the drawings are 14 KB | 120 KB for drawings |
| Length at 1440 x 900 | 8.99 screens with the footer (15.6 before) | 9 |

GSAP adds about 46 KB later, near the counter.

## The inner pages

Every page has the same header, crumbs, closing lane and phone bar (`src/app/(en)/(inner)/layout.tsx`, `src/components/inner/`). What differs is the opening and the one object behind it.

| Page | Opens on | The one object |
|---|---|---|
| Business websites | Visiting card on the counter, a clinic's site on a laptop beside it | The four pages of a small site, side by side |
| Online stores | Marigold ground, parcel and tablet | A shop bill that walks through one order |
| Android apps | Teal ground, keypad phone behind a large phone | Three phones, three reasons to open an app again |
| Web apps | Mist ground, receipt book, one fee list on a laptop and a phone | A table: what the owner, the staff and the customer each see |
| Dashboards | Ink ground, headline across, desk calculator and laptop | Four sources that flow into one phone |
| CRM | Red register, and the same list on a laptop | One pipeline in the words of three businesses |
| Workflow automation | Pale marigold ground, alarm clock, one visit in five steps | Five rules: when this happens, that follows |
| Restaurants | Its own shopfront, brick | A menu card that takes a table or an order |
| Clinics | Its own shopfront, teal | The week board beside the door. The switch below it belongs to the reception |
| Coaching | Its own shopfront, board green | A blackboard with the batch table |
| Property | Its own shopfront, sand | Three keys on hooks, each opens its own plan |
| Work | The lane, one shutter for each example | Shutters. Client sites come first once there is permission |
| BhaktiNagari | A day of the app's own wallpapers | A phone that waits for a real screen |
| ClipGenius AI | The real editor | A piece of text: cross out a sentence and the video gets shorter |
| About | Marigold ground, the founder card with marked spaces | Key ring |
| Contact | Teal ground, three ways side by side at one size | Smartphone, keypad phone and register, one for each way |
| Delhi pages | Questions to ask any company, with our answers | None |
| Page not found | Closed shop, "This shop has moved" | `src/app/global-not-found.tsx` |

## Hindi

`/hi` is the homepage in Hindi: the same component (`src/components/home/Home.tsx`) with the words of `src/content/hindi.ts`. English words are in `src/content/words.ts` and `spoken.ts`. A word missing in one language is a type error.

- Written the way a Delhi shopkeeper speaks: दुकान, दाम, मैसेज, फ़ोन, कोटेशन. English words he uses himself stay.
- The switch is in the header on every width, on the two homepages only, because only they exist in both languages.
- Boards paint Hindi a little smaller, and a name with letters that hang low (ड्डू, ट्टू) is centred by its painted height, so it stays inside the border (`Painted.tsx`, and `save-board.ts` for the saved picture).
- The English pages do not carry the Hindi words. They load Hindi letters only when a visitor types them.

## Scores after Phase 5, the inner pages and Hindi

| Part | Score | Why |
|---|---|---|
| Idea | 9 | Each page starts from the thing its owner already has: a visiting card, a menu, a blackboard, a bunch of keys |
| Typography | 9 | One system in both scripts. Hindi has its own line height and no mark is cut |
| Composition | 9 | Every opening has its own ground and its own placing. Only the crumbs and the closing are shared |
| Drawing | 8 | One hand. The keypad phone is still the simplest object |
| Image craft | 8 | Real screens of ClipGenius AI, wallpapers of BhaktiNagari. Founder and BhaktiNagari screens are still marked spaces |
| Motion | 8 | Things move only when the visitor taps, except the old thing that turns into a screen once |
| Phone experience | 8 | 7 to 9 screens for a service, swiped rows, works from 320 px. Not yet tried on a real phone |
| Speed | 9 | Headline after 1.0 to 1.7 s, the work page 2.1 s because its first photo is large |
| Clarity of offer | 8 | Each page says what you get, what decides the cost and when you do not need it. Price and client proof still wait |

### Measured, production build, 390 x 844, 1.6 Mbps, processor slowed four times

| | `/` | `/hi` | A service | A trade | `/work` | Limit |
|---|---|---|---|---|---|---|
| Main content visible (LCP) | 1.4 s | 1.6 s | 1.0 s | 1.0 s | 2.1 s | 2.5 s |
| Layout shift | 0.01 | 0.01 | 0.02 | 0.00 | 0.00 | 0.1 |
| Loaded in the first seconds | 561 KB | 711 KB | 444 KB | 493 KB | 535 KB | 1.2 MB |
| JavaScript of the page itself | 165 KB | 165 KB | 158 KB | 169 KB | 159 KB | 180 KB |

11 to 33 KB more JavaScript follows later, for the pages a visitor may open next.

## Phase 6, the finished site

| Part | Score | Why |
|---|---|---|
| Idea | 9 | The visitor's own board becomes his website, and every page keeps to that street |
| Typography | 9 | One system in two scripts. A name of 28 letters fills the board on one line or two, and hanging Hindi letters stay inside the border |
| Composition | 9 | No two neighbouring sections share a layout, and with the missing details left out no hole remains |
| Drawing | 8 | One hand, one light. The keypad phone is still the simplest object |
| Image craft | 8 | Real screens of ClipGenius AI, real wallpapers of BhaktiNagari. A founder photo and client sites would lift it |
| Motion | 8 | One scene at a time, finished pictures for reduced motion |
| Phone experience | 8 | Works from 320 px, 44 px targets, nothing hides behind the bar. Not yet tried on a real phone |
| Speed | 9 | Every page scores 97 to 100 on a phone |
| Clarity of offer | 8 | The name is on a website within 7 seconds. Price and client proof still wait for the owner |

### Measured on the final build, 27 December 2026

Slow phone: 390 x 844, 1.6 Mbps, processor slowed four times. The LCP and the weight of the slowest other page are from Lighthouse, which slows a phone in much the same way.

| | Homepage | Hindi homepage | The slowest other page | Limit |
|---|---|---|---|---|
| Main content visible (LCP) | 1.4 s | 1.9 s | 1.7 s | 2.5 s |
| Slowest answer to a tap or a key (INP) | 160 ms | same code | 88 ms | 200 ms |
| Layout shift (CLS) | 0.01 | 0.01 | 0.02 | 0.1 |
| Loaded in the first seconds | 528 KB | 680 KB | 623 KB | 1.2 MB |
| JavaScript of the page itself | 165 KB | 165 KB | 169 KB | 180 KB |
| All drawings on the page, compressed | 14 KB | 14 KB | not measured | 120 KB |

INP was measured by a script that types, taps the choices and opens the questions on four pages. It is not data from real visitors.

Lighthouse, 21 pages: phone 97 to 100 for speed, desktop 100. The homepage gave 99 three times in a row on the last build, and 96 once while a second test ran beside it. Accessibility, best practices and SEO are 100 on every page, except SEO on `/contact/sent`, which search engines are told to leave out on purpose.

A name typed at 300 ms a letter, after 1.5 s of reading: on the board after 4.9 s, on the website in the phone after 6.5 s. On `/hi` 5.7 s and 7.2 s.

### After the clearer message, measured the same way

| | Homepage | Hindi homepage | The three new pages | Limit |
|---|---|---|---|---|
| Lighthouse speed, phone | 97 to 99, three runs | 98 | 100 | |
| Lighthouse speed, desktop | 100 | 100 | 100 | |
| Main content visible (LCP) | 1.4 s | 1.5 s | 1.1 s | 2.5 s |
| Slowest answer to a tap or a key (INP) | 152 ms | same code | not measured | 200 ms |
| Layout shift (CLS) | 0.001 | 0.002 | 0 | 0.1 |
| Loaded in the first seconds | 572 KB | 723 KB | 393 KB | 1.2 MB |
| JavaScript of the page itself | 166 KB | 166 KB | not measured | 180 KB |

A single run gives 94 when something else keeps the computer busy. The Hindi headline and its text keep their space from the first picture on, so nothing moves when the letters arrive.

## Details that wait for the owner

`src/lib/gaps.ts`. A normal build, and so the live site, leaves an unknown detail out: no founder photo or name, no reply time, and a wallpaper of the app on the BhaktiNagari phones. `SHOW_GAPS=1 npm run build` shows a marked space for each, for the owner only.
