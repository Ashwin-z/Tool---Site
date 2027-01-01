/**
 * Languages and the links between translated pages.
 *
 * Routing: English stays at its existing URLs. Every other language lives in
 * an explicit folder (`src/app/es/...`) with its own translated slugs, because
 * the slugs themselves are search terms ("generador-de-facturas"). There is no
 * `[locale]` segment and no automatic redirect by browser language: Google
 * crawls from the US and would never see the translated pages.
 *
 * To publish a translation: add the page, then add its path to TRANSLATIONS.
 * hreflang tags, sitemap alternates, the language links in the header/footer
 * and <html lang> all read from here.
 */

export const DEFAULT_LOCALE = "en";

export const LOCALES = ["en", "es", "pt", "id", "de"] as const;
export type Locale = (typeof LOCALES)[number];

/** Language names in their own language, for the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  es: "Español",
  pt: "Português",
  id: "Bahasa Indonesia",
  de: "Deutsch",
};

/**
 * Language of the text itself, for <html lang>, schema and date names. The
 * Portuguese pages are written for Brazil, but their hreflang stays "pt" so
 * they can also be shown elsewhere while there is no European version.
 */
export const LANG_TAGS: Record<Locale, string> = {
  en: "en",
  es: "es",
  pt: "pt-BR",
  id: "id",
  de: "de",
};

/** `og:locale` values. */
export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_BR",
  id: "id_ID",
  de: "de_DE",
};

/**
 * Pages that are translations of each other. Only list pages that are live
 * and fully translated: hreflang must be reciprocal and must never point at a
 * missing or half-English page.
 */
export const TRANSLATIONS: Partial<Record<Locale, string>>[] = [
  {
    en: "/tools/invoice-generator",
    es: "/es/generador-de-facturas",
    pt: "/pt/gerador-de-fatura",
    id: "/id/buat-invoice",
    de: "/de/rechnung-erstellen",
  },
  {
    en: "/tools/receipt-generator",
    es: "/es/generador-de-recibos",
    pt: "/pt/gerador-de-recibo",
    id: "/id/kwitansi-online",
  },
  { en: "/tools/quotation-generator", es: "/es/generador-de-presupuestos", pt: "/pt/gerador-de-orcamento" },
  // Number to words.
  { en: "/tools/number-to-words", es: "/es/numeros-a-letras", pt: "/pt/valor-por-extenso", id: "/id/terbilang" },
  // Invoice templates by profession (src/lib/es-invoice-templates.ts).
  { en: "/invoice-templates/contractor", es: "/es/plantillas-de-factura/reformas" },
  { en: "/invoice-templates/graphic-designer", es: "/es/plantillas-de-factura/disenador-grafico" },
  { en: "/invoice-templates/tutor", es: "/es/plantillas-de-factura/clases-particulares" },
];

/** Language of a URL path, from its first segment. */
export function localeFromPath(pathname: string | null | undefined): Locale {
  const first = (pathname ?? "").split("/")[1];
  const match = LOCALES.find((l) => l === first);
  return match && match !== DEFAULT_LOCALE ? match : DEFAULT_LOCALE;
}

function groupFor(path: string) {
  return TRANSLATIONS.find((g) => Object.values(g).includes(path));
}

/** The same page in other languages (excludes the page itself). */
export function otherLanguages(path: string | null | undefined): { locale: Locale; name: string; href: string }[] {
  if (!path) return [];
  const group = groupFor(path);
  if (!group) return [];
  return LOCALES.flatMap((locale) => {
    const href = group[locale];
    return href && href !== path ? [{ locale, name: LOCALE_NAMES[locale], href }] : [];
  });
}

/**
 * Value for `metadata.alternates.languages` (relative paths, resolved against
 * metadataBase) or, with a base URL, for sitemap `alternates.languages`.
 * Undefined when the page has no translation, so no hreflang is emitted.
 */
export function languageAlternates(path: string, baseUrl = ""): Record<string, string> | undefined {
  const group = groupFor(path);
  if (!group || Object.keys(group).length < 2) return undefined;
  const out: Record<string, string> = {};
  for (const locale of LOCALES) {
    const href = group[locale];
    if (href) out[locale] = `${baseUrl}${href}`;
  }
  const fallback = group[DEFAULT_LOCALE];
  if (fallback) out["x-default"] = `${baseUrl}${fallback}`;
  return out;
}

/** Every translated (non-English) path, for the sitemap. */
export const TRANSLATED_PATHS: string[] = TRANSLATIONS.flatMap((g) =>
  LOCALES.filter((l) => l !== DEFAULT_LOCALE).flatMap((l) => g[l] ?? []),
);
