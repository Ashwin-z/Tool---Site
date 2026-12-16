import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { ES_INVOICE, ES_UI } from "@/lib/es-docs";

export const metadata = localizedDocMetadata(ES_INVOICE, "es");

export default function Page() {
  return <LocalizedDocPageView page={ES_INVOICE} ui={ES_UI} />;
}
