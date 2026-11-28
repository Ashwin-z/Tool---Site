import type { Metadata } from "next";
import Link from "next/link";
import ToolBreadcrumbs from "@/components/tool-breadcrumbs";
import { withBrand } from "@/lib/seo";

/**
 * Services page — the fastest route to revenue. Linked from every generator
 * page and used as the portfolio link on Fiverr / Upwork / LinkedIn.
 *
 * Contact channels come from env so they can be changed without a deploy:
 *   NEXT_PUBLIC_HIRE_URL       e.g. your Fiverr gig or Upwork profile URL
 *   NEXT_PUBLIC_WHATSAPP       international number, digits only, e.g. 923001234567
 *   NEXT_PUBLIC_HIRE_EMAIL     an inbox that actually receives mail
 */
const HIRE_URL = process.env.NEXT_PUBLIC_HIRE_URL || "https://www.fiverr.com/s/r3x7oVK";
const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, "");
const HIRE_EMAIL = process.env.NEXT_PUBLIC_HIRE_EMAIL || "ashwin@neuraventis.io";

const title = "Custom Calculators & Quote Tools for Your Website";
const description =
  "We build custom price calculators, instant-quote forms and estimate tools for business websites — fast, mobile-friendly, and designed to capture leads. Fixed prices.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/custom-tools" },
  openGraph: { images: ["/opengraph-image"], title: withBrand(title), description, url: "/custom-tools" },
  twitter: { card: "summary_large_image" },
};

const packages = [
  {
    name: "Starter calculator",
    price: "$79",
    time: "3 days",
    points: [
      "One calculator (price, ROI, savings, loan, BMI, area…)",
      "Matches your site's colours and fonts",
      "Mobile-friendly, loads instantly",
      "Embed code for WordPress, Wix, Shopify, Webflow or plain HTML",
    ],
  },
  {
    name: "Lead-generation calculator",
    price: "$199",
    time: "5 days",
    featured: true,
    points: [
      "Everything in Starter",
      "Visitor gets the result after leaving email or WhatsApp number",
      "Leads sent to your inbox or Google Sheet",
      "Result screen with a call-to-action to book or buy",
    ],
  },
  {
    name: "Instant quote / custom tool",
    price: "from $399",
    time: "7–10 days",
    points: [
      "Multi-step quote builder with your real pricing rules",
      "Branded PDF quote the customer can download",
      "Invoice, receipt or booking-estimate generators",
      "Anything you've seen on ToolMint, built for your business",
    ],
  },
];

const examples = [
  { who: "Solar installers", what: "Savings & payback calculator from monthly bill and roof size" },
  { who: "Cleaning & moving companies", what: "Instant price quote by rooms, extras and date" },
  { who: "Mortgage & loan brokers", what: "Affordability and monthly payment calculator with lead capture" },
  { who: "Gyms & coaches", what: "Calorie / macro calculator that books a consultation" },
  { who: "SaaS companies", what: "ROI calculator that shows time and money saved" },
  { who: "Contractors & printers", what: "Area, material and job-cost estimators with PDF quotes" },
];

const demos = [
  { name: "Invoice Generator", href: "/tools/invoice-generator" },
  { name: "Quotation Generator", href: "/tools/quotation-generator" },
  { name: "Loan EMI Calculator", href: "/tools/loan-emi-calculator" },
  { name: "Profit Margin Calculator", href: "/tools/profit-margin-calculator" },
  { name: "Break-even Calculator", href: "/tools/breakeven-calculator" },
  { name: "Palworld Breeding Calculator", href: "/tools/palworld-breeding-calculator" },
];

const faqs = [
  {
    q: "Why put a calculator on my website?",
    a: "Visitors who use a calculator are actively working out a decision. Showing them a personalised number — their price, their savings — keeps them on your site and gives you a natural moment to ask for their contact details.",
  },
  {
    q: "Will it work with my website builder?",
    a: "Yes. Tools are delivered as a small embed that works on WordPress, Wix, Squarespace, Shopify, Webflow and plain HTML sites. We can also host it on a page for you.",
  },
  {
    q: "Who owns the code?",
    a: "You do, once the project is paid. You get the source files and the embed code.",
  },
  {
    q: "What do you need from me to start?",
    a: "Your pricing rules or formula, your logo and colours, and where leads should go. A short call or a voice note is usually enough.",
  },
];

function Contact() {
  const links: { label: string; href: string; primary?: boolean }[] = [];
  if (HIRE_URL) links.push({ label: "Order on Fiverr", href: HIRE_URL, primary: true });
  if (WHATSAPP)
    links.push({
      label: "Message on WhatsApp",
      href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi! I'd like a custom calculator for my website.")}`,
      primary: !HIRE_URL,
    });
  if (HIRE_EMAIL) links.push({ label: `Email ${HIRE_EMAIL}`, href: `mailto:${HIRE_EMAIL}` });
  if (!links.length) links.push({ label: "Contact us", href: "/contact", primary: true });
  return (
    <div className="flex flex-wrap gap-3">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={
            l.primary
              ? "rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
              : "rounded-xl border px-5 py-3 text-sm font-medium text-foreground"
          }
          style={l.primary ? { background: "var(--accent)" } : { borderColor: "var(--border-strong)" }}
          rel={l.href.startsWith("http") ? "noopener" : undefined}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

export default function CustomToolsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom website calculators and quote tools",
    provider: { "@type": "Organization", name: "ToolMint", url: "https://toolmint.tools" },
    areaServed: "Worldwide",
    offers: packages.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price.replace(/[^\d.]/g, ""),
      priceCurrency: "USD",
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto min-h-screen w-full max-w-6xl px-6 py-12">
        <ToolBreadcrumbs items={[{ name: "Home", href: "/" }, { name: "Custom Tools" }]} />
        <h1 className="font-display max-w-4xl text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl">
          A calculator on your website that turns visitors into leads
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
          We built every tool on ToolMint — invoice generators, finance calculators, PDF tools. We&apos;ll build one for your
          business: a price calculator, an instant quote, or a savings estimator that captures the visitor&apos;s details. Fixed
          price, delivered in days.
        </p>
        <div className="mt-8">
          <Contact />
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Packages</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {packages.map((p) => (
              <article
                key={p.name}
                className={`rounded-2xl border p-6 ${p.featured ? "border-[#6c63ff]/60 bg-[#6c63ff]/10" : "border-white/10 bg-white/[.02]"}`}
              >
                {p.featured && <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#b6b2ff]">Most popular</p>}
                <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 font-display text-3xl font-bold text-foreground">{p.price}</p>
                <p className="text-xs text-muted">Delivery in {p.time}</p>
                <ul className="mt-4 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm leading-6 text-muted">
                      <span style={{ color: "var(--accent)" }}>✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">What businesses ask us for</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((e) => (
              <div key={e.who} className="rounded-xl border border-white/10 bg-white/[.02] p-4">
                <h3 className="font-semibold text-foreground">{e.who}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{e.what}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Try our work</h2>
          <p className="mt-2 text-sm leading-7 text-muted">These live tools were built by the same team. Open one on your phone.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {demos.map((d) => (
              <Link key={d.href} href={d.href} className="rounded-full border border-white/15 px-4 py-2 text-sm text-foreground hover:border-white/30">
                {d.name}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">Questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-foreground">{f.q}</dt>
                <dd className="mt-1 text-sm leading-7 text-muted">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <Contact />
          </div>
        </section>
      </main>
    </>
  );
}
