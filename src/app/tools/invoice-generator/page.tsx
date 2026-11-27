import DocGeneratorPage, { docMetadata } from "@/components/doc-generator-page";

export const metadata = docMetadata("invoice-generator");

export default function Page() {
  return <DocGeneratorPage slug="invoice-generator" />;
}
