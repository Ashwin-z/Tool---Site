import DocGeneratorPage, { docMetadata } from "@/components/doc-generator-page";

export const metadata = docMetadata("purchase-order-generator");

export default function Page() {
  return <DocGeneratorPage slug="purchase-order-generator" />;
}
