import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { DE_INVOICE, DE_INVOICE_UI } from "@/lib/de-invoice";

export const metadata = localizedDocMetadata(DE_INVOICE, "de");

export default function Page() {
  return <LocalizedDocPageView page={DE_INVOICE} ui={DE_INVOICE_UI} />;
}
