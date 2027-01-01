import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_META_DESCRIPTION, organizationSchema, webSiteSchema } from "@/lib/brand";
import { DOC_CONFIGS } from "@/lib/business-docs";
import { INVOICE_TEMPLATES } from "@/lib/invoice-templates";
import { LANG_TAGS, LOCALE_NAMES, type Locale } from "@/lib/i18n";
import { TEMPLATE_PAGES } from "@/lib/template-pages";

const HOME_TITLE = "Free Invoice Generator – Quotes, Receipts & PDF | ToolMint";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: BRAND_META_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    images: ["/opengraph-image"],
    title: { absolute: HOME_TITLE },
    description: "Make an invoice, quote or receipt and download a clean PDF in under a minute. Free, no signup, no watermark.",
    url: "/",
  },
};

const businessTools = [
  { name: "Freelance Rate Calculator", href: "/tools/freelance-rate-calculator", desc: "What you need to charge per hour." },
  { name: "Late Payment Fee Calculator", href: "/tools/late-payment-fee-calculator", desc: "Interest on overdue invoices." },
  { name: "Payment Due Date Calculator", href: "/tools/payment-due-date-calculator", desc: "Net 30, Net 60 and 2/10 terms." },
  { name: "Profit Margin Calculator", href: "/tools/profit-margin-calculator", desc: "Price your work so it actually pays." },
  { name: "Break-even Calculator", href: "/tools/breakeven-calculator", desc: "How many sales until you're in profit." },
  { name: "GST / VAT Calculator", href: "/tools/gst-calculator", desc: "Add or remove tax from any price." },
  { name: "Work Hours Calculator", href: "/tools/work-hours-calculator", desc: "Total your billable hours and pay." },
  { name: "Number to Words", href: "/tools/number-to-words", desc: "Write amounts in words for cheques and receipts." },
];

const pdfTools = [
  { name: "Sign PDF", href: "/tools/sign-pdf", desc: "Sign contracts and quotes." },
  { name: "Merge PDF", href: "/tools/merge-pdf", desc: "Combine invoice + timesheet." },
  { name: "Compress PDF", href: "/tools/compress-pdf", desc: "Shrink for email and portals." },
  { name: "Protect PDF", href: "/tools/protect-pdf", desc: "Password-protect documents." },
  { name: "Image to PDF", href: "/tools/image-to-pdf", desc: "Turn receipt photos into a PDF." },
  { name: "Edit PDF", href: "/tools/edit-pdf", desc: "Fix a detail without Acrobat." },
];

/**
 * Translated pages, written in their own language (each link carries lang and hrefLang).
 * Add a page here when it ships, together with TRANSLATIONS in src/lib/i18n.ts.
 */
const otherLanguages: { locale: Exclude<Locale, "en">; intro: string; links: { name: string; href: string; desc: string }[] }[] = [
  {
    locale: "es",
    intro: "Facturas, presupuestos y recibos en español, con IVA, IRPF y la moneda de tu país.",
    links: [
      { name: "Generador de facturas", href: "/es/generador-de-facturas", desc: "Factura en PDF con IVA y retención de IRPF." },
      { name: "Generador de presupuestos", href: "/es/generador-de-presupuestos", desc: "Presupuesto o cotización lista para enviar." },
      { name: "Generador de recibos", href: "/es/generador-de-recibos", desc: "Recibo de pago con el importe en letra." },
      { name: "Números a letras", href: "/es/numeros-a-letras", desc: "Cantidad con letra para facturas y cheques." },
      { name: "Factura de reformas", href: "/es/plantillas-de-factura/reformas", desc: "Obras y reformas, con IVA del 10 % o del 21 %." },
    ],
  },
  {
    locale: "pt",
    intro: "Fatura, orçamento e recibo em português do Brasil, em reais e com Pix.",
    links: [
      { name: "Gerador de fatura", href: "/pt/gerador-de-fatura", desc: "Fatura em PDF com vencimento e dados do Pix." },
      { name: "Gerador de orçamento", href: "/pt/gerador-de-orcamento", desc: "Orçamento ou proposta comercial para o cliente." },
      { name: "Gerador de recibo", href: "/pt/gerador-de-recibo", desc: "Recibo de pagamento com o valor por extenso." },
      { name: "Valor por extenso", href: "/pt/valor-por-extenso", desc: "Números e reais por extenso para cheques e contratos." },
    ],
  },
  {
    locale: "id",
    intro: "Invoice, kwitansi dan terbilang dalam bahasa Indonesia, dalam rupiah.",
    links: [
      { name: "Buat invoice", href: "/id/buat-invoice", desc: "Invoice PDF dengan terbilang dan rekening bank." },
      { name: "Kwitansi online", href: "/id/kwitansi-online", desc: "Kwitansi dengan terbilang dan pengingat meterai." },
      { name: "Terbilang rupiah", href: "/id/terbilang", desc: "Ubah angka menjadi kata untuk kwitansi dan cek." },
    ],
  },
  {
    locale: "de",
    intro: "Rechnungen auf Deutsch, mit Umsatzsteuer, als Kleinunternehmer oder mit Reverse Charge.",
    links: [
      { name: "Rechnung erstellen", href: "/de/rechnung-erstellen", desc: "PDF-Rechnung mit allen Pflichtangaben und § 19-Hinweis." },
    ],
  },
];

const valueProps = [
  {
    title: "Done in a minute",
    desc: "Type your details once. Your business info, logo, currency and next invoice number are remembered on your device.",
  },
  {
    title: "Looks professional",
    desc: "Clean, branded PDFs with your logo and colour — the kind clients pay without asking questions.",
  },
  {
    title: "Works the way you're paid",
    desc: "25+ currencies, any tax name and rate, discounts, deposits and part-payments. Quote → invoice → receipt in one click.",
  },
  {
    title: "Private",
    desc: "Documents are created in your browser. Nothing you type is uploaded or stored on our servers.",
  },
];

const faqs = [
  {
    q: "Is ToolMint's invoice generator really free?",
    a: "Yes — free for personal and business use, with no signup, no limits and no watermark. A small “Made with ToolMint” footer line is on by default and can be switched off with one click.",
  },
  {
    q: "Do I need an account?",
    a: "No. Your business details are saved in your own browser so they're pre-filled next time. Clear your browser data and they're gone.",
  },
  {
    q: "Can I add my logo and use my own currency?",
    a: "Yes. Upload a PNG or JPG logo, choose your brand colour, and invoice in USD, EUR, GBP, AED, SAR, PKR, INR, NGN and many more.",
  },
  {
    q: "What documents can I make?",
    a: "Invoices, tax (VAT/GST) invoices, proforma invoices, quotations, estimates, receipts, sales and cash receipts, purchase orders, delivery notes and credit notes.",
  },
];

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const docs = DOC_CONFIGS.filter((d) => d.slug !== "invoice-generator");

  return (
    <div className="noise">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto max-w-6xl px-6 pb-16 pt-14">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6c63ff]/30 bg-[#6c63ff]/12 px-3 py-1 text-xs text-[#b6b2ff]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6c63ff]" />
          100% free · No signup · No watermark
        </div>

        <h1 className="font-display max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-6xl">
          Free invoice generator for{" "}
          <span className="bg-gradient-to-r from-[#7c6fff] via-[#ff6584] to-[#ffa640] bg-clip-text text-transparent">
            freelancers &amp; small businesses
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
          Make an invoice, quote or receipt, watch it build in a live preview, and download a clean PDF in under a minute. Your
          details are remembered for next time — and nothing you type ever leaves your browser.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/tools/invoice-generator"
            className="rounded-xl px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            Create an invoice →
          </Link>
          <Link
            href="/invoice-templates"
            className="rounded-xl border px-6 py-3.5 text-base font-medium text-foreground transition hover:border-white/30"
            style={{ borderColor: "var(--border-strong)" }}
          >
            Browse templates
          </Link>
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Every document you need to get paid</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((d) => (
              <Link
                key={d.slug}
                href={`/tools/${d.slug}`}
                className="rounded-xl border border-white/10 bg-white/[.02] p-4 transition hover:-translate-y-0.5 hover:border-white/20"
              >
                <h3 className="font-semibold text-foreground">{d.name}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">{d.shortDesc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Invoice templates for your trade</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            Open an invoice already filled with the line items and payment terms your line of work uses.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {INVOICE_TEMPLATES.map((t) => (
              <Link
                key={t.slug}
                href={`/invoice-templates/${t.slug}`}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-foreground transition hover:border-white/30"
              >
                {t.profession}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Templates for Word and Excel</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            Prefer to fill in a file yourself? Pick a design and currency and download an editable .docx or .xlsx. The Excel files
            do the sums for you.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATE_PAGES.map((t) => (
              <Link
                key={t.slug}
                href={`/templates/${t.slug}`}
                className="rounded-xl border border-white/10 bg-white/[.02] p-4 transition hover:-translate-y-0.5 hover:border-white/20"
              >
                <h3 className="font-semibold text-foreground">{t.name}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">{t.shortDesc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">In Spanish, Portuguese, Indonesian and German</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            These pages are written in their own language, with the local tax terms, currency and document layout.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {otherLanguages.map((group) => (
              <div key={group.locale} lang={LANG_TAGS[group.locale]} className="rounded-2xl border border-white/10 bg-white/[.02] p-5">
                <h3 className="font-display text-lg font-bold text-foreground">{LOCALE_NAMES[group.locale]}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">{group.intro}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} hrefLang={group.locale} className="text-sm font-semibold text-[#6c63ff] hover:underline">
                        {l.name}
                      </Link>
                      <p className="text-xs leading-5 text-muted">{l.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Why freelancers use ToolMint</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {valueProps.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[.02] p-5">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">Business calculators</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {businessTools.map((t) => (
                <Link key={t.href} href={t.href} className="rounded-xl border border-white/10 bg-white/[.02] p-4 transition hover:border-white/20">
                  <h3 className="text-sm font-semibold text-foreground">{t.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">{t.desc}</p>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">PDF tools for your paperwork</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {pdfTools.map((t) => (
                <Link key={t.href} href={t.href} className="rounded-xl border border-white/10 bg-white/[.02] p-4 transition hover:border-white/20">
                  <h3 className="text-sm font-semibold text-foreground">{t.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">{t.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-[#6c63ff]/30 bg-[#6c63ff]/10 p-6 md:p-8">
          <h2 className="font-display text-2xl font-bold text-foreground">Need a calculator or quote tool on your own website?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
            We build custom price calculators and instant-quote forms that capture leads for your business. Fixed prices, delivered
            in days.
          </p>
          <Link href="/custom-tools" className="mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ background: "var(--accent)" }}>
            See packages
          </Link>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Frequently asked questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="font-semibold text-foreground">{faq.q}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted">{faq.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-muted">
            Looking for something else? <Link href="/tools" className="text-[#6c63ff] hover:underline">Browse all tools</Link>.
          </p>
        </section>
      </main>
    </div>
  );
}
