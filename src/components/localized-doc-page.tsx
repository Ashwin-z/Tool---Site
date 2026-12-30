import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/ad-slot";
import BusinessDocGenerator from "@/components/business-doc-generator";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import WebAppSchema from "@/components/web-app-schema";
import type { DocToolConfig } from "@/lib/business-docs";
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { LANG_TAGS, OG_LOCALES, type Locale, languageAlternates } from "@/lib/i18n";
import { withBrand } from "@/lib/seo";

/** Metadata for a translated document page. */
export function localizedDocMetadata(page: LocalizedDocPage, locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description, keywords } = page.config;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: page.path, languages: languageAlternates(page.path) },
    openGraph: {
      images: ["/opengraph-image"],
      title: withBrand(title),
      description,
      url: page.path,
      locale: OG_LOCALES[locale],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Only what the generator needs, so page copy isn't sent to the browser twice. */
export function toolConfig(page: LocalizedDocPage): DocToolConfig {
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const {
    name: _name,
    shortDesc: _shortDesc,
    metaTitle: _metaTitle,
    metaDescription: _metaDescription,
    h1: _h1,
    intro: _intro,
    keywords: _keywords,
    mustInclude: _mustInclude,
    faqs: _faqs,
    related: _related,
    ...tool
  } = page.config;
  /* eslint-enable @typescript-eslint/no-unused-vars */
  return tool;
}

const h2 = "font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl";

export default function LocalizedDocPageView({ page, ui }: { page: LocalizedDocPage; ui: DocUi }) {
  const cfg = page.config;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: LANG_TAGS[ui.locale],
    mainEntity: cfg.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    inLanguage: LANG_TAGS[ui.locale],
    name: page.howTo.name,
    step: page.howTo.steps.map((s) => ({ "@type": "HowToStep", name: s.name, text: s.text })),
  };

  return (
    <>
      <WebAppSchema slug={cfg.slug} path={page.path} inLanguage={LANG_TAGS[ui.locale]} name={cfg.name} description={cfg.metaDescription} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6">
        <ToolBreadcrumbs items={[{ name: page.breadcrumbHome, href: "/" }, { name: cfg.name }]} />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">{cfg.h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{cfg.intro}</p>
        <p className="mt-2 text-xs font-medium text-muted">{page.badges}</p>

        <div className="mt-8">
          <BusinessDocGenerator slug={cfg.slug} config={toolConfig(page)} ui={ui} />
        </div>

        <AdSlot slotKey="doc-below-tool" className="mt-12" />

        <div className="mx-auto max-w-4xl">
          <section className="mt-14">
            <h2 className={h2}>{page.howTo.name}</h2>
            <ol className="mt-5 space-y-3">
              {page.howTo.steps.map((s, i) => (
                <li key={s.name} className="flex gap-3 text-sm leading-7 text-muted">
                  <span className="w-5 shrink-0 font-semibold text-foreground">{i + 1}.</span>
                  <span>
                    <strong className="text-foreground">{s.name}.</strong> {s.text}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{page.example.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{page.example.intro}</p>
            <table className="mt-5 w-full max-w-md text-sm">
              <tbody>
                {page.example.rows.map((r) => (
                  <tr key={r.label} className={`border-b border-border ${r.strong ? "font-semibold text-foreground" : "text-muted"}`}>
                    <th scope="row" className="py-2 pr-4 text-left font-[inherit]">
                      {r.label}
                    </th>
                    <td className="whitespace-nowrap py-2 text-right tabular-nums">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {page.example.after.map((p) => (
              <p key={p} className="mt-4 text-sm leading-7 text-muted">
                {p}
              </p>
            ))}
          </section>

          <section className="mt-14">
            <h2 className={h2}>{page.mustIncludeTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{page.mustIncludeIntro}</p>
            <ul className="mt-5 space-y-3">
              {cfg.mustInclude.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-7 text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{page.countries.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{page.countries.intro}</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border-strong text-foreground">
                    {page.countries.headers.map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.countries.rows.map(([country, ...cells]) => (
                    <tr key={country} className="border-b border-border text-muted">
                      <th scope="row" className="py-2 pr-4 font-medium text-foreground">
                        {country}
                      </th>
                      {cells.map((c) => (
                        <td key={c} className="py-2 pr-4">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted">{page.countries.note}</p>
          </section>

          <section className="mt-14">
            <h2 className={h2}>{page.legal.title}</h2>
            {page.legal.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-sm leading-7 text-muted">
                {p}
              </p>
            ))}
            {page.checked && <p className="mt-4 text-xs font-medium text-muted">{page.checked}</p>}
          </section>

          <section className="mt-14">
            <h2 className={h2}>{page.faqTitle}</h2>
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
            <h2 className={h2}>{page.relatedTitle}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {page.related.map((r) => (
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
