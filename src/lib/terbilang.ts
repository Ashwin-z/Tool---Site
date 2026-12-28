/**
 * Indonesian numbers in words ("terbilang") for the /id/terbilang page.
 *
 * Builds on `idInteger` and `ID_CURRENCIES` in `src/lib/amount-in-words.ts`
 * (the same words the kwitansi generator prints), and adds what a standalone
 * converter needs: reading numbers typed the Indonesian way (1.250.000,50),
 * decimals read digit by digit after "koma", rupiah with sen, and letter case.
 *
 * Spelling follows the ejaan guidelines (PUEBI 2015 / EYD V): words in lower
 * case inside a sentence, "seribu", "seratus", "sebelas", "satu juta",
 * "miliar". UU 7/2011 on currency: 1 rupiah = 100 sen.
 */
import { ID_CURRENCIES, idInteger } from "@/lib/amount-in-words";

/** Largest whole part we spell: 999 triliun (stays inside safe integers). */
export const TERBILANG_MAX_DIGITS = 15;

export type ParsedNumber = {
  negative: boolean;
  /** Whole part, as a number (at most 15 digits). */
  int: number;
  /** Digits after the decimal comma, exactly as typed ("05" stays "05"). */
  frac: string;
};

export type ParseResult = { ok: true; value: ParsedNumber } | { ok: false; reason: "empty" | "invalid" | "too-large" };

/**
 * Reads a number the way Indonesians write it: dots between thousands and a
 * decimal comma (Rp1.250.000,50). Also accepts "Rp", "IDR", spaces, a closing
 * ",-" or ",00", and English-style 1,250,000.50 when the separators make that
 * unambiguous. A single comma is always the decimal comma (Indonesian usage).
 */
export function parseIdNumber(input: string): ParseResult {
  let s = input.trim().replace(/^(rp\.?|idr)\s*/i, "").replace(/\s+/g, "");
  if (!s) return { ok: false, reason: "empty" };
  let negative = false;
  if (/^[-−]/.test(s)) {
    negative = true;
    s = s.slice(1).replace(/^(rp\.?|idr)/i, "");
  }
  s = s.replace(/[.,]-+$/, ""); // "Rp5.000,-"
  if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return { ok: false, reason: "invalid" };

  const dots = (s.match(/\./g) ?? []).length;
  const commas = (s.match(/,/g) ?? []).length;
  let intPart = s;
  let frac = "";
  const split = (decimal: "." | ",") => {
    const i = s.lastIndexOf(decimal);
    intPart = s.slice(0, i);
    frac = s.slice(i + 1);
  };
  if (dots && commas) split(s.lastIndexOf(",") > s.lastIndexOf(".") ? "," : ".");
  else if (commas === 1) split(",");
  else if (dots === 1 && !/\.\d{3}$/.test(s)) split("."); // 1.5 is a decimal, 1.500 is fifteen hundred
  // Remaining separators must be thousands groups of three digits.
  const groups = intPart.split(/[.,]/);
  if (groups.length > 1 && groups.slice(1).some((g) => g.length !== 3)) return { ok: false, reason: "invalid" };
  if (groups[0] === "" && groups.length > 1) return { ok: false, reason: "invalid" };
  if (/[.,]/.test(frac)) return { ok: false, reason: "invalid" };
  const digits = intPart.replace(/[.,]/g, "").replace(/^0+(?=\d)/, "") || "0";
  if (digits.length > TERBILANG_MAX_DIGITS) return { ok: false, reason: "too-large" };
  return { ok: true, value: { negative, int: Number(digits), frac } };
}

/** 1250000 → "1.250.000" */
export function groupThousands(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** The number as read back to the user: "-1.250.000,5". */
export function formatParsed(p: ParsedNumber): string {
  return `${p.negative ? "-" : ""}${groupThousands(p.int)}${p.frac ? `,${p.frac}` : ""}`;
}

/** Whole rupiah and sen (rounded to two decimals; 99,999 rounds up to the next rupiah). */
export function rupiahParts(p: ParsedNumber): { rupiah: number; sen: number } {
  if (!p.frac) return { rupiah: p.int, sen: 0 };
  const sen = Math.round(Number(p.frac.slice(0, 3).padEnd(3, "0")) / 10);
  return sen === 100 ? { rupiah: p.int + 1, sen: 0 } : { rupiah: p.int, sen };
}

/** "Rp2.950.000,00", the form used next to the words on akta and kuitansi. */
export function formatRupiah(p: ParsedNumber): string {
  const { rupiah, sen } = rupiahParts(p);
  return `${p.negative ? "-" : ""}Rp${groupThousands(rupiah)},${String(sen).padStart(2, "0")}`;
}

const DIGITS = ["nol", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"];

/** Plain number: "dua belas koma lima", "minus tiga", "nol koma nol lima". Trailing zeros after the comma are dropped. */
export function terbilangAngka(p: ParsedNumber): string {
  const frac = p.frac.replace(/0+$/, ""); // 2,50 is read "dua koma lima"
  const words = [idInteger(p.int)];
  if (frac) words.push("koma", ...frac.split("").map((d) => DIGITS[Number(d)]));
  const isZero = p.int === 0 && !frac;
  return `${p.negative && !isZero ? "minus " : ""}${words.join(" ")}`;
}

/** Rupiah: "dua juta sembilan ratus lima puluh ribu rupiah", with sen when there are decimals. */
export function terbilangRupiah(p: ParsedNumber): string {
  const { rupiah, sen } = rupiahParts(p);
  const parts: string[] = [];
  if (rupiah || !sen) parts.push(`${idInteger(rupiah)} rupiah`);
  if (sen) parts.push(`${idInteger(sen)} sen`);
  return `${p.negative && (rupiah || sen) ? "minus " : ""}${parts.join(" ")}`;
}

/** Other currencies, with the names the kwitansi generator uses. Rupiah is handled above. */
export const OTHER_CURRENCIES = Object.entries(ID_CURRENCIES)
  .filter(([code]) => code !== "IDR")
  .map(([code, c]) => ({ code, name: c.name, cents: c.cents }));

/** "seratus dolar Amerika Serikat lima puluh sen". Currencies without cents are rounded. */
export function terbilangCurrency(p: ParsedNumber, code: string): string {
  const c = ID_CURRENCIES[code];
  if (!c) return "";
  let whole = p.int;
  let cents = 0;
  if (c.cents) ({ rupiah: whole, sen: cents } = rupiahParts(p));
  else if (p.frac && Number(p.frac[0]) >= 5) whole += 1;
  const parts: string[] = [];
  if (whole || !cents) parts.push(`${idInteger(whole)} ${c.name}`);
  if (cents && c.cents) parts.push(`${idInteger(cents)} ${c.cents}`);
  return `${p.negative && (whole || cents) ? "minus " : ""}${parts.join(" ")}`;
}

export type LetterCase = "lower" | "sentence" | "title" | "upper";

/**
 * Letter case for where the words go: lower case inside a sentence (ejaan
 * guidelines), "Sentence" or "Tiap Kata" in the terbilang box of a kwitansi.
 * Proper nouns in currency names keep their capital ("dolar Amerika Serikat").
 */
export function applyCase(text: string, mode: LetterCase): string {
  if (!text) return text;
  switch (mode) {
    case "upper":
      return text.toUpperCase();
    case "title":
      return text.replace(/(^|\s)([a-z])/g, (_, sp: string, ch: string) => sp + ch.toUpperCase());
    case "sentence":
      return text.charAt(0).toUpperCase() + text.slice(1);
    default:
      return text;
  }
}
