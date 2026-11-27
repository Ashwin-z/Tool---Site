import type { Metadata } from "next";
import ToolCategoryHub from "@/components/tool-category-hub";

export const metadata: Metadata = {
  title: "Free Invoice, Quote & Receipt Generators – PDF",
  description:
    "Free business document generators: invoice, quotation, estimate, receipt, purchase order, delivery note, credit note and tax invoice. Download PDFs. No signup.",
  alternates: { canonical: "/tools/business-documents" },
  openGraph: {
    images: ["/opengraph-image"],
    title: "Free Invoice, Quote & Receipt Generators | ToolMint",
    description: "Every document a freelancer or small business needs to get paid. Free PDF downloads, no signup.",
    url: "/tools/business-documents",
  },
};

export default function BusinessDocumentsPage() {
  return <ToolCategoryHub categoryId="business" />;
}
