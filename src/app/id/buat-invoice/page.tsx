import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { ID_INVOICE, ID_INVOICE_UI } from "@/lib/id-invoice";

export const metadata = localizedDocMetadata(ID_INVOICE, "id");

export default function Page() {
  return <LocalizedDocPageView page={ID_INVOICE} ui={ID_INVOICE_UI} />;
}
