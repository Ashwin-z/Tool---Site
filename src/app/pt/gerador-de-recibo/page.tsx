import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { PT_RECEIPT, PT_RECEIPT_UI } from "@/lib/pt-receipt";

export const metadata = localizedDocMetadata(PT_RECEIPT, "pt");

export default function Page() {
  return <LocalizedDocPageView page={PT_RECEIPT} ui={PT_RECEIPT_UI} />;
}
