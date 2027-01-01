# Redesign notes

The brief is `docs/redesign-brief.md`. The work happened on the branch `redesign`. The owner said "make it live" on 1 January 2027.

## Phase 1: Look (27 December 2026)

22 addresses and the 404 page were photographed at 390, 768 and 1440 px.

### The ten points, checked

| # | Point | Result |
|---|---|---|
| 1 | The hero shows our logo | True |
| 2 | Needs come late | True. "Five things we build" starts on screen 5.2, on phones and on desktop |
| 3 | The best demo is hidden | True. The homepage has only a small text link to it |
| 4 | No client proof | True. No client, price, name or face anywhere |
| 5 | One composition, repeated | True. Five service blocks, two mirrored layouts |
| 6 | Demos look like wireframes | True. Grey bars in the website, CRM, support and growth pictures |
| 7 | Weak image craft | True. The temple file is 1440 px wide and is stretched on larger and sharper screens. At 1024 px the shadow edge shows on the left and along the bottom of the hero |
| 8 | Too long | True. 15.6 screens on desktop, 18 on a phone |
| 9 | Cost and time have no answer | True. Both answers say "it depends" |
| 10 | WhatsApp link differs from the preview | True in part. A normal tap sent the right message. The link's own address, a middle click and a long press gave the general one. Fixed on this branch |

Also found:

- The closing screen with the large logo repeats on every page except contact and the policies.
- The four trade pages use one template: phone on the right, then the same bands in the same order.
- There is no "Shop" trade page, but the hero offers Shop as a fifth trade.
- Scripts weigh about 179 KB compressed today. About 120 KB of that is the framework, so the new homepage has little room under the 180 KB limit. The 3D code goes, and GSAP loads only near the two scenes that use it.

### What was fixed

`WhatsAppDraft` (`src/components/WhatsAppDraft.tsx`): the address always matches the message on screen. It is swapped for the plain address at the moment of a click, so Google never receives the visitor's words. Checked with tap, quick second tap, middle click, Ctrl and click, the Enter key and no JavaScript, and by reading everything sent to Google after consent.

### Reference sites, as seen on 27 December 2026

| Site | What I saw | What we take |
|---|---|---|
| Build in Amsterdam | Half black, half white. Real client screens move on one side while a plain claim stands still on the other. On a phone the cookie box covers half the screen | Claim still, work moving. A cookie box must never cover the first screen |
| basement.studio | On desktop the first screen is a drawing without a claim. The claim is 87 px, then client names come at once. 18 MB after five screens | Proof straight after the claim. Not the weight, and not a first screen that says nothing |
| Terminal Industries | The first screen is a truck and no words. Further down, three doors by size of need, and a calculator that answers from the visitor's own numbers | The visitor's own input changes the page |
| MindMarket | One illustrator's hand on every screen, big flat shapes, 1.2 to 1.4 MB. One picture carries on from the hero into the next section | One hand for all drawings. Objects that continue from scene to scene |
| Hello Monday | The site now shows a new "Products" page. "2 days until Monday" is still in the corner. Large empty white area | One small human detail |
| Lando Norris | One signature colour, one line motif and the helmet run through everything. 5.7 to 7.1 MB | One idea from first screen to last |

Land-book and Mobbin opened. Awwwards did not open from here (error 502).

### Real shop signs

Studied from photographs on Flickr. Wikimedia's photo library refused automated requests. No photo was saved into this project and none will be traced.

- **Boards** use two or three flat paints. The letters have a thick block shade in a second colour, falling down and to one side. The frame is a thin dark metal edge, rusted at the corners.
- **The name fills the board** from edge to edge. A smaller second line sits below it in another colour. Hindi and English share one board.
- **Neighbouring boards touch.** A market lane is one long painted band above dark shop openings.
- **Shutters** have narrow slats and a heavier bottom rail with a handle or lock at each end. The board hides the roll.
- **General stores** have jars in rows, strips of sachets, a glass counter, a weighing scale and buckets hung from the edge.
- **Registers** are red cloth with loops of white running stitch, tied with string, and lie in a leaning stack.
- Hindi lettering has thick and thin strokes under a heavy top line. The board font must have them too.

Rate lists on sweet shops still need better photographs before D6 is drawn.

### Points in the brief that need care

1. **Headline size.** In the current wide letters, 88 px needs five lines in five columns, and 104 px does not fit. In the normal width of the same family (Anek), 88 px takes four lines, and 44 px takes three lines on a phone. The three hero versions will test this.
2. **Prices.** The owner said on 26 December that no price may be shown. The new brief leaves the choice open. Until there is an answer, our own price stays hidden. Sample prices of dishes and products appear inside previews marked "Example", as section 7 asks.
3. **Hindi letters** weigh 58 to 73 KB for each board font tested. They load only when someone types Hindi or opens `/hi`.
4. **Shop** leads to `/services/online-stores`, because it has no trade page.
5. **Anek stays.** Its Hindi half, Anek Devanagari, has the same widths and weights.

### Scores of today's site

| Part | Score | Why |
|---|---|---|
| Idea | 5 | The hexagon window is memorable but says nothing about a shop owner's need |
| Typography | 6 | Confident and readable, but one voice at one volume all the way down |
| Composition | 4 | The same two halves, swapped five times |
| Drawing | 3 | Grey bars and simple clip art |
| Image craft | 4 | Soft temple photo and a repeated shadow |
| Motion | 5 | Smooth, but much of it shows our logo |
| Phone experience | 6 | Clean and quick, but 18 screens long |
| Speed | 9 | 100 on Google's test, 0.5 MB |
| Clarity of offer | 4 | Services on screen 5, no price, no proof |

### Answers from the owner (section 1)

All still open: client sites, starting price, what it includes, delivery time, founder, reply time, app screenshots.

## Phase 2, 27 December 2026

Three hero versions on private routes `/lab/hero/a`, `/b` and `/c`. The rules, the comparison, the scores and the measurements are in `DESIGN.md`. `/lab/kit` shows all drawings on one page.

**Checked on the production build, all three versions:** the example plays once at most and stops at any touch; a new letter never queues; the fold runs once for the visitor's own name; Hindi, two-letter and 28-letter names fit; the three-way switch works from the keyboard; the board picture is saved; the name is in no request, address or storage of ours; no Google request before consent; no sideways scrolling from 360 to 1920 px; the finished example shows without JavaScript and with reduced motion.

**Changed after looking at it:** version B first hid its board when the keyboard opened and its field behind the cookie notice on a 360 x 640 phone. Now the board stays at the top and the field comes straight after the headline.

**The owner chose** version C, with the board of version B on phones ("C aur B ka board").

## Phase 3, 27 December 2026

`/lab/kit` holds every drawing (D1 to D11), the five examples as website, app and CRM, and every part (E1 to E20) with its states. `/lab/hero` is the chosen hero with the new header, phone bar and evening footer. The rules, the parts, the scores and the measurements are in `DESIGN.md`.

**Redrawn because it did not match:** the lane has its own upper floors and different neighbours; the shops lost their own small signs so the visitor's board is the only name; the tube, straps and shutter use one set of sizes; the slips, register and parcel share one shadow; the CRM on the laptop shows whole cards and "3 more" instead of cut ones.

**Checked on the production build:** name typed on a phone, board stays on top, waits in the doorway and folds in view; all five trades; menu opens and closes with Escape; header and phone bar appear after the hero; veg filter, class filter, table size and bag work without a script; long Latin, long Hindi and two-letter names fit at 390 and 1440 px; the name is in no request and no address; reduced motion shows finished states; shutters are open without a script; no sideways scrolling from 320 to 2560 px; automatic accessibility check without problems on the hero. All 20 pages of today's site still answer and all 23 inner links work.

**Not checked yet:** a real phone, a real screen reader, Safari.

**For Phase 4**

- JavaScript is exactly at 180 KB. The old header, the 3D hero and the old scene code leave when the homepage changes, which makes room.
- `ClosedShop`, `EveningFooter`, `SiteHead` and `ActionBar` replace the present parts only when the homepage does.
- The share pictures already use the new board on this branch, at the same addresses. Social networks may show the old picture for some days after going live.

**Waiting for the owner:** the yes for Phase 4, and the open answers from section 1: client sites with permission, price or no price, delivery time, reply time, founder name, line and photo, BhaktiNagari screens.

## Phase 4, 27 December 2026

The homepage is on the branch: `src/app/page.tsx`, nine scenes. `DESIGN.md` has the scenes, the movements, the scores and the measurements. Title, description, address, structured data, sitemap and robots file are the same as on the live site.

**The weakest point of each scene, and what was done**

| Scene | Weakest point when first seen | Now |
|---|---|---|
| 2 | The shop's name stood on the board and again below it; on a phone the same restaurant followed the hero | The kind of business stands below, and the coaching centre comes first |
| 3 | Things and phones lay in one heap, and text ran under the counter | One phone in one place, closed until the old thing slides under it |
| 4 | Empty lines were kept free on the board; only half a row could be tapped | One short line that moves into place, and the whole row works |
| 5 | The editor was too small to read on a phone | Cropped to the transcript, the clip larger |
| 6 | The heading took a third of a phone screen while it stayed in place | A strip of 108 px |
| 7 | The photo space filled a whole tablet | Two columns from 700 px |
| 9 | Light controls outshone the lit board | Dark controls. Only the board, the chosen answers and the button are bright |

**Removed:** the old homepage parts, the 3D hero with its three packages, and their styles and pictures.

**Checked on the production build:** 28 visitor checks (counter forwards and backwards, swipe, tap on a shut shutter, rate board by keyboard, clip plays once, logo locks, name and light in the last scene, links to every scene, reduced motion, no script), 24 checks of the hero and the kit, no sideways scrolling from 320 to 2560 px, automatic accessibility check without problems at 390, 768 and 1440 px, all 20 pages and 22 inner links. The typed name is in no request.

**Not checked yet:** a real phone, a real screen reader, Safari.

**For Phase 5**

- Inner pages still wear the old header, footer and closing scene. `OldFrame.tsx` keeps the old footer off the homepage and goes away with them.
- Tablet and laptop frames, `ClosedShop` for the 404 page, `/hi`.
- Before going live: set the homepage's date in `src/lib/routes.ts`, and no marked space may be left (founder's name, line and photo, BhaktiNagari screen).

## Phase 5, 27 December 2026

All inner pages and the Hindi homepage are on the branch. `DESIGN.md` lists what each page opens on, the Hindi rules, the scores and the measurements. Titles, descriptions, addresses and structured data types of the 20 pages that are live today are the same.

**How it is built**

- Two root layouts: `src/app/(en)` and `src/app/(hi)`. So `/hi` says `lang="hi"` from its first line. Going from one to the other loads the page anew.
- The 404 page is `src/app/global-not-found.tsx`, as the Next.js guide asks for two root layouts. It needs `globalNotFound` in `next.config.ts`. The first attempt with a catch-all page sent an empty page to visitors without JavaScript.
- The Hindi headline has its own small font. After changing that headline, run `scripts/hindi-fonts/build.sh`, and draw `public/brand/share-hindi.png` again under a new name.
- Two fonts of one name on a page make a browser fetch both. Names in `fonts-hindi.ts` and `fonts.ts` must differ.

**Checked on the production build:** 24 addresses at 390 and 1440 px with the automatic accessibility check, no problem found; no sideways scrolling at twelve widths from 320 to 1440 px; every page without JavaScript; with reduced motion nothing moves; every inner link and jump link; the 28 homepage checks and the hero checks from Phase 4 again; hard Hindi names on the board and in the field (कृष्णा ज्वेलर्स, गुड्डू टी स्टॉल, राष्ट्रीय विद्यार्थी केंद्र); each Hindi line on phone and desktop for cut vowel marks.

**Not checked yet:** a real phone, a real screen reader, Safari. The Hindi has not been read by the owner.

**Removed:** the old header, footer, closing scene, page parts and their styles and pictures.

**Waiting for the owner:** the yes for Phase 6, corrections to the Hindi, and the marked spaces: founder's name, line and photo, BhaktiNagari screens, reply time. Also client sites with permission, price or no price, and delivery time.

## Phase 6, 27 December 2026

The test pages under `/lab` are gone. `DESIGN.md` has the scores and every number of section 14. What the checks found, all fixed:

- **Hidden behind the bar.** On a phone the bar with WhatsApp and Call covered "Cookie choice", the last link of every page, and links the Tab key had reached. The page now leaves room for the bar.
- **Small touch targets.** Links in the footer and the path at the top were about 30 px high. They are 44 px on a phone. Controls inside the example phones are 36 px, because the whole phone is drawn small.
- **Long and Hindi names.** 28 code units cut "श्री राधे कृष्ण मिष्ठान्न भंडार" in the middle of a word. The field now counts letters as a reader does. A long name splits into two even lines. In the saved picture of the board, letters such as ड्डू ran over the border.
- **Two lines on a small board.** On boards narrower than 330 px a name on two lines touched the painted border. The border is thinner there now. The corner flowers of the restaurant board were missing, because a rule meant for the building hid them.
- **An old name in the WhatsApp link.** Changing the name and pressing the button again within one second could put the earlier name back. Only the last tap counts now.
- **The Hindi headline was late.** It was drawn one frame after the header, which Lighthouse counted as 4 seconds. Now it is in the first picture, after 1.5 s.
- **Marked spaces.** They can no longer reach the live site by accident: see "Details that wait for the owner" in `DESIGN.md`.

**Checked on the final build:** Lighthouse on 21 pages, phone and desktop. The Tab key through 24 pages at 390 and 1440 px: everything can be reached, every stop has a visible ring and a name, nothing is covered. The automatic accessibility check on the same 24 pages. Ten kinds of names (28 letters, 28 wide letters, one long word, Hindi, mixed, empty, only spaces, emoji, HTML) at 320, 390 and 1440 px on the homepage, and the hard ones on the four trade pages: nothing runs over, the message carries the name and the trade, and the name is in no request and no address. No script, reduced motion, slow network. All links; titles, descriptions and addresses against the live site.

**Not checked:** a real phone, Safari, a real screen reader.

**Waiting for the owner:** "make it live". Useful before or after: the founder's name, line and photo, BhaktiNagari screens, usual reply time, client sites with permission, price or no price, delivery time, and someone to read the Hindi. The steps are in `docs/launch.md`.

## A clearer message, 27 December 2026

The owner liked the look and asked for one change: a normal visitor must see at once what we do and how we help. Their order: app, website, web app, dashboard, CRM, workflow automation. A clean banner, and a Services item in the header.

| Before | Now |
|---|---|
| The first screen asked for the shop's name | "We build apps, websites and business software.", two sentences on what changes, one button, and the six services in a strip |
| The name on the board was the first scene | It is the third scene, after the services, and the example starts as an app |
| Four products on the counter | Six services in the owner's order, each with what is there today, what is on the screen, three points and a link |
| Header: "What we build" was a link down the page | "Services" opens a panel with the six, each with one line. Our work, How it works and About stay |
| "Web apps and CRMs" on one page | Web apps, dashboards and workflow automation have their own pages. `/services/web-apps-and-crm` keeps its address and is about the CRM |
| Message builder started with a website | Starts with an Android app. Dashboard and workflow automation are new choices |

The Hindi homepage says the same. Three new drawings: receipt book, desk calculator, alarm clock. Three new example screens: fees, today's figures, one visit in five steps. All people and numbers in them are samples and marked "Example".

**Found and fixed on the way:**

- On a phone the opening of a service page was as wide as its drawing, so the text ran off the right edge. The page itself did not scroll sideways, so the width check had missed it. This was already so on the business websites page at 320 px. There is now a check that looks for cut text on every page.
- The word "Example" was cut on narrow phones.
- The text on the shelf under the counter lost its third line at 320 px.
- The scroll script loaded with the first screen, because the counter had moved up. It now waits for the first scroll.

**Checked after the last change:** the homepage walk (30 checks), the enquiry and message builder (18), the previews (15), contrast and the Tab key on 27 addresses at two widths, names in both languages at three widths, cut text at 320, 360 and 390 px. Not tested: a real phone, Safari, a screen reader.

## Live, 1 January 2027

Commit `a42df6d` on `main`. Hostinger built it in 49 seconds. Checked on codecrewlabs.online itself: all 24 pages, every link, both redirects, the homepage walk, the previews, ten names, the WhatsApp text, and no outside request before the cookie choice. Google PageSpeed on a phone: homepage 100, `/hi` 99, `/services/dashboards` 100. On a desktop: homepage 100. One test message went through the form and the mail server accepted it; the owner still has to see it arrive.

Lighthouse run from this machine gets a 403 from the live address. Real browsers and Google's own PageSpeed do not.
