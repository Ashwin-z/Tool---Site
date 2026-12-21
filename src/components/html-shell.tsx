"use client";

import { usePathname } from "next/navigation";
import { LANG_TAGS, localeFromPath } from "@/lib/i18n";

/**
 * Renders <html> with the right `lang` for the current URL.
 *
 * The root layout cannot see the path without reading request headers, which
 * would make every page dynamic. A client component can: `usePathname()` is
 * known while each static page is prerendered, so the correct `lang` is in the
 * HTML that crawlers receive, and it stays right on client-side navigation.
 */
export default function HtmlShell({ children }: { children: React.ReactNode }) {
  return <html lang={LANG_TAGS[localeFromPath(usePathname())]}>{children}</html>;
}
