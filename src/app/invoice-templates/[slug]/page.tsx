import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/ad-slot";
import BusinessDocGenerator from "@/components/business-doc-generator";
import LanguageLinks from "@/components/language-links";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import { languageAlternates } from "@/lib/i18n";
import { INVOICE_TEMPLATES, getInvoiceTemplate } from "@/lib/invoice-templates";
import { clampDescription, withBrand } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return INVOICE_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getInvoiceTemplate(slug);
  if (!t) return {};
  const title = `${t.profession} Invoice Template – Free, Editable PDF`;
  const description = clampDescription(
    `Free ${t.profession.toLowerCase()} invoice template with typical line items already filled in. Edit online, add your logo and download a PDF. No signup.`,
  );
  return {
    title,
    description,
    alternates: { canonical: `/invoice-templates/${t.slug}`, languages: languageAlternates(`/invoice-templates/${t.slug}`) },
    openGraph: { images: ["/opengraph-image"], title: withBrand(title), description, url: `/invoice-templates/${t.slug}` },
    twitter: { card: "summary_large_image" },
  };
}

export default async function InvoiceTemplatePage({ params }: Props) {
  const { slug } = await params;
  const t = getInvoiceTemplate(slug);
  if (!t) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const others = INVOICE_TEMPLATES.filter((o) => o.slug !== t.slug).slice(0, 9);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-28 pt-10 sm:px-6 lg:pb-10">
        <ToolBreadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Invoice Templates", href: "/invoice-templates" },
            { name: `${t.profession} Invoice Template` },
          ]}
        />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">
          {t.profession} Invoice Template
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{t.intro}</p>
        <p className="mt-2 text-xs text-muted">
          For: {t.audience}. The example rates are placeholders — replace them with your own before downloading.
        </p>
        <LanguageLinks path={`/invoice-templates/${t.slug}`} label="Also in:" className="mt-2" />

        <div className="mt-8">
          <BusinessDocGenerator slug="invoice-generator" initial={{ items: t.items, terms: t.terms, notes: t.notes }} />
        </div>

        <AdSlot slotKey="content" className="mt-12" />

        <div className="mx-auto max-w-4xl">
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              How {t.profession.toLowerCase()} work is usually billed
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">{t.billing}</p>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Tips for a {t.profession.toLowerCase()} invoice that gets paid
            </h2>
            <ul className="mt-5 space-y-3">
              {t.tips.map((tip) => (
                <li key={tip} className="flex gap-3 text-sm leading-7 text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Questions</h2>
            <dl className="mt-6 space-y-6">
              {t.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-sm leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">More invoice templates</h2>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/invoice-templates/${o.slug}`}
                  className="rounded-lg border border-white/10 bg-white/[.02] px-4 py-3 text-sm text-foreground transition hover:border-white/25"
                >
                  {o.profession}
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-4 text-sm">
              <Link href="/tools/quotation-generator" className="font-medium text-[#6c63ff] hover:underline">
                Need a quote first? Quotation Generator →
              </Link>
              <Link href="/tools/receipt-generator" className="font-medium text-[#6c63ff] hover:underline">
                Got paid? Receipt Generator →
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
