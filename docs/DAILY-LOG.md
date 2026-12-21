# Daily work log

Newest entry on top. One entry per scheduled run. The first line of the newest entry is used
as the git commit message by `scripts/windows/daily-push.bat`, so keep it short and descriptive, and never put quotes ("), & or % in it (Windows batch breaks on them).

## 2026-12-21 — Downloadable receipt templates for Word and Excel
- New page `/templates/receipt-template-word`: an editable one-page .docx in three designs and six colours, with a signature line. Four types as buttons: receipt, cash receipt, rent receipt and deposit receipt. Each changes the title, the hint in the first line, one detail at the top right and the note.
- New page `/templates/receipt-template-excel`: the same four types. It works out tax, part payments and the balance still due, and shows Paid in full, Part payment or Overpaid. Also has a list of payment methods, a Receipt log sheet (this month, all receipts, cash) and a How to use sheet. No macros.
- Links to both pages added to the menu, footer, receipt generator, cash receipt generator, invoice templates page and site map. sitemap.xml and llms.txt pick them up by themselves.
- Why this and not Portuguese: the last two runs were language work, and rule 8 asks for a traffic multiplier about every third run. Quotation templates were left for another day so each document gets its own proper page.
- Files: edited `src/lib/{template-files,template-pages}.ts`, `src/components/{template-download,doc-generator-page,site-nav,mobile-sidebar,site-footer}.tsx`, `src/app/templates/[slug]/page.tsx`, `src/app/invoice-templates/page.tsx`, `src/app/site-map/page.tsx`. No new source files.
- Checks: type-check passes. Full production build passes in a separate copy (fonts replaced by a placeholder there) and the metadata audit passes. Browser-tested all four types in both formats, every link in the main part of both pages, and phone width. Excel formulas recalculated with test numbers (part payments, discount, tax, overpayment, log totals) and were correct. 72 invoice files made before and after the change have identical contents, so the invoice templates still work as before.
- Not tested: the files were opened in LibreOffice, not in Microsoft Word, Excel, Google Docs or Google Sheets. The tip on printing two copies on one sheet in Word is from general knowledge.
- Facts checked today: Australian receipt rules (business.gov.au), UK VAT invoices from retailers (VAT Notice 700/21), New York rent receipts (Real Property Law 235-e, on Justia), US receipts for travel costs (26 CFR 1.274-5, search results only).
- Push check: still nothing pushed since 16 Dec, and the live sitemap (fetched today) has no Word or Excel templates and no Portuguese pages. The work of 18, 19, 20 and 21 Dec is waiting on this PC. The git folder was last touched at 18:00 on 18 Dec, when there was nothing new to send, so the task seems to have run that day but not on 19 or 20 Dec.
- Disk check: the drive that holds this folder is almost full, about 0.2 GB free of 238 GB. That could make pushes, Windows updates or saving files fail. It is not proven to be the reason for the missed pushes.
- Next: `/pt/gerador-de-fatura`. After that, quotation templates for Word and Excel (see the notes in the plan).
- Owner: first free up some space on the C: drive (empty the Recycle Bin, clear Downloads, or use Settings, System, Storage). Aim for at least 10 GB.
- Owner: then double-click `scripts\windows\daily-push.bat` once (in the tool-site folder). This sends all four days of work, and the site should update within about 30 minutes.

## 2026-12-20 — Portuguese quote generator for Brazil
- New page `/pt/gerador-de-orcamento`: interface, copy, FAQ, HowTo, metadata, schema and the PDF are all in Brazilian Portuguese. Default currency is the real (BRL) and the suggested validity is 15 days.
- Five buttons: service, building work, repair, products, and project or freelance. They change the example text, the suggested lines (labour and materials, or labour and parts) and the printed title. The last one prints Proposta comercial, so that search term is covered without a second page.
- The PDF has blanks for start and end dates, form of payment and the approval of the client, to fill in on screen or by hand.
- A button copies the quote into the Portuguese receipt (Fazer o recibo). It works only while the page is open, because quotes are not saved, and the page says so.
- The English and Spanish quote pages now link to the Portuguese one, and the Portuguese receipt links to the new page instead of the English quote tool. No other wording or URL changes there.
- Files: new `src/lib/pt-quote.ts`, `src/app/pt/gerador-de-orcamento/page.tsx`. Edited `src/lib/{i18n,pt-receipt,es-docs}.ts` (es-docs: only a type, so tables can have fewer than four columns), `src/components/site-chrome.tsx`, `llms.txt/route.ts`, `site-map/page.tsx`.
- Checks: type-check passes. Full production build passes in a separate copy (fonts replaced by a placeholder there) and the metadata audit passes. Browser-tested the five buttons, PDFs, deposit and discount, quote to receipt, next number, all links and phone width, and made one document each on the English quote, Spanish quote, Spanish invoice and Portuguese receipt pages. hreflang and sitemap entries checked.
- Facts checked today: consumer code arts. 39, 40 and 70 (Idec, Decon Ceara and legal reference sites) and Codigo Civil arts. 427 and 431 (legal reference sites). planalto.gov.br itself was not opened. Consumer bodies disagree on charging for a quote, and the page says so.
- Known gaps: the advice on showing taxes is general because rules change in 2027 (February re-check is in the plan). Social share image is still in English.
- Push check: the 19 Dec push did not run. The newest commit, on this PC and on GitHub, is from 16 Dec. The live sitemap (copy fetched today) has no Word or Excel template pages and no Portuguese pages. So the work of 18, 19 and 20 Dec is waiting on this PC. The cause is not known; Windows skips the task by default if the PC is off, asleep or on battery at 18:00.
- Next: a traffic multiplier (receipt and quotation templates for Word and Excel), then `/pt/gerador-de-fatura`.
- Owner: double-click `scripts\windows\daily-push.bat` once (in the tool-site folder). This sends all three days of work, and the site should update within about 30 minutes.
- Owner: optional, ask a Brazilian Portuguese speaker to read both Portuguese pages once they are live.

## 2026-12-19 — Portuguese receipt generator for Brazil
- New page `/pt/gerador-de-recibo`: interface, copy, FAQ, HowTo, metadata, schema and the PDF are all in Brazilian Portuguese. Default currency is the real (BRL) and default payment method is Pix.
- Five receipt types as buttons: simple, service, rent, sale, and down payment or instalment. Each changes the printed title and shows a short tip. Rent also suggests lines for the rent of the month, condominium and IPTU. Lines the visitor has typed or priced are never replaced.
- The receipt writes the traditional Brazilian sentence by itself (Recebi de ... a quantia de ...), with the amount in words. It switches to the company wording when the receiver enters a CNPJ, and labels CPF and CNPJ correctly.
- Tax fields are hidden in Portuguese, because adding a tax on top of a Brazilian receipt would be wrong.
- The English and Spanish receipt pages now link to the Portuguese one. No other wording or URL changes there.
- Files: new `src/lib/{pt-docs,pt-receipt}.ts`, `src/app/pt/gerador-de-recibo/page.tsx`. Edited `src/lib/{i18n,doc-ui,business-docs,amount-in-words}.ts`, `src/components/{business-doc-generator,html-shell,localized-doc-page,site-chrome}.tsx`, `llms.txt/route.ts`, `site-map/page.tsx`.
- Checks: type-check passes. Full production build passes in a separate copy (fonts replaced by a placeholder there) and the metadata audit passes. Browser-tested the Portuguese page (rent and part payment, PDFs, new blank, remembered details, phone width, all links) and made one receipt each in Spanish and English to confirm they still work. hreflang and sitemap entries checked. About 40 amounts in words checked by eye.
- Facts checked today: receipt contents (Codigo Civil arts. 319 and 320, legal reference sites), itemised rent receipts (Lei 8.245 art. 22, planalto.gov.br), Receita Saude for health professionals, gov.br signature, rent rules for individuals, and the CNPJ duty for individuals from 1 Jan 2027 (all Receita Federal or gov.br pages). The MEI change on 1 Jan 2027 comes mainly from several accounting sites; gov.br confirms only the DASN-Simei part.
- Known gaps: the 2027 tax rules are new and may be adjusted, so the page keeps them general and a February re-check is in the plan. The related links go to English tools until the other Portuguese pages exist. Social share image is still in English.
- Deploy check: the Word and Excel template pages from 18 Dec were not in the live sitemap (copy fetched on 18 Dec), as expected. They should go out tonight together with this page.
- Next: `/pt/gerador-de-orcamento`, then `/pt/gerador-de-fatura`. The run after that should be a traffic multiplier (receipt and quotation templates for Word and Excel).
- Owner: keep the PC on and awake at 18:00 today so the push can run.
- Owner: optional, ask a Brazilian Portuguese speaker to read the page once it is live.

## 2026-12-18 — Downloadable invoice templates for Word and Excel
- New page `/templates/invoice-template-word`: an editable .docx in three designs and six colours. The visitor picks currency, tax line, paper size (A4 or Letter), the title Invoice or Tax invoice, and a blank or filled-in version.
- New page `/templates/invoice-template-excel`: the same choices, with formulas for line amounts, discount, tax, total, due date and balance due. Also has an Invoice log sheet (Open, Overdue or Paid) and a short How to use sheet. No macros.
- Files are made in the browser and nothing is uploaded. Business details saved in the invoice generator are filled in automatically. The large Word and Excel libraries load only when Download is clicked.
- Links to both pages added to the menu, footer, invoice generator page, invoice templates page, site map, sitemap.xml and llms.txt. `/templates` redirects (temporarily) to `/invoice-templates`. Corrected the menu text from 18 to 19 professions.
- Why this and not Portuguese: the last two runs were language work, and rule 8 asks for a traffic multiplier about every third run.
- Files: new `src/lib/{template-files,template-pages}.ts`, `src/components/template-download.tsx`, `src/app/templates/[slug]/page.tsx`. Edited `next.config.ts`, `sitemap.ts`, `llms.txt/route.ts`, `site-map/page.tsx`, `invoice-templates/page.tsx`, `doc-generator-page.tsx`, `site-nav.tsx`, `mobile-sidebar.tsx`, `site-footer.tsx`.
- Checks: type-check passes. Full production build passes in a separate copy (fonts replaced by a placeholder there) and the metadata audit passes. Browser-tested both downloads, saved details, phone width, light and dark mode, and every link in the main part of both pages. Formulas were recalculated with test numbers and were correct.
- Not tested: the files were opened in LibreOffice, not in Microsoft Word, Excel, Google Docs or Google Sheets, which are not available here.
- Facts checked today: UK invoice contents (GOV.UK) and Australian tax invoice contents (ATO). Other countries are worded generally.
- Known gaps: one tax rate per invoice; no logo in the files (the pages explain how to add one).
- Deploy check: the three Spanish pages are in the live sitemap, so the 16 Dec push and the automatic server deploy both worked. No run was logged on 17 Dec.
- Push timing: this run finished after the 18:00 push, so this work goes out with the next push at 18:00 on 19 Dec.
- Next: Portuguese (BR), starting with `/pt/gerador-de-recibo`. After that, receipt and quotation templates for Word and Excel.
- Owner: nothing is required. If you have Word or Excel, download one file from each page once they are live and check that it opens and looks right.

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
