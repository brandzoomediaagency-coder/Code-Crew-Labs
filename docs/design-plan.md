# Design plan: the sign on the wall

Version 2, 26 December 2026. The first version (a metal hexagon on a pale workbench, with prices) was rejected by the owner. This version replaces it.

**Owner's decisions**

- No prices anywhere: not in text, titles, structured data or messages. The action is "Get a quote on WhatsApp".
- A richer homepage: motion graphics, more visual elements, clear information, built to bring enquiries.

## The idea

Small businesses in Delhi put a painted or enamel sign on the wall when they open. The homepage opens with ours: the logo as an enamel sign on a peacock wall, in late window light. The opening in the hexagon is a window into work we have made. Scroll, and you go through it.

After that, every moving picture has one job: to show what a service does for a business.

## Colour

Full-colour walls, one per section. No tints, no gradients between brand colours.

| Name | Hex | Where |
|---|---|---|
| Peacock | `#00707A` | Hero wall, business websites, enquiry guide |
| Marigold | `#FFB31A` | Main button, online stores. Always with Ink text. Never as text on a light colour |
| Ink | `#0C1B2A` | BhaktiNagari, Android apps, closing, footer, all text |
| Daylight | `#E8EEF1` | Support, growth |
| White | `#FFFFFF` | CRM, process, questions |
| Slate | `#4F626F` | Secondary text on white and Daylight only |

Contrast: Ink on Daylight 14.9, Ink on Marigold 9.7, White on Ink 17.4, Slate on Daylight 5.4 to 1.

## Type

Anek Latin, self-hosted, one variable file. Headlines use the wide cut (width 116 to 118, weight 680 to 700). Body is 17 px, regular width. Anek Devanagari is used for one word, the app's Hindi name.

| Use | Phone | Desktop |
|---|---|---|
| Hero | 36 | up to 72 |
| Section headline | 31 | up to 60 |
| Service or step | 27 | up to 44 |
| Lead text | 18 | 22 |
| Body | 17 | 17 |

## Homepage

| # | Section | What the visitor learns | What moves, and why |
|---|---|---|---|
| 1 | Hero | What we build, where, and that they own the code | The three parts of the sign lock together. The window changes between real work: the temple, the ClipGenius editor, the ghat |
| 2 | Through the opening | We build our own apps too | Scrolling carries the view through the sign into a BhaktiNagari wallpaper |
| 3 | BhaktiNagari | What the app does. In development | Real wallpapers from the app drift past in phones |
| 4 | ClipGenius AI | What it does. In development | A real clip made with it plays on the phone in the picture |
| 5 | Five services | What each one does for a business, and who it suits | Website: a customer message arrives. Store: a product becomes an order. App: a counter turns. CRM: an enquiry becomes a client. Support: opening hours change |
| 6 | How a project comes together | Six steps, and what we need from the customer | The logo goes from loose outline to finished mark as the steps pass |
| 7 | Start with one page | Ownership, standard tools, room to grow | One page becomes many |
| 8 | Enquiry guide | Three taps write the WhatsApp message | The message rewrites itself in a chat |
| 9 | Questions | Six honest answers, no figures | Opens and closes |
| 10 | Closing | One message is enough | The logo locks once more |

Every service has its own WhatsApp button with its own message. A bar on phones, and a small button on wide screens, keep the action in reach. Both step aside when another button is on screen.

**Selected work** stays off the page until clients agree in writing. The entries will carry `published: false`.

## Motion rules

- Motion shows a cause and its result, or it is removed.
- No fade-up on sections, no scroll-jacking. The page always scrolls at the visitor's own speed.
- Drawn scenes run only while on screen.
- With reduced motion there is no 3D and nothing loops. Each scene shows its finished picture.

## How the hero loads

1. Text and buttons are HTML and appear first.
2. A still picture of the sign follows (14 KB on phones, 22 KB on wide screens). It was captured from the 3D scene, so the change to live 3D does not jump.
3. After the page has loaded and is idle, the 3D scene loads. It is skipped with reduced motion, data saver, under 4 GB of memory, fewer than 4 cores, no WebGL 2, or no graphics chip.
   The first two seconds also measure speed: a slow phone gets fewer pixels, a very slow one goes back to the still.
4. It draws a frame only when something changes, never above twice the pixel ratio, and stops off screen.

Soft wall shadows are baked into two textures (8 KB together), so they cost a phone almost nothing.

## Other pages

Every inner page opens on a painted wall in the same window light (`PageHero`), then answers the page's question in the first sentence.

- **Services:** four pages. Same frame, but the middle section takes the shape of the service: page and its job, the steps of an order, first version and later, now and after. Each one says when the visitor does not need it.
- **Trade pages** (`/websites-for/...`): restaurants, clinics, coaching centres, property dealers. The first screen holds a working example of that trade's page: a thali and a menu, a name plate and a week of timings, a blackboard and its batches, a floor plan that is drawn again for each size. Each tap rewrites the message the owner would get. Below it: what customers look for, the advertising rules for that trade (sources in `docs/trade-rules.md`), and when a website is not needed.
- **Delhi pages:** questions to ask any company before paying, with a good answer and ours. Useful even to someone who hires another studio.
- **Products:** BhaktiNagari and ClipGenius AI, with what is true of each and what it means for a client's project.
- **Work:** our own products as full-width pictures. Client work follows once each client agrees.
- **About:** how we work, and the facts on the Udyam certificate.
- **Contact:** the form, and what happens next.
- **404:** the parts of the sign lie apart.

## Hindi, later

All text is in `src/content/`, and short interface labels are in the components beside their fields. A Hindi version means a second set of content files, pages under `/hi`, `hreflang` links, and the full Devanagari font (the site now carries only the few letters it needs). Build it after the English site is approved.

## What a visitor should say afterwards

"The one with the sign on the green wall that you go through."
