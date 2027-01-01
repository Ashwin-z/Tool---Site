/**
 * Brazilian Portuguese numbers in words ("valor por extenso") for the
 * /pt/valor-por-extenso page.
 *
 * Spelling follows Brazilian usage (Dicio, Toda Matéria, TJSC style notes),
 * the same rules as the Portuguese receipts in `src/lib/amount-in-words.ts`:
 *  - "e" between hundreds, tens and units: cento e vinte e um;
 *  - no comma between classes, and "e" before the last class only when it is
 *    below 100 or a round hundred: "mil e quinhentos", "mil duzentos e trinta";
 *  - "cem" alone, "cento" before tens and units; "mil", never "um mil";
 *  - "um milhão", "dois milhões"; a round million takes "de": "um milhão de reais",
 *    but "um milhão e quinhentos mil reais";
 *  - short scale: bilhão = 10^9, trilhão = 10^12;
 *  - feminine nouns: "duzentas e uma libras", "duas mil libras".
 *
 * Money uses `PT_CURRENCIES` and `ptInteger` from amount-in-words.ts, so this
 * page and the Portuguese receipts always write the same words. Parsing reuses
 * the tested Spanish reader (`parseEsNumber`): both languages write 1.250,50.
 */
import { PT_CURRENCIES, ptInteger } from "@/lib/amount-in-words";
import { type EsParsed, type EsParseResult, ES_MAX_DECIMALS, moneyParts, parseEsNumber } from "@/lib/numeros-a-letras";

export type PtParsed = EsParsed;
export type PtParseResult = EsParseResult;

/** Most digits read after the comma ("Número" and "Porcentagem"). */
export const PT_MAX_DECIMALS = ES_MAX_DECIMALS;

/**
 * Reads 1.250,50 (Brazil), 1,250.50 (English Excel), 1 250 000,50 and plain
 * 1250.50, with "R$", "BRL", "reais" or "%" around the number.
 * A lone comma is always the decimal comma, as in Brazil (2,125 is two point
 * one two five). A lone dot followed by three digits groups thousands (1.500),
 * any other lone dot is a decimal point (1250.50). The page shows how it read
 * the number, so the visitor can check.
 */
export function parsePtNumber(input: string): PtParseResult {
  let s = input.trim().replace(/[\u00a0\u202f\u2009]/g, " ");
  s = s.replace(/^([-−]?)\s*(?:r\$|brl)\s*/i, "$1");
  for (let i = 0; i < 2; i++) s = s.replace(/\s*(?:%|reais|real|brl)$/i, "").trim();
  const lone = s.match(/^([-−]?)\s*(\d{1,3}(?: \d{3})+|\d+),(\d+)$/);
  if (lone) {
    const digits = lone[2].replace(/ /g, "").replace(/^0+(?=\d)/, "");
    if (digits.length > 15) return { ok: false, reason: "too-large" };
    return { ok: true, value: { negative: lone[1] !== "", int: Number(digits), frac: lone[3] } };
  }
  return parseEsNumber(s);
}

/** How the page shows what it read, the Brazilian way: "-1.250.000,5". */
export function formatPtParsed(p: PtParsed): string {
  const int = String(p.int).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${p.negative ? "-" : ""}${int}${p.frac ? `,${p.frac}` : ""}`;
}

/** A whole number on its own: "mil duzentos e trinta e quatro". */
export function ptCardinal(n: number): string {
  return ptInteger(n);
}

/** "vírgula": três vírgula quatorze. "fracao": três inteiros e quatorze centésimos (the formal form of contracts). */
export type PtDecimalStyle = "virgula" | "fracao";

const DENOMINATORS: [string, string][] = [
  ["décimo", "décimos"],
  ["centésimo", "centésimos"],
  ["milésimo", "milésimos"],
  ["décimo de milésimo", "décimos de milésimo"],
  ["centésimo de milésimo", "centésimos de milésimo"],
  ["milionésimo", "milionésimos"],
  ["décimo de milionésimo", "décimos de milionésimo"],
  ["centésimo de milionésimo", "centésimos de milionésimo"],
  ["bilionésimo", "bilionésimos"],
];

/**
 * Plain number in words.
 *  - virgula: "três vírgula quatorze", "zero vírgula zero cinco" (each leading zero said, as read aloud);
 *  - fracao: "três inteiros e quatorze centésimos", "cinco décimos", "um inteiro e vinte e cinco centésimos".
 * Trailing zeros after the comma count in "vírgula" (12,50 is "doze vírgula cinquenta")
 * but not in "fração", where 12,50 and 12,5 are both "doze inteiros e cinco décimos".
 * Only zeros after the comma (3,00) are dropped in both: "três".
 */
export function ptNumberWords(p: PtParsed, style: PtDecimalStyle = "virgula"): string {
  let frac = p.frac.slice(0, PT_MAX_DECIMALS);
  const isZero = p.int === 0 && !/[1-9]/.test(frac);
  const minus = p.negative && !isZero ? "menos " : "";
  if (style === "fracao") {
    frac = frac.replace(/0+$/, "");
    if (!frac) return `${minus}${ptCardinal(p.int)}`;
    const value = Number(frac);
    const [one, many] = DENOMINATORS[frac.length - 1];
    const fraction = `${ptCardinal(value)} ${value === 1 ? one : many}`;
    if (p.int === 0) return `${minus}${fraction}`;
    return `${minus}${ptCardinal(p.int)} ${p.int === 1 ? "inteiro" : "inteiros"} e ${fraction}`;
  }
  const words = [ptCardinal(p.int)];
  if (/[1-9]/.test(frac)) {
    const zeros = frac.match(/^0*/)?.[0].length ?? 0;
    const rest = frac.slice(zeros);
    words.push("vírgula", ...Array<string>(zeros).fill("zero"));
    if (rest) words.push(ptCardinal(Number(rest)));
  }
  return `${minus}${words.join(" ")}`;
}

/** Percentages as written in contracts: "dois por cento", "doze vírgula cinco por cento". */
export function ptPercentWords(p: PtParsed, style: PtDecimalStyle = "virgula"): string {
  return `${ptNumberWords(p, style)} por cento`;
}

/** Currency names for the select, in the order of PT_CURRENCIES. */
export const PT_MONEY = Object.entries(PT_CURRENCIES).map(([code, c]) => ({ code, name: c.many, hasCents: !!c.cents }));

/** Largest whole part in money: 999 trilhões. */
const PT_MAX_WHOLE = 1e15;

/**
 * Money in words, lower case: "mil duzentos e cinquenta reais e cinquenta centavos",
 * "um milhão de reais", "cinquenta centavos". Rounded to two decimals (to whole units
 * for currencies without cents). "" for an unknown currency or an amount too large.
 */
export function ptMoneyWords(p: PtParsed, code: string): string {
  const c = PT_CURRENCIES[code];
  if (!c) return "";
  const { whole, cents } = moneyParts(p, !!c.cents);
  if (whole >= PT_MAX_WHOLE) return "";
  const parts: string[] = [];
  if (whole || !cents) {
    const link = whole >= 1e6 && whole % 1e6 === 0 ? " de " : " ";
    parts.push(`${ptInteger(whole, c.feminine)}${link}${whole === 1 ? c.one : c.many}`);
  }
  if (cents && c.cents) parts.push(`${ptInteger(cents)} ${cents === 1 ? c.cents[0] : c.cents[1]}`);
  const minus = p.negative && (whole || cents) ? "menos " : "";
  return minus + parts.join(" e ");
}

/** The number as written before the words: "R$ 1.250,50", "US$ 1.250,50", "€ 1.250,50". */
export function ptMoneyFigure(p: PtParsed, code: string): string {
  const c = PT_CURRENCIES[code];
  if (!c) return "";
  const { whole, cents } = moneyParts(p, !!c.cents);
  const value = (p.negative ? -1 : 1) * (whole + cents / 100);
  try {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: code,
      minimumFractionDigits: c.cents ? 2 : 0,
      maximumFractionDigits: c.cents ? 2 : 0,
    })
      .format(value)
      .replace(/\u00a0/g, " ");
  } catch {
    return `${value} ${code}`;
  }
}

/** A plain number or percentage as typed, the Brazilian way: "12,5" or "12,5%". */
export function ptNumberFigure(p: PtParsed, percent: boolean): string {
  return `${formatPtParsed({ ...p, frac: p.frac.slice(0, PT_MAX_DECIMALS) })}${percent ? "%" : ""}`;
}

export type PtCase = "lower" | "sentence" | "upper";

export function ptApplyCase(text: string, mode: PtCase): string {
  if (!text) return text;
  if (mode === "upper") return text.toLocaleUpperCase("pt-BR");
  if (mode === "sentence") return text.charAt(0).toLocaleUpperCase("pt-BR") + text.slice(1);
  return text;
}

export type PtFrame = "none" | "parens" | "stars" | "hash";

/** Ways to close the amount so nothing can be added before or after it. */
export function ptFrame(text: string, frame: PtFrame): string {
  if (!text) return text;
  switch (frame) {
    case "parens":
      return `(${text})`;
    case "stars":
      return `*** ${text} ***`;
    case "hash":
      return `# ${text} #`;
    default:
      return text;
  }
}
