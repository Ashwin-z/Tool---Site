import Link from "next/link";
import BrandMark from "@/components/brand-mark";

const footerColumns = [
  {
    title: "Invoices & Receipts",
    links: [
      { label: "Invoice Generator", href: "/tools/invoice-generator" },
      { label: "Quotation Generator", href: "/tools/quotation-generator" },
      { label: "Receipt Generator", href: "/tools/receipt-generator" },
      { label: "Receipt Template (Word)", href: "/templates/receipt-template-word" },
      { label: "Receipt Template (Excel)", href: "/templates/receipt-template-excel" },
      { label: "Quotation Template (Word)", href: "/templates/quotation-template-word" },
      { label: "Quotation Template (Excel)", href: "/templates/quotation-template-excel" },
      { label: "Estimate Generator", href: "/tools/estimate-generator" },
      { label: "Tax Invoice (VAT/GST)", href: "/tools/tax-invoice-generator" },
      { label: "Purchase Order", href: "/tools/purchase-order-generator" },
      { label: "All documents", href: "/tools/business-documents" },
    ],
  },
  {
    title: "Invoice Templates",
    links: [
      { label: "Word (.docx)", href: "/templates/invoice-template-word" },
      { label: "Excel (.xlsx)", href: "/templates/invoice-template-excel" },
      { label: "Freelance Web Developer", href: "/invoice-templates/freelance-web-developer" },
      { label: "Photography", href: "/invoice-templates/photographer" },
      { label: "Graphic Designer", href: "/invoice-templates/graphic-designer" },
      { label: "Contractor", href: "/invoice-templates/contractor" },
      { label: "Cleaning Service", href: "/invoice-templates/cleaning-service" },
      { label: "All templates", href: "/invoice-templates" },
    ],
  },
  {
    title: "Freelancer Calculators",
    links: [
      { label: "Freelance Rate", href: "/tools/freelance-rate-calculator" },
      { label: "Late Payment Fee", href: "/tools/late-payment-fee-calculator" },
      { label: "Payment Due Date", href: "/tools/payment-due-date-calculator" },
      { label: "Profit Margin", href: "/tools/profit-margin-calculator" },
      { label: "GST / VAT", href: "/tools/gst-calculator" },
      { label: "Break-even", href: "/tools/breakeven-calculator" },
    ],
  },
  {
    title: "PDF Tools",
    links: [
      { label: "Sign PDF", href: "/tools/sign-pdf" },
      { label: "Merge PDF", href: "/tools/merge-pdf" },
      { label: "Compress PDF", href: "/tools/compress-pdf" },
      { label: "Protect PDF", href: "/tools/protect-pdf" },
      { label: "Image to PDF", href: "/tools/image-to-pdf" },
      { label: "All PDF tools", href: "/tools/pdf-tools" },
    ],
  },
  {
    title: "ToolMint",
    links: [
      { label: "Custom calculators for your site", href: "/custom-tools" },
      { label: "Guides", href: "/blog" },
      { label: "All tools", href: "/tools" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-16" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="mx-auto max-w-[1400px] px-4 pb-4 pt-10 sm:px-6">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-3 inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight">
              <BrandMark size={32} className="shrink-0" />
              Tool<span className="text-[#6c63ff]">Mint</span>
            </Link>
            <p className="max-w-xs text-sm leading-7" style={{ color: "var(--muted)" }}>
              Free invoice, quote and receipt generators for freelancers and small businesses — plus the calculators and PDF tools that go with them.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted-3)" }}>
                {column.title}
              </h4>
              <div className="space-y-2 text-sm" style={{ color: "var(--muted)" }}>
                {column.links.map((link) => (
                  <Link key={link.label} href={link.href} className="block transition" style={{ color: "var(--muted)" }}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm" style={{ borderTop: "1px solid var(--border)", color: "var(--muted-3)" }}>
          <span>&copy; {new Date().getFullYear()} ToolMint. All rights reserved.</span>
          <div className="flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 sm:justify-end">
            <Link href="/privacy" className="transition hover:opacity-80">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:opacity-80">
              Terms
            </Link>
            <Link href="/cookie-policy" className="transition hover:opacity-80">
              Cookies
            </Link>
            <Link href="/disclaimer" className="transition hover:opacity-80">
              Disclaimer
            </Link>
            <Link href="/about" className="transition hover:opacity-80">
              About
            </Link>
            <Link href="/contact" className="transition hover:opacity-80">
              Contact
            </Link>
            <Link href="/site-map" className="transition hover:opacity-80">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
