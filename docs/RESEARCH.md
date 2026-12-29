# Research notes (newest on top)

The daily task adds a dated section here at least once a week (see the scheduled task, step 3).
Use it to choose what to build. Keep each section short: findings, what it means for ToolMint, sources.

## 2026-12-29 — Weekly check (Monday run)

**Findings**
- January 2027 core update: still only pre-announced (16 Dec), no start date yet. Google says it is about how content is evaluated, "including freshness", and longer, more complex queries. Nothing new since 26 Dec.
- AdSense: no change that affects this site. AdSense for Search policies merge into one set on 17 Jan 2027 (search ads only, not the display ads we plan). Visible AI labels on ads now also in California, South Korea and Vietnam (Nov 2026); Google says publishers have nothing to set.
- Spanish "convertir números a letras": the results (checked with web search, not Google itself) are code libraries (GitHub, Packagist, PyPI), forum threads with VBA macros, dCode, and one Argentine calculator site (hacecuentas.com, updated June 2026) that offers a cheque format and an embeddable widget with a credit link. The Mexican form "PESOS 00/100 M.N." is printed on most CFDI PDFs, so "importe con letra" and "cantidad con letra" are everyday searches.
- The embed widget on that competitor confirms the backlink idea in the plan (Traffic multipliers: embeddable widget).

**What it means for ToolMint**
1. Built today: `/es/numeros-a-letras`. Next in the same family: Brazilian Portuguese "valor por extenso" (same pattern, the function exists).
2. After both number-to-words pages exist, an embeddable converter (iframe with a credit link) for the English, Spanish, Portuguese and Indonesian versions is a cheap way to earn backlinks.
3. Keep "Last checked" dates honest; the January update is the reason.

**Sources**
- https://www.seroundtable.com/google-preannounces-january-2027-core-update-42786.html
- https://keywordseverywhere.com/news/google-algorithm-updates/january-2027-core-update/
- https://ppc.land/google-drops-fixed-ad-limits-from-adsense-search-rules-in-january/
- https://support.google.com/adsense/answer/18937188
- https://hacecuentas.com/conversor-numero-a-letras-cantidad
- https://www.rae.es/dpd/mil , https://www.rae.es/dpd/cardinal , https://www.rae.es/dpd/billón
- https://sitl.diputados.gob.mx/LXVI_leg/cuadros_comparativos/1PO2/0063-1PO2-25.pdf (LGTOC art. 16, current text)
- https://www.supercontable.com/informacion/ley_gestion/Art._7._Ley_19-1985-_Cambiaria_y_del_Cheque.html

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
