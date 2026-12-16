# Daily work log

Newest entry on top. One entry per scheduled run. The first line of the newest entry is used
as the git commit message by `scripts/windows/daily-push.bat`, so keep it short and descriptive, and never put quotes ("), & or % in it (Windows batch breaks on them).

## 2026-12-16 — Spanish receipt and quote generators
- New page `/es/generador-de-recibos`: receipts in Spanish with the amount also written in words (for example Ochocientos diecisiete euros con cuarenta céntimos; Mexican 50/100 M.N. and Peruvian con 50/100 soles styles), signature line, part payments with balance, rent receipt example, and a table of when a receipt is not enough in each country.
- New page `/es/generador-de-presupuestos`: one page for presupuesto and cotización. The country button changes the printed title, currency, tax and tax-number name. Validity date and a line for the client to accept and sign.
- The three Spanish generators are now linked: quote to invoice (Pasar a factura) and invoice to receipt (Hacer el recibo), keeping country, currency, tax and withholding.
- Fixed an old bug in all languages: downloading a receipt without tax reset the tax rate remembered for invoices to 0.
- English: no wording or URL changes apart from the new Also available in Español link on the receipt and quotation pages.
- Files: new `src/lib/{amount-in-words,es-receipt,es-quote}.ts`, `src/app/es/generador-de-recibos/page.tsx`, `src/app/es/generador-de-presupuestos/page.tsx`. Edited `src/lib/{doc-ui,es-docs,i18n}.ts`, `business-doc-generator.tsx`, `site-chrome.tsx`, `llms.txt/route.ts`, `site-map/page.tsx`.
- Checks: type-check passes. Full production build passes in a separate copy (fonts replaced by a placeholder there) and the metadata audit passes. Browser-tested the full quote, invoice, receipt path in Spanish (Mexico and Spain) and English, the PDFs, phone width, and internal links on both new pages. hreflang and sitemap entries checked.
- Facts checked today: LAU art. 17.4 rent receipts (several legal sites), cash limit of 1.000 euros and simplified invoice limits (AEAT), boleta de honorarios (SII), recibo por honorarios (SUNAT), factura C (ARCA). That an accepted quote binds both sides in Spain comes from business sites, not a statute, and is worded generally. VAT rates are those checked on 15 Dec.
- Known gaps: quotes are not saved, so Pasar a factura only works before the page is closed (added to the plan). Social share image is still in English.
- Push check: the 15 Dec work was saved at 18:02, two minutes after the 18:00 automatic push, which is why it was missed. Today's work was saved well before 18:00, so tonight's push should send both days.
- Next: Portuguese (BR), starting with `/pt/gerador-de-recibo` (add a Portuguese function to `amount-in-words.ts`), or the Word and Excel templates from Traffic multipliers, since the last two runs were both language work.
- Owner: keep the PC on and awake (plugged in if it is a laptop) at 18:00. If the Spanish pages are not live tomorrow, double-click `scripts\windows\daily-push.bat` once.
- Owner: optional, ask a Spanish speaker to read the three Spanish pages once they are live.

## 2026-12-15 — Spanish invoice generator and translation foundation
- New page `/es/generador-de-facturas`: interface, copy, FAQ, HowTo, metadata, schema and the PDF are all in Spanish. Default EUR and IVA 21.
- Country buttons (Spain, Mexico, Colombia, Argentina, Chile, Peru, other) set currency, tax name and rate, tax-number name (NIF, RFC, NIT, CUIT, RUT, RUC) and number style. Added a withholding line (IRPF in Spain).
- Foundation for all languages: one list in `src/lib/i18n.ts` drives hreflang, sitemap alternates, language links and the html lang. All generator text moved to a dictionary. Spanish pages have their own small Spanish header and footer.
- English: no URL or wording changes apart from the new Also available in Español link. Fixed an old bug on all generators: the line amount overlapped the price box.
- Files: new `src/lib/{i18n,doc-ui,es-docs}.ts`, `src/components/{html-shell,site-chrome,language-links,localized-doc-page}.tsx`, `src/app/es/generador-de-facturas/page.tsx`. Edited `layout.tsx`, `sitemap.ts`, `llms.txt/route.ts`, `site-map/page.tsx`, `business-doc-generator.tsx`, `doc-generator-page.tsx`, `web-app-schema.tsx`, `business-docs.ts`.
- Checks: type-check passes. Full production build passes in a separate copy (fonts replaced by a placeholder there). Browser-tested Spanish on desktop and phone size, plus PDFs for Spain and Colombia. Text of five English document PDFs is identical to before. Metadata audit passes.
- Tax facts checked today: AEAT invoice contents; VeriFactu deadline is now 6 Oct 2028 (RDL 43/2026, BOE 25 Nov 2026; AEAT FAQ shows the same date). Older articles say 2027. On 7 Dec a source noted that Congress had not yet ratified the decree, so re-check in January. The page says plainly that ToolMint is not a VeriFactu system and that the PDF does not replace the official e-invoice in Latin America. VAT and withholding rates came from several secondary sites, not each tax office.
- Known gaps: one tax rate per invoice; the social share image is still in English; the related links on the Spanish page go to English tools until those are translated.
- No run was logged on 14 Dec. Today the project folder was not attached to the run at first and access had to be granted.
- Next: `/es/generador-de-recibos` and `/es/generador-de-presupuestos` (add each to `TRANSLATIONS`, the Spanish footer list, `llms.txt` and `related`; turn on the quote to invoice button in Spanish).
- Deploy check: the live robots.txt already shows the 13 Dec changes, so the 13 Dec push reached the server.
- Push check: at 18:08 (UTC+5) on 15 Dec the 18:00 automatic push had not committed this work. Cause not known. Windows skips such tasks by default when a laptop is on battery or asleep at that time.
- Owner: double-click `scripts\windows\daily-push.bat` once to send this work.
- Owner: optional, ask a Spanish speaker to read the new page once it is live.

## 2026-12-13 — Pushed to GitHub and server auto-deploy prepared
- deploy-now.bat pushed commit 4d7d4d3 to GitHub from the owner PC. Server SSH refused (root needs a password, no key) so the live site is NOT updated yet.
- Registered the Windows scheduled push (install-daily-push.bat, daily 18:00).
- Owner: paste the one-line cron command from the top of scripts/server-autodeploy.sh on the server once. After that every push deploys itself within 30 minutes.

## 2026-12-13 — Bing indexing requests and SaaSHub listing
- Bing: 0 impressions so far, key pages not crawled. Requested indexing for the invoice generator and submitted 55 priority URLs.
- SaaSHub: ToolMint.tools submitted (free) with full details, logo and screenshot. Pending approval.

## 2026-12-13 — More AI crawlers allowed and traffic multipliers added to plan
- robots.ts: added Applebot, Amazonbot, DuckAssistBot, MistralAI-User, YouBot, cohere-ai, Meta-ExternalFetcher.
- GROWTH-PLAN: new Traffic multipliers (Word/Excel templates, embed widget, answer boxes, country guides) and Distribution sections.

## 2026-12-13 — Growth plan, daily task and safe auto-deploy set up
- Reviewed repo, live site and Search Console. Relaunch (invoice niche) is live since ~28 Nov; keep it.
- Added `docs/GROWTH-PLAN.md` (12-week plan: full translations ES → PT → ID → DE → FR, guardrails).
- Added `scripts/server-autodeploy.sh` (build-checked deploy with rollback, for cron) and
  `scripts/windows/daily-push.bat` + `install-daily-push.bat` (commit & push once a day from the owner's PC).
- Type-check passes.
- Next: Weeks 1–2, item 1 — locale routing design.
- Owner: run `install-daily-push.bat`, add the server cron line, set AdSense slot ids.
