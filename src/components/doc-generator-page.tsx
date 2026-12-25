import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/ad-slot";
import BusinessDocGenerator from "@/components/business-doc-generator";
import LanguageLinks from "@/components/language-links";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import WebAppSchema from "@/components/web-app-schema";
import { DOC_CONFIGS, getDocConfig } from "@/lib/business-docs";
import { languageAlternates } from "@/lib/i18n";
import { INVOICE_TEMPLATES } from "@/lib/invoice-templates";
import { withBrand } from "@/lib/seo";
import { getToolBySlug } from "@/lib/tool-categories";

export function docMetadata(slug: string): Metadata {
  const cfg = getDocConfig(slug);
  return {
    title: cfg.metaTitle,
    description: cfg.metaDescription,
    keywords: cfg.keywords,
    alternates: { canonical: `/tools/${slug}`, languages: languageAlternates(`/tools/${slug}`) },
    openGraph: {
      images: ["/opengraph-image"],
      title: withBrand(cfg.metaTitle),
      description: cfg.metaDescription,
      url: `/tools/${slug}`,
    },
    twitter: { card: "summary_large_image" },
  };
}

function withArticle(noun: string): string {
  return `${/^[aeiou]/i.test(noun) ? "an" : "a"} ${noun}`;
}

function relatedName(slug: string): { name: string; desc: string } | null {
  const doc = DOC_CONFIGS.find((d) => d.slug === slug);
  if (doc) return { name: doc.name, desc: doc.shortDesc };
  const tool = getToolBySlug(slug);
  return tool ? { name: tool.name, desc: tool.desc } : null;
}

export default function DocGeneratorPage({ slug }: { slug: string }) {
  const cfg = getDocConfig(slug);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cfg.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to make ${withArticle(cfg.docTitle.toLowerCase())} online`,
    step: [
      { "@type": "HowToStep", name: "Add your details", text: `Enter your business details under “${cfg.fromLabel}” and the other party under “${cfg.toLabel}”.` },
      { "@type": "HowToStep", name: "List the items", text: "Add each product or service with its quantity and price." },
      { "@type": "HowToStep", name: "Set tax and currency", text: "Choose your currency and add tax or discount if needed." },
      { "@type": "HowToStep", name: "Download the PDF", text: "Check the live preview and download the PDF to send or print." },
    ],
  };
  const showTemplates = cfg.kind === "invoice" || cfg.kind === "quote" || cfg.kind === "estimate";

  return (
    <>
      <WebAppSchema slug={slug} name={cfg.name} description={cfg.metaDescription} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-28 pt-10 sm:px-6 lg:pb-10">
        <ToolBreadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Business Documents", href: "/tools/business-documents" },
            { name: cfg.name },
          ]}
        />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">{cfg.h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{cfg.intro}</p>
        <p className="mt-2 text-xs font-medium text-muted">Free · No signup · No watermark · Any currency · Works on phone</p>
        <LanguageLinks path={`/tools/${slug}`} label="Also available in:" className="mt-2" />

        <div className="mt-8">
          <BusinessDocGenerator slug={slug} />
        </div>

        <AdSlot slotKey="doc-below-tool" className="mt-12" />

        <div className="mx-auto max-w-4xl">
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              What to include on {withArticle(cfg.docTitle.toLowerCase())}
            </h2>
            <ul className="mt-5 space-y-3">
              {cfg.mustInclude.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-7 text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          {showTemplates && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Start from a ready-made template
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                Each template opens this generator pre-filled with typical line items and payment terms for that line of work.
              </p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {INVOICE_TEMPLATES.slice(0, 12).map((t) => (
                  <Link
                    key={t.slug}
                    href={`/invoice-templates/${t.slug}`}
                    className="rounded-lg border border-white/10 bg-white/[.02] px-4 py-3 text-sm text-foreground transition hover:border-white/25"
                  >
                    {t.profession} invoice template
                  </Link>
                ))}
              </div>
              <Link href="/invoice-templates" className="mt-4 inline-block text-sm font-medium text-[#6c63ff] hover:underline">
                See all invoice templates →
              </Link>
              {cfg.kind === "invoice" && (
                <p className="mt-4 text-sm leading-7 text-muted">
                  Prefer to edit a file yourself? Download the{" "}
                  <Link href="/templates/invoice-template-word" className="font-medium text-[#6c63ff] hover:underline">
                    invoice template for Word
                  </Link>{" "}
                  or the{" "}
                  <Link href="/templates/invoice-template-excel" className="font-medium text-[#6c63ff] hover:underline">
                    invoice template for Excel
                  </Link>
                  , which adds up the totals for you.
                </p>
              )}
              {(cfg.kind === "quote" || cfg.kind === "estimate") && (
                <p className="mt-4 text-sm leading-7 text-muted">
                  Prefer to edit a file yourself? Download the{" "}
                  <Link href="/templates/quotation-template-word" className="font-medium text-[#6c63ff] hover:underline">
                    quotation template for Word
                  </Link>{" "}
                  or the{" "}
                  <Link href="/templates/quotation-template-excel" className="font-medium text-[#6c63ff] hover:underline">
                    quotation template for Excel
                  </Link>
                  , which works out the deposit and keeps a log of the quotes you send. Both also come as an estimate.
                </p>
              )}
            </section>
          )}

          {(cfg.kind === "receipt" || cfg.kind === "cash-receipt") && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Prefer a Word or Excel file?
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                Download the{" "}
                <Link href="/templates/receipt-template-word" className="font-medium text-[#6c63ff] hover:underline">
                  receipt template for Word
                </Link>{" "}
                to print and sign, or the{" "}
                <Link href="/templates/receipt-template-excel" className="font-medium text-[#6c63ff] hover:underline">
                  receipt template for Excel
                </Link>
                , which works out part payments and keeps a list of your receipts. Both come in payment, cash, rent and deposit
                versions.
              </p>
            </section>
          )}

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Frequently asked questions</h2>
            <dl className="mt-6 space-y-6">
              {cfg.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-sm leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Related tools</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {cfg.related.map((s) => {
                const r = relatedName(s);
                if (!r) return null;
                return (
                  <Link
                    key={s}
                    href={`/tools/${s}`}
                    className="rounded-xl border border-white/10 bg-white/[.02] p-4 transition hover:-translate-y-0.5 hover:border-white/20"
                  >
                    <h3 className="font-semibold text-foreground">{r.name}</h3>
                    <p className="mt-1 text-xs leading-5 text-muted">{r.desc}</p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="mt-14 rounded-2xl border border-[#6c63ff]/30 bg-[#6c63ff]/10 p-6">
            <h2 className="font-display text-xl font-bold text-foreground">Want a calculator or quote tool on your own website?</h2>
            <p className="mt-2 text-sm leading-7 text-muted">
              We build custom price calculators, instant-quote forms and booking estimators that turn visitors into leads.
            </p>
            <Link href="/custom-tools" className="mt-4 inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ background: "var(--accent)" }}>
              See custom tool packages
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
