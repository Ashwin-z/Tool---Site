import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/ad-slot";
import ValorPorExtensoTool from "@/components/valor-por-extenso-tool";
import ToolAnalytics from "@/components/tool-analytics";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import WebAppSchema from "@/components/web-app-schema";
import { LANG_TAGS, OG_LOCALES, languageAlternates } from "@/lib/i18n";
import { PT_EXTENSO as P } from "@/lib/pt-valor-por-extenso";
import { withBrand } from "@/lib/seo";

export const metadata: Metadata = {
  title: P.metaTitle,
  description: P.metaDescription,
  keywords: P.keywords,
  alternates: { canonical: P.path, languages: languageAlternates(P.path) },
  openGraph: {
    images: ["/opengraph-image"],
    title: withBrand(P.metaTitle),
    description: P.metaDescription,
    url: P.path,
    locale: OG_LOCALES.pt,
  },
  twitter: { card: "summary_large_image" },
};

const h2 = "font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl";
const text = "text-sm leading-7 text-muted";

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

function WordsTable({ head, rows }: { head: [string, string]; rows: { number: string; words: string }[] }) {
  return (
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead>
          <tr className="border-b border-border-strong text-foreground">
            <th scope="col" className="py-2 pr-4 font-semibold">
              {head[0]}
            </th>
            <th scope="col" className="py-2 font-semibold">
              {head[1]}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.number} className="border-b border-border text-muted">
              <th scope="row" className="whitespace-nowrap py-2 pr-4 font-medium tabular-nums text-foreground">
                {r.number}
              </th>
              <td className="py-2">{r.words}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ValorPorExtensoPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: LANG_TAGS.pt,
    mainEntity: P.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <WebAppSchema slug="valor-por-extenso" path={P.path} inLanguage={LANG_TAGS.pt} name={P.name} description={P.metaDescription} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ToolAnalytics slug="valor-por-extenso" category="text" />
      <main className="mx-auto min-h-screen w-full max-w-5xl px-4 pb-10 pt-10 sm:px-6">
        <ToolBreadcrumbs items={[{ name: "Início", href: "/" }, { name: P.name }]} />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">{P.h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{P.intro}</p>
        <p className="mt-2 text-xs font-medium text-muted">{P.badges}</p>

        <div className="mt-8">
          <ValorPorExtensoTool />
        </div>

        <AdSlot slotKey="doc-below-tool" className="mt-12" />

        <div className="mx-auto max-w-4xl">
          <section className="mt-14">
            <h2 className={h2}>{P.rules.title}</h2>
            <p className={`mt-3 ${text}`}>{P.rules.intro}</p>
            <Bullets items={P.rules.items} />
            <p className="mt-4 text-xs text-muted">{P.checked}</p>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.cheque.title}</h2>
            <ol className="mt-5 space-y-3">
              {P.cheque.steps.map((step, i) => (
                <li key={step} className={`flex gap-3 ${text}`}>
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ background: "var(--accent)" }}
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.formats.title}</h2>
            <p className={`mt-3 ${text}`}>{P.formats.intro}</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border-strong text-foreground">
                    {P.formats.headers.map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {P.formats.rows.map(([country, use, example]) => (
                    <tr key={country} className="border-b border-border text-muted">
                      <th scope="row" className="whitespace-nowrap py-2 pr-4 font-medium text-foreground">
                        {country}
                      </th>
                      <td className="py-2 pr-4">{use}</td>
                      <td className="py-2 font-medium text-foreground">{example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`mt-4 ${text}`}>{P.formats.note}</p>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.examples.title}</h2>
            <p className={`mt-3 ${text}`}>{P.examples.intro}</p>
            <WordsTable head={["Número", "Por extenso"]} rows={P.examples.rows} />
            <h3 className="mt-8 font-semibold text-foreground">{P.examples.moneyTitle}</h3>
            <WordsTable head={["Valor", "Por extenso"]} rows={P.examples.money} />
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.mistakes.title}</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border-strong text-foreground">
                    {P.mistakes.headers.map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {P.mistakes.rows.map(([wrong, right]) => (
                    <tr key={wrong} className="border-b border-border text-muted">
                      <td className="py-2 pr-4 line-through decoration-[#e5484d]/60">{wrong}</td>
                      <td className="py-2 font-medium text-foreground">{right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.excel.title}</h2>
            {P.excel.paragraphs.map((p) => (
              <p key={p} className={`mt-4 ${text}`}>
                {p}
              </p>
            ))}
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.legal.title}</h2>
            <p className={`mt-3 ${text}`}>{P.legal.intro}</p>
            <Bullets items={P.legal.items} />
            <p className={`mt-4 ${text}`}>{P.legal.note}</p>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.faqTitle}</h2>
            <dl className="mt-6 space-y-6">
              {P.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-sm leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{P.relatedTitle}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {P.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="rounded-xl border border-border p-4 transition hover:-translate-y-0.5 hover:border-border-strong"
                >
                  <h3 className="font-semibold text-foreground">{r.name}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted">{r.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
