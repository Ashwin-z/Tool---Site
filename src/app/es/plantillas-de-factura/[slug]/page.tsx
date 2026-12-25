import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/ad-slot";
import BusinessDocGenerator from "@/components/business-doc-generator";
import { toolConfig } from "@/components/localized-doc-page";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import { ES_INVOICE, ES_UI } from "@/lib/es-docs";
import { ES_INVOICE_TEMPLATES, esTemplatePath, getEsInvoiceTemplate } from "@/lib/es-invoice-templates";
import { LANG_TAGS, OG_LOCALES, languageAlternates } from "@/lib/i18n";
import { withBrand } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ES_INVOICE_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getEsInvoiceTemplate(slug);
  if (!t) return {};
  const path = esTemplatePath(t);
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    keywords: t.keywords,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: {
      images: ["/opengraph-image"],
      title: withBrand(t.metaTitle),
      description: t.metaDescription,
      url: path,
      locale: OG_LOCALES.es,
    },
    twitter: { card: "summary_large_image" },
  };
}

const h2 = "font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl";
const text = "text-sm leading-7 text-muted";
const link = "font-medium text-[#6c63ff] hover:underline";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 ${text}`}>
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function EsInvoiceTemplatePage({ params }: Props) {
  const { slug } = await params;
  const t = getEsInvoiceTemplate(slug);
  if (!t) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: LANG_TAGS.es,
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const others = ES_INVOICE_TEMPLATES.filter((o) => o.slug !== t.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6">
        <ToolBreadcrumbs
          items={[
            { name: "Inicio", href: "/" },
            { name: "Generador de facturas", href: ES_INVOICE.path },
            { name: t.name },
          ]}
        />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">{t.h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{t.intro}</p>
        <p className="mt-2 max-w-3xl text-xs leading-5 text-muted">
          Para {t.audience.charAt(0).toLowerCase() + t.audience.slice(1)}. {t.setupNote}
        </p>

        <div className="mt-8">
          <BusinessDocGenerator
            slug={ES_INVOICE.config.slug}
            config={{ ...toolConfig(ES_INVOICE), dueDays: t.dueDays }}
            ui={ES_UI}
            initial={{ ...t.initial, ...(t.initial.taxRate !== undefined ? { taxLabel: "IVA" } : {}) }}
          />
        </div>

        <AdSlot slotKey="doc-below-tool" className="mt-12" />

        <div className="mx-auto max-w-4xl">
          <section className="mt-14">
            <h2 className={h2}>{t.billing.title}</h2>
            {t.billing.paragraphs.map((p) => (
              <p key={p} className={`mt-4 ${text}`}>
                {p}
              </p>
            ))}
          </section>

          <section className="mt-14">
            <h2 className={h2}>{t.example.title}</h2>
            <p className={`mt-3 ${text}`}>{t.example.intro}</p>
            <table className="mt-5 w-full max-w-xl text-sm">
              <tbody>
                {t.example.rows.map((r) => (
                  <tr key={r.label} className={`border-b border-border ${r.strong ? "font-semibold text-foreground" : "text-muted"}`}>
                    <th scope="row" className="py-2 pr-4 text-left font-[inherit]">
                      {r.label}
                    </th>
                    <td className="whitespace-nowrap py-2 text-right tabular-nums">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {t.example.after.map((p) => (
              <p key={p} className={`mt-4 ${text}`}>
                {p}
              </p>
            ))}
          </section>

          <section className="mt-14">
            <h2 className={h2}>{t.tax.title}</h2>
            {t.tax.before.map((p) => (
              <p key={p} className={`mt-4 ${text}`}>
                {p}
              </p>
            ))}
            {t.tax.list && <Bullets items={t.tax.list} />}
            {t.tax.after.map((p) => (
              <p key={p} className={`mt-4 ${text}`}>
                {p}
              </p>
            ))}
          </section>

          <section className="mt-14">
            <h2 className={h2}>{t.tips.title}</h2>
            <Bullets items={t.tips.items} />
          </section>

          <section className="mt-14">
            <h2 className={h2}>Preguntas frecuentes</h2>
            <dl className="mt-6 space-y-6">
              {t.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className={`mt-1 ${text}`}>{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-14">
            <h2 className={h2}>Más plantillas y documentos</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={esTemplatePath(o)}
                  className="rounded-xl border border-border p-4 transition hover:-translate-y-0.5 hover:border-border-strong"
                >
                  <h3 className="font-semibold text-foreground">{o.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">{o.audience}</p>
                </Link>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href={ES_INVOICE.path} className={link}>
                Factura en blanco →
              </Link>
              <Link href="/es/generador-de-presupuestos" className={link}>
                ¿Primero el presupuesto? Generador de presupuestos →
              </Link>
              <Link href="/es/generador-de-recibos" className={link}>
                ¿Ya has cobrado? Generador de recibos →
              </Link>
            </div>
            <p className="mt-8 text-xs leading-5 text-muted">
              Esta página ofrece información general, no asesoramiento fiscal ni legal. Revisada en diciembre de 2026.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
