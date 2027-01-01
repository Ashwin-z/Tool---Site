/**
 * Business document generators — the core of ToolMint's repositioning
 * (Nov 2026) from "every tool in one place" to "free invoice, quote and
 * receipt maker for freelancers and small businesses".
 *
 * One engine (src/components/business-doc-generator.tsx) renders every
 * document type below. Each config only changes labels, which fields appear,
 * default wording, and the page copy around the tool.
 */

import type { Locale } from "@/lib/i18n";

export type DocKind =
  | "invoice"
  | "quote"
  | "estimate"
  | "receipt"
  | "proforma"
  | "credit-note"
  | "purchase-order"
  | "delivery-note"
  | "tax-invoice"
  | "sales-receipt"
  | "cash-receipt";

export type LineItem = { description: string; quantity: number; rate: number };

export type Party = {
  name: string;
  email: string;
  phone: string;
  address: string;
  taxId: string;
};

export type DocDraft = {
  number: string;
  date: string;
  dueDate: string;
  reference: string;
  from: Party;
  to: Party;
  items: LineItem[];
  currency: string;
  taxLabel: string;
  taxRate: number;
  /** Income tax the client withholds (e.g. IRPF in Spain), as a % of the taxable amount. */
  withholdingRate?: number;
  discountRate: number;
  shipping: number;
  amountPaid: number;
  paymentMethod: string;
  notes: string;
  terms: string;
  logo: string | null;
  accent: string;
};

export type DocConfig = {
  slug: string;
  kind: DocKind;
  /** Tool name, e.g. "Invoice Generator". */
  name: string;
  /** Short description for listings and nav. */
  shortDesc: string;
  /** Printed at the top of the document. */
  docTitle: string;
  numberLabel: string;
  numberPrefix: string;
  dateLabel: string;
  /** Second date (due / valid until / expected delivery). null hides it. */
  dueLabel: string | null;
  dueDays: number;
  fromLabel: string;
  toLabel: string;
  /** Delivery notes list quantities only. */
  showPrices: boolean;
  /** Receipts record how the money was paid. */
  showPayment: boolean;
  /** Stamp "PAID" on the document. */
  paidStamp: boolean;
  /** Tax ID fields are prominent (tax invoice). */
  taxIdProminent: boolean;
  defaultTaxLabel: string;
  /** Defaults for translated versions. English uses 0%, USD and "Bank transfer". */
  defaultTaxRate?: number;
  defaultCurrency?: string;
  defaultPaymentMethod?: string;
  defaultNotes: string;
  defaultTerms: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  keywords: string[];
  mustInclude: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

/** The part of a config the generator itself needs (no page copy). */
export type DocToolConfig = Omit<
  DocConfig,
  "name" | "shortDesc" | "metaTitle" | "metaDescription" | "h1" | "intro" | "keywords" | "mustInclude" | "faqs" | "related"
>;

export const CURRENCIES: { code: string; label: string }[] = [
  { code: "USD", label: "US Dollar (USD)" },
  { code: "EUR", label: "Euro (EUR)" },
  { code: "GBP", label: "British Pound (GBP)" },
  { code: "CAD", label: "Canadian Dollar (CAD)" },
  { code: "AUD", label: "Australian Dollar (AUD)" },
  { code: "NZD", label: "New Zealand Dollar (NZD)" },
  { code: "AED", label: "UAE Dirham (AED)" },
  { code: "SAR", label: "Saudi Riyal (SAR)" },
  { code: "QAR", label: "Qatari Riyal (QAR)" },
  { code: "PKR", label: "Pakistani Rupee (PKR)" },
  { code: "INR", label: "Indian Rupee (INR)" },
  { code: "BDT", label: "Bangladeshi Taka (BDT)" },
  { code: "LKR", label: "Sri Lankan Rupee (LKR)" },
  { code: "NGN", label: "Nigerian Naira (NGN)" },
  { code: "KES", label: "Kenyan Shilling (KES)" },
  { code: "ZAR", label: "South African Rand (ZAR)" },
  { code: "EGP", label: "Egyptian Pound (EGP)" },
  { code: "SGD", label: "Singapore Dollar (SGD)" },
  { code: "MYR", label: "Malaysian Ringgit (MYR)" },
  { code: "PHP", label: "Philippine Peso (PHP)" },
  { code: "IDR", label: "Indonesian Rupiah (IDR)" },
  { code: "JPY", label: "Japanese Yen (JPY)" },
  { code: "CNY", label: "Chinese Yuan (CNY)" },
  { code: "CHF", label: "Swiss Franc (CHF)" },
  { code: "SEK", label: "Swedish Krona (SEK)" },
  { code: "BRL", label: "Brazilian Real (BRL)" },
  { code: "MXN", label: "Mexican Peso (MXN)" },
  { code: "TRY", label: "Turkish Lira (TRY)" },
];

/**
 * Format money. `pdfSafe` avoids symbols the built-in PDF fonts cannot draw
 * (₹, ₦, ₱ …) by falling back to the ISO code, so a PDF never shows a blank box.
 */
export function formatMoney(value: number, currency: string, pdfSafe = false, locale: Locale = "en"): string {
  const safe = Number.isFinite(value) ? value : 0;
  if (locale === "es") return formatMoneyEs(safe, currency);
  if (locale === "pt") return formatMoneyPt(safe, currency);
  if (locale === "id") return formatMoneyId(safe, currency);
  if (locale === "de") return formatMoneyDe(safe, currency);
  const latinSymbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", JPY: "¥" };
  const number = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: currency === "JPY" || currency === "IDR" ? 0 : 2,
    maximumFractionDigits: currency === "JPY" || currency === "IDR" ? 0 : 2,
  }).format(Math.abs(safe));
  const sign = safe < 0 ? "-" : "";
  if (pdfSafe) {
    const sym = latinSymbols[currency];
    return sym ? `${sign}${sym}${number}` : `${sign}${currency} ${number}`;
  }
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    }).format(safe);
  } catch {
    return `${sign}${currency} ${number}`;
  }
}

/**
 * Spanish-speaking countries split on number style: Mexico, Peru, Central
 * America and the Dominican Republic write 1,234.50; Spain and the rest of
 * South America write 1.234,50. The currency tells us which to use.
 */
const ES_POINT_DECIMAL = new Set(["MXN", "PEN", "GTQ", "DOP", "HNL", "NIO", "USD", "GBP"]);
const ES_NO_DECIMALS = new Set(["CLP", "PYG"]);
/** Only symbols the built-in PDF fonts can draw, so screen and PDF match. */
const ES_SYMBOLS: Record<string, string> = {
  USD: "$",
  MXN: "$",
  COP: "$",
  ARS: "$",
  CLP: "$",
  UYU: "$",
  DOP: "RD$",
  GTQ: "Q",
  GBP: "£",
  PEN: "S/\u00a0",
  BOB: "Bs\u00a0",
};

function esNumber(absolute: number, currency: string, min: number, max: number): string {
  const n = new Intl.NumberFormat("en-US", { minimumFractionDigits: min, maximumFractionDigits: max }).format(absolute);
  if (ES_POINT_DECIMAL.has(currency)) return n;
  return n.replace(/[,.]/g, (c) => (c === "," ? "." : ","));
}

function formatMoneyEs(value: number, currency: string): string {
  const digits = ES_NO_DECIMALS.has(currency) ? 0 : 2;
  const number = esNumber(Math.abs(value), currency, digits, digits);
  const sign = value < 0 ? "-" : "";
  if (currency === "EUR") return `${sign}${number}\u00a0€`;
  return `${sign}${ES_SYMBOLS[currency] ?? `${currency}\u00a0`}${number}`;
}

/** Brazil writes 1.234,50 whatever the currency. Symbols are ones the PDF fonts can draw. */
const PT_NO_DECIMALS = new Set(["JPY", "PYG"]);
const PT_SYMBOLS: Record<string, string> = { BRL: "R$", USD: "US$", EUR: "€", GBP: "£" };

function ptNumber(absolute: number, min: number, max: number): string {
  return new Intl.NumberFormat("en-US", { minimumFractionDigits: min, maximumFractionDigits: max })
    .format(absolute)
    .replace(/[,.]/g, (c) => (c === "," ? "." : ","));
}

function formatMoneyPt(value: number, currency: string): string {
  const digits = PT_NO_DECIMALS.has(currency) ? 0 : 2;
  return `${value < 0 ? "-" : ""}${PT_SYMBOLS[currency] ?? currency}\u00a0${ptNumber(Math.abs(value), digits, digits)}`;
}

/**
 * Indonesia writes Rp1.500.000 (symbol joined to the number, as in the PUEBI
 * spelling guide) and 1.500,50. Rupiah are shown without decimals, as on
 * almost every kwitansi; symbols are ones the PDF fonts can draw.
 */
const ID_NO_DECIMALS = new Set(["IDR", "JPY"]);
const ID_SYMBOLS: Record<string, string> = { IDR: "Rp", USD: "US$", SGD: "S$", AUD: "A$", MYR: "RM", EUR: "€", GBP: "£" };

function formatMoneyId(value: number, currency: string): string {
  const digits = ID_NO_DECIMALS.has(currency) ? 0 : 2;
  return `${value < 0 ? "-" : ""}${ID_SYMBOLS[currency] ?? `${currency}\u00a0`}${ptNumber(Math.abs(value), digits, digits)}`;
}

/**
 * Germany writes 1.234,50 € (amount first, then the symbol or code). Only the
 * euro and pound signs are used, so a plain "$" never leaves the currency unclear.
 */
const DE_NO_DECIMALS = new Set(["JPY"]);
const DE_SYMBOLS: Record<string, string> = { EUR: "€", GBP: "£" };

function formatMoneyDe(value: number, currency: string): string {
  const digits = DE_NO_DECIMALS.has(currency) ? 0 : 2;
  return `${value < 0 ? "-" : ""}${ptNumber(Math.abs(value), digits, digits)}\u00a0${DE_SYMBOLS[currency] ?? currency}`;
}

const ID_MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

/** Quantities and percentages: "1.5" in English, "1,5" where commas are decimal. */
export function formatPlainNumber(value: number, currency: string, locale: Locale = "en"): string {
  const safe = Number.isFinite(value) ? value : 0;
  if (locale === "pt" || locale === "id" || locale === "de") return `${safe < 0 ? "-" : ""}${ptNumber(Math.abs(safe), 0, 4)}`;
  if (locale !== "es") return String(safe);
  return `${safe < 0 ? "-" : ""}${esNumber(Math.abs(safe), currency, 0, 4)}`;
}

export type DocTotals = {
  subtotal: number;
  discount: number;
  taxable: number;
  tax: number;
  withholding: number;
  shipping: number;
  total: number;
  paid: number;
  balance: number;
};

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function computeTotals(d: DocDraft): DocTotals {
  const subtotal = round2(
    d.items.reduce((sum, it) => sum + (Number(it.quantity) || 0) * (Number(it.rate) || 0), 0),
  );
  const discount = round2((subtotal * (Number(d.discountRate) || 0)) / 100);
  const taxable = round2(subtotal - discount);
  const tax = round2((taxable * (Number(d.taxRate) || 0)) / 100);
  const withholding = round2((taxable * (Number(d.withholdingRate) || 0)) / 100);
  const shipping = round2(Number(d.shipping) || 0);
  const total = round2(taxable + tax - withholding + shipping);
  const paid = round2(Number(d.amountPaid) || 0);
  return { subtotal, discount, taxable, tax, withholding, shipping, total, paid, balance: round2(total - paid) };
}

export function todayISO(): string {
  const d = new Date();
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function addDaysISO(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const tz = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tz).toISOString().slice(0, 10);
}

export function formatDate(iso: string, locale: Locale = "en"): string {
  if (!iso) return "";
  // dd/mm/yyyy in Brazil and everywhere Spanish is the main language.
  if (locale === "es" || locale === "pt") return iso.split("-").reverse().join("/");
  // 01.02.2027, as on German invoices.
  if (locale === "de") return iso.split("-").reverse().join(".");
  // "25 Desember 2026", the way dates are written on Indonesian documents.
  if (locale === "id") {
    const [y, m, d] = iso.split("-").map(Number);
    return y && m && d && m <= 12 ? `${d} ${ID_MONTHS[m - 1]} ${y}` : iso;
  }
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

const emptyParty = (): Party => ({ name: "", email: "", phone: "", address: "", taxId: "" });

export function blankDraft(cfg: DocToolConfig): DocDraft {
  const date = todayISO();
  return {
    number: `${cfg.numberPrefix}0001`,
    date,
    dueDate: cfg.dueLabel ? addDaysISO(date, cfg.dueDays) : "",
    reference: "",
    from: emptyParty(),
    to: emptyParty(),
    items: [{ description: "", quantity: 1, rate: 0 }],
    currency: cfg.defaultCurrency ?? "USD",
    taxLabel: cfg.defaultTaxLabel,
    taxRate: cfg.defaultTaxRate ?? 0,
    discountRate: 0,
    shipping: 0,
    amountPaid: 0,
    paymentMethod: cfg.showPayment ? (cfg.defaultPaymentMethod ?? "Bank transfer") : "",
    notes: cfg.defaultNotes,
    terms: cfg.defaultTerms,
    logo: null,
    accent: "#4f46e5",
  };
}

/* ------------------------------------------------------------------ */
/* Document types                                                      */
/* ------------------------------------------------------------------ */

const base = {
  showPrices: true,
  showPayment: false,
  paidStamp: false,
  taxIdProminent: false,
  defaultTaxLabel: "Tax",
};

export const DOC_CONFIGS: DocConfig[] = [
  {
    ...base,
    slug: "invoice-generator",
    kind: "invoice",
    name: "Invoice Generator",
    shortDesc: "Create a professional invoice and download it as a PDF in under a minute.",
    docTitle: "INVOICE",
    numberLabel: "Invoice #",
    numberPrefix: "INV-",
    dateLabel: "Invoice date",
    dueLabel: "Due date",
    dueDays: 14,
    fromLabel: "From",
    toLabel: "Bill to",
    defaultNotes: "Thank you for your business.",
    defaultTerms: "Payment is due within 14 days of the invoice date.",
    metaTitle: "Free Invoice Generator – Make a PDF Invoice",
    metaDescription:
      "Create a professional invoice online for free. Add your logo, line items, tax and discount, then download a clean PDF. No signup, no watermark, any currency.",
    h1: "Free Invoice Generator",
    intro:
      "Fill in your details, add what you're billing for, and download a clean PDF invoice you can email straight to your client. No account, no watermark, and your details stay in your browser so the next invoice takes seconds.",
    keywords: [
      "free invoice generator",
      "invoice maker",
      "create invoice online",
      "invoice template pdf",
      "freelance invoice generator",
      "simple invoice generator no signup",
    ],
    mustInclude: [
      "The word “Invoice” and a unique invoice number, so you and your client can refer to it later.",
      "Your business name and contact details, and your client's name and billing address.",
      "The invoice date and a clear due date — “due in 14 days” gets paid faster than “due on receipt” that nobody reads.",
      "Each item or service on its own line with quantity, rate and line total.",
      "Subtotal, any discount, tax (with the rate shown), and the total due.",
      "How to pay you: bank details, PayPal, Payoneer, Wise or another method your client can actually use.",
    ],
    faqs: [
      {
        q: "Is this invoice generator really free?",
        a: "Yes. You can create and download as many invoices as you need. There is no signup, no trial, and no watermark on the PDF.",
      },
      {
        q: "Where is my invoice data stored?",
        a: "In your own browser. The invoice is built and turned into a PDF on your device. If you tick “remember my details”, your business info is saved in your browser's local storage so it is pre-filled next time — it is not sent to a server.",
      },
      {
        q: "Can I invoice in a currency other than US dollars?",
        a: "Yes. Pick from more than 25 currencies including EUR, GBP, AED, SAR, PKR, INR, NGN and CAD. Currencies whose symbol the PDF font cannot print are shown with their ISO code (for example “PKR 25,000.00”), which banks and clients read without any confusion.",
      },
      {
        q: "How should I number my invoices?",
        a: "Use a sequence that never repeats, such as INV-0001, INV-0002. Many businesses add the year (INV-2026-014). The generator suggests the next number automatically after each download.",
      },
      {
        q: "What's the difference between an invoice and a receipt?",
        a: "An invoice asks for payment; a receipt confirms payment was received. Send the invoice first, and a receipt once the client has paid if they need one for their records.",
      },
    ],
    related: ["quotation-generator", "receipt-generator", "tax-invoice-generator", "proforma-invoice-generator"],
  },
  {
    ...base,
    slug: "quotation-generator",
    kind: "quote",
    name: "Quotation Generator",
    shortDesc: "Send a priced quotation with a validity date before you start the work.",
    docTitle: "QUOTATION",
    numberLabel: "Quote #",
    numberPrefix: "QT-",
    dateLabel: "Quote date",
    dueLabel: "Valid until",
    dueDays: 30,
    fromLabel: "From",
    toLabel: "Quote for",
    defaultNotes: "We look forward to working with you.",
    defaultTerms:
      "This quotation is valid for 30 days. Prices are fixed for the scope listed above; additional work will be quoted separately.",
    metaTitle: "Free Quotation Generator – Price Quote PDF",
    metaDescription:
      "Make a professional price quotation in minutes. Add items, tax and a validity date, then download a PDF to send to your client. Free, no signup, no watermark.",
    h1: "Free Quotation Generator",
    intro:
      "Give your client a clear, fixed price before any work starts. List what's included, set how long the price is valid, and download a PDF quote. When they accept, turn the same details into an invoice in one click.",
    keywords: ["quotation generator", "quote maker", "price quotation template", "free quote generator pdf", "sales quotation format"],
    mustInclude: [
      "A quote number and date so the client can accept a specific version.",
      "Exactly what is included — and, ideally, what isn't. Most disputes start with vague scope.",
      "Prices per item, tax, and the total the client will pay.",
      "A validity date. Material costs and your availability change; 30 days is a common default.",
      "How the client accepts: reply by email, sign and return, or pay a deposit.",
    ],
    faqs: [
      {
        q: "What is the difference between a quotation and an estimate?",
        a: "A quotation is a fixed price for a defined scope — if the client accepts, that's the price. An estimate is an informed guess that can change as the work progresses. Use the Estimate Generator if you can't commit to a fixed number yet.",
      },
      {
        q: "How long should a quotation be valid?",
        a: "Commonly 14 to 30 days. Use a shorter period when your material or supplier prices move quickly, and always state the date on the quote.",
      },
      {
        q: "Can I convert this quote into an invoice?",
        a: "Yes. Use the “Copy to invoice” button under the generator. Your business details, client and line items carry over to the Invoice Generator so you don't retype anything.",
      },
      {
        q: "Is a quotation legally binding?",
        a: "Once a client accepts a quotation it can form part of a contract in many countries, which is why scope and validity should be written clearly. For larger jobs, attach your terms or a signed agreement. This is general information, not legal advice.",
      },
    ],
    related: ["estimate-generator", "invoice-generator", "proforma-invoice-generator", "purchase-order-generator"],
  },
  {
    ...base,
    slug: "estimate-generator",
    kind: "estimate",
    name: "Estimate Generator",
    shortDesc: "Give clients a job estimate with labour and materials broken out.",
    docTitle: "ESTIMATE",
    numberLabel: "Estimate #",
    numberPrefix: "EST-",
    dateLabel: "Estimate date",
    dueLabel: "Valid until",
    dueDays: 30,
    fromLabel: "From",
    toLabel: "Prepared for",
    defaultNotes: "This is an estimate based on the information available today.",
    defaultTerms:
      "Final cost may vary by up to 10% if site conditions or requirements change. We will confirm with you before exceeding this estimate.",
    metaTitle: "Free Estimate Generator – Job Estimate PDF",
    metaDescription:
      "Create a job estimate for contractors, trades and freelancers. Break out labour and materials, add tax, and download a PDF. Free, no signup.",
    h1: "Free Estimate Generator for Contractors & Freelancers",
    intro:
      "Write a clear estimate with labour and materials on separate lines so the client understands where the money goes. Download it as a PDF and send it before you book the job.",
    keywords: ["estimate generator", "job estimate template", "contractor estimate maker", "free estimate form pdf", "work estimate template"],
    mustInclude: [
      "Labour and materials on separate lines — clients trust estimates they can read.",
      "Any assumptions the price depends on (access, measurements, client-supplied materials).",
      "How much the final price may vary and when you'll ask before going over.",
      "A validity date, because material prices change.",
    ],
    faqs: [
      {
        q: "How accurate does an estimate need to be?",
        a: "Accurate enough that the final bill doesn't surprise the client. Many trades state an allowed variance (for example ±10%) and promise to check in before exceeding it.",
      },
      {
        q: "Should I charge for estimates?",
        a: "Small jobs are usually estimated free. For large or design-heavy work, some businesses charge a fee and deduct it from the final invoice if the client goes ahead.",
      },
      {
        q: "Can I turn the estimate into an invoice later?",
        a: "Yes — use “Copy to invoice” under the generator and adjust quantities to what was actually used.",
      },
    ],
    related: ["quotation-generator", "invoice-generator", "purchase-order-generator", "receipt-generator"],
  },
  {
    ...base,
    slug: "receipt-generator",
    kind: "receipt",
    name: "Receipt Generator",
    shortDesc: "Confirm a payment with a numbered receipt marked PAID.",
    docTitle: "RECEIPT",
    numberLabel: "Receipt #",
    numberPrefix: "RCT-",
    dateLabel: "Payment date",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "Received by",
    toLabel: "Received from",
    showPayment: true,
    paidStamp: true,
    defaultNotes: "Thank you for your payment.",
    defaultTerms: "",
    metaTitle: "Free Receipt Generator – Payment Receipt PDF",
    metaDescription:
      "Make a payment receipt online for free. Add what was paid, the amount and payment method, then download a PDF receipt marked PAID. No signup, no watermark.",
    h1: "Free Receipt Generator",
    intro:
      "Give your customer proof of payment in seconds. Enter what they paid for and how they paid, and download a numbered PDF receipt marked PAID — useful for rent, services, deposits and cash sales.",
    keywords: ["receipt generator", "receipt maker", "payment receipt template", "free receipt pdf", "rent receipt generator", "online receipt maker"],
    mustInclude: [
      "A unique receipt number and the date the money was received.",
      "Who paid and who received the payment.",
      "What the payment was for, and the amount.",
      "The payment method (cash, card, bank transfer, cheque) and any reference number.",
      "Any balance still outstanding, if this was a part payment.",
    ],
    faqs: [
      {
        q: "Can I use this for a rent receipt?",
        a: "Yes. Put the landlord in “Received by”, the tenant in “Received from”, and a line such as “Rent for March 2026 – Flat 2B”. Add the payment method and reference.",
      },
      {
        q: "How do I show a part payment or deposit?",
        a: "Enter the full amount as line items, then type what was actually received in “Amount paid”. The receipt shows the balance still due.",
      },
      {
        q: "Is a generated receipt valid?",
        a: "A receipt is valid when it truthfully records a payment that happened. Only issue receipts for money you actually received. Some countries have extra requirements for tax receipts — check with your local tax authority if you're VAT or GST registered.",
      },
    ],
    related: ["sales-receipt-generator", "cash-receipt-generator", "invoice-generator", "credit-note-generator"],
  },
  {
    ...base,
    slug: "proforma-invoice-generator",
    kind: "proforma",
    name: "Proforma Invoice Generator",
    shortDesc: "Send a preliminary invoice for advance payment, customs or import approval.",
    docTitle: "PROFORMA INVOICE",
    numberLabel: "Proforma #",
    numberPrefix: "PF-",
    dateLabel: "Issue date",
    dueLabel: "Valid until",
    dueDays: 30,
    fromLabel: "Seller",
    toLabel: "Buyer",
    defaultNotes: "This is a proforma invoice and not a demand for payment. A final commercial invoice will be issued on shipment.",
    defaultTerms: "Prices valid until the date shown. Delivery terms: to be confirmed.",
    metaTitle: "Proforma Invoice Generator – Free PDF Template",
    metaDescription:
      "Create a proforma invoice for advance payment, letters of credit or import permits. Add goods, quantities and terms, then download a PDF. Free, no signup.",
    h1: "Free Proforma Invoice Generator",
    intro:
      "A proforma invoice tells the buyer exactly what they'll be charged before goods ship — often needed for advance payment, a letter of credit or an import licence. Build one here and download it as a PDF.",
    keywords: ["proforma invoice generator", "proforma invoice template", "pro forma invoice pdf", "proforma invoice format for export"],
    mustInclude: [
      "The words “Proforma Invoice” so it isn't mistaken for a demand for payment.",
      "Seller and buyer details, including addresses.",
      "A full description of the goods, quantities, unit prices and total value.",
      "Delivery terms (for example the Incoterm you agree), payment terms and validity.",
    ],
    faqs: [
      {
        q: "What is a proforma invoice used for?",
        a: "It's a good-faith quote in invoice form. Buyers use it to arrange advance payment or financing, and importers often need one to apply for an import permit or letter of credit.",
      },
      {
        q: "Is a proforma invoice the same as a commercial invoice?",
        a: "No. A proforma is issued before the sale is final. The commercial invoice is issued when goods ship and is the document used for payment and customs clearance.",
      },
      {
        q: "Do I record a proforma invoice in my accounts?",
        a: "Generally no — it isn't a sale yet. You record the final invoice. Ask your accountant how this applies to your business.",
      },
    ],
    related: ["invoice-generator", "quotation-generator", "purchase-order-generator", "delivery-note-generator"],
  },
  {
    ...base,
    slug: "credit-note-generator",
    kind: "credit-note",
    name: "Credit Note Generator",
    shortDesc: "Reduce or cancel an invoice properly with a numbered credit note.",
    docTitle: "CREDIT NOTE",
    numberLabel: "Credit note #",
    numberPrefix: "CN-",
    dateLabel: "Issue date",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "From",
    toLabel: "Credit to",
    defaultNotes: "This credit note reduces the amount owed on the original invoice referenced above.",
    defaultTerms: "The credit can be refunded or applied to your next invoice.",
    metaTitle: "Credit Note Generator – Free Credit Memo PDF",
    metaDescription:
      "Issue a credit note for a refund, return, overcharge or cancelled invoice. Reference the original invoice and download a PDF. Free, no signup.",
    h1: "Free Credit Note Generator",
    intro:
      "Made a mistake on an invoice, or the client returned something? Don't edit the old invoice — issue a credit note that references it. Fill in what's being credited and download a PDF.",
    keywords: ["credit note generator", "credit note template", "credit memo template", "credit note format pdf"],
    mustInclude: [
      "The words “Credit Note” and its own unique number.",
      "The original invoice number it relates to (use the Reference field).",
      "Why the credit is being issued and what's being credited.",
      "The amount credited, including any tax being reversed.",
    ],
    faqs: [
      {
        q: "When should I issue a credit note instead of editing the invoice?",
        a: "Once an invoice has been sent, the usual practice is to leave it unchanged and issue a credit note against it. That keeps your numbering and your tax records consistent.",
      },
      {
        q: "Does a credit note mean I must refund the money?",
        a: "Not necessarily. The credit can be refunded or applied to the customer's next invoice — say which in the terms.",
      },
    ],
    related: ["invoice-generator", "receipt-generator", "tax-invoice-generator", "sales-receipt-generator"],
  },
  {
    ...base,
    slug: "purchase-order-generator",
    kind: "purchase-order",
    name: "Purchase Order Generator",
    shortDesc: "Order from a supplier with a numbered PO they can invoice against.",
    docTitle: "PURCHASE ORDER",
    numberLabel: "PO #",
    numberPrefix: "PO-",
    dateLabel: "Order date",
    dueLabel: "Delivery by",
    dueDays: 7,
    fromLabel: "Buyer",
    toLabel: "Supplier",
    defaultNotes: "Please quote the PO number on your invoice and delivery note.",
    defaultTerms: "Goods must match the description and quantity above. Payment within 30 days of a correct invoice.",
    metaTitle: "Purchase Order Generator – Free PO PDF",
    metaDescription:
      "Create a purchase order for a supplier. Add items, quantities, prices and a delivery date, then download a PDF PO. Free, no signup, no watermark.",
    h1: "Free Purchase Order Generator",
    intro:
      "A purchase order puts what you're buying in writing before the supplier ships it. Add items, quantities, agreed prices and a delivery date, then send the PDF. When the invoice arrives, you can match it line by line.",
    keywords: ["purchase order generator", "purchase order template", "po template pdf", "free purchase order form"],
    mustInclude: [
      "A unique PO number the supplier must quote on their invoice.",
      "Your company as the buyer and the supplier's details.",
      "Item descriptions, quantities and agreed unit prices.",
      "Required delivery date and delivery address.",
      "Payment terms.",
    ],
    faqs: [
      {
        q: "Why use a purchase order at all?",
        a: "It confirms exactly what you agreed to buy and at what price, which makes checking the supplier's invoice simple and avoids paying for things you didn't order.",
      },
      {
        q: "Who sends a purchase order?",
        a: "The buyer sends it to the supplier. The supplier then delivers and sends an invoice that references the PO number.",
      },
    ],
    related: ["delivery-note-generator", "invoice-generator", "quotation-generator", "proforma-invoice-generator"],
  },
  {
    ...base,
    slug: "delivery-note-generator",
    kind: "delivery-note",
    name: "Delivery Note Generator",
    shortDesc: "List what was delivered — a packing slip with quantities, no prices.",
    docTitle: "DELIVERY NOTE",
    numberLabel: "Delivery note #",
    numberPrefix: "DN-",
    dateLabel: "Delivery date",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "From",
    toLabel: "Deliver to",
    showPrices: false,
    defaultNotes: "Please check the goods on arrival and sign below.",
    defaultTerms: "Received in good condition:\n\nName: ____________   Signature: ____________   Date: ________",
    metaTitle: "Delivery Note Generator – Free Packing Slip PDF",
    metaDescription:
      "Create a delivery note or packing slip listing items and quantities, with a signature line for the receiver. Download as PDF. Free, no signup.",
    h1: "Free Delivery Note Generator",
    intro:
      "A delivery note travels with the goods so the customer can check everything arrived. It lists items and quantities — no prices — and leaves space for the receiver to sign.",
    keywords: ["delivery note generator", "delivery note template", "packing slip generator", "delivery challan format", "goods received note"],
    mustInclude: [
      "Delivery note number and the related order or PO number.",
      "Delivery address and contact person.",
      "Every item and quantity being delivered.",
      "A line for the receiver's name, signature and date.",
    ],
    faqs: [
      {
        q: "Why doesn't a delivery note show prices?",
        a: "It's checked by whoever receives the goods, who often isn't the person who pays. Prices belong on the invoice.",
      },
      {
        q: "Is a delivery note the same as a delivery challan?",
        a: "They do the same job. “Delivery challan” is the common name in South Asia; “delivery note” or “packing slip” elsewhere.",
      },
    ],
    related: ["purchase-order-generator", "invoice-generator", "proforma-invoice-generator", "receipt-generator"],
  },
  {
    ...base,
    slug: "tax-invoice-generator",
    kind: "tax-invoice",
    name: "Tax Invoice Generator",
    shortDesc: "VAT / GST invoice with seller and buyer tax numbers and tax shown separately.",
    docTitle: "TAX INVOICE",
    numberLabel: "Invoice #",
    numberPrefix: "TI-",
    dateLabel: "Invoice date",
    dueLabel: "Due date",
    dueDays: 30,
    fromLabel: "Supplier",
    toLabel: "Customer",
    taxIdProminent: true,
    defaultTaxLabel: "VAT",
    defaultNotes: "",
    defaultTerms: "Payment due within 30 days.",
    metaTitle: "Tax Invoice Generator – VAT & GST Invoice PDF",
    metaDescription:
      "Create a VAT or GST tax invoice with your tax registration number, the customer's tax ID, and tax shown separately. Download a PDF. Free, no signup.",
    h1: "Free Tax Invoice Generator (VAT / GST)",
    intro:
      "If you're registered for VAT or GST, your customers usually need a tax invoice to claim the tax back. Add both tax registration numbers, set the rate, and download a PDF with the tax shown on its own line.",
    keywords: ["tax invoice generator", "vat invoice generator", "gst invoice generator", "tax invoice format", "vat invoice template pdf"],
    mustInclude: [
      "The words “Tax Invoice”.",
      "Your tax registration number (VAT number, TRN, GSTIN, NTN, ABN…).",
      "The customer's name, address and, for business customers, their tax number.",
      "Taxable amount, tax rate and tax amount shown separately, and the total including tax.",
      "Rules differ by country — check your tax authority's checklist before relying on any template.",
    ],
    faqs: [
      {
        q: "What makes an invoice a “tax invoice”?",
        a: "In VAT/GST systems it's an invoice that contains the details your customer needs to claim input tax — typically your tax number, the tax rate and the tax amount. Exact requirements vary by country.",
      },
      {
        q: "Can I use this if I'm not registered for VAT or GST?",
        a: "Use the regular Invoice Generator instead. Only businesses registered for VAT/GST should issue tax invoices or charge the tax.",
      },
      {
        q: "Does this handle e-invoicing (like ZATCA or India's IRN)?",
        a: "No. Some countries now require invoices to be reported to the tax authority through an approved system. This tool produces a PDF invoice; it does not submit it to any government portal.",
      },
    ],
    related: ["invoice-generator", "credit-note-generator", "gst-calculator", "receipt-generator"],
  },
  {
    ...base,
    slug: "sales-receipt-generator",
    kind: "sales-receipt",
    name: "Sales Receipt Generator",
    shortDesc: "Itemised receipt for a sale paid on the spot — shop, market or online.",
    docTitle: "SALES RECEIPT",
    numberLabel: "Receipt #",
    numberPrefix: "SR-",
    dateLabel: "Sale date",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "Sold by",
    toLabel: "Sold to",
    showPayment: true,
    paidStamp: true,
    defaultNotes: "Thank you for shopping with us.",
    defaultTerms: "Returns accepted within 14 days with this receipt.",
    metaTitle: "Sales Receipt Generator – Free Printable PDF",
    metaDescription:
      "Make an itemised sales receipt for products sold and paid on the spot. Add tax and payment method and download a PDF. Free, no signup, no watermark.",
    h1: "Free Sales Receipt Generator",
    intro:
      "For sales that are paid immediately — a market stall, a home business, an Instagram order — a sales receipt lists what was bought and confirms it's paid. Make one here and send the PDF.",
    keywords: ["sales receipt generator", "sales receipt template", "itemized receipt maker", "store receipt generator"],
    mustInclude: [
      "Receipt number and sale date.",
      "Each product with quantity and price.",
      "Tax, if you charge it, and the total paid.",
      "Payment method and your returns policy.",
    ],
    faqs: [
      {
        q: "What's the difference between a sales receipt and an invoice?",
        a: "A sales receipt is issued when the customer pays at the time of sale. An invoice is issued when they'll pay later.",
      },
      {
        q: "Can I add my shop logo?",
        a: "Yes — upload a PNG or JPG logo and it appears at the top of the receipt and the PDF.",
      },
    ],
    related: ["receipt-generator", "cash-receipt-generator", "invoice-generator", "profit-margin-calculator"],
  },
  {
    ...base,
    slug: "cash-receipt-generator",
    kind: "cash-receipt",
    name: "Cash Receipt Generator",
    shortDesc: "Record a cash payment with a signed, numbered receipt.",
    docTitle: "CASH RECEIPT",
    numberLabel: "Receipt #",
    numberPrefix: "CR-",
    dateLabel: "Date received",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "Received by",
    toLabel: "Received from",
    showPayment: true,
    paidStamp: true,
    defaultNotes: "",
    defaultTerms: "Signature: ____________________",
    metaTitle: "Cash Receipt Generator – Free Cash Payment Receipt",
    metaDescription:
      "Create a cash receipt as proof of a cash payment, with amount, purpose and a signature line. Download a PDF. Free, no signup, no watermark.",
    h1: "Free Cash Receipt Generator",
    intro:
      "Cash leaves no bank record, so a receipt is the only proof it changed hands. Record who paid, how much, and what for, then print or send the PDF with a signature line.",
    keywords: ["cash receipt generator", "cash receipt template", "cash payment receipt", "money receipt format"],
    mustInclude: [
      "Receipt number and the date the cash was received.",
      "Payer and receiver names.",
      "Amount — many people also write it in words (try our Number to Words tool).",
      "What the payment was for, and a signature.",
    ],
    faqs: [
      {
        q: "Should I write the amount in words?",
        a: "It's good practice on cash receipts because it makes the amount harder to alter. Use the Number to Words tool and paste the result into the notes.",
      },
      {
        q: "Do both people need a copy?",
        a: "Yes — the payer keeps the receipt as proof, and the receiver keeps a copy for their records. Download the PDF and share it, or print two copies.",
      },
    ],
    related: ["receipt-generator", "sales-receipt-generator", "number-to-words", "invoice-generator"],
  },
];

export const DOC_SLUGS = DOC_CONFIGS.map((c) => c.slug);

export function getDocConfig(slug: string): DocConfig {
  const cfg = DOC_CONFIGS.find((c) => c.slug === slug);
  if (!cfg) throw new Error(`Unknown business document: ${slug}`);
  return cfg;
}
