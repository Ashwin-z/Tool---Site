/**
 * Money amounts in words, as written on receipts and cheques.
 *
 * Loaded on demand by the receipt generator, and only in languages whose
 * DocUi sets `amountInWords`, so it never ships to English visitors.
 * To add a language: write its function and add it to WRITERS.
 *
 * Spanish spelling follows the RAE (Ortografía, "Los numerales cardinales"):
 * "veintiún mil", "ciento un euros", "un millón de euros", "doscientas libras".
 */
import type { Locale } from "@/lib/i18n";

type EsCurrency = {
  one: string;
  many: string;
  /** Cents, singular and plural. Omit for currencies without them. */
  cents?: [string, string];
  /** Feminine currencies agree in gender: "doscientas libras". */
  feminine?: boolean;
};

const ES_CURRENCIES: Record<string, EsCurrency> = {
  EUR: { one: "euro", many: "euros", cents: ["céntimo", "céntimos"] },
  MXN: { one: "peso", many: "pesos", cents: ["centavo", "centavos"] },
  COP: { one: "peso colombiano", many: "pesos colombianos", cents: ["centavo", "centavos"] },
  ARS: { one: "peso argentino", many: "pesos argentinos", cents: ["centavo", "centavos"] },
  CLP: { one: "peso chileno", many: "pesos chilenos" },
  PEN: { one: "sol", many: "soles", cents: ["céntimo", "céntimos"] },
  USD: { one: "dólar estadounidense", many: "dólares estadounidenses", cents: ["centavo", "centavos"] },
  UYU: { one: "peso uruguayo", many: "pesos uruguayos", cents: ["centésimo", "centésimos"] },
  BOB: { one: "boliviano", many: "bolivianos", cents: ["centavo", "centavos"] },
  PYG: { one: "guaraní", many: "guaraníes" },
  GTQ: { one: "quetzal", many: "quetzales", cents: ["centavo", "centavos"] },
  HNL: { one: "lempira", many: "lempiras", cents: ["centavo", "centavos"] },
  NIO: { one: "córdoba", many: "córdobas", cents: ["centavo", "centavos"] },
  CRC: { one: "colón", many: "colones", cents: ["céntimo", "céntimos"] },
  DOP: { one: "peso dominicano", many: "pesos dominicanos", cents: ["centavo", "centavos"] },
  GBP: { one: "libra esterlina", many: "libras esterlinas", cents: ["penique", "peniques"], feminine: true },
  CHF: { one: "franco suizo", many: "francos suizos", cents: ["céntimo", "céntimos"] },
  CAD: { one: "dólar canadiense", many: "dólares canadienses", cents: ["centavo", "centavos"] },
  BRL: { one: "real brasileño", many: "reales brasileños", cents: ["centavo", "centavos"] },
};

const ES_SMALL = [
  "cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "veintiún", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve",
];
const ES_TENS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const ES_HUNDREDS = [
  "", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos",
];

/** 1–999 before a noun. `una` is false before "mil", where "un" is always valid. */
function esBelowThousand(n: number, feminine: boolean, una: boolean): string {
  if (n === 100) return "cien";
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundreds) parts.push(feminine && hundreds > 1 ? ES_HUNDREDS[hundreds].replace(/os$/, "as") : ES_HUNDREDS[hundreds]);
  if (rest) {
    let words =
      rest < 30
        ? ES_SMALL[rest]
        : `${ES_TENS[Math.floor(rest / 10)]}${rest % 10 ? ` y ${ES_SMALL[rest % 10]}` : ""}`;
    if (feminine && una) words = words.replace(/veintiún$/, "veintiuna").replace(/(^|\s)un$/, "$1una");
    parts.push(words);
  }
  return parts.join(" ");
}

function esBelowMillion(n: number, feminine: boolean): string {
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  return [
    thousands === 1 ? "mil" : thousands ? `${esBelowThousand(thousands, feminine, false)} mil` : "",
    rest ? esBelowThousand(rest, feminine, true) : "",
  ]
    .filter(Boolean)
    .join(" ");
}

/** A whole number before a noun, up to 999 999 999 999. */
function esInteger(n: number, feminine = false): string {
  if (n === 0) return "cero";
  const millions = Math.floor(n / 1_000_000);
  const rest = n % 1_000_000;
  return [
    // "millón" is masculine whatever the currency.
    millions === 1 ? "un millón" : millions ? `${esBelowMillion(millions, false)} millones` : "",
    rest ? esBelowMillion(rest, feminine) : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function amountInWordsEs(value: number, currency: string): string {
  const c = ES_CURRENCIES[currency];
  if (!c) return "";
  const totalCents = c.cents ? Math.round(value * 100) : Math.round(value) * 100;
  const whole = Math.floor(totalCents / 100);
  const cents = totalCents % 100;
  if (totalCents <= 0 || whole >= 1e12) return "";

  const number = esInteger(whole, c.feminine);
  const noun = whole === 1 ? c.one : c.many;
  const link = whole >= 1_000_000 && whole % 1_000_000 === 0 ? " de " : " ";
  const fraction = `${String(cents).padStart(2, "0")}/100`;

  let text: string;
  if (currency === "MXN") text = `${number}${link}${noun} ${fraction} M.N.`;
  else if (currency === "PEN") {
    // "un" needs a noun right after it: "uno con 50/100 soles".
    text = `${number.replace(/veintiún$/, "veintiuno").replace(/(^|\s)un$/, "$1uno")} con ${fraction} soles`;
  } else if (whole === 0 && c.cents) {
    text = `${esInteger(cents)} ${cents === 1 ? c.cents[0] : c.cents[1]}`;
  } else {
    text = `${number}${link}${noun}`;
    if (cents && c.cents) text += ` con ${esInteger(cents)} ${cents === 1 ? c.cents[0] : c.cents[1]}`;
  }
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const WRITERS: Partial<Record<Locale, (value: number, currency: string) => string>> = {
  es: amountInWordsEs,
};

/** Empty when the language or currency isn't supported, or the amount is zero. */
export function amountInWords(locale: Locale, value: number, currency: string): string {
  if (!Number.isFinite(value)) return "";
  return WRITERS[locale]?.(value, currency) ?? "";
}
