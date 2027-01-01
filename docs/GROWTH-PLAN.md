# ToolMint growth plan — Dec 2026 to May 2027

**Goal (owner, 26 Dec 2026):** real Google impressions and clicks, and the first AdSense earnings, by the end of May 2027.
The owner gave the daily task full control over what to build, within the quality rules below. Milestones to aim for
(check against Search Console data when it is available):
- End of January: every live page indexed; first impressions on the Spanish and Portuguese pages.
- End of March: steady daily clicks; at least one page in the top 10 for a real query; AdSense approved with ad units live.
- End of May: ad revenue every day; double down on the pages and languages that bring it.

Written 2026-12-13. This is the plan the **daily scheduled task** follows. Each run
picks the first unchecked item below, does one focused piece of it, ticks it off
(or notes progress), and writes an entry in `docs/DAILY-LOG.md`.

## Where we actually are

- The old "79 generic tools" site earned ~17 clicks in 6 months (avg position ~47).
- On ~28 Nov 2026 the site relaunched as a **free invoice / quote / receipt generator
  for freelancers & small businesses** (see `RELAUNCH-PLAN.md`). The Search Console
  chart covering Sep–Dec is almost entirely the *old* site. The relaunch is ~2 weeks old.
- 1 Jan 2027: indexed pages 73 (was 70), still no impressions on the relaunch pages; see `docs/gsc/2027-01-01.md`.
- First real Search Console read on 29 Dec (`docs/gsc/2026-12-29.md`): 81 impressions in 28 days, almost all brand and old
  blog queries; 70 pages indexed, 169 not. Most relaunch pages, including `/tools/invoice-generator`, have never been crawled.
  Until that changes, getting pages crawled (indexing requests, links from indexed pages, backlinks) matters more than new pages.
- Decision: **do not change niche again.** Switching topics every few months resets
  Google's understanding of the site. Business-document searches have buyer intent and
  higher ad rates than word counters. We build on this instead.

## Strategy in one line

Win searches where competition is weaker: **the same invoice / quote / receipt tools,
fully translated into other languages** (whole page and tool UI, not just meta tags),
plus steady quality improvements on the English pages.

### Why full translation, not just meta tags
Google ranks a page in a language only if the *page content* is in that language.
A Spanish title on an English page is a mismatch and usually ranks nowhere. Each
locale gets its own URL, translated UI, translated copy and FAQ, local tax terms,
a sensible default currency, and `hreflang` links between versions.

### Language priority (and why not Russian first)
| Locale | Path | Main search terms | Why |
|---|---|---|---|
| Spanish | `/es/` | generador de facturas, recibo, presupuesto/cotización | Huge market (Spain + LatAm), many weak competitors |
| Portuguese (BR) | `/pt/` | gerador de recibo, fatura, orçamento | Brazil is large; "recibo" searches are big |
| Indonesian | `/id/` | invoice, kwitansi, nota | "kwitansi" is a very common search, low competition |
| German | `/de/` | Rechnung erstellen, Rechnungsvorlage, Angebot | High ad rates; needs legal care (§19 UStG note) |
| French | `/fr/` | facture, devis, reçu | High ad rates; TVA wording ("TVA non applicable, art. 293 B du CGI") |
| Italian / Turkish | `/it/`, `/tr/` | fattura / fatura | Later, only if the first five show traction |

**Russian is deliberately last.** Google AdSense has not served ads to users in Russia
since March 2022 and Russia-based AdSense accounts were closed in 2024, so Russian
traffic would earn ~nothing from ads, and Yandex (not Google) dominates search there.

## Rules for every daily run (quality guardrails)
1. One focused, *finished* change per day. Never leave half-wired code: the repo must
   type-check (`node node_modules/typescript/bin/tsc --noEmit -p .`) at the end of the run.
2. No mass-generated thin pages. Max **3 new indexable pages per day**, each genuinely
   useful and fully translated by hand-quality writing. Google's "scaled content abuse"
   policy punishes bulk auto-generated pages — this is what sank the 81 blog posts.
3. Don't touch git (no commit/checkout/stash). The owner's PC commits and pushes
   automatically (`scripts/windows/daily-push.bat`), and the server deploys
   (`scripts/server-autodeploy.sh`). Read-only git (`git --no-optional-locks status/diff/log`) is fine.
4. Never delete files (the folder blocks deletes). To retire something, noindex it via
   `src/lib/index-policy.ts` or unlink it.
5. Keep existing English URLs working. No URL changes without a 301 redirect.
6. Legal/tax wording in DE/FR/ES/PT must be accurate; if unsure, keep it generic
   and note it in the log for the owner.
7. Log every run in `docs/DAILY-LOG.md`: what changed, files touched, what's next,
   anything the owner must do.
   Before the type-check, run `node scripts/page-dates.mjs` (about 2 minutes on this PC) whenever a page changed:
   it rewrites `src/lib/page-dates.ts`, the real last-changed date per page used as `<lastmod>` in sitemap.xml.
8. Mix the work: roughly every third run (or when the current roadmap item is blocked),
   take the next unchecked item from **Traffic multipliers** instead of the language roadmap.

## Roadmap

### Weeks 1–2 (13–27 Dec): i18n foundation + Spanish
- [x] (15 Dec: explicit `/es/...` folders with translated slugs; `TRANSLATIONS` in `src/lib/i18n.ts` drives everything; `<html lang>` via `src/components/html-shell.tsx`) Design locale routing: `src/app/[locale]/...` or explicit `/es/...` folders; locale list in `src/lib/i18n.ts`; correct `<html lang>` per locale (root layout currently hard-codes `lang="en"`).
- [x] (15 Dec: `src/lib/doc-ui.ts` English, `src/lib/es-docs.ts` Spanish) UI string dictionary for `business-doc-generator.tsx` (labels, buttons, placeholders, document headings printed on the PDF) with `en` as default and no behaviour change for English.
- [x] (15 Dec) `hreflang` alternates (`metadata.alternates.languages`) + `x-default`, and alternates in `sitemap.ts`.
- [x] (15 Dec: also country presets ES/MX/CO/AR/CL/PE and IRPF withholding) Spanish invoice generator `/es/generador-de-facturas` — full UI + page copy + FAQ + HowTo schema, default currency EUR with easy switch to MXN/COP/ARS/USD, tax label "IVA".
- [x] (16 Dec: the quote page covers both names and prints "Presupuesto" or "Cotización" by country, so do not add a separate cotizaciones page) Spanish receipt `/es/generador-de-recibos` and quote `/es/generador-de-presupuestos` (note "cotización" used in LatAm — cover it in copy).
- [x] (15 Dec: link under the intro on English pages, header and footer on translated pages) Language switcher in the header/footer (small, links to existing translations only).
- [x] (18 Dec: all three Spanish pages are in the live sitemap) Submit: add new URLs to sitemap (automatic since 15 Dec, from `TRANSLATIONS`); IndexNow ping runs on deploy.

### Weeks 3–4 (28 Dec–10 Jan): Portuguese (BR)
- [x] (22 Dec: all three live; only the February re-check below is still open) `/pt/gerador-de-recibo`, `/pt/gerador-de-fatura` (Brazil uses "nota fiscal" for official tax invoices — explain clearly this is not an NF-e), `/pt/gerador-de-orcamento`. Default BRL.
      - [x] `/pt/gerador-de-recibo` (19 Dec). Shared Portuguese text is in `src/lib/pt-docs.ts`; hreflang is `pt`, html lang is `pt-BR`.
      - [x] `/pt/gerador-de-orcamento` (20 Dec). Also covers "proposta comercial" (a button changes the printed title), so do not add a separate page for it. Links to the receipt with "Fazer o recibo".
      - [x] `/pt/gerador-de-fatura` (22 Dec). Five buttons (services, credit sale, monthly statement, recurring fee, foreign client); the PDF says it does not replace the nota fiscal. The quote offers "Passar para fatura", and the invoice offers "Fazer o recibo". Text in `src/lib/pt-invoice.ts`.
      - [ ] (Not before 1 Feb 2027; skip it until then.) February 2027: re-check the 2027 rules on the receipt page (MEI and DASN-Simei, CNPJ for individuals, rent) and remove the wording about 2026. Also re-check the tax FAQ on the quote page and the CNPJ answer and 2027 paragraph on the invoice page.
- [x] (23 Dec) Spanish: 3 translated profession templates (only professions with real demand).
      `/es/plantillas-de-factura/reformas`, `/disenador-grafico`, `/clases-particulares`, each with hreflang to the English
      contractor, graphic-designer and tutor templates. Text and tax notes in `src/lib/es-invoice-templates.ts`; the page is
      `src/app/es/plantillas-de-factura/[slug]/page.tsx`. There is no hub at `/es/plantillas-de-factura` yet: add one only
      together with more templates (likely next: fotógrafo, traductor, fontanero), and never copy an entry to make a new trade.

### Weeks 5–6 (11–24 Jan): Indonesian + German
- [x] (30 Dec: both pages and the terbilang page live) `/id/buat-invoice`, `/id/kwitansi-online` (kwitansi layout: "Telah terima dari", "Uang sejumlah", terbilang in Indonesian words). Default IDR, PPN.
      - [x] `/id/kwitansi-online` (26 Dec). Text in `src/lib/id-receipt.ts`, shared UI text in `src/lib/id-docs.ts`. Five buttons: Umum, Sewa / kos,
            Jasa, Jual beli, DP / uang muka. Prints "Telah terima dari / Uang sejumlah (terbilang) / Untuk pembayaran", shows the Rp10.000 meterai hint
            above Rp5.000.000, tax fields hidden. Covers "kuitansi" (KBBI spelling) in the FAQ, so no second page for that spelling.
      - [x] `/id/terbilang` (27 Dec, from New tools): Indonesian number to words. Linked from the kwitansi page and the Indonesian footer.
      - [x] `/id/buat-invoice` (29 Dec run, done on 30 Dec). Text in `src/lib/id-invoice.ts`. Five buttons: Jasa / freelance, Penjualan barang,
            DP / termin (prints INVOICE UANG MUKA), Tagihan bulanan, Klien luar negeri. Prints "Terbilang" of the total, due date 14 days, bank transfer
            block. PPN field shown but 0 (only PKP; FAQ explains 12% x DPP 11/12 = 11%). FAQ covers PPh 21 vs PPh 23 and why an invoice needs no meterai.
            "Buat kwitansi" copies it into the kwitansi page. Linked from the kwitansi and terbilang pages, Indonesian footer, site map, llms.txt.
            Next Indonesian candidates, only with evidence: a quote page (penawaran harga) or "surat jalan" (delivery note).
- [ ] `/de/rechnung-erstellen`, `/de/angebot-erstellen`, `/de/quittung-erstellen`. Default EUR, "MwSt./USt.", optional Kleinunternehmer §19 UStG note.
      - [x] `/de/rechnung-erstellen` (1 Jan 2027). Text in `src/lib/de-invoice.ts`, shared German UI in `src/lib/de-docs.ts`, locale `de` in `i18n.ts`
            (hreflang `de`, amounts 1.234,50 €, dates 01.02.2027). Four tax buttons: 19 %, 7 %, Kleinunternehmer (prints the § 34a UStDV note
            and hides the tax fields), EU-Kunde Reverse Charge (prints "Steuerschuldnerschaft des Leistungsempfängers"). Four invoice types:
            Dienstleistung, Warenverkauf, Monatliche Abrechnung, Abschlagsrechnung. A number that starts with two letters prints as USt-IdNr.
            Engine additions usable by any language: `printedNote`, `noTax` and `taxIdFieldLabel` on a preset, `pattern` in `taxIdKinds`.
            Positioning: since 1 Jan 2027 firms with more than 800.000 € turnover in 2026 must send E-Rechnungen to German businesses, all others
            from 2028. The PDF stays right for Kleinunternehmer (exempt for good), private customers, foreign customers and bills up to 250 €,
            so the page says this openly and aims at "Kleinunternehmer Rechnung". Re-check the E-Rechnung paragraph in January 2028.
            Possible later: ZUGFeRD output (PDF/A-3 with embedded XML) would make the page useful for all B2B invoices from 2028; big job, only with evidence.
      - [ ] `/de/quittung-erstellen` (Quittung with "Betrag in Worten", which needs a German amount-in-words function) and `/de/angebot-erstellen`.

### Weeks 7–8 (25 Jan–7 Feb): French + review
- [ ] `/fr/creer-une-facture`, `/fr/creer-un-devis`, `/fr/recu`. TVA, optional "TVA non applicable, art. 293 B du CGI".
- [ ] Review: which locales get impressions (use any GSC export the owner drops in `docs/gsc/`). Double down on winners.

### Weeks 9–12 (8 Feb–mid Mar): double down
- [ ] More pages in the 1–2 best locales (templates, document types, "number to words" in that language for cheques/receipts).
- [ ] English: improve pages that GSC shows on page 2 (positions 11–20) — better titles, FAQs, internal links.
- [ ] Core Web Vitals / page weight pass on generator pages.
- [ ] Consider `/it/` and `/tr/` if data supports it.

## Traffic multipliers (added 13 Dec — the daily task works these in alongside the languages)

AI crawlers: already done before this plan — `robots.ts` explicitly allows ChatGPT, Claude,
Perplexity, Gemini, Copilot, Apple, Meta, Amazon, DuckDuckGo, Mistral and others; `/llms.txt`
describes the site for AI assistants; IndexNow pings Bing/ChatGPT search/Yandex on every deploy.
Keep `/llms.txt` updated whenever new sections or languages ship.

- [ ] **Downloadable templates (Word, Excel, Google Sheets).** "invoice template word",
      "receipt template excel", "quotation format excel" are among the largest searches in this niche,
      and the site has no downloadable files. Build `/templates/<doc>-template-word|excel` pages that
      generate a real .docx/.xlsx in the browser (the `docx` and `exceljs` packages are already
      installed) plus a "use the online generator instead" call to action. Start with invoice,
      receipt, quotation. Later: the same in each new language.
      - [x] Invoice, Word and Excel (18 Dec: `/templates/invoice-template-word`, `/templates/invoice-template-excel`).
            Files and preview come from `src/lib/template-files.ts`, page copy from `src/lib/template-pages.ts`.
      - [x] Receipt, Word and Excel (21 Dec: `/templates/receipt-template-word`, `/templates/receipt-template-excel`).
            Covers payment, cash, rent and deposit receipts with a button, so do not add separate pages for those types
            unless Search Console shows demand (rent receipt is the most likely one).
      - [x] Quotation, Word and Excel (25 Dec: `/templates/quotation-template-word`, `/templates/quotation-template-excel`).
            Titles Quotation, Quote and Estimate (the estimate changes the terms and the total label), so do not add separate
            quote or estimate template pages. Valid-until date, deposit, acceptance block, Quote log with follow-up flags.
      - [ ] A real `/templates` hub page (it redirects to `/invoice-templates` now): list the six files with a short comparison.
            Only worth doing together with the next template (likely the India GST one, or Spanish files).
      - [ ] Excel GST invoice for India (HSN/SAC column, CGST and SGST or IGST): a separate, specific page, after checking the rules.
- [ ] **Embeddable widget for backlinks.** A small "free invoice/GST/late-fee calculator" embed
      (iframe snippet with a credit link) that bloggers and accountants can paste into their sites.
      Each embed = a backlink, which is what the site lacks most (authority is the main reason pages sit on page 3–5).
- [ ] **AI-answer-friendly pages.** On every generator page, a short plain-language "What is a
      proforma invoice / credit note / …" answer box near the top, with clear definitions and a
      table of required fields per country. AI assistants quote pages that answer directly.
- [ ] **"How to write an invoice in <country>" guides** for the top countries of each locale
      (required fields, tax wording) — max 1 per day, genuinely accurate, linked to the generator.
- [ ] **Number-to-words in each language** (cheques/receipts: "cantidad en letra", "valor por extenso",
      "terbilang", "Betrag in Worten") — reuse in the receipt generators. (27 Dec: standalone Indonesian page `/id/terbilang` live.) (16 Dec: Spanish done in `src/lib/amount-in-words.ts`, printed on Spanish receipts; add one function per language there. Standalone Spanish page `/es/numeros-a-letras` live since the 28 Dec run. 19 Dec: Brazilian Portuguese done in the same file, printed inside the declaration on the receipt; standalone page `/pt/valor-por-extenso` live since the 31 Dec run. German "Betrag in Worten" comes with the German pages.)
- [ ] **Keep the last documents on the device.** Quotes are not saved, so "copy to invoice" only works before the
      page is closed. Save the last few drafts in the browser (opt-in, all languages) so an accepted quote can be
      turned into an invoice days later.
- [ ] **Speed:** check generator pages ship minimal JS; lazy-load the PDF library only on "Download".
- [x] (30 Dec) **Crawl paths and honest sitemap dates.** Search Console showed Google crawls only the 70 old indexed pages and has
      never crawled the invoice or receipt generator, while the sitemap gave every URL the build time as lastmod (so after each
      deploy all 160 pages claimed to be new, and Google ignores lastmod it cannot trust). Now `<lastmod>` is the date each page
      really changed (`scripts/page-dates.mjs` writes `src/lib/page-dates.ts` from git history; pages in a hreflang group share
      the newest date). The home page (indexed) now links to the six Word and Excel templates and to every translated page, in
      that language; the two indexed blog posts link to the receipt, cash receipt, tax invoice and invoice generators.
      Next in this line: backlinks (embeddable widget) and, if the indexed count still does not grow by mid January, a review of
      which old indexed pages to noindex next.

## New tools (added 26 Dec — the daily task may add tools here without asking)

Rules: pick by evidence (real search demand, weak top 10, fits freelancers and small businesses), check the current
top results with a web search first, build it complete (working tool, copy, FAQ, metadata, schema, internal links),
and write one line here on why it was chosen. Never more than one new tool per run.
- [ ] Number to words pages, one per language, reusing `src/lib/amount-in-words.ts`: Spanish "convertir números a letras / cantidad en letra",
      Brazilian Portuguese "valor por extenso", Indonesian "terbilang" (after the kwitansi page). Why: daily searches for cheques, receipts
      and contracts, many thin competitors, and the functions already exist and are tested (see docs/RESEARCH.md, 26 Dec). Check the top 10 first.
      - [x] Indonesian `/id/terbilang` (27 Dec). Top 10 for "terbilang online rupiah" was code libraries (GitHub, Packagist, npm) and one thin
            calculator page. Rupiah with sen, plain numbers with koma, 9 other currencies, four letter cases, a # option, the "Rp2.950.000,00 (…)"
            form for deeds and receipts, and a batch box for a whole Excel column (Excel has no TERBILANG function). Logic in `src/lib/terbilang.ts`,
            copy in `src/lib/id-terbilang.ts`, tool `src/components/terbilang-tool.tsx`. hreflang group with `/tools/number-to-words`
            (`TRANSLATIONS` in `i18n.ts`): add the Spanish and Portuguese pages to that same group.
      - [x] Spanish `/es/numeros-a-letras` (28 Dec run). Top results were code libraries, VBA forum threads, dCode and one Argentine calculator.
            Mexican "PESOS 50/100 M.N." (default), euros with céntimos, 17 other currencies (with an option to drop the country: "pesos"),
            Peru "con 50/100 soles", plain numbers with "coma" or "con", three letter cases, frames ( ), Son: and ***, a "cifra y letra" line,
            and the batch box. Reads 1,250.50, 1.250,50 and 1 250 000,50. RAE rules, a country table, a legal section (LGTOC art. 16, Ley 19/1985
            art. 7, Ley 24.452). Logic in `src/lib/numeros-a-letras.ts` (money words identical to the Spanish receipts), copy in
            `src/lib/es-numeros-a-letras.ts`, tool `src/components/numeros-a-letras-tool.tsx`. In the number-to-words hreflang group.
      - [x] Portuguese `/pt/valor-por-extenso` (31 Dec run, done on 1 Jan 2027). Top results for "valor por extenso" are small calculator sites
            (valorfinal, calculacentro, yo-facturo), thin one-page-per-number sites (listtas) and grammar guides (Dicio, Toda Matéria); none has
            percentages, the formal "inteiros e décimos" form or an Excel batch box. Reais with centavos, 10 other currencies, plain numbers,
            contract percentages ("2% (dois por cento)"), letter case, frames, a "R$ 1.250,50 (…)" line and the batch box. A lone comma is always
            the decimal comma. Cheque filling steps, the "hum mil" question, Lei 7.357/1985 art. 12 and LUG art. 6. Logic in
            `src/lib/valor-por-extenso.ts` (money words shared with the receipts: `PT_CURRENCIES`, `ptInteger`, now up to trilhões), copy in
            `src/lib/pt-valor-por-extenso.ts`, tool `src/components/valor-por-extenso-tool.tsx`. In the number-to-words hreflang group.
      - [ ] Next in this line: an embeddable converter for backlinks (English, Spanish, Portuguese, Indonesian; see RESEARCH.md, 29 Dec).
- [ ] "Last checked" date on pages with tax or legal rules (freshness focus of the January 2027 core update).
      (27 Dec: first one on `/id/terbilang`, "Diperiksa terakhir: Desember 2026". 28 Dec run: `/es/numeros-a-letras`. 30 Dec: translated generator
      pages now support it (`checked` in `LocalizedDocPage`, shown under the legal section); set on `/id/buat-invoice` and `/id/kwitansi-online`.
      1 Jan 2027: `/pt/valor-por-extenso`, "Revisado pela última vez: janeiro de 2027". 1 Jan 2027 (second run): `/de/rechnung-erstellen`, "Zuletzt geprüft: Januar 2027".
      Still to do: the Spanish and Portuguese generator pages, but only after actually re-checking their rules.)

## Distribution (owner actions — needs accounts, the daily task can't do these)
- [x] **Bing Webmaster Tools** (13 Dec): sitemap was already in (145 URLs). Found 0 impressions and the
      invoice generator "Discovered but not crawled" — requested indexing for it and bulk-submitted 55 key URLs.
      Re-check URL Inspection around 20 Dec. Bing IndexNow page showed no pings received — verify
      `scripts/indexnow.mjs` actually runs on deploy (server-autodeploy.sh calls it).
- [x] **SaaSHub** (13 Dec): listed as "ToolMint.tools" (the name "ToolMint" was taken by another product),
      free queue, 4 categories, 11 competitors, description, pricing (Free), logo, screenshot. Pending approval
      (1–12 weeks). Owner: verify the SaaSHub account email, then click Verify on the listing to speed it up.
- [ ] List the site (free) on: AlternativeTo (as an alternative to Invoice Simple, Zoho Invoice,
      invoice-generator.com), SaaSHub, Product Hunt (one launch day), and G2/Capterra free listing if accepted.
- [ ] Answer real questions on Reddit (r/freelance, r/smallbusiness, r/Entrepreneur) and Quora
      when someone asks for a free invoice tool — helpful answer first, link second, never spam.
- [ ] When Spanish/Portuguese pages are live: share in Spanish/Portuguese freelancer Facebook groups.

## Owner actions (the daily task can't do these)
- [ ] **AdSense ad units:** check the site is approved in AdSense, create 2 Display units, put slot ids into `.env.production` on the server (`NEXT_PUBLIC_AD_SLOT_DOC`, `NEXT_PUBLIC_AD_SLOT_CONTENT`). Without these, no ad money at all.
- [x] (22 Dec: the 18:00 push on 21 Dec reached GitHub) **Auto-push from your PC:** run `scripts\windows\install-daily-push.bat` once.
- [x] (26 Dec: done by the owner; the 25 Dec work is pushed and live in the sitemap) (23 Dec) **Run `scripts\windows\install-daily-push.bat` once more.** The new version also pushes after a missed 18:00
      (PC asleep or off) and on battery. The pushes of 22 and 23 Dec did not happen.
- [x] (22 Dec: the live sitemap updated about 40 minutes after the 21 Dec push) **Auto-deploy on the server:** see the header of `scripts/server-autodeploy.sh` (one cron line).
- [ ] **Fiverr gig** for custom calculators (draft in `RELAUNCH-PLAN.md`) — fastest real money.
- [ ] Optional: once a week, export Search Console → Performance (last 28 days) and drop the CSV/zip into `docs/gsc/`. The daily task will use it.
