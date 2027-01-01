"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "@/components/brand-mark";
import MobileSidebar from "@/components/mobile-sidebar";
import SiteHeader from "@/components/site-header";
import SiteNav from "@/components/site-nav";
import { useTheme } from "@/components/theme-context";
import { type Locale, localeFromPath, otherLanguages } from "@/lib/i18n";

/**
 * Header and footer per language. English pages get the full site navigation;
 * translated pages get a small one in their own language, because the menus
 * list ~90 tools that only exist in English.
 */
type ChromeText = {
  tagline: string;
  docsTitle: string;
  docs: { label: string; href: string }[];
  siteTitle: string;
  site: { label: string; href: string }[];
  languages: string;
  toLight: string;
  toDark: string;
  rights: string;
};

const CHROME: Record<Exclude<Locale, "en">, ChromeText> = {
  es: {
    tagline: "Facturas, presupuestos y recibos en PDF gratis para autónomos y pequeños negocios. Sin registro y sin subir tus datos.",
    docsTitle: "Documentos",
    docs: [
      { label: "Generador de facturas", href: "/es/generador-de-facturas" },
      { label: "Generador de presupuestos", href: "/es/generador-de-presupuestos" },
      { label: "Generador de recibos", href: "/es/generador-de-recibos" },
      { label: "Factura de reformas", href: "/es/plantillas-de-factura/reformas" },
      { label: "Factura de diseñador gráfico", href: "/es/plantillas-de-factura/disenador-grafico" },
      { label: "Factura de clases particulares", href: "/es/plantillas-de-factura/clases-particulares" },
      { label: "Números a letras", href: "/es/numeros-a-letras" },
    ],
    siteTitle: "ToolMint (en inglés)",
    site: [
      { label: "Sobre nosotros", href: "/about" },
      { label: "Contacto", href: "/contact" },
      { label: "Privacidad", href: "/privacy" },
      { label: "Cookies", href: "/cookie-policy" },
      { label: "Términos de uso", href: "/terms" },
    ],
    languages: "Idiomas",
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
    rights: "Todos los derechos reservados.",
  },
  pt: {
    tagline: "Faturas, orçamentos e recibos em PDF grátis para autônomos e pequenos negócios. Sem cadastro e sem enviar seus dados.",
    docsTitle: "Documentos",
    docs: [
      { label: "Gerador de fatura", href: "/pt/gerador-de-fatura" },
      { label: "Gerador de orçamento", href: "/pt/gerador-de-orcamento" },
      { label: "Gerador de recibo", href: "/pt/gerador-de-recibo" },
      { label: "Valor por extenso", href: "/pt/valor-por-extenso" },
    ],
    siteTitle: "ToolMint (em inglês)",
    site: [
      { label: "Sobre nós", href: "/about" },
      { label: "Contato", href: "/contact" },
      { label: "Privacidade", href: "/privacy" },
      { label: "Cookies", href: "/cookie-policy" },
      { label: "Termos de uso", href: "/terms" },
    ],
    languages: "Idiomas",
    toLight: "Mudar para o modo claro",
    toDark: "Mudar para o modo escuro",
    rights: "Todos os direitos reservados.",
  },
  id: {
    tagline: "Kwitansi dan invoice PDF gratis untuk freelancer dan usaha kecil. Tanpa daftar, data tidak dikirim ke internet.",
    docsTitle: "Dokumen",
    docs: [
      { label: "Buat invoice", href: "/id/buat-invoice" },
      { label: "Kwitansi online", href: "/id/kwitansi-online" },
      { label: "Terbilang rupiah", href: "/id/terbilang" },
    ],
    siteTitle: "ToolMint (bahasa Inggris)",
    site: [
      { label: "Tentang kami", href: "/about" },
      { label: "Kontak", href: "/contact" },
      { label: "Privasi", href: "/privacy" },
      { label: "Cookie", href: "/cookie-policy" },
      { label: "Ketentuan", href: "/terms" },
    ],
    languages: "Bahasa",
    toLight: "Ganti ke mode terang",
    toDark: "Ganti ke mode gelap",
    rights: "Hak cipta dilindungi.",
  },
  de: {
    tagline: "Kostenlose PDF-Rechnungen für Selbstständige, Kleinunternehmer und kleine Firmen. Ohne Anmeldung, Ihre Daten bleiben im Browser.",
    docsTitle: "Dokumente",
    docs: [{ label: "Rechnung erstellen", href: "/de/rechnung-erstellen" }],
    siteTitle: "ToolMint (auf Englisch)",
    site: [
      { label: "Über uns", href: "/about" },
      { label: "Kontakt", href: "/contact" },
      { label: "Datenschutz", href: "/privacy" },
      { label: "Cookies", href: "/cookie-policy" },
      { label: "Nutzungsbedingungen", href: "/terms" },
    ],
    languages: "Sprachen",
    toLight: "Zum hellen Modus wechseln",
    toDark: "Zum dunklen Modus wechseln",
    rights: "Alle Rechte vorbehalten.",
  },
};

function Logo({ size }: { size: number }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-extrabold tracking-tight" style={{ color: "var(--foreground)" }}>
      <BrandMark size={size} className="shrink-0" />
      <span>
        Tool<span className="text-[#6c63ff]">Mint</span>
      </span>
    </Link>
  );
}

function LocalizedHeader({ text, pathname }: { text: ChromeText; pathname: string }) {
  const { theme, toggleTheme } = useTheme();
  const themeLabel = theme === "dark" ? text.toLight : text.toDark;
  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur"
      style={{
        borderColor: "var(--border)",
        background: theme === "dark" ? "rgba(8,8,14,0.95)" : "rgba(248,249,251,0.95)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center gap-3 px-4 py-3 lg:h-20">
        <Logo size={28} />
        <nav aria-label={text.languages} className="ml-auto flex items-center gap-2">
          {otherLanguages(pathname).map((l) => (
            <Link
              key={l.locale}
              href={l.href}
              hrefLang={l.locale}
              lang={l.locale}
              aria-label={l.name}
              title={l.name}
              className="rounded-full border px-2.5 py-2 text-xs font-semibold transition hover:opacity-80 sm:px-3"
              style={{ borderColor: "var(--border-strong)", color: "var(--muted)" }}
            >
              {/* Short codes on phones: three full names do not fit next to the logo. */}
              <span className="sm:hidden">{l.locale.toUpperCase()}</span>
              <span className="hidden sm:inline">{l.name}</span>
            </Link>
          ))}
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm transition hover:opacity-80"
          style={{ borderColor: "var(--border-strong)", color: "var(--muted)" }}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
        </button>
      </div>
    </header>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string; lang?: string }[] }) {
  return (
    <div>
      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted-3)" }}>
        {title}
      </h4>
      <div className="space-y-2 text-sm">
        {links.map((l) => (
          <Link key={l.href} href={l.href} lang={l.lang} hrefLang={l.lang} className="block transition" style={{ color: "var(--muted)" }}>
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function LocalizedFooter({ text, pathname }: { text: ChromeText; pathname: string }) {
  const languages = otherLanguages(pathname).map((l) => ({ label: l.name, href: l.href, lang: l.locale }));
  return (
    <footer className="mt-16" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-10 sm:px-6 lg:pb-4">
        <div className="mb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo size={32} />
            <p className="mt-3 max-w-xs text-sm leading-7" style={{ color: "var(--muted)" }}>
              {text.tagline}
            </p>
          </div>
          <FooterColumn title={text.docsTitle} links={text.docs} />
          <FooterColumn title={text.siteTitle} links={text.site} />
          {languages.length > 0 && <FooterColumn title={text.languages} links={languages} />}
        </div>
        <div className="py-4 text-sm" style={{ borderTop: "1px solid var(--border)", color: "var(--muted-3)" }}>
          &copy; {new Date().getFullYear()} ToolMint. {text.rights}
        </div>
      </div>
    </footer>
  );
}

export function ChromeTop() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  if (locale !== "en") return <LocalizedHeader text={CHROME[locale]} pathname={pathname} />;
  return (
    <>
      <SiteHeader />
      <SiteNav />
      <MobileSidebar />
    </>
  );
}

/** `children` is the English footer, kept as a server component. */
export function ChromeBottom({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  if (locale !== "en") return <LocalizedFooter text={CHROME[locale]} pathname={pathname} />;
  return <>{children}</>;
}
