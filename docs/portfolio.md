# Portfolio: what is true, and what we can say

Checked on 26 December 2026 by reading the code (read-only copies in `../_reference/`) and opening every live address on desktop and phone sizes. "Can say" lines are safe to publish. "Do not say" lines are contradicted by the code or the live site.

## Our own products

### BhaktiNagari (Android app and website)
- **Status label:** In development. The Play Store page for `com.codecrewlabs.bhavlaya` returns 404.
- **Can say about the app:** built in Kotlin and Jetpack Compose. 16 devotional tools in one app, including mala counter, darshan, panchang, rashifal, wallpapers, ringtones, status maker, stories and a diary. Panchang and rashifal are calculated on the phone, without internet. Diary entries are encrypted on the phone (AES-256-GCM, key held in Android Keystore). Interface in Hindi and English.
- **Can say about the website:** live, in Hindi. Next.js and TypeScript. Bhajans, mantras, aarti, chalisa, temples, festivals and a daily panchang.
- **Do not say:**
  - "16 modules" in a technical sense. The project has one Gradle module; it has 16 tools.
  - "8 languages". The README says so, but the app text exists in Hindi and English only.
  - Anything about Bhakti TV videos. The catalogue has 0 videos.
  - "Large bhajan library". It has 3 vocal tracks.
  - Anything about live payments. The project's own notes say recurring PayU payments were still being refused.
- **Problem:** the live website still shows the old name, भावलय (Bhavlaya), in the header, title and footer. We cannot show its screens under the name BhaktiNagari until it is renamed.
- **Problem:** the repository has no phone screenshots of the app. The owner needs to supply them.

### ClipGenius AI
- **Status label:** In development.
- **Can say:** turns a long video into short vertical clips with captions. Runs on the user's own computer, so the video is not uploaded anywhere. Works offline with rule-based selection; can use an AI model if the user adds a key. Editor cuts video by editing the transcript.
- **Do not say:** Windows support, direct posting to social platforms, or "4 to 5 viral clips".
- **Screens to use:** `editor.png`, `results.png`, `create.png`. **Avoid** `dashboard.png` and `library.png`: they show a video named after GTA 6 and advert footage.

### BudgetZen
- **Status label:** ask the owner. It reads as a private family tool with sign-in, not a public product.
- **Can say:** shared family money tracker. Income, spending, EMIs and other bills to pay, investments, reports, export to a spreadsheet file. React and Firebase.
- **Do not say:** "Encrypted vault". That text is on screen in the app, but the code has no encryption step of its own.
- **Screens:** must be captured with invented sample data in a separate test database, never the real one.

### QuickJobAlert
- **Status label:** Live, no listings yet.
- **What I found:** quickjobalert.online opens and looks finished, but shows 0 live listings, 0 verified, 0 countries. Job search returns "No jobs are available for this search yet."
- **Recommendation:** leave it off the homepage until it has real jobs. A visitor who clicks through finds an empty site.

### Loan Free (website and CRM)
- **What I found:** loanfree.info is live and is a strong site: 49 addresses in its sitemap, a settlement calculator, Hindi pages.
- **Ownership question:** its privacy policy says it is "operated by Athena Legal Solution LLP". Its settings file marks that relationship as unconfirmed. If so, it is client work, not our own product. **Owner must confirm.**
- **Can say about the CRM:** lead board, client records, loans, fee plans and monthly fees, payments, reports, four staff roles. React and Supabase.
- **Do not say:** "sends WhatsApp messages" (the sending code is a stub) or "document centre" (the page is a placeholder).

### SpeakSetu
Left out. No repository, and section 1 is blank.

## Client websites

All ten are **permission pending** and stay behind `published: false`.

| Project | Opens? | Notes from the live site | Verdict |
|---|---|---|---|
| ARK Solar and Electricals | Yes | 13 pages. Rooftop, off-grid and hybrid, subsidy by state, net metering, projects, WhatsApp and call bar on phones. No repository found on the account. | **Chosen** |
| Pushkar Dubey Films | Only on `www.` | Strong wedding photography site. Next.js. | **Chosen** |
| Athena Legal Solution LLP | Yes | Practice area pages, consultation form, blog. Next.js. | **Chosen** |
| ZyvoxGaming | Yes | Affiliate store, 126 product pages in its sitemap, search, buying guides, clear disclosure. | **Chosen** |
| Patliputra Super Smash | Yes | Cricket league, trials, registration. 21 pages in the code. | **Chosen** |
| Venix Sports | Yes | Sportswear maker, bulk quote calculator, enquiry form. Needs three photo fixes first. | **Chosen, after fixes** |
| Royal India | Yes | One page, taxi and tours. | First reserve |
| Vikram Garage | Yes | One page. First screen claims "5000+ bikes" and "4.9/5". 4 px sideways scroll. | Not on homepage |
| Safe Core CCTV | Yes | First screen claims "ISO Certified" and "500+ Happy Customers". | Not on homepage |
| L&R Consultants | Yes | AI-made picture in the first screen, 30 px sideways scroll, patient testimonials. | Not on homepage |

### Why these six
They cover six different kinds of business (solar, weddings, law, online store, sport, manufacturing), they look different from each other, and they can be photographed without showing a claim we cannot check. Our screenshots must avoid: ZyvoxGaming's "50,000+ reviews analysed", Patliputra's "5000+ players" counters and partner names, and ARK's "MNRE Empanelled" badge.

### If permission does not arrive before launch
The homepage shows our own products only, and "Selected work" does not appear at all. The layout is planned for both cases.

## Problems on live client sites

Found while checking. None are changed by this project.

1. **pushkardubeyfilms.in** without `www.` fails with an expired security certificate. Its DNS points at two hosts at once. Visitors who type the plain address see a browser warning.
2. **Athena Legal** publishes the line "Sample content, replaceable as verified feedback is received" above its client quotes.
3. **Safe Core CCTV** is in Bangalore, but one customer quote says "Best price in Lucknow".
4. **Venix Sports** shows a temple photo as "Complete Sports Kits", a plant photo and a broken picture in its factory gallery, and the heading "Manufacturing Excellence Since Years".
5. **L&R Consultants** and **Vikram Garage** scroll sideways on desktop.

6. **ZyvoxGaming** says "50,000+ reviews analysed", **Patliputra** says "5000+ Players" and "200+ Club Teams". Both are fixed text typed into the page, with no source given.

## One security note

`Loan-Free-CRM` has a `.env` file committed with its Supabase address and public (anon) key. That key is designed to be public, so this is not a leak by itself, but it is only safe if every table has row level security switched on. Worth checking.
