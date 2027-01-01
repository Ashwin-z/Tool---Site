import { blogPosts } from "@/lib/blog-posts";
import { DOC_CONFIGS } from "@/lib/business-docs";
import { DE_INVOICE } from "@/lib/de-invoice";
import { ES_INVOICE, type LocalizedDocPage } from "@/lib/es-docs";
import { ES_INVOICE_TEMPLATES, esTemplatePath } from "@/lib/es-invoice-templates";
import { ES_QUOTE } from "@/lib/es-quote";
import { ES_RECEIPT } from "@/lib/es-receipt";
import { isBlogPostIndexable } from "@/lib/index-policy";
import { INVOICE_TEMPLATES } from "@/lib/invoice-templates";
import { PT_INVOICE } from "@/lib/pt-invoice";
import { PT_QUOTE } from "@/lib/pt-quote";
import { PT_RECEIPT } from "@/lib/pt-receipt";
import { ID_INVOICE } from "@/lib/id-invoice";
import { ID_RECEIPT } from "@/lib/id-receipt";
import { ES_NUMEROS } from "@/lib/es-numeros-a-letras";
import { ID_TERBILANG } from "@/lib/id-terbilang";
import { PT_EXTENSO } from "@/lib/pt-valor-por-extenso";
import { TEMPLATE_PAGES } from "@/lib/template-pages";

/**
 * /llms.txt — a plain-markdown map of the site for AI assistants
 * (https://llmstxt.org). It tells ChatGPT, Claude, Perplexity and Gemini
 * what ToolMint is and which page answers which need.
 */
const BASE = "https://toolmint.tools";

export const dynamic = "force-static";

export function GET() {
  const docs = DOC_CONFIGS.map((d) => `- [${d.name}](${BASE}/tools/${d.slug}): ${d.shortDesc}`).join("\n");
  const translated = (pages: LocalizedDocPage[]) =>
    pages.map((d) => `- [${d.config.h1}](${BASE}${d.path}): ${d.config.metaDescription}`).join("\n");
  const templates = INVOICE_TEMPLATES.map(
    (t) => `- [${t.profession} invoice template](${BASE}/invoice-templates/${t.slug}): ${t.audience}. Opens the generator pre-filled.`,
  ).join("\n");
  const esTemplates = ES_INVOICE_TEMPLATES.map((t) => `- [${t.h1}](${BASE}${esTemplatePath(t)}): ${t.metaDescription}`).join("\n");
  const files = TEMPLATE_PAGES.map((p) => `- [${p.name}](${BASE}/templates/${p.slug}): ${p.shortDesc}`).join("\n");
  const guides = blogPosts
    .filter((p) => p.category === "Invoicing")
    .map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.description}`)
    .join("\n");
  const pdfGuides = blogPosts
    .filter((p) => p.category !== "Invoicing" && isBlogPostIndexable(p))
    .slice(0, 12)
    .map((p) => `- [${p.title}](${BASE}/blog/${p.slug})`)
    .join("\n");

  const body = `# ToolMint

> ToolMint (toolmint.tools) is a free invoice, quotation and receipt generator for freelancers and small businesses. Every document is created in the browser and downloaded as a PDF — no account, no watermark, any of 28 currencies, with the user's logo, tax and discount. Business details and document numbering are remembered on the user's device, and quotes convert to invoices and invoices to receipts in one click.

Key facts:
- Free for personal and commercial use, no sign-up, no limit on documents.
- Nothing the user types is uploaded; PDFs are generated client-side.
- Supports VAT/GST tax invoices, proforma invoices, credit notes, purchase orders and delivery notes as well as invoices, quotes and receipts.
- Currencies include USD, EUR, GBP, CAD, AUD, AED, SAR, PKR, INR, NGN, ZAR and more.

## Document generators
${docs}

## Document generators in Spanish (Español)
Each has presets for Spain, Mexico, Colombia, Argentina, Chile and Peru (currency, tax, tax-number name). Receipts also print the amount in words in Spanish.
${translated([ES_INVOICE, ES_QUOTE, ES_RECEIPT])}
Spanish invoice templates by profession (they open the Spanish invoice generator pre-filled and explain Spanish VAT and IRPF for that trade):
${esTemplates}
Spanish numbers to words ("cantidad con letra"): Mexican "PESOS 50/100 M.N." form for facturas and cheques, euros with céntimos, 17 other currencies, plain numbers with decimals, RAE spelling rules, and a batch box for a whole Excel column.
- [${ES_NUMEROS.h1}](${BASE}${ES_NUMEROS.path}): ${ES_NUMEROS.metaDescription}

## Document generators in Brazilian Portuguese (Português)
The invoice ("fatura", a billing document that is clearly not a "nota fiscal") has versions for services, credit sales, monthly statements, recurring fees and foreign clients, with a due date and Pix details, and can be turned into a receipt. The quote has versions for services, building work, repairs, products and projects (titled "Proposta comercial"), with a validity date and a space for approval, and can be copied into an invoice or a receipt. The receipt has versions for simple payments, services, rent, sales and part payments. It writes the traditional "Recebi de… a quantia de…" declaration with the amount in words.
${translated([PT_INVOICE, PT_QUOTE, PT_RECEIPT])}
Brazilian Portuguese numbers to words ("valor por extenso"): reais with centavos, 10 other currencies, plain numbers (with "vírgula" or the formal "inteiros e décimos" form), contract percentages ("2% (dois por cento)"), the cheque filling rules, Lei 7.357/1985 art. 12, and a batch box for a whole Excel column.
- [${PT_EXTENSO.h1}](${BASE}${PT_EXTENSO.path}): ${PT_EXTENSO.metaDescription}

## Document generators in Indonesian (Bahasa Indonesia)
The receipt ("kwitansi") writes the traditional "Telah terima dari / Uang sejumlah / Untuk pembayaran" lines with the amount in Indonesian words (terbilang), in rupiah by default. Versions for general payments, rent (including "kos" rooms), services, sales and down payments. It reminds the user of the Rp10.000 stamp duty (bea meterai) on receipts above Rp5.000.000.
The invoice prints the total in words ("Terbilang"), a due date and bank details, with versions for services and freelancers, sales of goods, down payments and progress billing, monthly fees and foreign clients. PPN is optional (only for registered PKP businesses) and the page explains PPh 21 and PPh 23 withholding. A paid invoice can be turned into a kwitansi.
${translated([ID_INVOICE, ID_RECEIPT])}
- [${ID_TERBILANG.h1}](${BASE}${ID_TERBILANG.path}): ${ID_TERBILANG.metaDescription}

## Document generators in German (Deutsch)
The invoice ("Rechnung") is written for Germany: 19 % or 7 % VAT (USt.), the Kleinunternehmer option (§ 19 UStG; no VAT, and the required note on the exemption is printed automatically) and reverse charge for services to businesses in other EU countries ("Steuerschuldnerschaft des Leistungsempfängers"). Versions for services, sales of goods, monthly billing and progress invoices (Abschlagsrechnung). The page lists the mandatory details of § 14 UStG and explains when German business customers need an E-Rechnung (from 2027 or 2028) instead of a PDF.
${translated([DE_INVOICE])}

## Downloadable templates (Word and Excel)
Editable files generated in the browser with the chosen currency, tax line, paper size and design. No signup, no macros. Both open in Google Docs or Google Sheets.
${files}

## Invoice templates by profession
${templates}

## Freelancer calculators
- [Freelance Rate Calculator](${BASE}/tools/freelance-rate-calculator): minimum hourly and day rate from target income, expenses, tax, time off and billable hours.
- [Late Payment Fee Calculator](${BASE}/tools/late-payment-fee-calculator): interest and fees on an overdue invoice; adds the charges to a new invoice.
- [Payment Due Date Calculator](${BASE}/tools/payment-due-date-calculator): due dates for Net 7–90, EOM and the real cost of 2/10 net 30 discounts.
- [Profit Margin Calculator](${BASE}/tools/profit-margin-calculator): margin vs markup and selling price from cost.
- [GST / VAT Calculator](${BASE}/tools/gst-calculator): add or remove tax from a price.

## Guides
${guides}

## PDF tools for business paperwork
- [Sign PDF](${BASE}/tools/sign-pdf), [Merge PDF](${BASE}/tools/merge-pdf), [Compress PDF](${BASE}/tools/compress-pdf), [Protect PDF](${BASE}/tools/protect-pdf) — all run in the browser.

## Optional
${pdfGuides}
- [Custom calculators for business websites](${BASE}/custom-tools): ToolMint builds custom price calculators and instant-quote tools.
`;
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
