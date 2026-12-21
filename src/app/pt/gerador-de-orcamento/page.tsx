import LocalizedDocPageView, { localizedDocMetadata } from "@/components/localized-doc-page";
import { PT_QUOTE, PT_QUOTE_UI } from "@/lib/pt-quote";

export const metadata = localizedDocMetadata(PT_QUOTE, "pt");

export default function Page() {
  return <LocalizedDocPageView page={PT_QUOTE} ui={PT_QUOTE_UI} />;
}
