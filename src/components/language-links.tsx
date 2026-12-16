import Link from "next/link";
import { otherLanguages } from "@/lib/i18n";

/** Links to the same page in other languages. Renders nothing if there are none. */
export default function LanguageLinks({ path, label, className = "" }: { path: string; label: string; className?: string }) {
  const links = otherLanguages(path);
  if (!links.length) return null;
  return (
    <p className={`text-xs text-muted ${className}`}>
      {label}{" "}
      {links.map((l, i) => (
        <span key={l.locale}>
          {i > 0 ? " · " : ""}
          <Link href={l.href} hrefLang={l.locale} lang={l.locale} className="font-medium text-accent-light underline">
            {l.name}
          </Link>
        </span>
      ))}
    </p>
  );
}
