import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { ES_QUOTE, ES_QUOTE_UI } from "@/lib/es-quote";

export const metadata = localizedDocMetadata(ES_QUOTE, "es");

export default function Page() {
  return <LocalizedDocPageView page={ES_QUOTE} ui={ES_QUOTE_UI} />;
}
