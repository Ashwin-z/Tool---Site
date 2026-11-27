import DocGeneratorPage, { docMetadata } from "@/components/doc-generator-page";

export const metadata = docMetadata("tax-invoice-generator");

export default function Page() {
  return <DocGeneratorPage slug="tax-invoice-generator" />;
}
