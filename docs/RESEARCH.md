# Research notes (newest on top)

The daily task adds a dated section here at least once a week (see the scheduled task, step 3).
Use it to choose what to build. Keep each section short: findings, what it means for ToolMint, sources.

## 2026-12-26 — Strategy for the 5-month goal

**Findings**
- Google finished the December 2026 core update on 18 Dec (started 2 Dec) and ran a spam update on 8–9 Dec. Compare Search Console data only from about 25 Dec on.
- A January 2027 core update is pre-announced. Google says it focuses on how content is evaluated, "including freshness", especially for longer, more complex questions. Date not given yet.
- Search Console has shown clicks from Google's AI features since 1 Dec 2026.
- AdSense: Google sets no minimum traffic, page count or domain age. The usual rejection is "low value content" (thin or copied pages). Clear navigation, real trust pages (about, contact, privacy) and original useful content are what is checked. The site already has the trust pages.
- The big searches are taken by large brands: "free invoice generator no sign up" (ClickUp, Wix, Shopify, Docusign, Harvest, BoldSign) and "generador de facturas gratis online" (QuickBooks, Canva, Shopify, Jotform, Flowlu). A new site will not win these within 5 months.

**What it means for ToolMint**
1. Go for specific searches that big brands don't serve: one country, one document type, one trade or one rule. The Spanish profession templates and the Portuguese pages are this kind of page; keep doing it.
2. Number-to-words tools are a strong next bet. People search for them every day to fill in cheques, receipts and contracts ("terbilang", "convertir números a letras", "valor por extenso", "Betrag in Worten"). The site already has tested functions for Spanish, Portuguese and Indonesian (`src/lib/amount-in-words.ts`), so each page is cheap to build well: tool, rules of the language, examples, FAQ. Check the top 10 for each before building (many are thin converter pages).
3. Freshness (January update): show a visible "Last checked: <month year>" on pages with tax or legal rules, and update the date only when the content was actually re-checked. Answer longer real questions in FAQs (for example "do I need a stamp on a receipt over 5 million rupiah").
4. Get pages indexed: every new page in the sitemap, linked from at least two existing pages, and requested for indexing in Search Console (step 2 of the daily task).
5. Earning: nothing pays until AdSense is approved and the ad units are live. Remind the owner until done.

**Sources**
- https://www.seroundtable.com/google-december-2026-core-update-done-42784.html
- https://www.searchenginejournal.com/google-january-2027-core-update/601905/
- https://ppc.land/google-schedules-a-third-core-update-in-three-months-this-time-on-freshness/
- https://www.bbntimes.com/technology/inside-google-s-2026-search-transformation-15-word-queries-tripled-personal-prompts-soared-5-and-what-the-december-core-update-actually-changed
- https://theguidex.com/resources/google-adsense-approval
- Google results checked on 26 Dec 2026 for "free invoice generator no sign up" and "generador de facturas gratis online".
