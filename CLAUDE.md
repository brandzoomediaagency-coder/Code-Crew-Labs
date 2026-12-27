@AGENTS.md

# Code Crew Labs website

Site for a New Delhi web and app studio. Its one job is to bring WhatsApp enquiries from small businesses.

## Redesign in progress

On the branch `redesign`. Read `docs/redesign-brief.md` (the owner's words) and `docs/redesign-notes.md` (where it stands) first, and keep `ASSETS.md` current. Stop at each gate in section 15 and wait for the owner's yes. Do not merge to `main` until the owner says "make it live". The design rules below describe the site that is live today; where the brief differs, the brief wins on that branch.

## Rules from the owner

- **No prices anywhere.** Not in text, metadata, structured data, messages or alt text. The action is "Get a quote on WhatsApp".
- **Nothing goes live on codecrewlabs.online without the owner's yes.**
- No client name or logo until the owner confirms permission. Keep such entries behind `published: false`.
- Keep this repository private. `docs/portfolio.md` holds working notes about client sites.
- Location is shown only as "New Delhi, India". Never a street address, personal email or the certificate file.

## Honesty

- Never invent reviews, ratings, client counts, results, team members, awards or years of experience.
- Every feature named must exist in the product's code. Sources are in `docs/portfolio.md`.
- BhaktiNagari and ClipGenius AI are "In development". Do not claim Windows support for ClipGenius AI.
- Refund rules, the refund time and the business details in the policies are the owner's decisions, listed in `docs/payment-gateways.md`. Ask before changing one.
- Legal rules quoted on the trade pages have their sources in `docs/trade-rules.md`. Read the source before changing one.
- Missing details stay empty in `src/content/site.ts`. Do not guess them.
- No fake urgency, countdowns or limited slots.

## Design

The plan is in `docs/design-plan.md`.

- Do not redraw or recolour the logo. Shapes live in `src/content/mark.ts`.
- Marigold always carries Ink text and is never text on a light colour.
- Sentence case, plain words, short sentences.
- Motion must show something useful, stop off screen, and have a finished resting state for reduced motion.
- Avoid: purple gradients, neon, glass cards, stock photos, rows of identical icon cards, small capital labels above headings, fade-up on every section.

## Code

- Next.js App Router, strict TypeScript, Tailwind. Node 22. Must run with plain `npm run build` and `npm start` (Hostinger), so nothing that only works on one host.
- Text lives in `src/content/`, typed. Components hold no copy that the owner may want to change often.
- GSAP is for the two scroll scenes of the homepage only and loads near them (`src/lib/scroll-motion.ts`).
- English pages live in `src/app/(en)`, the Hindi homepage in `src/app/(hi)`. Both homepages are one component, `src/components/home/Home.tsx`, with words from `src/content/words.ts` or `hindi.ts`. Change a line in both.
- The letters of the Hindi headline are in `src/styles/hindi-headline.css`, and those of the painted shop signs in `src/fonts/shop-words.woff2`. After changing either text, run `scripts/hindi-fonts/build.sh`.
- `showGaps` in `src/lib/gaps.ts` marks details the owner still has to send. Never set `SHOW_GAPS` on Hostinger.
- Titles, canonical addresses and share pictures come from `pageMeta` in `src/lib/seo.ts`. A new page also goes in `src/lib/routes.ts` (sitemap).
- `src/content/for-ai.ts` writes `/llms.txt` and the Markdown homepage from the same text as the pages. Do not type facts there that no page shows.
- When a page's text changes, add its date in `src/lib/routes.ts` (`changed`). It is the sitemap date.
- Pictures in `public/` are cached for a month. Give a changed picture a new file name.
- Do not name a CSS class after a Tailwind utility (`block`, `table`, `hidden`): both apply at once.
- A WhatsApp link that carries what the visitor chose or typed must be a `WhatsAppDraft`. It keeps those words out of analytics.
- Analytics load only after consent. Never pass anything a visitor typed or chose to `track`.
- Google Tag Manager loads with advertising consent denied. Keep it so: the container has automatic collection of emails and phone numbers switched on, and the site promises never to send them.
- Secrets stay in environment variables. `.env.example` lists the names.

## Launch

- The owner approved the design and text of the live 18 pages on 26 December 2026. Ask before changing them in a way a visitor would notice. The redesign on the branch `redesign` has 24 pages and waits for their yes.
- The order of the services is the owner's: app, website, web app, dashboard, CRM, workflow automation. It comes from `mainServices` in `src/content/services.ts`. Keep it everywhere.
- `docs/launch.md` has the steps. Nothing goes live on codecrewlabs.online without the owner's yes.
- Once Hostinger is connected, every push to `main` goes live. From then on, work on a branch and ask before merging.
- Packages the build needs stay in `dependencies`, because a server may install without `devDependencies`.
- Keep `turbopackPluginRuntimeStrategy: "workerThreads"` in `next.config.ts`. Hostinger's build server blocks local connections, and the CSS step fails without it.

## Before a commit

```bash
npm run lint && npx tsc --noEmit && npm run build
```
