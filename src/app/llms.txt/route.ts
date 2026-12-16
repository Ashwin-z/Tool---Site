import { blogPosts } from "@/lib/blog-posts";
import { DOC_CONFIGS } from "@/lib/business-docs";
import { ES_INVOICE } from "@/lib/es-docs";
import { ES_QUOTE } from "@/lib/es-quote";
import { ES_RECEIPT } from "@/lib/es-receipt";
import { isBlogPostIndexable } from "@/lib/index-policy";
import { INVOICE_TEMPLATES } from "@/lib/invoice-templates";

/**
 * /llms.txt — a plain-markdown map of the site for AI assistants
 * (https://llmstxt.org). It tells ChatGPT, Claude, Perplexity and Gemini
 * what ToolMint is and which page answers which need.
 */
const BASE = "https://toolmint.tools";

export const dynamic = "force-static";

export function GET() {
  const docs = DOC_CONFIGS.map((d) => `- [${d.name}](${BASE}/tools/${d.slug}): ${d.shortDesc}`).join("\n");
  const spanishDocs = [ES_INVOICE, ES_QUOTE, ES_RECEIPT]
    .map((d) => `- [${d.config.h1}](${BASE}${d.path}): ${d.config.metaDescription}`)
    .join("\n");
  const templates = INVOICE_TEMPLATES.map(
    (t) => `- [${t.profession} invoice template](${BASE}/invoice-templates/${t.slug}): ${t.audience}. Opens the generator pre-filled.`,
  ).join("\n");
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
${spanishDocs}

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
