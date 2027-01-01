# After launch

In this order. The first three take one afternoon.

## 1. Check the live site (15 minutes)

- Send one message through the contact form and one through the WhatsApp button, from a phone on mobile data.
- Open `https://codecrewlabs.online/sitemap.xml` and `/robots.txt`.
- Open `https://www.codecrewlabs.online`. It should lead to the address without www.
- Paste a page link into a WhatsApp chat with yourself. The picture with the logo should appear.

## 2. Google Search Console (20 minutes)

1. Open search.google.com/search-console and add `codecrewlabs.online` as a **Domain** property.
2. Google gives you a TXT record. Add it to the domain's DNS in Hostinger, wait a few minutes, press Verify.
3. Under Sitemaps, submit `https://codecrewlabs.online/sitemap.xml`.
4. With URL Inspection, request indexing for the homepage, the Hindi homepage, the two Delhi pages, the seven service pages and the four pages under `/websites-for/`. Google limits these requests per day, so spread them over a few days.

Look again after two weeks. The Performance report shows the words people really search. Use those words in the pages and articles. New domains usually need weeks or months before they appear for busy searches.

## 3. Google Business Profile (30 minutes, then a check by Google)

1. Go to google.com/business and add **Code Crew Labs** with the exact name on the Udyam certificate.
2. Main category: **Website designer**. Second: **Software company**.
3. If customers do not visit you, choose "I deliver goods and services to my customers", leave the address hidden, and set the service area to Delhi NCR.
4. Use the same phone number and website address as on this site.
5. Google may ask for a short video to verify the business. Show the workspace, the computer with your projects open, and a document with the business name.
6. Add the logo, a few real photos and the six services. Do not add keywords to the business name: Google suspends profiles for that.

## 4. Directory listings

Use the same name, phone number, website and city everywhere. Differences confuse Google and customers.

| Where | Why |
| --- | --- |
| LinkedIn company page | People check it before they reply to you |
| Justdial and Sulekha | Local customers search there. The free listing is enough to start |
| IndiaMART | Useful for shops and makers who need stores and CRMs |
| Clutch and GoodFirms | Read by companies that compare agencies. They ask real clients for reviews |
| GitHub organisation page | Shows that the studio writes code |

Skip offers of "500 directory submissions". They do harm.

## 5. Reviews from real clients

Ask within a week of handing over a project, while the client is happy. Send this on WhatsApp with your Google review link:

> Hello [name], thank you for working with us. If you have two minutes, please write what we built for you and how it went. It helps other businesses decide. [link]

- Ask every client, not only the happiest ones.
- Never pay for a review, write one yourself, or offer something in return. Google removes them, and they can count as an unfair trade practice under Indian consumer law.
- Reply to every review, also the bad ones, calmly and briefly.
- To show a review or a client's name on this website, get a yes in writing first.

## 6. First five articles

Write them from your own work. One good article a month is enough.

1. **Website or app: which does your business need first?** The question behind most first calls. Link to both Delhi pages.
2. **What to keep ready before you hire a website company.** A checklist: photos, text, domain login, payment papers.
3. **How we made BhaktiNagari work without internet.** Real decisions and mistakes from your own app. Nobody else can write this one.
4. **When Excel stops working: five signs your team needs a CRM.** For owners who do not search for "CRM" yet.
5. **How to publish an Android app from a new Play Store account.** The 12 testers and 14 days, step by step, with your own screenshots.

The site has no blog yet. Add it when the second article is written, not before.

## 7. Every month (30 minutes)

- Count the enquiries: WhatsApp, form, calls. Write down where each person found you.
- In Search Console, find pages with many views and few clicks. Rewrite their title and description.
- In Google Analytics, compare the events `whatsapp_click`, `call_click`, `form_submit` and `quote_guide_complete`.
- Install updates: `npm outdated`, then `npm run build`, test, publish.
- When a client agrees to be shown, fill in the entry in `src/content/projects.ts`, add screens, and set `published: true`.
