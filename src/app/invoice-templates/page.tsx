import type { Metadata } from "next";
import Link from "next/link";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import { INVOICE_TEMPLATES } from "@/lib/invoice-templates";
import { withBrand } from "@/lib/seo";
import { TEMPLATE_PAGES } from "@/lib/template-pages";

const title = "Free Invoice Templates by Profession – Editable PDF";
const description =
  "Free invoice templates for freelancers, contractors and small businesses — web developers, photographers, plumbers, cleaners, tutors and more. Edit online and download a PDF.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/invoice-templates" },
  openGraph: { images: ["/opengraph-image"], title: withBrand(title), description, url: "/invoice-templates" },
  twitter: { card: "summary_large_image" },
};

export default function InvoiceTemplatesHub() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Invoice templates by profession",
    itemListElement: INVOICE_TEMPLATES.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://toolmint.tools/invoice-templates/${t.slug}`,
      name: `${t.profession} invoice template`,
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
        <ToolBreadcrumbs items={[{ name: "Home", href: "/" }, { name: "Invoice Templates" }]} />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">
          Free Invoice Templates by Profession
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">
          Pick your line of work and the invoice opens with the line items, payment terms and notes that trade normally uses.
          Change anything, add your logo, and download a PDF. Free, no signup, and nothing is uploaded.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INVOICE_TEMPLATES.map((t) => (
            <Link
              key={t.slug}
              href={`/invoice-templates/${t.slug}`}
              className="rounded-2xl border border-white/10 bg-white/[.02] p-5 transition hover:-translate-y-0.5 hover:border-white/20"
            >
              <h2 className="font-semibold text-foreground">{t.profession} invoice template</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{t.audience}</p>
              <p className="mt-3 text-xs text-muted">{t.items.length} example lines · {t.billing.split(";")[0]}</p>
            </Link>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">Invoice and receipt templates for Word and Excel</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">
            Prefer to keep your documents as files on your computer? Choose a design, currency and tax line, and download an
            editable template.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {TEMPLATE_PAGES.map((p) => (
              <Link
                key={p.slug}
                href={`/templates/${p.slug}`}
                className="rounded-2xl border border-white/10 bg-white/[.02] p-5 transition hover:-translate-y-0.5 hover:border-white/20"
              >
                <h3 className="font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{p.shortDesc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">Don&apos;t see your profession?</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            Start with the blank{" "}
            <Link href="/tools/invoice-generator" className="text-[#6c63ff] hover:underline">
              Invoice Generator
            </Link>
            . Once you&apos;ve made one invoice, your business details are remembered on this device, so every invoice after that
            takes about thirty seconds.
          </p>
        </section>
      </main>
    </>
  );
}
