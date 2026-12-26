<!-- The owner's brief for the redesign, 26 December 2026, word for word. Do not edit. Answers to section 1 go in docs/redesign-notes.md. -->

# Redesign codecrewlabs.online

You are the design director, illustrator, motion designer and lead front-end engineer on this project. Redesign the existing Next.js site in this repo so that a shop owner who opens it on a phone thinks: "I want one like this, and these people can build it."

This site is the company's main proof of skill. Code Crew Labs sells websites and apps, so the site has to demonstrate the work, not describe it.

**How to use this file.** Sections 1 to 5 set the direction. Sections 6 to 11 are the full kit: every scene, element, drawing, image and movement, each with an ID such as `D3` or `M2`. Section 15 is the order of work. Stop at each gate and wait for my yes.

---

## 1. Facts from the owner

Fill these before starting. If a line is still blank, ask me once, then build with a clearly marked placeholder. Never invent a client, quote, number, rating, award or price.

- Client sites I have permission to show (name, link, what changed for them): `[ ]`
- Show a starting price on the site? One-page business website: `[ ₹____ / do not show ]`
- What that price includes, and what costs extra: `[ ]`
- Typical delivery time for a one-page site: `[ ]`
- Founder name, one line about him, and a real photo: `[ ]`
- Usual WhatsApp reply time: `[ ]`
- Real screenshots of BhaktiNagari and ClipGenius AI: `[ folder path ]`

Already true, and safe to use:

- Code Crew Labs, New Delhi. Started 1 August 2025. Udyam: UDYAM-DL-08-0104421.
- Builds business websites, online stores, Android apps (Kotlin), web apps and CRMs, plus support and hosting.
- The client owns the code, the domain and the accounts. Scope and cost are agreed in writing first.
- Own products, both in development: BhaktiNagari (Android prayer app, Hindi and English) and ClipGenius AI (desktop video tool).
- WhatsApp and phone: +91 99105 50679. Email: support@codecrewlabs.online.

**Who visits:** owners of restaurants, clinics, coaching centres, property offices and shops in India. Most are on a mid-range Android phone and mobile data. Many are more comfortable in Hindi. They are comparing us with a cousin who "does websites" and with bigger agencies.

**The site's one job:** get them to send a WhatsApp message.

---

## 2. What is wrong with the current site

I reviewed the live site. Check each point yourself in a browser before you change anything.

1. **The hero shows our logo, not our work.** A large 3D hexagon with a temple photo inside says nothing about websites to a clinic owner.
2. **The visitor's needs come too late.** After the hero, the page spends about three screens on our own prayer app and video tool. Services start around the fifth screen on desktop.
3. **The best thing on the site is hidden.** `/websites-for/restaurants` has a working phone demo: tap the menu, pick a table, and see the WhatsApp message. The homepage has nothing that good.
4. **No client proof.** `/work` shows two unfinished products of our own. There are no client sites, no price and no person's name or face.
5. **One composition, repeated.** The five services are a zigzag: heading, one line, three ticks and a button on one side, a floating mockup on the other, a flat colour behind. Each fills a whole screen with the same block and only swaps sides.
6. **Demos look like wireframes.** Grey bars, blank cards, simple clip-art products and "Your business" look unfinished.
7. **Weak image craft.** The temple photo is soft at full width. The blurred window-shadow background repeats on inner pages, and at around 1024px wide its edge is visible in the hero.
8. **Too long.** The homepage runs to roughly 15 desktop screens.
9. **Cost and time get no real answer.** The FAQ says "it depends" for both.
10. **Possible bug.** In the three-tap message builder, the preview showed the chosen options, but the WhatsApp link still carried the general message. Test it, and fix it if it is real.

**Keep:** the hexagon logo, teal and marigold, the plain honest copy voice, the hexagon that assembles through the process steps, the three-tap message builder, the trade pages, and all current URLs.

---

## 3. The big idea: one day in the market

Every shop in India has a board outside with its name on it. That board is the first thing the owner paid for and the thing he is proudest of. We make the online one.

**The visitor types his shop's name, and the board on screen becomes his website.**

The rest of the homepage stays in the same market lane and moves through one working day. Everything on the page is an object a shop owner already knows:

| Time of day | Object | What it explains |
|---|---|---|
| Morning | The signboard | Your website |
| Shop opens | The rolling shutter | Work and examples |
| Busy hours | The register and paper slips | What we replace: stores, apps, CRMs |
| Midday | The painted rate board | Price and what is included |
| Afternoon | Three hexagon parts locking together | How the project goes |
| Closing time | A bunch of keys | You own the code and the domain |
| Evening | The signboard, now lit | Send the message |

The light on the page shifts very slightly from cool morning to warm evening. The hero is the one memorable thing. Each later section has one object only, and everything around it stays quiet.

### Hero specification

- **H1:** "Your shop has a signboard. Now put one online."
- **Line under it:** "We build websites, online stores, Android apps and CRMs. Type your name and see yours."
- **Input:** one text field, label "Your shop or business name", up to 28 characters. It must handle Hindi and English equally well.
- **Trade picker:** Restaurant, Clinic, Coaching centre, Property office, Shop. Changing the trade also changes the shopfront under the board (`D2`).
- **Stage:** the signboard (`D1`) carries the name as it is typed. When the visitor picks a trade or pauses, the board folds down into a phone showing a finished website for that trade under his name (`M2`).
- **View switch:** Website, App, CRM. The same name carries across all three, so one control explains the whole business.
- **Main button:** "Send this to us on WhatsApp". The message is prefilled: "Hello, I made a preview for {name} ({trade}) on your website. I want to talk about building it."
- **Second button:** "Save my board". It makes an image of the board on the device, with a small "Preview by Code Crew Labs" mark, and opens the phone's share sheet.
- **Before anyone types:** show one finished example, labelled "Example". It may play once. It stops the moment the visitor touches anything.
- **On a phone:** the H1, the input and the top of the board are all visible on a 390 x 844 screen without scrolling. The keyboard must not cover the board while typing, and the cookie notice must not cover the input.
- **Without JavaScript:** the finished example is server-rendered and the WhatsApp link still works.
- **Privacy:** the name stays in the browser. Never send it to analytics or put it in our own URLs.

---

## 4. References

Open each one in a browser at 1440px and 390px before designing. Write down what you observed. Take the principle and never copy layout, art, text, code or brand elements.

| Site | Study this | Leave this |
|---|---|---|
| [Build in Amsterdam](https://www.buildinamsterdam.com/) | A split first screen: a huge plain claim on one side, moving work on the other. Every project is a named client with a one-line result | The fashion-luxury tone |
| [basement.studio](https://basement.studio/) | Type size and confidence. Client proof appears directly under the headline | Black background, developer in-jokes |
| [Terminal Industries](https://terminal-industries.com/) | A calculator that answers with the visitor's own numbers, and three entry points by size of need | The loading screen, heavy video |
| [MindMarket](https://mindmarket.com/) | Personality and animation at very low page weight (about 1.4 MB) | The loader before content |
| [Hello Monday](https://www.hellomonday.com/) | Small human touches, like a counter to Monday | The sparse first screen |
| [Lando Norris](https://landonorris.com/) | One idea carried through the entire site | WebGL weight |

For section-level patterns, look at [Land-book](https://land-book.com/), [Awwwards](https://www.awwwards.com/websites/) and [Mobbin](https://mobbin.com/).

**Real-world references matter more than websites here.** Before drawing, study photos of hand-painted Indian shop signs, rolling shutters, sweet-shop rate lists and red cloth account registers. Note the lettering, borders, proportions and wear. Draw from what you learn, and do not trace any photo.

**A warning about award sites:** they are often heavy and hard to use. Our customers are on mobile data. Match their craft, not their weight.

---

## 5. Visual system

Read the current tokens in the repo first. Extend them, and write the result to `DESIGN.md`.

**Colour.** Keep the hues and change the proportions. Today, flat teal and marigold fill whole screens. Use them as paint, not as wallpaper.

| Role | Value | Use |
|---|---|---|
| Ink | `#0B1B2A` | Text, dark surfaces, evening scene |
| White | `#FFFFFF` | Main ground, about 60% of the page |
| Peacock teal | `#00707B` | The board, and one or two full sections |
| Marigold | `#FFB31A` | The main button, and paint on the board. Always with ink text, never white |
| Mist | cool pale grey-green, your choice | Quiet surfaces, shutter slats in shade |
| Signal red | a sign-painter's red, your choice | Lettering shadow and painted border only |

**Type**

- Keep the current wide display face and its text companion if they support Devanagari. Otherwise choose one family that does.
- Use a much stronger scale: desktop H1 around 88 to 120px, body 17 to 19px.
- Set Hindi with its own line height, because it needs more room than Latin.
- **Board lettering only:** test [Yatra One](https://fonts.google.com/specimen/Yatra+One), [Rozha One](https://fonts.google.com/specimen/Rozha+One) and [Baloo 2](https://fonts.google.com/specimen/Baloo+2) with real Hindi and English shop names. Choose one. Never use it outside a painted object.

**Layout.** 12 columns on desktop and 4 on a phone. No two neighbouring sections may share the same composition. Use overlap, full-bleed scenes and changes of scale. Every empty area must be intentional.

**Shape.** Take angles from the hexagon logo: 60-degree cuts and folded planes. Use two corner radii at most.

---

## 6. Homepage, scene by scene

Target: 9 desktop screens or fewer. IDs refer to the kits in sections 8 to 11.

### Scene 1. The signboard (hero)
- **Content:** as specified in section 3.
- **Composition:** headline and controls on the left five columns, shopfront and board on the right seven, bleeding off the edge. On a phone: headline, input, board, then trade chips.
- **Elements:** E1, E3, E4, E5, E6, E7. **Graphics:** D1, D2, D4. **Images:** the chosen trade's set only. **Motion:** M1, M2, M3.

### Scene 2. The shutters open (work)
- **Content:** two or three real client sites, each with the business name, what it needed, and a live link. If I gave none, use the trade demos, labelled "Examples we built to show you".
- **Composition:** a row of shopfronts seen straight on, with different widths and heights. Each shutter rolls up to show the site inside. On a phone, one large shop with the next one peeking in.
- **Elements:** E8. **Graphics:** D3, D5. **Images:** P4, and P3 beside its own project. **Motion:** M4.

### Scene 3. From the register to the screen (what we build)
- **Content:** four products, each with one sentence, three facts and one link.

| Product | What sits on the counter today | What replaces it on screen |
|---|---|---|
| Business website | A visiting card and a phone number | Timings, services, WhatsApp in one tap |
| Online store | Product photos sent one by one in chat | Products, cart, order received |
| Android app | A customer who forgets to come back | A home screen icon, a reminder, a reorder |
| Web app or CRM | A red register and loose slips | Leads, follow-ups and stages in one list |

- **Composition:** a shop counter runs across the section. On desktop the device stays in place while the copy scrolls, and the paper object on the counter turns into the matching screen. On a phone, use swipeable cards with visible neighbours.
- **Elements:** E9. **Graphics:** D4, D7. **Motion:** M5.

### Scene 4. The rate board (price)
- **Content:** the starting price if I confirmed it, what is included, what costs extra, the delivery time, and the promise of a written scope. If the price is hidden, list what decides the cost.
- **Composition:** one large painted rate board, off-centre, with plain text beside it. The only full teal section.
- **Elements:** E10. **Graphics:** D6. **Motion:** M6.

### Scene 5. We build our own apps too
- **Content:** BhaktiNagari and ClipGenius AI, each with one line and a link. Say plainly that they are in development.
- **Composition:** compact, half a screen each at most, set side by side at different scales. Real app screens, no wallpapers used as filler.
- **Images:** P5, P6.

### Scene 6. How it goes
- **Content:** the existing six steps: Call, Written scope and quote, Design preview, Build, Launch, Support. Keep "From you" on each step.
- **Composition:** the three hexagon parts assemble beside the list, in about one and a half screens.
- **Elements:** E11. **Graphics:** D9. **Motion:** M7.

### Scene 7. The keys (who you are dealing with)
- **Content:** founder photo and name, New Delhi, Udyam number, and "You own the code, the domain and the accounts."
- **Composition:** a large real portrait on one side. The key ring sits over its lower edge.
- **Elements:** E12. **Graphics:** D8. **Images:** P1, P2.

### Scene 8. Questions
- **Content:** the current FAQ. Cost and time come first, with real figures from section 1 if I gave them.
- **Composition:** plain and quiet. No graphic here.
- **Elements:** E13.

### Scene 9. Evening (closing)
- **Content:** if a name was typed: "{name} is ready to go online." with the same WhatsApp button. If not, show the three-tap message builder.
- **Composition:** full-width ink background. The lane is dark and the visitor's board is the only lit thing.
- **Elements:** E5, E14, E15. **Graphics:** D1, D5. **Motion:** M8.

---

## 7. What goes inside the five previews

Each preview must look like a finished site we would be proud to sell. No grey bars, no lorem ipsum, no blank boxes. All people, prices and places in them are samples, so the word "Example" stays visible. Reuse and improve the logic in the existing `/websites-for/*` demos.

| Trade | Website | App | CRM |
|---|---|---|---|
| **Restaurant** | "Open now, until 11 pm". Six dishes with prices, veg and non-veg marks, a veg-only filter. Table for 2, 4 or 6. Directions and parking. A line for the FSSAI number | Order again, book a table, today's special | Table requests, party enquiries, regular customers |
| **Clinic** | Doctor and sitting hours, services, what to bring, ask for a visit. A line for the registration number | Token number, visit reminder, clinic timings | Visit requests: new, confirmed, visited. Never show medical details |
| **Coaching centre** | Batch table with class, subject, time and seats. Teachers. Book a demo class | Timetable, homework, fee reminder | Demo booked, visited, joined |
| **Property office** | 3 BHK, carpet area in sq ft, floor plan, locality, book a visit. A line for the RERA number | Saved flats, visit reminder, new listings | Buyer need, visit done, in discussion |
| **Shop** | Product shelf with prices, order on WhatsApp, delivery area, hours | Order again, offers, order status | New order, packed, delivered |

**Never show in a preview:** star ratings, reviews, exam results or toppers, cure or treatment claims, "No. 1" claims, or real brand names.

**Images per trade:** Restaurant G1 and G2, Clinic G3, Coaching centre G4, Property office G5 plus a drawn floor plan, Shop G6 and G7.

Each trade gets one accent that suits it, checked for contrast: brick red for food, teal for the clinic, chalkboard green for coaching, sandstone for property, marigold for the shop.

---

## 8. Element kit

Elements not named in a scene (E2 and E16 to E20) are used across the site. Build these as one consistent set and show them together on a private `/kit` page. Each needs default, hover, focus, pressed, disabled, loading and error states where they apply.

| ID | Element | Requirement |
|---|---|---|
| E1 | Header | Logo, four links, language switch, WhatsApp button. Shrinks after the hero |
| E2 | Phone action bar | WhatsApp and Call, fixed at the bottom after the hero. Hides while the keyboard is open |
| E3 | Name field | Large, with a visible label and a live character count near the limit. Accepts Devanagari |
| E4 | Trade chips | Icon plus word. One tap. Works with arrow keys |
| E5 | WhatsApp button | Marigold with ink text and the official WhatsApp glyph. Same wording everywhere |
| E6 | View switch | Website, App, CRM. The selected part slides like a painted tab |
| E7 | Message bubble | Shows the exact message that will be sent, before it is sent |
| E8 | Work card | Shopfront, shutter, real screenshot, business name, need, live link |
| E9 | Product stage | Device frame, counter object, facts list |
| E10 | Rate board | Item, what you get, price. Reads as a real table to screen readers |
| E11 | Step list | Number, name, what we do, what we need from you |
| E12 | Founder card | Photo, name, one line, direct WhatsApp link |
| E13 | FAQ row | Opens in place. Keeps its position on screen |
| E14 | Message builder | The existing three-tap builder. The link must match the preview exactly |
| E15 | Footer | Contact, services, trades, policies, Udyam number, over the evening lane |
| E16 | Contact form | Clear labels, errors that say how to fix the problem, a success state with the next step |
| E17 | Cookie notice | Small, two equal choices, never over a main control |
| E18 | 404 page | A closed shutter: "This shop has moved." with links to Home and WhatsApp |
| E19 | Share images | 1200 x 630 for the homepage, each service and each trade, built from D1 with the page name |
| E20 | Favicon and app icons | From the hexagon, tested at 16px |

---

## 9. Graphics kit (drawn in code)

Draw these in SVG and CSS. They must look like one illustrator made them.

**Drawing rules**

- Straight front view, like an architect's elevation. No isometric, no perspective except the folding board.
- Flat shapes, two tones per object, one hard shadow falling to the lower right at 60 degrees.
- No outlines around shapes, no gradients except the evening light, no faces.
- Every scene has one or two details that only someone from an Indian market would add: a hanging lemon and chillies, a parked scooter, a steel water jug, a bundle of overhead wires, a chai glass on the counter.
- Words on background shops are ordinary trade words such as "मिठाई" or "Stationery". Never a real brand.

| ID | Drawing | Must include |
|---|---|---|
| D1 | Signboard | Thick painted letters, drop shade, painted border, corner ornament, two mounting brackets, tube light above. The name is live text. Three board styles for Phase 2 |
| D2 | Five shopfronts | **Restaurant:** counter, stools, menu board. **Clinic:** bench, frosted door, timings plate. **Coaching:** blackboard, parked cycles. **Property:** building elevation, floor plan in the window. **Shop:** shelves, weighing scale |
| D3 | Rolling shutter | Slats, handle, lock, slight wear. Must work at any width |
| D4 | Device frames | Phone, laptop, tablet. Thin, neutral, no brand details |
| D5 | Market lane | A long row of shopfronts, morning and evening versions, as layers that can shift slightly |
| D6 | Rate board | Painted two-column list, hand-ruled lines, a wooden frame |
| D7 | Counter objects | Red cloth register, paper slips on a spike, visiting card, calculator, old keypad phone, packed parcel |
| D8 | Key ring | Three keys tagged Code, Domain, Accounts, on a hexagon ring |
| D9 | Hexagon parts | The three logo parts as folded planes that lock together |
| D10 | Icon set | 24px grid, 2px stroke, 60-degree corners. Menu, close, call, map pin, clock, calendar, rupee, cart, parcel, table, veg mark, non-veg mark, token, book, floor plan, key, domain, code, shield, message, share, language, arrow, tick |
| D11 | Painted patterns | Border strips and shutter slats as repeating tiles, used as dividers in two places at most |

**Clinic note:** never draw a red cross on white. It is a protected emblem. Use the bench, door and timings plate instead.

---

## 10. Image kit (photos and screenshots)

**The honesty rule.** A generated or stock image may appear only inside a preview marked "Example". It must never stand in for a client, our office, our team, a customer or a finished project.

### Real images I will supply

If one is missing, leave a marked space of the right size and tell me.

| ID | Image | How to shoot or capture it |
|---|---|---|
| P1 | Founder portrait | Beside a window, plain wall, looking at the camera, phone held upright at eye level, back camera. At least 2000px tall |
| P2 | At work | Hands on the laptop with a real project on screen, paper sketch beside it. Landscape |
| P3 | Client at his shop | The owner holding his phone with his own site open, his real board behind him. Written permission needed |
| P4 | Client sites | You capture these from the live links at 390 and 1440px, at double density, with no cookie notice showing |
| P5 | BhaktiNagari screens | Mala counter, panchang, darshan and diary, from a real device in Hindi and English |
| P6 | ClipGenius AI | The transcript editor on a laptop, plus one finished vertical clip of up to 6 seconds, muted, with a still first frame |

### Example images for the previews

Use an image generator if one is connected. If not, give me these prompts to run, and build with drawn versions until I add the files. For stock photos, check the licence on the photo's own page and record the source in `ASSETS.md`.

**Add this to every prompt:** *Realistic documentary photograph, natural window light from the left, 35mm lens, true-to-life colours, slight everyday imperfection, sharp focus. No people, no text, no logos, no watermark.*

| ID | File | Ratio | Prompt |
|---|---|---|---|
| G1 | `restaurant-thali.avif` | 4:3 | North Indian thali on a worn steel plate: dal makhani, paneer, jeera rice, two rotis, onion and lemon. Dark wooden table, seen from slightly above |
| G2 | `restaurant-dish-1` to `-3` | 1:1 | One dish per image in the same small steel bowl on the same table: dal makhani, butter chicken, mutton seekh on a small plate. Same camera height each time |
| G3 | `clinic-reception.avif` | 4:3 | Small, clean neighbourhood clinic in Delhi. Wooden reception desk, three steel chairs, a pale green wall, a potted plant, morning light through frosted glass |
| G4 | `coaching-room.avif` | 4:3 | Small coaching classroom in India. Green chalkboard with faint chalk dust, wooden benches in rows, ceiling fan, notebooks left on the front bench |
| G5 | `flat-living-room.avif` | 4:3 | Living room of a modest, newly painted 3 BHK flat in Delhi. Vitrified tile floor, balcony door open, plain sofa, evening sun on the wall |
| G6 | `shop-shelf.avif` | 4:3 | Shelf in a small Indian home goods shop: brass lamps, clay cups, folded cotton bags, steel boxes, neatly stacked but lived-in |
| G7 | `product-1` to `-3` | 1:1 | One product per image on a pale stone surface: a brass lamp, a pair of clay cups, a folded cotton bag. Same light and distance each time |

**Check every generated image** for warped objects, impossible reflections, stray letters and over-perfect surfaces. Reject anything that looks artificial.

**Delivery:** AVIF with a WebP fallback, `srcset` for each size, width and height always set, 40 KB or less per preview image. Load only the chosen trade. Write alt text that describes the real content. Nothing is ever shown larger than its true size.

---

## 11. Motion storyboard

**Feel:** the weight of real things. A board has mass, a shutter rattles to a stop, paint goes on in one stroke. Nothing floats, bounces or glows.

**Curves:** arriving `cubic-bezier(0.22, 1, 0.36, 1)`, moving `cubic-bezier(0.65, 0, 0.35, 1)`, small responses `ease-out`.

| ID | Movement | Starts when | What happens | Time |
|---|---|---|---|---|
| M1 | Paint the name | A letter is typed | The new letter wipes on from left to right like one brush stroke. The shade follows 60ms later. Fast typing skips ahead, never queues | 140ms each |
| M2 | Board becomes website | A trade is picked, or 900ms after typing stops | See the frames below | 1150ms |
| M3 | Change view | Website, App or CRM is tapped | The screen content changes. The name and the frame stay still, so the eye sees one business in three forms | 320ms |
| M4 | Shutter opens | The shop is tapped, or first reaches mid-screen | The slats roll up in one pull with a short stop at the top. The site is already sharp behind it | 480ms |
| M5 | Counter to screen | Scroll position (desktop), swipe (phone) | The paper object slides under the device and its content appears as rows on the screen. The visitor can scroll back through it | Tied to scroll |
| M6 | Rate board line | An item is pointed at or tapped | A painted underline is drawn below the row and its details open | 200ms |
| M7 | Hexagon locks | Scroll position | One part arrives for every two steps. The last one seats with a tiny shift of the other two | Tied to scroll |
| M8 | Evening lights | The closing scene is half visible, once | The sky layer darkens, then the board's light comes up in two smooth steps. No flashing | 700ms |

**M2, frame by frame**

1. **0 to 120ms:** the board drops 6px and settles, as if a bracket was loosened.
2. **120 to 520ms:** the lower half folds down along a crease. The painted name stays readable the whole time.
3. **520 to 820ms:** the folded shape narrows into the phone's proportions. The painted border becomes the phone frame.
4. **820 to 1150ms:** the name shrinks into the site header. Photo, timings and list settle in that order, 40ms apart.

Any tap jumps straight to the end. The second time, cut to frame 4 only.

**Small responses:** button press 120ms, chip select 160ms, FAQ open 200ms, message bubble update 180ms, menu open 220ms.

**Rules**

- Only one scene moves at a time. M2 is the showpiece. M4, M5, M7 and M8 each belong to one section.
- Animate `transform` and `opacity`. `clip-path` is allowed for M1 and M6 only.
- CSS first. Use GSAP with ScrollTrigger for M5 and M7 only, loaded when those sections are near.
- No fade-and-slide-up on every section, scroll hijacking, custom cursor, loading screen, parallax on text, or sound.
- With `prefers-reduced-motion`, show the finished states and lose no content.
- Test at 4x CPU slowdown. If a movement drops frames on a phone, simplify it there.

---

## 12. Inner pages and Hindi

- **`/services/*`:** each opens with its own counter object from D7 turning into a real screen, then what you get, examples, price notes and questions.
- **`/websites-for/*`:** each opens on its own shopfront from D2, in its own accent, with the working demo as the main thing. They must not look like one template with the words changed.
- **`/work`:** the lane from D5. Client sites first, own products after.
- **`/products/*`:** real screens, what works today, what is still being built.
- **`/about`:** the founder, the reason the company builds its own apps, the registration facts.
- **`/contact`:** WhatsApp, call and form with equal clarity, plus the real reply time.
- **Hindi:** a visible हिन्दी / English switch for the homepage, with proper `/hi` URLs and `hreflang`. Write it the way a Delhi shopkeeper speaks, not as a literal translation. Repaint the board and check every line for clipped vowel marks. Show me the Hindi copy before it ships.

---

## 13. Copy

- Plain words a shop owner uses. Sentence case. Short sentences.
- Say what happens: "Send this to us on WhatsApp", never "Get started" or "Learn more".
- Banned: digital solutions, transform, elevate, seamless, cutting-edge, next-level, empower, one-stop.
- The market idea lives in the pictures. Do not add shop puns to the text.
- Never promise a Google ranking or a sales result.

---

## 14. Quality bar

**Speed**, measured on a throttled mid-range phone profile:

- Homepage first load 1.2 MB or less, JavaScript 180 KB or less compressed
- LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less
- All SVG on the homepage 120 KB or less compressed, fonts subset, hero not dependent on a large image

**Access:** WCAG 2.2 AA contrast, full keyboard use, visible focus, 44px touch targets, real labels, and changes on the board announced politely to screen readers.

**Do not break:** current URLs, page titles, sitemap, structured data, cookie consent, analytics events, the contact form, policy pages, the WhatsApp number.

**Reject your own work if you see:**

- identical rounded cards in a row, glass effects, purple gradients, floating blobs, emoji used as icons
- small capital-letter labels above every heading
- one coloured or italic word inside a headline
- a phone mockup containing placeholder shapes
- drawings that look like two different artists made them
- market decoration that explains nothing
- a section that would fit any other agency if you swapped the logo

---

## 15. How to work

**Phase 1: Look.** Read the repo and screenshot every current page at 390, 768 and 1440px. Open the references. Give me a one-page summary: what stays, what goes, and what you need from me. Start `ASSETS.md`, listing every D, P and G item with its status: ready, needed from owner, or to be made. **Gate.**

**Phase 2: Direction.** Write `DESIGN.md`. Build only the hero, in three clearly different versions on private routes: different composition, board style and type scale, with the same idea. Include M1 and M2 in rough form. Send screenshots at 390 and 1440px and recommend one. **Gate.**

**Phase 3: Kit.** Finish the drawings, icons, elements and the five previews on `/kit`. Look at them together and redraw whatever does not match. **Gate.**

**Phase 4: Homepage.** Build it scene by scene on a branch, first without motion, then with it. After each scene, screenshot it at three widths, name its weakest point, and fix that before moving on. **Gate.**

**Phase 5: Inner pages**, then the Hindi homepage. **Gate.**

**Phase 6: Finish.** Test the production build with Lighthouse, by keyboard, with reduced motion, on a slow network, with a 28-character name, a Hindi name and an empty field. Fix what fails. Remove `/kit` and the test routes from the public build.

**Score yourself before each gate**, 1 to 10, with one honest sentence each: idea, typography, composition, drawing, image craft, motion, phone experience, speed, clarity of offer. Anything under 8 gets reworked before you show me.

If time or weight runs out, protect in this order: the hero, real work, the previews, the price. Cut D5, D11, M6 and M8 first.

Do not deploy to the live domain until I say "make it live".

---

## 16. Done means

- A shop owner understands the offer and sees his own name on a website within 10 seconds, on a phone.
- The WhatsApp message arrives with his business name and trade already in it.
- There is real proof, or an honest label where proof is missing.
- Every image and drawing on the site is listed in `ASSETS.md` with its source.
- Every number in section 14 is measured and reported, not assumed.
- With the logo covered, the site could still only belong to Code Crew Labs.

Start with Phase 1.
