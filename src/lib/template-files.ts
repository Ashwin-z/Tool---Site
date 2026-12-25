/**
 * Word (.docx) and Excel (.xlsx) templates, generated in the browser.
 *
 * The page shows an HTML preview built from the same model, so what people see
 * is what they download. `docx` and `exceljs` are large, so both are imported
 * only when a file is requested. Nothing here touches the DOM or React: the
 * functions return a Blob.
 *
 * To add a document type, add an entry to TEMPLATE_DOCS. Documents with
 * `receipts` record a payment that was made, so they show how it was paid, the
 * amount received and a signature instead of bank details and a due date.
 * Quotations offer a price: they show a validity date, an optional deposit and
 * a place for the client to accept, instead of bank details.
 */

import { CURRENCIES, addDaysISO, formatDate } from "@/lib/business-docs";

export type TemplateFormat = "word" | "excel";
export type TemplateStyle = "modern" | "classic" | "minimal";
export type PaperSize = "a4" | "letter";
export type TemplateDocKind = "invoice" | "receipt" | "quotation";

export type TemplateItem = { description: string; quantity: number; rate: number };

/** What changes between a plain, cash, rent and deposit receipt. */
type ReceiptWording = {
  /** Shown in the first empty line. */
  lineHint: string;
  /** Fourth detail at the top right: what the payment refers to. */
  referenceLabel: string;
  referenceHint: string;
  /** `{month}` becomes the current month, e.g. "January 2027". */
  exampleReference: string;
  exampleMethod: string;
  exampleItems: TemplateItem[];
  /** Part of the total paid in the example. Left out when it was paid in full. */
  exampleReceived?: number;
  /** The amount received is typed, not assumed to be the whole total. */
  partPayment?: boolean;
  note: string;
};

export type TemplateDoc = {
  kind: TemplateDocKind;
  /** Titles the user can print at the top; the first is the default. */
  titles: string[];
  numberLabel: string;
  sampleNumber: string;
  dateLabel: string;
  /** Empty on documents without a due date. */
  dueLabel: string;
  termsDays: number;
  toLabel: string;
  lineHint: string;
  termsText: string;
  fileName: string;
  /** Item rows in the Excel file. */
  excelRows: number;
  /** Name of the sheet that lists every document. */
  logName: string;
  /** The online tool that makes the finished PDF. */
  generatorHref: string;
  /** Wording per title. Only on documents that record a payment. */
  receipts?: Record<string, ReceiptWording>;
  /** Lines in the filled-in example, when they differ from the invoice's. */
  exampleItems?: TemplateItem[];
  /** Terms printed at the bottom, per title. Falls back to termsText. */
  notes?: Record<string, string>;
};

const QUOTE_TERMS =
  "The prices above are fixed for the work described and stand until the date shown. Anything outside this scope will be quoted separately before it is done.";
const ESTIMATE_TERMS =
  "This is an estimate, not a fixed price. It is based on what is known today, and the final cost may change if the work turns out to be different. We will ask you before going more than 10% over this amount.";

export const TEMPLATE_DOCS: Record<TemplateDocKind, TemplateDoc> = {
  invoice: {
    kind: "invoice",
    titles: ["Invoice", "Tax invoice"],
    numberLabel: "Invoice no.",
    sampleNumber: "INV-0001",
    dateLabel: "Invoice date",
    dueLabel: "Due date",
    termsDays: 14,
    toLabel: "Bill to",
    lineHint: "[What you supplied, with dates or hours]",
    termsText: "Payment is due by the date shown above. Please use the invoice number as the payment reference.",
    fileName: "invoice-template",
    excelRows: 15,
    logName: "Invoice log",
    generatorHref: "/tools/invoice-generator",
  },
  receipt: {
    kind: "receipt",
    titles: ["Receipt", "Cash receipt", "Rent receipt", "Deposit receipt"],
    numberLabel: "Receipt no.",
    sampleNumber: "RCT-0001",
    dateLabel: "Date received",
    dueLabel: "",
    termsDays: 0,
    toLabel: "Received from",
    lineHint: "[What the payment was for]",
    termsText: "",
    fileName: "receipt-template",
    excelRows: 8,
    logName: "Receipt log",
    generatorHref: "/tools/receipt-generator",
    receipts: {
      Receipt: {
        lineHint: "[What the payment was for]",
        referenceLabel: "For invoice no.",
        referenceHint: "[If any]",
        exampleReference: "INV-0041",
        exampleMethod: "Card",
        exampleItems: [
          { description: "Garden maintenance, three visits", quantity: 3, rate: 60 },
          { description: "Hedge trimming", quantity: 1, rate: 45 },
          { description: "Green waste removal", quantity: 1, rate: 25 },
        ],
        note: "Thank you for your payment. Please keep this receipt for your records.",
      },
      "Cash receipt": {
        lineHint: "[What the cash was for]",
        referenceLabel: "Reference",
        referenceHint: "[If any]",
        exampleReference: "Market stall 12",
        exampleMethod: "Cash",
        exampleItems: [
          { description: "Second-hand bicycle, blue, 54 cm frame", quantity: 1, rate: 180 },
          { description: "Bicycle lock", quantity: 1, rate: 15 },
        ],
        note: "Paid in cash. The payer and the receiver should each keep a signed copy.",
      },
      "Rent receipt": {
        lineHint: "[Rent for: address of the property]",
        referenceLabel: "Rent period",
        referenceHint: "[Month or dates]",
        exampleReference: "{month}",
        exampleMethod: "Bank transfer",
        exampleItems: [
          { description: "Rent for Flat 2B, 18 Station Road, Riverton", quantity: 1, rate: 950 },
          { description: "Parking space", quantity: 1, rate: 40 },
        ],
        note: "This receipt covers only the rent period shown above.",
      },
      "Deposit receipt": {
        lineHint: "[Full price of the job, booking or item]",
        referenceLabel: "For booking no.",
        referenceHint: "[If any]",
        exampleReference: "C-118",
        exampleMethod: "Bank transfer",
        exampleItems: [{ description: "Catering for 40 guests, buffet menu", quantity: 1, rate: 800 }],
        exampleReceived: 200,
        partPayment: true,
        note: "The deposit counts towards the total above. [State when it can and cannot be refunded.]",
      },
    },
  },
  quotation: {
    kind: "quotation",
    titles: ["Quotation", "Quote", "Estimate"],
    numberLabel: "Quote no.",
    sampleNumber: "QUO-0001",
    dateLabel: "Date",
    dueLabel: "Valid until",
    termsDays: 30,
    toLabel: "Prepared for",
    lineHint: "[The work or item, and what it includes]",
    termsText: QUOTE_TERMS,
    fileName: "quotation-template",
    excelRows: 15,
    logName: "Quote log",
    generatorHref: "/tools/quotation-generator",
    exampleItems: [
      { description: "Preparation: fill cracks, sand and mask kitchen and hallway", quantity: 1, rate: 280 },
      { description: "Kitchen walls and ceiling, two coats", quantity: 1, rate: 520 },
      { description: "Hallway walls, doors and skirting boards", quantity: 1, rate: 640 },
      { description: "Paint and materials", quantity: 1, rate: 210 },
    ],
    notes: { Quotation: QUOTE_TERMS, Quote: QUOTE_TERMS, Estimate: ESTIMATE_TERMS },
  },
};

export type BusinessDetails = { name: string; address: string; email: string; phone: string; taxId: string };

export type TemplateOptions = {
  kind: TemplateDocKind;
  style: TemplateStyle;
  accent: string;
  title: string;
  currency: string;
  /** Empty string leaves the tax line out. */
  taxName: string;
  taxRate: number;
  paper: PaperSize;
  /** Fill in an example client and lines instead of placeholders. */
  example: boolean;
  business: BusinessDetails;
  /** Download date, yyyy-mm-dd. */
  today: string;
};

export const STYLE_FONTS: Record<TemplateStyle, string> = {
  modern: "Calibri",
  classic: "Georgia",
  minimal: "Arial",
};

/** Dark enough for white text on top. */
export const ACCENTS: { name: string; hex: string }[] = [
  { name: "Indigo", hex: "#4f46e5" },
  { name: "Navy", hex: "#1f3a5f" },
  { name: "Teal", hex: "#0f766e" },
  { name: "Green", hex: "#15803d" },
  { name: "Burgundy", hex: "#9f1239" },
  { name: "Charcoal", hex: "#374151" },
];

/** Countries that print on US Letter. Everyone else uses A4. */
export function paperForCurrency(currency: string): PaperSize {
  return ["USD", "CAD", "MXN", "PHP"].includes(currency) ? "letter" : "a4";
}

/* ------------------------------------------------------------------ */
/* Money                                                                */
/* ------------------------------------------------------------------ */

const decimalsFor = (currency: string) => (currency === "JPY" || currency === "IDR" ? 0 : 2);

/** "$", "€", "₹"; codes such as AED get a space after them. */
function currencyPrefix(currency: string): string {
  try {
    const part = new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "narrowSymbol" })
      .formatToParts(0)
      .find((p) => p.type === "currency")?.value;
    const symbol = part ?? currency;
    return /[A-Za-z]$/.test(symbol) ? `${symbol} ` : symbol;
  } catch {
    return `${currency} `;
  }
}

/** Like formatMoney, but matches the number formats used in the files. */
export function templateMoney(value: number, currency: string): string {
  const digits = decimalsFor(currency);
  const n = new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Math.abs(value));
  return `${value < 0 ? "-" : ""}${currencyPrefix(currency)}${n}`;
}

/** Excel number format. Rupees get lakh and crore grouping (1,50,000). */
export function excelMoneyFormat(currency: string): string {
  const p = `"${currencyPrefix(currency)}"`;
  const dec = decimalsFor(currency) ? ".00" : "";
  if (currency === "INR") {
    return `[>=10000000]${p}##\\,##\\,##\\,##0${dec};[>=100000]${p}##\\,##\\,##0${dec};${p}#,##0${dec}`;
  }
  return `${p}#,##0${dec}`;
}

/* ------------------------------------------------------------------ */
/* Model shared by the preview, Word and Excel                          */
/* ------------------------------------------------------------------ */

/** `ph` marks placeholder text, shown in grey for the user to replace. */
export type Line = { text: string; ph?: boolean };

/** Extra parts of a receipt. */
export type ReceiptParts = {
  method: Line;
  referenceLabel: string;
  /** Amount received now, and what is still owed after it. */
  received: number;
  balance: number;
  partPayment: boolean;
  words: Line;
  receivedBy: Line;
};

export type TemplateModel = {
  doc: TemplateDoc;
  title: string;
  from: Line[];
  to: Line[];
  number: string;
  date: Line;
  due: Line;
  reference: Line;
  items: TemplateItem[];
  lineHint: string;
  taxName: string;
  taxRate: number;
  subtotal: number;
  tax: number;
  total: number;
  payment: Line[];
  terms: string;
  receipt?: ReceiptParts;
  quote?: QuoteParts;
};

/** Extra parts of a quotation. */
export type QuoteParts = {
  /** "Total" or "Estimated total". */
  totalLabel: string;
  referenceLabel: string;
  /** Percentage of the total asked for on acceptance; 0 when there is none. */
  depositRate: number;
  deposit: number;
  balance: number;
  accept: string;
};

const EXAMPLE_ITEMS: TemplateItem[] = [
  { description: "Website design: home page and four inner pages", quantity: 1, rate: 1200 },
  { description: "Extra round of changes (hours)", quantity: 3, rate: 45 },
  { description: "Hosting set-up", quantity: 1, rate: 80 },
];

const round = (n: number, digits: number) => {
  const f = 10 ** digits;
  return Math.round((n + Number.EPSILON) * f) / f;
};

const ONES = [
  "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen",
  "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen",
];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** Amounts under a million, which is all the examples need: "Two hundred and fifty (USD)". */
function exampleWords(value: number, currency: string): string {
  const under100 = (n: number): string => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : ""));
  const under1000 = (n: number): string =>
    n < 100 ? under100(n) : `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${under100(n % 100)}` : ""}`;
  const whole = Math.floor(value);
  const cents = Math.round((value - whole) * 100);
  const rest = whole % 1000;
  const words =
    whole < 1000
      ? under1000(whole)
      : `${under1000(Math.floor(whole / 1000))} thousand${rest ? `${rest < 100 ? " and" : ","} ${under1000(rest)}` : ""}`;
  return `${words[0].toUpperCase()}${words.slice(1)}${cents ? ` and ${cents}/100` : ""} (${currency})`;
}

function buildReceiptParts(o: TemplateOptions, w: ReceiptWording, total: number): ReceiptParts {
  const received = o.example ? Math.min(w.exampleReceived ?? total, total) : 0;
  return {
    method: o.example ? { text: w.exampleMethod } : { text: "[Cash, card, transfer]", ph: true },
    referenceLabel: w.referenceLabel,
    received,
    balance: round(total - received, decimalsFor(o.currency)),
    partPayment: w.partPayment ?? false,
    words: o.example ? { text: exampleWords(received, o.currency) } : { text: "[Optional, but harder to alter]", ph: true },
    receivedBy: o.example ? { text: "Sam Carter" } : { text: "[Name of the person who took the payment]", ph: true },
  };
}

/** The example asks for a quarter up front; the blank template leaves the deposit to the user. */
const EXAMPLE_DEPOSIT = 25;

function buildQuoteParts(o: TemplateOptions, total: number): QuoteParts {
  const digits = decimalsFor(o.currency);
  const depositRate = o.example ? EXAMPLE_DEPOSIT : 0;
  const deposit = round((total * depositRate) / 100, digits);
  return {
    totalLabel: o.title === "Estimate" ? "Estimated total" : "Total",
    referenceLabel: "Project",
    depositRate,
    deposit,
    balance: round(total - deposit, digits),
    accept: `To accept this ${o.title.toLowerCase()}, sign below and return a copy, or reply in writing before the date at the top.`,
  };
}

export function buildTemplateModel(o: TemplateOptions): TemplateModel {
  const doc = TEMPLATE_DOCS[o.kind];
  const wording = doc.receipts?.[o.title] ?? doc.receipts?.[doc.titles[0]];
  const b = o.business;
  const digits = decimalsFor(o.currency);
  const items = o.example ? (wording?.exampleItems ?? doc.exampleItems ?? EXAMPLE_ITEMS) : [];
  const quoting = doc.kind === "quotation";
  const subtotal = round(items.reduce((s, i) => s + i.quantity * i.rate, 0), digits);
  const tax = o.taxName ? round((subtotal * o.taxRate) / 100, digits) : 0;
  const total = round(subtotal + tax, digits);
  const month = () => new Date(`${o.today}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

  const own = (value: string, placeholder: string, example: string, prefix = ""): Line[] => {
    const v = value.trim();
    if (v) return v.split("\n").filter((l) => l.trim()).map((l) => ({ text: prefix + l.trim() }));
    // Once someone has typed their name, the fields they left empty are left out.
    if (b.name.trim()) return [];
    return [o.example ? { text: prefix + example } : { text: prefix + placeholder, ph: true }];
  };

  return {
    doc,
    title: o.title,
    from: [
      ...own(b.name, "[Your business name]", "Northside Studio"),
      ...own(b.address, "[Your address]", "12 Mill Lane, Riverton"),
      ...own([b.email.trim(), b.phone.trim()].filter(Boolean).join("  |  "), "[Email]  |  [Phone]", "hello@example.com  |  555 0100"),
      ...own(b.taxId, "[Tax or registration number, if you have one]", "12-3456789", "Tax no. "),
    ],
    to: quoting
      ? o.example
        ? [{ text: "Maria Lopez" }, { text: "8 Orchard Close, Riverton" }, { text: "maria@example.com" }]
        : [
            { text: "[Client or company name]", ph: true },
            { text: "[Contact person, if a company]", ph: true },
            { text: "[Address, or where the work will be done]", ph: true },
            { text: "[Client email]", ph: true },
          ]
      : wording
      ? o.example
        ? [{ text: "Maria Lopez" }, { text: "8 Orchard Close, Riverton" }]
        : [
            { text: "[Name of the person who paid]", ph: true },
            { text: "[Address or email, if needed]", ph: true },
          ]
      : o.example
        ? [{ text: "Acme Ltd" }, { text: "Accounts Payable" }, { text: "40 King Street, Riverton" }, { text: "accounts@example.com" }]
        : [
            { text: "[Client or company name]", ph: true },
            { text: "[Contact person or department]", ph: true },
            { text: "[Billing address]", ph: true },
            { text: "[Client email]", ph: true },
          ],
    number: doc.sampleNumber,
    date: o.example ? { text: formatDate(o.today) } : { text: "[Date]", ph: true },
    due: o.example ? { text: formatDate(addDaysISO(o.today, doc.termsDays)) } : { text: `[${doc.dueLabel}]`, ph: true },
    reference: o.example
      ? { text: wording ? wording.exampleReference.replace("{month}", month()) : quoting ? "Kitchen, hallway" : "PO-7781" }
      : { text: wording?.referenceHint ?? "[If any]", ph: true },
    items,
    lineHint: wording?.lineHint ?? doc.lineHint,
    taxName: o.taxName.trim(),
    taxRate: o.taxRate,
    subtotal,
    tax,
    total,
    payment: o.example
      ? [{ text: "Bank: Example Bank" }, { text: "Account name: Northside Studio" }, { text: "Account no. or IBAN: 0000 0000 0000" }]
      : [
          { text: "Bank: [Bank name]", ph: true },
          { text: "Account name: [Account holder]", ph: true },
          { text: "Account no. or IBAN: [Number]", ph: true },
          { text: "Sort code, routing no. or SWIFT: [Code]", ph: true },
        ],
    terms: o.example && wording?.partPayment
      ? "The deposit counts towards the total above. It can be refunded up to 14 days before the event."
      : (wording?.note ?? doc.notes?.[o.title] ?? doc.termsText),
    receipt: wording && buildReceiptParts(o, wording, total),
    quote: quoting ? buildQuoteParts(o, total) : undefined,
  };
}

/** Details at the top right of the Word file. */
export function wordDetails(m: TemplateModel): [string, Line][] {
  const number: [string, Line][] = [
    [m.doc.numberLabel, { text: m.number }],
    [m.doc.dateLabel, m.date],
  ];
  if (m.receipt) return [...number, ["Paid by", m.receipt.method], [m.receipt.referenceLabel, m.reference]];
  if (m.quote) return [...number, [m.doc.dueLabel, m.due], [m.quote.referenceLabel, m.reference]];
  return [...number, [m.doc.dueLabel, m.due], ["PO / reference", m.reference]];
}

/**
 * Totals in the Word file: label, value, whether the line stands out, and
 * whether the value is a placeholder.
 */
export type TotalRow = [string, string, boolean, boolean?];

export function wordTotals(m: TemplateModel, currency: string): TotalRow[] {
  const rows: TotalRow[] = [["Subtotal", templateMoney(m.subtotal, currency), false]];
  if (m.taxName) rows.push([`${m.taxName} (${rateText(m.taxRate)})`, templateMoney(m.tax, currency), false]);
  if (m.quote) {
    const q = m.quote;
    rows.push([`${q.totalLabel} (${currency})`, templateMoney(m.total, currency), true]);
    if (!q.depositRate) return [...rows, ["Deposit on acceptance", "[If any]", false, true]];
    return [
      ...rows,
      [`Deposit on acceptance (${rateText(q.depositRate)})`, templateMoney(q.deposit, currency), false],
      ["Balance on completion", templateMoney(q.balance, currency), false],
    ];
  }
  if (!m.receipt) return [...rows, [`Total due (${currency})`, templateMoney(m.total, currency), true]];
  return [
    ...rows,
    [`Total (${currency})`, templateMoney(m.total, currency), false],
    ["Amount received", templateMoney(m.receipt.received, currency), true],
    ["Balance still due", templateMoney(m.receipt.balance, currency), false],
  ];
}

export const rateText = (rate: number) => `${Number(rate.toFixed(3))}%`;

const bare = (hex: string) => hex.replace("#", "").toUpperCase();

/** Mix a colour with white. `amount` is how much of the colour is kept. */
export function tint(hex: string, amount: number): string {
  const n = parseInt(bare(hex), 16);
  const mix = (c: number) => Math.round(255 - (255 - c) * amount).toString(16).padStart(2, "0");
  return `#${mix((n >> 16) & 255)}${mix((n >> 8) & 255)}${mix(n & 255)}`;
}

/** Rows in the Word file, some of them empty. Receipts are usually one or two lines. */
export const wordRowCount = (m: TemplateModel) => (m.receipt ? Math.max(4, m.items.length + 1) : Math.max(6, m.items.length + 2));

export function currencyName(code: string): string {
  return CURRENCIES.find((c) => c.code === code)?.label ?? code;
}

/* ------------------------------------------------------------------ */
/* Word                                                                 */
/* ------------------------------------------------------------------ */

const INK = "1F2937";
const GREY = "6B7280";
const RULE = "D1D5DB";

export async function buildWordTemplate(o: TemplateOptions): Promise<Blob> {
  const D = await import("docx");
  const m = buildTemplateModel(o);
  const font = STYLE_FONTS[o.style];
  const accent = bare(o.accent);
  const soft = bare(tint(o.accent, 0.1));
  const modern = o.style === "modern";
  const classic = o.style === "classic";

  // Page sizes in twentieths of a point.
  const page = o.paper === "letter" ? { width: 12240, height: 15840 } : { width: 11906, height: 16838 };
  const margin = 1000;
  const W = page.width - margin * 2;
  const PAD = 110;

  type Align = (typeof D.AlignmentType)[keyof typeof D.AlignmentType];
  type TextOpts = { bold?: boolean; size?: number; color?: string; align?: Align; after?: number; caps?: boolean; inset?: boolean };
  const para = (text: string, t: TextOpts = {}) =>
    new D.Paragraph({
      alignment: t.align,
      spacing: { before: 0, after: t.after ?? 30 },
      // Text outside the tables lines up with the text inside them.
      indent: t.inset ? { left: PAD, right: PAD } : undefined,
      children: [new D.TextRun({ text, bold: t.bold, size: t.size ?? 20, color: t.color ?? INK, allCaps: t.caps, font })],
    });
  const label = (text: string, inset = false) => para(text, { bold: true, size: 16, color: accent, caps: true, inset, after: 50 });

  const none = { style: D.BorderStyle.NONE, size: 0, color: "auto" } as const;
  const noBorders = { top: none, bottom: none, left: none, right: none };
  const line = (color: string, size = 4) => ({ style: D.BorderStyle.SINGLE, size, color }) as const;

  type CellOpts = { fill?: string; borders?: object; pad?: number; span?: number };
  const cell = (width: number, children: InstanceType<typeof D.Paragraph>[], c: CellOpts = {}) =>
    new D.TableCell({
      width: { size: width, type: D.WidthType.DXA },
      columnSpan: c.span,
      verticalAlign: D.VerticalAlign.CENTER,
      shading: c.fill ? { type: D.ShadingType.CLEAR, color: "auto", fill: c.fill } : undefined,
      borders: c.borders ?? noBorders,
      margins: { top: c.pad ?? 70, bottom: c.pad ?? 70, left: PAD, right: PAD },
      children,
    });
  const table = (widths: number[], rows: InstanceType<typeof D.TableRow>[]) =>
    new D.Table({
      width: { size: widths.reduce((a, b) => a + b, 0), type: D.WidthType.DXA },
      columnWidths: widths,
      layout: D.TableLayoutType.FIXED,
      borders: { ...noBorders, insideHorizontal: none, insideVertical: none },
      rows,
    });
  const gap = (size: number) => new D.Paragraph({ spacing: { before: 0, after: 0, line: size, lineRule: D.LineRuleType.EXACT }, children: [] });

  // Header: business on the left, title on the right.
  const onBand = modern ? "FFFFFF" : undefined;
  const left = Math.round(W * 0.6);
  const header = table(
    [left, W - left],
    [
      new D.TableRow({
        cantSplit: true,
        children: [
          cell(
            left,
            m.from.map((l, i) =>
              i === 0
                ? para(l.text, { bold: true, size: 30, color: onBand ?? (l.ph ? GREY : INK), after: 60 })
                : para(l.text, { size: 18, color: onBand ?? GREY }),
            ),
            { fill: modern ? accent : undefined, pad: modern ? 220 : 60 },
          ),
          cell(W - left, [para(m.title, { bold: true, size: 44, color: onBand ?? accent, align: D.AlignmentType.RIGHT, caps: true })], {
            fill: modern ? accent : undefined,
            pad: modern ? 220 : 60,
          }),
        ],
      }),
    ],
  );

  // The other party, and the number and dates.
  const metaRows = wordDetails(m);
  const half = Math.round(W * 0.52);
  const metaLabel = Math.round(W * 0.24);
  const metaValue = W - half - metaLabel;
  const details = table(
    [half, metaLabel, metaValue],
    [
      new D.TableRow({
        cantSplit: true,
        children: [
          cell(half, [
            label(m.doc.toLabel),
            ...m.to.map((l, i) => para(l.text, { bold: i === 0, color: l.ph ? GREY : INK, size: i === 0 ? 22 : 20 })),
          ]),
          cell(metaLabel, metaRows.map(([k]) => para(k, { color: GREY, after: 70 }))),
          cell(
            metaValue,
            metaRows.map(([, v]) => para(v.text, { bold: !v.ph, color: v.ph ? GREY : INK, align: D.AlignmentType.RIGHT, after: 70 })),
          ),
        ],
      }),
    ],
  );

  // Lines.
  const qtyW = Math.round(W * 0.11);
  const rateW = Math.round(W * 0.18);
  const amtW = Math.round(W * 0.19);
  const cols = [W - qtyW - rateW - amtW, qtyW, rateW, amtW];
  const R = D.AlignmentType.RIGHT;
  const box = { top: line(INK), bottom: line(INK), left: line(INK), right: line(INK) };
  const accentBox = { top: line(accent), bottom: line(accent), left: line(accent), right: line(accent) };
  const headBorders = classic ? box : modern ? accentBox : { ...noBorders, top: line(INK, 8), bottom: line(INK, 8) };
  const rowBorders = classic ? box : { ...noBorders, bottom: line(RULE) };
  const headFill = modern ? accent : classic ? "EFEFEF" : undefined;
  const headRow = new D.TableRow({
    tableHeader: true,
    cantSplit: true,
    children: ["Description", "Qty", "Unit price", "Amount"].map((h, i) =>
      cell(cols[i], [para(h, { bold: true, size: 19, color: modern ? "FFFFFF" : INK, align: i ? R : undefined })], {
        fill: headFill,
        borders: headBorders,
      }),
    ),
  });
  const bodyRows = Array.from({ length: wordRowCount(m) }, (_, i) => {
    const it = m.items[i];
    const first = !m.items.length && i === 0;
    const text = it
      ? [it.description, String(it.quantity), templateMoney(it.rate, o.currency), templateMoney(it.quantity * it.rate, o.currency)]
      : first
        ? [m.lineHint, "1", templateMoney(0, o.currency), templateMoney(0, o.currency)]
        : ["", "", "", ""];
    return new D.TableRow({
      cantSplit: true,
      children: text.map((t, c) =>
        cell(cols[c], [para(t, { align: c ? R : undefined, color: first ? GREY : INK })], { borders: rowBorders, pad: 85 }),
      ),
    });
  });
  const lines = table(cols, [headRow, ...bodyRows]);

  // Totals.
  const totalRows = wordTotals(m, o.currency);
  const spacer = Math.round(W * 0.5);
  const valueW = Math.round(W * 0.2);
  const labelW = W - spacer - valueW;
  const totals = table(
    [spacer, labelW, valueW],
    totalRows.map(([k, v, strong, ph]) => {
      const c: CellOpts = strong
        ? {
            fill: modern ? soft : undefined,
            borders: classic ? { ...noBorders, top: line(INK, 8), bottom: line(INK, 8) } : { ...noBorders, top: line(accent, 10) },
          }
        : {};
      const t: TextOpts = { bold: strong, size: strong ? 24 : 20, color: strong ? INK : GREY };
      return new D.TableRow({
        cantSplit: true,
        children: [
          cell(spacer, [para("")]),
          cell(labelW, [para(k, t)], c),
          cell(valueW, [para(v, { ...t, color: ph ? GREY : INK, align: R })], c),
        ],
      });
    }),
  );

  // Below the totals: how to pay, the proof that it was paid, or how to accept the price.
  const footer: (InstanceType<typeof D.Paragraph> | InstanceType<typeof D.Table>)[] = [];
  let closing: (InstanceType<typeof D.Paragraph> | InstanceType<typeof D.Table>)[] = [];
  if (m.quote) {
    footer.push(label("Terms", true));
    const nameW = Math.round(W * 0.4);
    const dateW = Math.round(W * 0.22);
    const gapW = Math.round(W * 0.04);
    const signW = W - nameW - dateW - gapW * 2;
    const signLine = { ...noBorders, bottom: line(INK) };
    const widths = [nameW, gapW, signW, gapW, dateW];
    closing = [
      gap(320),
      label("Acceptance", true),
      para(m.quote.accept, { inset: true }),
      gap(200),
      table(widths, [
        new D.TableRow({
          cantSplit: true,
          children: ["Accepted by (name)", "", "Signature", "", "Date"].map((t, i) => cell(widths[i], [t ? label(t) : para("")])),
        }),
        new D.TableRow({
          cantSplit: true,
          height: { value: 560, rule: D.HeightRule.ATLEAST },
          children: widths.map((w, i) => cell(w, [para("")], { borders: i % 2 ? noBorders : signLine })),
        }),
      ]),
    ];
  } else if (m.receipt) {
    const nameW = Math.round(W * 0.46);
    const gapW = Math.round(W * 0.08);
    const signLine = { ...noBorders, bottom: line(INK) };
    const tone = (l: Line): TextOpts => ({ color: l.ph ? GREY : INK });
    footer.push(
      label("Amount received, in words", true),
      para(m.receipt.words.text, { ...tone(m.receipt.words), inset: true }),
      gap(300),
      table(
        [nameW, gapW, W - nameW - gapW],
        [
          new D.TableRow({
            cantSplit: true,
            children: [cell(nameW, [label("Received by")]), cell(gapW, [para("")]), cell(W - nameW - gapW, [label("Signature")])],
          }),
          new D.TableRow({
            cantSplit: true,
            height: { value: 560, rule: D.HeightRule.ATLEAST },
            children: [
              cell(nameW, [para(m.receipt.receivedBy.text, tone(m.receipt.receivedBy))], { borders: signLine }),
              cell(gapW, [para("")]),
              cell(W - nameW - gapW, [para("")], { borders: signLine }),
            ],
          }),
        ],
      ),
      gap(320),
      label("Note", true),
    );
  } else {
    footer.push(
      label("How to pay", true),
      ...m.payment.map((l) => para(l.text, { color: l.ph ? GREY : INK, inset: true })),
      gap(200),
      label("Terms", true),
    );
  }

  const doc = new D.Document({
    title: m.title,
    creator: "ToolMint",
    description: "Free template from toolmint.tools",
    styles: { default: { document: { run: { font, size: 20, color: INK } } } },
    sections: [
      {
        properties: { page: { size: page, margin: { top: 900, bottom: 900, left: margin, right: margin } } },
        children: [
          header,
          gap(320),
          details,
          gap(280),
          lines,
          gap(160),
          totals,
          gap(360),
          ...footer,
          para(m.terms, { color: GREY, inset: true }),
          ...closing,
        ],
      },
    ],
  });
  return D.Packer.toBlob(doc);
}

/* ------------------------------------------------------------------ */
/* Excel                                                                */
/* ------------------------------------------------------------------ */

/**
 * Cell addresses in the Excel invoice. The page text quotes these, so the
 * instructions always match the file.
 */
export const EXCEL_ITEM_ROWS = TEMPLATE_DOCS.invoice.excelRows;
const FIRST = 15;
const LAST = FIRST + EXCEL_ITEM_ROWS - 1;
export const EXCEL_CELLS = {
  date: "D4",
  terms: "D5",
  due: "D6",
  firstItem: FIRST,
  lastItem: LAST,
  subtotal: `D${LAST + 1}`,
  discountRate: `C${LAST + 2}`,
  discount: `D${LAST + 2}`,
  taxRate: `C${LAST + 3}`,
  tax: `D${LAST + 3}`,
  shipping: `D${LAST + 4}`,
  total: `D${LAST + 5}`,
  paid: `D${LAST + 6}`,
  balance: `D${LAST + 7}`,
} as const;
/** The same for the Excel receipt. */
const R_LAST = FIRST + TEMPLATE_DOCS.receipt.excelRows - 1;
export const RECEIPT_CELLS = {
  date: "D4",
  method: "D5",
  reference: "D6",
  status: "D7",
  firstItem: FIRST,
  lastItem: R_LAST,
  subtotal: `D${R_LAST + 1}`,
  discountRate: `C${R_LAST + 2}`,
  discount: `D${R_LAST + 2}`,
  taxRate: `C${R_LAST + 3}`,
  tax: `D${R_LAST + 3}`,
  total: `D${R_LAST + 4}`,
  paidBefore: `D${R_LAST + 5}`,
  received: `D${R_LAST + 6}`,
  balance: `D${R_LAST + 7}`,
} as const;
/** The same for the Excel quotation. */
const Q_LAST = FIRST + TEMPLATE_DOCS.quotation.excelRows - 1;
export const QUOTE_CELLS = {
  date: "D4",
  validDays: "D5",
  validUntil: "D6",
  reference: "D7",
  firstItem: FIRST,
  lastItem: Q_LAST,
  subtotal: `D${Q_LAST + 1}`,
  discountRate: `C${Q_LAST + 2}`,
  discount: `D${Q_LAST + 2}`,
  taxRate: `C${Q_LAST + 3}`,
  tax: `D${Q_LAST + 3}`,
  total: `D${Q_LAST + 4}`,
  depositRate: `C${Q_LAST + 5}`,
  deposit: `D${Q_LAST + 5}`,
  balance: `D${Q_LAST + 6}`,
} as const;
/** Choices in the Status column of the quote log. */
export const QUOTE_STATUSES = ["Sent", "Accepted", "Declined"];
const LOG_ROWS = 100;
/** Suggestions in the "Paid by" list. Anything else can be typed too. */
const paidByList = (currency: string) =>
  `"${["Cash", "Card", "Bank transfer", currency === "USD" ? "Check" : "Cheque", "Mobile payment"].join(",")}"`;

const XLSX_MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

export async function buildExcelTemplate(o: TemplateOptions): Promise<Blob> {
  const imported = await import("exceljs");
  const ExcelJS = (imported as { default?: typeof import("exceljs") }).default ?? imported;
  const m = buildTemplateModel(o);
  const rec = m.receipt;
  const quo = m.quote;
  const C = EXCEL_CELLS;
  const RC = RECEIPT_CELLS;
  const QC = QUOTE_CELLS;
  const last = rec ? RC.lastItem : quo ? QC.lastItem : LAST;
  const font = STYLE_FONTS[o.style];
  const modern = o.style === "modern";
  const classic = o.style === "classic";
  const digits = decimalsFor(o.currency);
  const money = excelMoneyFormat(o.currency);
  const argb = (hex: string) => ({ argb: `FF${bare(hex)}` });
  const solid = (hex: string) => ({ type: "pattern", pattern: "solid", fgColor: argb(hex) }) as const;
  const soft = tint(o.accent, 0.1);

  const wb = new ExcelJS.Workbook();
  wb.creator = "ToolMint";
  // Excel recalculates on open, so totals are right even if a viewer cached zeros.
  wb.calcProperties.fullCalcOnLoad = true;

  const paperSize = o.paper === "letter" ? 1 : 9;
  // A quote sheet is named after the title chosen, so the How to use steps match it.
  const ws = wb.addWorksheet(quo ? m.title : m.doc.titles[0], {
    views: [{ showGridLines: false }],
    pageSetup: {
      paperSize: paperSize as 9,
      orientation: "portrait",
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1,
      horizontalCentered: true,
      margins: { left: 0.5, right: 0.5, top: 0.6, bottom: 0.6, header: 0.3, footer: 0.3 },
    },
  });
  ws.properties.defaultRowHeight = 18;
  ws.columns = [{ width: 48 }, { width: 18 }, { width: 18 }, { width: 19 }];

  type Opts = { bold?: boolean; size?: number; color?: string; right?: boolean; wrap?: boolean; fmt?: string };
  type CellInput = import("exceljs").CellValue;
  const put = (ref: string, value: CellInput, t: Opts = {}) => {
    const c = ws.getCell(ref);
    c.value = value;
    c.font = { name: font, size: t.size ?? 11, bold: t.bold ?? false, color: argb(t.color ?? INK) };
    c.alignment = { horizontal: t.right ? "right" : "left", vertical: "middle", wrapText: t.wrap ?? false, indent: 1 };
    if (t.fmt) c.numFmt = t.fmt;
    return c;
  };
  const day = (iso: string) => new Date(`${iso}T00:00:00Z`);

  // Business details and title (rows 1-6 left, title on row 1 right).
  const bandText = modern ? "#FFFFFF" : undefined;
  if (modern) for (const col of ["A", "B", "C", "D"]) ws.getCell(`${col}1`).fill = solid(o.accent);
  ws.getRow(1).height = 40;
  ws.mergeCells("B1:D1");
  put("A1", m.from[0].text, { bold: true, size: 18, color: bandText ?? (m.from[0].ph ? GREY : INK) });
  put("B1", m.title.toUpperCase(), { bold: true, size: 24, color: bandText ?? o.accent, right: true });
  // Long addresses keep to the five rows beside the dates.
  const rest = m.from.slice(1);
  const own = rest.length > 5 ? [...rest.slice(0, 4), { text: rest.slice(4).map((l) => l.text).join(", ") }] : rest;
  own.forEach((l, i) => put(`A${3 + i}`, l.text, { color: GREY }));

  const meta = (row: number, name: string, value: CellInput, fmt?: string) => {
    put(`C${row}`, name, { color: GREY });
    put(`D${row}`, value, { bold: true, right: true, fmt });
  };
  meta(3, m.doc.numberLabel, m.number);
  meta(4, m.doc.dateLabel, day(o.today), "dd mmm yyyy");
  if (rec) {
    meta(5, "Paid by", o.example ? rec.method.text : "");
    ws.getCell(RC.method).dataValidation = {
      type: "list",
      formulae: [paidByList(o.currency)],
      allowBlank: true,
      // A suggestion, not a rule: other methods can be typed.
      showErrorMessage: false,
    };
    meta(6, rec.referenceLabel, o.example ? m.reference.text : "");
    const paid = rec.received === 0 ? "" : rec.balance <= 0 ? "Paid in full" : "Part payment";
    const left = `ROUND(${RC.total}-${RC.paidBefore}-${RC.received},${digits})`;
    meta(7, "Status", {
      formula: `IF(${RC.received}<=0,"",IF(${left}<0,"Overpaid",IF(${left}=0,"Paid in full","Part payment")))`,
      result: paid,
    });
  } else if (quo) {
    meta(5, "Valid for (days)", m.doc.termsDays, "0");
    meta(6, m.doc.dueLabel, { formula: `${QC.date}+${QC.validDays}`, result: day(addDaysISO(o.today, m.doc.termsDays)) }, "dd mmm yyyy");
    meta(7, quo.referenceLabel, o.example ? m.reference.text : "");
  } else {
    meta(5, "Terms (days)", m.doc.termsDays, "0");
    meta(6, m.doc.dueLabel, { formula: `${C.date}+${C.terms}`, result: day(addDaysISO(o.today, m.doc.termsDays)) }, "dd mmm yyyy");
    meta(7, "PO / reference", o.example ? m.reference.text : "");
  }

  put("A8", m.doc.toLabel.toUpperCase(), { bold: true, size: 9, color: o.accent });
  m.to.forEach((l, i) => put(`A${9 + i}`, l.text, { bold: i === 0, color: l.ph ? GREY : INK }));

  // Lines.
  const thin = (hex: string) => ({ style: "thin", color: argb(hex) }) as const;
  const medium = (hex: string) => ({ style: "medium", color: argb(hex) }) as const;
  const boxed = { top: thin(INK), bottom: thin(INK), left: thin(INK), right: thin(INK) };
  ["Description", "Qty", "Unit price", "Amount"].forEach((h, i) => {
    const c = put(`${"ABCD"[i]}${FIRST - 1}`, h, { bold: true, color: modern ? "#FFFFFF" : INK, right: i > 0 });
    if (modern) c.fill = solid(o.accent);
    if (classic) {
      c.fill = solid("#EFEFEF");
      c.border = boxed;
    }
    if (o.style === "minimal") c.border = { top: medium(INK), bottom: medium(INK) };
  });
  ws.getRow(FIRST - 1).height = 22;
  for (let r = FIRST; r <= last; r++) {
    const it = m.items[r - FIRST];
    put(`A${r}`, it?.description ?? (rec && !m.items.length && r === FIRST ? m.lineHint : null), {
      wrap: true,
      color: rec && !it ? GREY : undefined,
    });
    put(`B${r}`, it?.quantity ?? null, { right: true });
    put(`C${r}`, it?.rate ?? null, { right: true, fmt: money });
    put(
      `D${r}`,
      { formula: `IF(C${r}="","",ROUND(IF(B${r}="",1,B${r})*C${r},${digits}))`, result: it ? round(it.quantity * it.rate, digits) : "" },
      { right: true, fmt: money },
    );
    for (const col of "ABCD") ws.getCell(`${col}${r}`).border = classic ? boxed : { bottom: thin(RULE) };
  }

  // Totals. Percentages are typed in column C, amounts calculate in column D.
  const total = (ref: string, name: string, value: CellInput, strong = false) => {
    const row = ref.slice(1);
    put(`B${row}`, name, { bold: strong, size: strong ? 13 : 11, color: strong ? INK : GREY });
    put(`D${row}`, value, { bold: strong, size: strong ? 13 : 11, right: true, fmt: money });
    if (strong)
      for (const col of "BCD") {
        const c = ws.getCell(`${col}${row}`);
        c.border = { top: medium(classic ? INK : o.accent) };
        if (modern) c.fill = solid(soft);
      }
  };
  const f = (formula: string, result: number) => ({ formula, result });
  const T = rec ? RC : quo ? QC : C;
  total(T.subtotal, "Subtotal", f(`SUM(D${FIRST}:D${last})`, m.subtotal));
  total(T.discount, "Discount", f(`-ROUND(${T.subtotal}*${T.discountRate},${digits})`, 0));
  // Rupee grouping uses up the format's sections, so state the minus sign here.
  if (o.currency === "INR") ws.getCell(T.discount).numFmt = '"₹"#,##0.00;-"₹"#,##0.00';
  put(T.discountRate, 0, { right: true, fmt: "0.##%" });
  total(T.tax, m.taxName || "Tax", f(`ROUND((${T.subtotal}+${T.discount})*${T.taxRate},${digits})`, m.tax));
  put(T.taxRate, m.taxName ? m.taxRate / 100 : 0, { right: true, fmt: "0.##%" });
  if (rec) {
    total(RC.total, `Total (${o.currency})`, f(`SUM(${RC.subtotal},${RC.discount},${RC.tax})`, m.total));
    total(RC.paidBefore, "Paid earlier", 0);
    // Paid in full unless a smaller amount is typed. Deposits always start as a typed amount.
    total(
      RC.received,
      "Amount received",
      rec.partPayment ? rec.received : f(`ROUND(${RC.total}-${RC.paidBefore},${digits})`, rec.received),
      true,
    );
    total(RC.balance, "Balance still due", f(`MAX(0,ROUND(${RC.total}-${RC.paidBefore}-${RC.received},${digits}))`, rec.balance));
  } else if (quo) {
    total(QC.total, `${quo.totalLabel} (${o.currency})`, f(`SUM(${QC.subtotal},${QC.discount},${QC.tax})`, m.total), true);
    // Short label: the percentage sits in column C right next to it.
    total(QC.deposit, "Deposit", f(`ROUND(${QC.total}*${QC.depositRate},${digits})`, quo.deposit));
    put(QC.depositRate, quo.depositRate / 100, { right: true, fmt: "0.##%" });
    total(QC.balance, "Balance on completion", f(`${QC.total}-${QC.deposit}`, quo.balance));
  } else {
    total(C.shipping, "Shipping / other", 0);
    total(C.total, `Total (${o.currency})`, f(`SUM(${C.subtotal},${C.discount},${C.tax},${C.shipping})`, m.total), true);
    total(C.paid, "Amount paid", 0);
    total(C.balance, "Balance due", f(`${C.total}-${C.paid}`, m.total), true);
  }
  // Percent cells must be 0-100%, so typing 20 instead of 20% is caught.
  for (const ref of quo ? [QC.discountRate, QC.taxRate, QC.depositRate] : [T.discountRate, T.taxRate]) {
    ws.getCell(ref).numFmt = "0.0##%";
    ws.getCell(ref).dataValidation = {
      type: "decimal",
      operator: "between",
      formulae: [0, 1],
      allowBlank: true,
      showErrorMessage: true,
      errorTitle: "Use a percentage",
      error: "Type the rate with a percent sign, for example 20%.",
    };
  }

  // Beside and below the totals: how to pay and the terms, or who took the payment.
  const heading = (ref: string, text: string) => put(ref, text, { bold: true, size: 9, color: o.accent });
  let row = last + 2;
  if (rec) {
    heading(`A${row}`, "AMOUNT RECEIVED, IN WORDS");
    put(`A${row + 1}`, rec.words.text, { color: rec.words.ph ? GREY : INK, size: 10, wrap: true });
    heading(`A${row + 3}`, "RECEIVED BY");
    put(`A${row + 4}`, rec.receivedBy.text, { color: rec.receivedBy.ph ? GREY : INK });
    row = last + 9;
    heading(`A${row}`, "SIGNATURE");
    ws.getRow(++row).height = 32;
    ws.getCell(`A${row}`).border = { bottom: thin(INK) };
    row += 2;
    heading(`A${row++}`, "NOTE");
  } else if (quo) {
    heading(`A${row++}`, "HOW TO ACCEPT");
    put(`A${row++}`, "Sign at the bottom and send a copy back,", { size: 10 });
    put(`A${row++}`, `or reply in writing before the date in ${QC.validUntil}.`, { size: 10 });
    row = Q_LAST + 9;
    heading(`A${row++}`, "TERMS");
  } else {
    heading(`A${row++}`, "HOW TO PAY");
    for (const l of m.payment) put(`A${row++}`, l.text, { color: l.ph ? GREY : INK, size: 10 });
    row = LAST + 9;
    heading(`A${row++}`, "TERMS");
  }
  ws.mergeCells(`A${row}:D${row}`);
  put(`A${row}`, m.terms, { color: GREY, size: 10, wrap: true });
  ws.getCell(`A${row}`).alignment = { horizontal: "left", vertical: "top", wrapText: true, indent: 1 };
  ws.getRow(row).height = 34;
  if (quo) {
    // Signature lines: name in A, signature across B and C, date in D.
    row += 2;
    heading(`A${row}`, "ACCEPTED BY (NAME)");
    ws.mergeCells(`B${row}:C${row}`);
    heading(`B${row}`, "SIGNATURE");
    heading(`D${row}`, "DATE");
    row++;
    ws.getRow(row).height = 32;
    ws.mergeCells(`B${row}:C${row}`);
    for (const col of "ABD") ws.getCell(`${col}${row}`).border = { bottom: thin(INK) };
  }
  ws.pageSetup.printArea = `A1:D${row}`;

  // Log: what was billed and what is still owed, or what was received.
  const log = wb.addWorksheet(m.doc.logName, {
    views: [{ state: "frozen", ySplit: 4, showGridLines: true }],
    pageSetup: { paperSize: paperSize as 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });
  const plain = (ref: string, value: CellInput, bold = false, fmt?: string) => {
    const c = log.getCell(ref);
    c.value = value;
    c.font = { name: font, size: 11, bold };
    if (fmt) c.numFmt = fmt;
    return c;
  };
  const end = 4 + LOG_ROWS;
  if (quo) {
    log.columns = [{ width: 14 }, { width: 14 }, { width: 30 }, { width: 14 }, { width: 16 }, { width: 13 }, { width: 14 }, { width: 18 }];
    const sum = (ref: string, formula: string, fmt = money, result: number | string = 0) => {
      plain(ref, { formula, result }, true, fmt).alignment = { horizontal: "left" };
    };
    plain("A1", "Add one row per quote. Set the status when the client answers. Follow-up fills in by itself.");
    plain("A2", "Waiting for an answer", true);
    // Quotes with no status yet count as sent, as in the Follow-up column.
    const still = `D5:D${end},">="&TODAY()`;
    sum("C2", `SUMIFS(E5:E${end},F5:F${end},"Sent",${still})+SUMIFS(E5:E${end},F5:F${end},"",A5:A${end},"<>",${still})`);
    plain("D2", "Won", true).alignment = { horizontal: "right" };
    sum("E2", `IFERROR(COUNTIF(F5:F${end},"Accepted")/(COUNTIF(F5:F${end},"Accepted")+COUNTIF(F5:F${end},"Declined")),"")`, "0%", "");
    plain("A3", "Accepted, not yet invoiced", true);
    sum("C3", `SUMIFS(E5:E${end},F5:F${end},"Accepted",G5:G${end},"")`);
    ["Quote no.", "Date", "Client", "Valid until", "Amount", "Status", "Invoice no.", "Follow-up"].forEach((h, i) => {
      const c = plain(`${"ABCDEFGH"[i]}4`, h, true);
      c.font = { name: font, size: 11, bold: true, color: argb("#FFFFFF") };
      c.fill = solid(o.accent);
      c.alignment = i === 4 ? { horizontal: "right" } : i >= 5 ? { horizontal: "left", indent: 1 } : {};
    });
    for (let r = 5; r <= end; r++) {
      plain(`B${r}`, null, false, "dd mmm yyyy");
      plain(`D${r}`, null, false, "dd mmm yyyy");
      plain(`E${r}`, null, false, money);
      plain(`F${r}`, null).alignment = { horizontal: "left", indent: 1 };
      log.getCell(`F${r}`).dataValidation = {
        type: "list",
        formulae: [`"${QUOTE_STATUSES.join(",")}"`],
        allowBlank: true,
        showErrorMessage: true,
        errorTitle: "Status",
        error: `Choose ${QUOTE_STATUSES.join(", ")}.`,
      };
      // A quote with no status yet counts as sent.
      const waiting = `OR(F${r}="Sent",F${r}="")`;
      plain(`H${r}`, {
        formula: `IF(A${r}="","",IF(AND(${waiting},D${r}<>"",D${r}<TODAY()),"Expired",IF(AND(${waiting},D${r}<>"",D${r}-TODAY()<=3),"Ends soon, follow up",IF(AND(F${r}="Accepted",G${r}=""),"Make the invoice",""))))`,
        result: "",
      }).alignment = { horizontal: "left", indent: 1 };
    }
  } else if (rec) {
    log.columns = [{ width: 14 }, { width: 14 }, { width: 28 }, { width: 34 }, { width: 16 }, { width: 16 }];
    const sum = (ref: string, formula: string) => {
      plain(ref, { formula, result: 0 }, true, money).alignment = { horizontal: "left" };
    };
    plain("A1", "Add one row per receipt. Use the amount received, not the total price.");
    plain("A2", "Received this month", true);
    sum("C2", `SUMIFS(F5:F${end},B5:B${end},">="&DATE(YEAR(TODAY()),MONTH(TODAY()),1),B5:B${end},"<"&DATE(YEAR(TODAY()),MONTH(TODAY())+1,1))`);
    plain("A3", "All receipts", true);
    sum("C3", `SUM(F5:F${end})`);
    plain("D3", "Of which cash", true).alignment = { horizontal: "right" };
    sum("E3", `SUMIF(E5:E${end},"Cash",F5:F${end})`);
    [m.doc.numberLabel, "Date", "Received from", "Paid for", "Paid by", "Amount"].forEach((h, i) => {
      const c = plain(`${"ABCDEF"[i]}4`, h, true);
      c.font = { name: font, size: 11, bold: true, color: argb("#FFFFFF") };
      c.fill = solid(o.accent);
      c.alignment = i === 5 ? { horizontal: "right" } : {};
    });
    for (let r = 5; r <= end; r++) {
      plain(`B${r}`, null, false, "dd mmm yyyy");
      plain(`F${r}`, null, false, money);
      log.getCell(`E${r}`).dataValidation = { type: "list", formulae: [paidByList(o.currency)], allowBlank: true, showErrorMessage: false };
    }
  } else {
    log.columns = [{ width: 14 }, { width: 14 }, { width: 30 }, { width: 14 }, { width: 16 }, { width: 16 }, { width: 16 }, { width: 12 }];
    plain("A1", "Add one row per invoice. Balance and status fill in by themselves.");
    plain("A2", "Still owed to you", true);
    plain("C2", { formula: `SUM(G5:G${end})`, result: 0 }, true, money).alignment = { horizontal: "left" };
    ["Invoice no.", "Date", "Client", "Due date", "Total", "Paid", "Balance", "Status"].forEach((h, i) => {
      const c = plain(`${"ABCDEFGH"[i]}4`, h, true);
      c.font = { name: font, size: 11, bold: true, color: argb("#FFFFFF") };
      c.fill = solid(o.accent);
      c.alignment = i >= 4 && i <= 6 ? { horizontal: "right" } : i === 7 ? { horizontal: "left", indent: 1 } : {};
    });
    for (let r = 5; r <= end; r++) {
      plain(`B${r}`, null, false, "dd mmm yyyy");
      plain(`D${r}`, null, false, "dd mmm yyyy");
      plain(`E${r}`, null, false, money);
      plain(`F${r}`, null, false, money);
      plain(`G${r}`, { formula: `IF(E${r}="","",E${r}-F${r})`, result: "" }, false, money);
      plain(`H${r}`, { formula: `IF(E${r}="","",IF(G${r}<=0,"Paid",IF(AND(D${r}<>"",D${r}<TODAY()),"Overdue","Open")))`, result: "" }).alignment = { horizontal: "left", indent: 1 };
    }
  }

  const help = wb.addWorksheet("How to use", { views: [{ showGridLines: false }] });
  help.columns = [{ width: 100 }];
  const steps = quo
    ? [
        "How to use this template",
        `1. On the ${m.title} sheet, replace the grey text with your business details, then save the file. That is your master copy.`,
        `2. For each quote, right-click the ${m.title} tab, choose Move or Copy and tick Create a copy. Change the number, date and client.`,
        "3. Describe the work on each line, with a quantity and unit price. The amounts and totals calculate by themselves. Leave the quantity empty to count it as 1.",
        `4. ${QC.validUntil} shows how long the price stands: the date in ${QC.date} plus the days in ${QC.validDays}.`,
        `5. Set the tax rate in ${QC.taxRate}, any discount in ${QC.discountRate} and any deposit in ${QC.depositRate}, as percentages. Leave them at 0% if you do not need them.`,
        `6. Need more than ${QC.lastItem - QC.firstItem + 1} lines? Insert rows above the last line, then copy the Amount formula down.`,
        "7. Send a PDF, not the spreadsheet. With the sheet open, choose File, then Save As or Export, then PDF.",
        "8. Record each quote on the Quote log sheet. When the client answers, set the status to Accepted or Declined, and add the invoice number once you have billed it.",
        "Free template from https://toolmint.tools. You can delete this sheet.",
      ]
    : rec
    ? [
        "How to use this template",
        "1. On the Receipt sheet, replace the grey text with your business details, then save the file. That is your master copy.",
        "2. For each payment, right-click the Receipt tab, choose Move or Copy and tick Create a copy. Change the number, date and payer.",
        `3. Choose how it was paid in ${RC.method}, then type what it was for and the price. The amounts and totals calculate by themselves.`,
        rec.partPayment
          ? `4. Type the deposit you received in ${RC.received}. The balance still due is worked out for you.`
          : `4. The sheet assumes you received the whole amount. For a part payment, type what you received over the formula in ${RC.received}.`,
        `5. If the customer paid part of it before, type that amount in ${RC.paidBefore}.`,
        `6. Set the tax rate in ${RC.taxRate} and any discount in ${RC.discountRate}, as percentages. Leave them at 0% if you do not need them.`,
        "7. Print and sign it, or choose File, then Save As or Export, then PDF.",
        "8. Record each receipt on the Receipt log sheet to see what you received this month and how much of it was cash.",
        "Free template from https://toolmint.tools. You can delete this sheet.",
      ]
    : [
        "How to use this template",
        "1. On the Invoice sheet, replace the grey text with your business and payment details, then save the file. That is your master copy.",
        "2. For each invoice, right-click the Invoice tab, choose Move or Copy and tick Create a copy. Change the number, date and client.",
        "3. Type a description, quantity and unit price on each line. The Amount column and the totals calculate by themselves.",
        `4. Set the tax rate in ${C.taxRate} and any discount in ${C.discountRate}, as percentages. Leave them at 0% if you do not need them.`,
        `5. Need more than ${EXCEL_ITEM_ROWS} lines? Insert rows above the last line, then copy the Amount formula down.`,
        "6. Send a PDF, not the spreadsheet. With the invoice sheet open, choose File, then Save As or Export, then PDF.",
        "7. Record each invoice on the Invoice log sheet to see what is paid, open or overdue.",
        "Free template from https://toolmint.tools. You can delete this sheet.",
      ];
  steps.forEach((text, i) => {
    const c = help.getCell(`A${i + 1}`);
    c.value = text;
    c.font = { name: font, size: i ? 11 : 16, bold: i === 0, color: argb(i ? INK : o.accent) };
    c.alignment = { wrapText: true, vertical: "top" };
  });

  const buffer = await wb.xlsx.writeBuffer();
  return new Blob([buffer as ArrayBuffer], { type: XLSX_MIME });
}

export function buildTemplateFile(format: TemplateFormat, o: TemplateOptions): Promise<Blob> {
  return format === "word" ? buildWordTemplate(o) : buildExcelTemplate(o);
}

export function templateFileName(format: TemplateFormat, o: TemplateOptions): string {
  const doc = TEMPLATE_DOCS[o.kind];
  // "rent-receipt-template", so four kinds of receipt do not overwrite each other.
  // Quotes too: an estimate file should be called an estimate.
  const name = doc.kind !== "invoice" ? `${o.title.toLowerCase().replace(/ /g, "-")}-template` : doc.fileName;
  return `${name}-${o.style}.${format === "word" ? "docx" : "xlsx"}`;
}
