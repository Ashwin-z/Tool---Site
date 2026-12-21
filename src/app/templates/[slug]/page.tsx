import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/ad-slot";
import TemplateDownload from "@/components/template-download";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import WebAppSchema from "@/components/web-app-schema";
import { withBrand } from "@/lib/seo";
import { type Block, TEMPLATE_PAGES, getTemplatePage } from "@/lib/template-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TEMPLATE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getTemplatePage(slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: `/templates/${p.slug}` },
    openGraph: {
      images: ["/opengraph-image"],
      title: withBrand(p.metaTitle),
      description: p.metaDescription,
      url: `/templates/${p.slug}`,
    },
    twitter: { card: "summary_large_image" },
  };
}

const bodyCls = "text-sm leading-7 text-muted";

function BlockView({ block }: { block: Block }) {
  if (block.type === "p") return <p className={`mt-3 ${bodyCls}`}>{block.text}</p>;
  if (block.type === "steps") {
    return (
      <ol className={`mt-5 list-decimal space-y-3 pl-5 ${bodyCls}`}>
        {block.items.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ol>
    );
  }
  if (block.type === "list") {
    return (
      <ul className={`mt-5 list-disc space-y-3 pl-5 ${bodyCls}`}>
        {block.items.map((item) => (
          <li key={item} className="pl-1">
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className="mt-5 overflow-x-auto rounded-xl border" style={{ borderColor: "var(--border)" }}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <thead>
          <tr style={{ background: "var(--surface-2)" }}>
            {block.head.map((h, i) => (
              <th key={i} scope={h ? "col" : undefined} className="px-4 py-3 font-semibold text-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]} className="border-t align-top" style={{ borderColor: "var(--border)" }}>
              {row.map((value, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 font-medium text-foreground">
                    {value}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 leading-6 text-muted">
                    {value}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const h2Cls = "font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl";

export default async function TemplateFilePage({ params }: Props) {
  const { slug } = await params;
  const p = getTemplatePage(slug);
  if (!p) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <WebAppSchema slug={p.slug} name={p.name} description={p.metaDescription} path={`/templates/${p.slug}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6">
        <ToolBreadcrumbs
          items={[
            { name: "Home", href: "/" },
            p.kind === "invoice"
              ? { name: "Invoice Templates", href: "/invoice-templates" }
              : { name: "Business Documents", href: "/tools/business-documents" },
            { name: p.name },
          ]}
        />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">{p.h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{p.intro}</p>
        <p className="mt-2 text-xs font-medium text-muted">{p.facts}</p>

        <div className="mt-8">
          <TemplateDownload slug={p.slug} kind={p.kind} format={p.format} />
        </div>

        <AdSlot slotKey="content" className="mt-12" />

        <div className="mx-auto max-w-4xl">
          {p.sections.map((s) => (
            <section key={s.heading} className="mt-14">
              <h2 className={h2Cls}>{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </section>
          ))}

          <section className="mt-14">
            <h2 className={h2Cls}>Frequently asked questions</h2>
            <dl className="mt-6 space-y-6">
              {p.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-foreground">{f.q}</dt>
                  <dd className="mt-1 text-sm leading-7 text-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-14">
            <h2 className={h2Cls}>Related templates and tools</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="rounded-xl border p-4 transition hover:-translate-y-0.5"
                  style={{ borderColor: "var(--border-strong)" }}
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
