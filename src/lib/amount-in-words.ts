/**
 * Money amounts in words, as written on receipts and cheques.
 *
 * Loaded on demand by the receipt generator, and only in languages whose
 * DocUi sets `amountInWords`, so it never ships to English visitors.
 * To add a language: write its function and add it to WRITERS.
 *
 * Spanish spelling follows the RAE (Ortografía, "Los numerales cardinales"):
 * "veintiún mil", "ciento un euros", "un millón de euros", "doscientas libras".
 *
 * Portuguese follows Brazilian usage (TJMG style notes, Dicio): no commas, no
 * "um mil", and "e" before the last class only when it is below 100 or a round
 * hundred: "mil e duzentos", but "mil duzentos e trinta".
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

/** Returns lower case: Portuguese receipts use the amount inside a sentence (`DocUi.statement`). */
type PtCurrency = { one: string; many: string; cents?: [string, string]; feminine?: boolean };

const CENTAVOS: [string, string] = ["centavo", "centavos"];
const PT_CURRENCIES: Record<string, PtCurrency> = {
  BRL: { one: "real", many: "reais", cents: CENTAVOS },
  USD: { one: "dólar americano", many: "dólares americanos", cents: CENTAVOS },
  EUR: { one: "euro", many: "euros", cents: ["cêntimo", "cêntimos"] },
  GBP: { one: "libra esterlina", many: "libras esterlinas", cents: ["pêni", "pence"], feminine: true },
  ARS: { one: "peso argentino", many: "pesos argentinos", cents: CENTAVOS },
  UYU: { one: "peso uruguaio", many: "pesos uruguaios", cents: ["centésimo", "centésimos"] },
  PYG: { one: "guarani", many: "guaranis" },
  CHF: { one: "franco suíço", many: "francos suíços", cents: ["cêntimo", "cêntimos"] },
  CAD: { one: "dólar canadense", many: "dólares canadenses", cents: CENTAVOS },
  AUD: { one: "dólar australiano", many: "dólares australianos", cents: CENTAVOS },
  JPY: { one: "iene", many: "ienes" },
};

const PT_SMALL = [
  "zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove",
  "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove",
];
const PT_TENS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
const PT_HUNDREDS = [
  "", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos",
];

/** 1–999. Feminine: "duzentas e vinte e duas libras". */
function ptBelowThousand(n: number, feminine: boolean): string {
  if (n === 100) return "cem";
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  if (hundreds) parts.push(feminine && hundreds > 1 ? PT_HUNDREDS[hundreds].replace(/os$/, "as") : PT_HUNDREDS[hundreds]);
  if (rest >= 20) parts.push(PT_TENS[Math.floor(rest / 10)]);
  const unit = rest < 20 ? rest : rest % 10;
  if (unit) parts.push(feminine && unit === 1 ? "uma" : feminine && unit === 2 ? "duas" : PT_SMALL[unit]);
  return parts.join(" e ");
}

/** A whole number before a noun, up to 999 999 999 999. */
function ptInteger(n: number, feminine = false): string {
  if (n === 0) return "zero";
  const classes: [number, (v: number) => string][] = [
    // "milhão" and "bilhão" are masculine whatever the currency.
    [Math.floor(n / 1e9), (v) => (v === 1 ? "um bilhão" : `${ptBelowThousand(v, false)} bilhões`)],
    [Math.floor(n / 1e6) % 1000, (v) => (v === 1 ? "um milhão" : `${ptBelowThousand(v, false)} milhões`)],
    [Math.floor(n / 1e3) % 1000, (v) => (v === 1 ? "mil" : `${ptBelowThousand(v, feminine)} mil`)],
    [n % 1000, (v) => ptBelowThousand(v, feminine)],
  ];
  const used = classes.filter(([v]) => v > 0);
  return used
    .map(([v, write], i) => {
      if (i === 0) return write(v);
      const last = i === used.length - 1;
      return `${last && (v < 100 || v % 100 === 0) ? " e " : " "}${write(v)}`;
    })
    .join("");
}

function amountInWordsPt(value: number, currency: string): string {
  const c = PT_CURRENCIES[currency];
  if (!c) return "";
  const totalCents = c.cents ? Math.round(value * 100) : Math.round(value) * 100;
  const whole = Math.floor(totalCents / 100);
  const cents = totalCents % 100;
  if (totalCents <= 0 || whole >= 1e12) return "";
  const parts: string[] = [];
  if (whole) {
    const link = whole >= 1_000_000 && whole % 1_000_000 === 0 ? " de " : " ";
    parts.push(`${ptInteger(whole, c.feminine)}${link}${whole === 1 ? c.one : c.many}`);
  }
  if (cents && c.cents) parts.push(`${ptInteger(cents)} ${cents === 1 ? c.cents[0] : c.cents[1]}`);
  return parts.join(" e ");
}

const WRITERS: Partial<Record<Locale, (value: number, currency: string) => string>> = {
  es: amountInWordsEs,
  pt: amountInWordsPt,
};

/** Empty when the language or currency isn't supported, or the amount is zero. */
export function amountInWords(locale: Locale, value: number, currency: string): string {
  if (!Number.isFinite(value)) return "";
  return WRITERS[locale]?.(value, currency) ?? "";
}
