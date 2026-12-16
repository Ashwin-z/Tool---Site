import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { ES_RECEIPT, ES_RECEIPT_UI } from "@/lib/es-receipt";

export const metadata = localizedDocMetadata(ES_RECEIPT, "es");

export default function Page() {
  return <LocalizedDocPageView page={ES_RECEIPT} ui={ES_RECEIPT_UI} />;
}
