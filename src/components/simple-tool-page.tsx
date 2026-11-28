import Link from "next/link";
import AdSlot from "@/components/ad-slot";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import WebAppSchema from "@/components/web-app-schema";
import { DOC_CONFIGS } from "@/lib/business-docs";
import { getToolBySlug } from "@/lib/tool-categories";

export type ToolSection = { title: string; body?: string; list?: string[] };

type Props = {
  slug: string;
  name: string;
  description: string;
  h1: string;
  intro: string;
  sections: ToolSection[];
  faqs: { q: string; a: string }[];
  related: string[];
  children: React.ReactNode;
};

function relatedInfo(slug: string) {
  const doc = DOC_CONFIGS.find((d) => d.slug === slug);
  if (doc) return { name: doc.name, desc: doc.shortDesc };
  const tool = getToolBySlug(slug);
  return tool ? { name: tool.name, desc: tool.desc } : null;
}

/** Shared layout for the freelancer / small-business calculators. */
export default function SimpleToolPage({ slug, name, description, h1, intro, sections, faqs, related, children }: Props) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <WebAppSchema slug={slug} name={name} description={description} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-12">
        <ToolBreadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Business Documents", href: "/tools/business-documents" },
            { name },
          ]}
        />
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">{h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted md:text-base">{intro}</p>

        <div className="mt-8">{children}</div>

        <AdSlot slotKey="content" className="mt-12" />

        {sections.map((s) => (
          <section key={s.title} className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">{s.title}</h2>
            {s.body && <p className="mt-3 text-sm leading-7 text-muted">{s.body}</p>}
            {s.list && (
              <ul className="mt-4 space-y-3">
                {s.list.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-7 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Frequently asked questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((f) => (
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
            {related.map((s) => {
              const r = relatedInfo(s);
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
      </main>
    </>
  );
}
