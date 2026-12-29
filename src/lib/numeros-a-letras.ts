/**
 * Spanish numbers in words ("números a letras", "cantidad con letra") for the
 * /es/numeros-a-letras page.
 *
 * Spelling follows the RAE (Ortografía 2010, cap. VIII, and the Diccionario
 * panhispánico de dudas, entries "cardinal", "mil", "billón", "uno"):
 *  - one word up to 29 and with accents: dieciséis, veintidós, veintiún;
 *  - "cien" alone and before a larger number ("cien mil"), "ciento" otherwise;
 *  - "mil", never "un mil"; "un millón", "dos millones";
 *  - "uno" at the end of a plain number, "un"/"una" before a noun:
 *    veintiún euros, veintiuna libras, ciento un pesos, mil un pesos;
 *  - feminine hundreds before a feminine noun: doscientas libras;
 *  - "de" after a round million: "un millón de pesos", but "un millón cien pesos";
 *  - long scale: mil millones = 10^9, un billón = 10^12.
 *
 * Money formats reuse `ES_CURRENCIES` from `src/lib/amount-in-words.ts`, so the
 * page and the Spanish receipts write the same words. The Mexican form
 * "MIL PESOS 00/100 M.N." is the usual "importe con letra" on facturas and cheques.
 */
import { ES_CURRENCIES } from "@/lib/amount-in-words";

/** Largest whole part we spell: 999 999 999 999 999 (999 billones). */
export const ES_MAX_DIGITS = 15;
/** Most digits read after the decimal separator in "Número" mode. */
export const ES_MAX_DECIMALS = 9;

export type EsParsed = {
  negative: boolean;
  /** Whole part (at most 15 digits). */
  int: number;
  /** Digits after the decimal separator, as typed ("05" stays "05"). */
  frac: string;
};

export type EsParseResult = { ok: true; value: EsParsed } | { ok: false; reason: "empty" | "invalid" | "too-large" };

const SYMBOLS = /^(?:us\$|\$|€|£|s\/\.?|bs\.?|q|l|c\$|₡|rd\$|mxn|eur|usd|cop|ars|clp|pen|uyu|bob|pyg|gtq|hnl|nio|crc|dop|gbp|chf|cad|brl)\s*/i;
const TRAILING = /\s*(?:m\.?\s?n\.?|€|mxn|eur|usd|pesos?|euros?|[.,]-+|-+)$/i;

/**
 * Reads a number written the way of any Spanish-speaking country: 1.250.000,50
 * (Spain, Argentina, Colombia, Chile), 1,250,000.50 (Mexico, Central America),
 * 1 250 000,50 (RAE recommendation) or plain 1250000.50. Currency symbols and
 * codes, "M.N." and a closing ",-" are ignored.
 *
 * With a single separator, three digits after it mean thousands (1.500 and
 * 1,500 are both fifteen hundred) and anything else is the decimal part
 * (1,5 and 1.50). "0.125" stays a decimal. The page shows how it read the
 * number, so the visitor can check.
 */
export function parseEsNumber(input: string): EsParseResult {
  let s = input.trim().replace(/[\u00a0\u202f\u2009]/g, " ");
  if (!s) return { ok: false, reason: "empty" };
  let negative = false;
  if (/^[-−]/.test(s)) {
    negative = true;
    s = s.slice(1).trim();
  }
  s = s.replace(SYMBOLS, "");
  if (/^[-−]/.test(s) && !negative) {
    negative = true;
    s = s.slice(1);
  }
  for (let i = 0; i < 3; i++) s = s.replace(TRAILING, "").trim();
  if (!s) return { ok: false, reason: "empty" };
  if (/^[.,]\d+$/.test(s)) s = `0${s}`; // ",5" or ".5"
  if (!/^[\d.,' ]+$/.test(s) || !/^\d/.test(s) || !/\d$/.test(s)) return { ok: false, reason: "invalid" };

  const dots = (s.match(/\./g) ?? []).length;
  const commas = (s.match(/,/g) ?? []).length;
  let intPart = s;
  let frac = "";
  const split = (sep: "." | ",") => {
    const i = s.lastIndexOf(sep);
    intPart = s.slice(0, i);
    frac = s.slice(i + 1);
  };
  if (dots && commas) split(s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".");
  else if (dots + commas === 1) {
    const sep = dots ? "." : ",";
    const after = s.slice(s.indexOf(sep) + 1);
    const before = s.slice(0, s.indexOf(sep)).replace(/[ ']/g, "");
    if (after.length !== 3 || /^0*$/.test(before)) split(sep);
  }
  // Every other separator (., comma, space, apostrophe) must split groups of three.
  const groups = intPart.split(/[.,' ]/);
  if (groups.length > 1 && (groups[0] === "" || groups[0].length > 3 || groups.slice(1).some((g) => g.length !== 3)))
    return { ok: false, reason: "invalid" };
  if (!/^\d*$/.test(frac)) return { ok: false, reason: "invalid" };
  const digits = groups.join("").replace(/^0+(?=\d)/, "") || "0";
  if (digits.length > ES_MAX_DIGITS) return { ok: false, reason: "too-large" };
  return { ok: true, value: { negative, int: Number(digits), frac } };
}

/** How the page shows the number it read: "-1.250.000,5" (Spain) or "-1,250,000.5" (Mexico). */
export function formatEsParsed(p: EsParsed, style: "es" | "mx" = "es"): string {
  const [th, dec] = style === "mx" ? [",", "."] : [".", ","];
  const int = String(p.int).replace(/\B(?=(\d{3})+(?!\d))/g, th);
  return `${p.negative ? "-" : ""}${int}${p.frac ? `${dec}${p.frac}` : ""}`;
}

const UNITS = [
  "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve",
];
const TENS = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
const HUNDREDS = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

/** How a final "uno" is written: plain number, before a masculine noun, before a feminine noun. */
export type EsGender = "uno" | "un" | "una";

function adjustOne(words: string, g: EsGender): string {
  if (g === "uno") return words;
  return words.replace(/(^|\s|i)uno$/, (_, pre: string) => `${pre}${g}`).replace(/veintiun$/, "veintiún");
}

/** 1–999. `g` decides "uno/un/una"; `fem` makes the hundreds feminine. */
function belowThousand(n: number, g: EsGender, fem: boolean): string {
  if (n === 100) return "cien";
  const h = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (h) parts.push(fem && h > 1 ? HUNDREDS[h].replace(/os$/, "as") : HUNDREDS[h]);
  if (rest) {
    const w = rest < 30 ? UNITS[rest] : `${TENS[Math.floor(rest / 10)]}${rest % 10 ? ` y ${UNITS[rest % 10]}` : ""}`;
    parts.push(adjustOne(w, g));
  }
  return parts.join(" ");
}

/** 1–999 999. Before "mil" a final one is always "un" (veintiún mil; RAE also allows "veintiuna mil"). */
function belowMillion(n: number, g: EsGender, fem: boolean): string {
  const th = Math.floor(n / 1000);
  const rest = n % 1000;
  return [
    th === 1 ? "mil" : th ? `${belowThousand(th, "un", fem)} mil` : "",
    rest ? belowThousand(rest, g, fem) : "",
  ]
    .filter(Boolean)
    .join(" ");
}

/**
 * A whole number in words, up to 999 999 999 999 999.
 * "millón" and "billón" are masculine: "doscientos millones de libras".
 */
export function esCardinal(n: number, g: EsGender = "uno", fem = false): string {
  if (n === 0) return "cero";
  const billions = Math.floor(n / 1e12); // billones (long scale)
  const millions = Math.floor(n / 1e6) % 1e6; // up to 999 999 millones ("mil millones")
  const rest = n % 1e6;
  const parts: string[] = [];
  if (billions) parts.push(billions === 1 ? "un billón" : `${belowMillion(billions, "un", false)} billones`);
  if (millions) parts.push(millions === 1 ? "un millón" : `${belowMillion(millions, "un", false)} millones`);
  if (rest) parts.push(belowMillion(rest, g, fem));
  return parts.join(" ");
}

export type DecimalWord = "coma" | "con";

/**
 * Plain number: "mil doscientos treinta y cuatro", "tres coma catorce",
 * "cero coma cero cinco", "menos dos". The decimal part is read as a number,
 * with each leading zero said as "cero", as people read it aloud.
 */
export function esNumberWords(p: EsParsed, sep: DecimalWord = "coma"): string {
  const words = [esCardinal(p.int)];
  const frac = p.frac.slice(0, ES_MAX_DECIMALS);
  if (frac) {
    const zeros = frac.match(/^0*/)?.[0].length ?? 0;
    const restDigits = frac.slice(zeros);
    words.push(sep, ...Array<string>(zeros).fill("cero"));
    if (restDigits) words.push(esCardinal(Number(restDigits)));
  }
  const isZero = p.int === 0 && !/[1-9]/.test(frac);
  return `${p.negative && !isZero ? "menos " : ""}${words.join(" ")}`;
}

/** Currency names for the select, in the order of ES_CURRENCIES. */
export const ES_MONEY = Object.entries(ES_CURRENCIES).map(([code, c]) => ({ code, name: c.many, hasCents: !!c.cents }));

export type CentsStyle = "letras" | "fraccion";

export type MoneyOptions = {
  /** "letras": "con cincuenta céntimos"; "fraccion": "50/100" (with "M.N." for MXN). */
  cents: CentsStyle;
  /** Drop the country: "pesos" instead of "pesos colombianos". */
  short?: boolean;
};

/** Whole units and cents, rounded to two decimals (currencies without cents round to whole units). */
export function moneyParts(p: EsParsed, hasCents: boolean): { whole: number; cents: number } {
  const frac = p.frac.slice(0, 3).padEnd(3, "0");
  if (!hasCents) return { whole: p.int + (Number(frac[0]) >= 5 ? 1 : 0), cents: 0 };
  const cents = Math.round(Number(frac) / 10);
  return cents === 100 ? { whole: p.int + 1, cents: 0 } : { whole: p.int, cents };
}

function firstWord(name: string): string {
  return name.split(" ")[0];
}

/**
 * Money in words, in lower case:
 *  - MXN, fracción: "mil doscientos cincuenta pesos 50/100 M.N." (usually written in capitals);
 *  - PEN, fracción: "mil doscientos cincuenta con 50/100 soles" (the form on Peruvian comprobantes);
 *  - other, fracción: "mil doscientos cincuenta euros con 50/100";
 *  - letras: "mil doscientos cincuenta euros con cincuenta céntimos".
 * Returns "" for an unknown currency.
 */
export function esMoneyWords(p: EsParsed, code: string, opts: MoneyOptions): string {
  const c = ES_CURRENCIES[code];
  if (!c) return "";
  const { whole, cents } = moneyParts(p, !!c.cents);
  const one = opts.short ? firstWord(c.one) : c.one;
  const many = opts.short ? firstWord(c.many) : c.many;
  const fem = !!c.feminine;
  const noun = whole === 1 ? one : many;
  const link = whole >= 1e6 && whole % 1e6 === 0 ? " de " : " ";
  const number = esCardinal(whole, fem ? "una" : "un", fem);
  const nn = `${String(cents).padStart(2, "0")}/100`;
  const minus = p.negative && (whole || cents) ? "menos " : "";

  let text: string;
  if (opts.cents === "fraccion" && c.cents) {
    if (code === "MXN") text = `${number}${link}${noun} ${nn} M.N.`;
    else if (code === "PEN") text = `${esCardinal(whole, fem ? "una" : "uno", fem)} con ${nn} ${many}`;
    else text = `${number}${link}${noun} con ${nn}`;
  } else if (whole === 0 && cents && c.cents) {
    text = `${esCardinal(cents, "un")} ${cents === 1 ? c.cents[0] : c.cents[1]}`;
  } else {
    text = `${number}${link}${noun}`;
    if (cents && c.cents) text += ` con ${esCardinal(cents, "un")} ${cents === 1 ? c.cents[0] : c.cents[1]}`;
  }
  return minus + text;
}

/** Number as written next to the words: "$1,250.50" in Mexico, "1250,50 €" in Spain. */
const MONEY_LOCALES: Record<string, string> = {
  EUR: "es-ES", MXN: "es-MX", COP: "es-CO", ARS: "es-AR", CLP: "es-CL", PEN: "es-PE", USD: "es-US",
  UYU: "es-UY", BOB: "es-BO", PYG: "es-PY", GTQ: "es-GT", HNL: "es-HN", NIO: "es-NI", CRC: "es-CR",
  DOP: "es-DO", GBP: "es-ES", CHF: "es-ES", CAD: "es-ES", BRL: "es-ES",
};

export function esMoneyFigure(p: EsParsed, code: string): string {
  const c = ES_CURRENCIES[code];
  if (!c) return "";
  const { whole, cents } = moneyParts(p, !!c.cents);
  const value = (p.negative ? -1 : 1) * (whole + cents / 100);
  try {
    return new Intl.NumberFormat(MONEY_LOCALES[code] ?? "es-ES", {
      style: "currency",
      currency: code,
      minimumFractionDigits: c.cents ? 2 : 0,
      maximumFractionDigits: c.cents ? 2 : 0,
    }).format(value);
  } catch {
    return `${value} ${code}`;
  }
}

export type EsCase = "lower" | "sentence" | "upper";

/** "M.N." stays upper case in every style. */
export function esApplyCase(text: string, mode: EsCase): string {
  if (!text) return text;
  const out = mode === "upper" ? text.toUpperCase() : mode === "sentence" ? text.charAt(0).toUpperCase() + text.slice(1) : text;
  return out.replace(/m\.n\.$/i, "M.N.");
}

export type EsFrame = "none" | "parens" | "son" | "stars";

/** Ways to close the amount so nothing can be added: "(…)", "Son: …", "*** … ***". */
export function esFrame(text: string, frame: EsFrame, upper: boolean): string {
  if (!text) return text;
  switch (frame) {
    case "parens":
      return `(${text})`;
    case "son":
      return `${upper ? "SON" : "Son"}: ${text}`;
    case "stars":
      return `*** ${text} ***`;
    default:
      return text;
  }
}
