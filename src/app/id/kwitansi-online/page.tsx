import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { ID_RECEIPT, ID_RECEIPT_UI } from "@/lib/id-receipt";

export const metadata = localizedDocMetadata(ID_RECEIPT, "id");

export default function Page() {
  return <LocalizedDocPageView page={ID_RECEIPT} ui={ID_RECEIPT_UI} />;
}
