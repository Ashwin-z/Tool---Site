import DocGeneratorPage, { docMetadata } from "@/components/doc-generator-page";

export const metadata = docMetadata("sales-receipt-generator");

export default function Page() {
  return <DocGeneratorPage slug="sales-receipt-generator" />;
}
