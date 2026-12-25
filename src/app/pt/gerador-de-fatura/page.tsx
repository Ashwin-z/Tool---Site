import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { PT_INVOICE, PT_INVOICE_UI } from "@/lib/pt-invoice";

export const metadata = localizedDocMetadata(PT_INVOICE, "pt");

export default function Page() {
  return <LocalizedDocPageView page={PT_INVOICE} ui={PT_INVOICE_UI} />;
}
