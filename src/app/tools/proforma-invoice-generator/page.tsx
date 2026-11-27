import DocGeneratorPage, { docMetadata } from "@/components/doc-generator-page";

export const metadata = docMetadata("proforma-invoice-generator");

export default function Page() {
  return <DocGeneratorPage slug="proforma-invoice-generator" />;
}
