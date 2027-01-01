import type { DocKind } from "@/lib/business-docs";
import type { Locale } from "@/lib/i18n";

/**
 * Every word the document generator shows or prints, so the same engine can
 * run in any language. English is the default and lives here; other languages
 * live in their own file (e.g. src/lib/es-docs.ts) and are passed to the
 * generator as a prop by the server page, so their text never ships to
 * English visitors. Keep values plain strings (no functions) for that reason.
 *
 * `{name}` placeholders are filled by `fill()`.
 */
export type CountryPreset = {
  id: string;
  label: string;
  currency: string;
  taxLabel: string;
  taxRate: number;
  /** Local name of the tax number, printed on the document ("NIF", "RFC"). */
  taxIdLabel: string;
  /** Local name of the withholding line. */
  withholdingLabel: string;
  /** Shown under the country buttons: what the law there expects. */
  note: string;
  /** Local name of the document, when it changes by country ("COTIZACIÓN"). */
  docTitle?: string;
  /** Form label of the tax number when it differs from the printed one ("Steuernummer oder USt-IdNr."). */
  taxIdFieldLabel?: string;
  /**
   * A sentence the law requires on the document for this choice, printed under
   * the totals and not editable, e.g. the § 19 UStG note of a German Kleinunternehmer.
   */
  printedNote?: string;
  /** No tax may be shown for this choice (Kleinunternehmer, reverse charge): hides the tax fields while the rate is 0. */
  noTax?: boolean;
};

/**
 * A common use of the same document ("rent receipt"). Choosing one changes the
 * printed title and suggests the lines, but never replaces what was typed.
 */
export type DocVariant = {
  id: string;
  label: string;
  docTitle: string;
  /** Shown under the buttons. */
  note: string;
  /** Suggested line descriptions. `{month}` becomes "janeiro de 2027". */
  lines: string[];
  /** Example inside an empty description box. */
  placeholder: string;
};

/**
 * Sentence that confirms the payment. Placeholders: {payer} {amount} {words} {items}.
 * The plural is used when the person paid is a company.
 */
export type DocStatement = {
  singular: string;
  plural: string;
  /** Added when at least one line with a price has a description. */
  items: string;
  /** Printed when the payer's name is empty. */
  noPayer: string;
};

/** A button that copies the current document into another generator. */
export type Conversion = { slug: string; href: string; label: string };

export type DocUi = {
  locale: Locale;

  /* Form */
  partyName: string;
  email: string;
  phone: string;
  address: string;
  taxIdField: string;
  taxIdFieldProminent: string;
  reference: string;
  referenceField: string;
  originalInvoice: string;
  originalInvoiceField: string;
  items: string;
  itemDescriptionAria: string;
  itemQuantityAria: string;
  itemRateAria: string;
  itemRemoveAria: string;
  description: string;
  qty: string;
  rate: string;
  amount: string;
  removeLine: string;
  addLine: string;
  moneyLegend: string;
  currency: string;
  taxName: string;
  taxNamePlaceholder: string;
  taxRate: string;
  discountRate: string;
  shippingField: string;
  amountPaid: string;
  amountAlreadyPaid: string;
  paidInFull: string;
  paymentMethod: string;
  paymentMethods: string[];
  notes: string;
  terms: string;
  termsField: string;
  termsPlaceholder: string;
  acknowledgement: string;
  branding: string;
  uploadLogo: string;
  changeLogo: string;
  removeLogo: string;
  colour: string;
  remember: string;
  showCredit: string;

  /* Actions and messages */
  creatingPdf: string;
  download: string;
  creatingShort: string;
  downloadShort: string;
  newBlank: string;
  downloaded: string;
  downloadedDetail: string;
  logoTypeError: string;
  logoSizeError: string;
  pdfError: string;
  privacy: string;
  previewAria: string;
  itemCountOne: string;
  itemCountMany: string;

  /* Printed on the document */
  namePlaceholder: string;
  itemPlaceholder: string;
  logoAlt: string;
  taxId: string;
  taxIdProminent: string;
  subtotal: string;
  discount: string;
  tax: string;
  shipping: string;
  total: string;
  balance: string;
  balanceDue: string;
  paidStamp: string;
  credit: string;

  /* Features only some languages use */
  /** Prints a "taxable base" line, which Spanish invoices must show. */
  taxableBase?: string;
  /** Adds a withholding-tax field and line (income tax withheld by the client). */
  withholdingField?: string;
  /** Adds the ISO code to the total: "$" alone is ambiguous across Latin America. */
  currencyInTotal?: boolean;
  /** Replaces the default currency list. */
  currencies?: { code: string; label: string }[];
  countryQuestion?: string;
  countries?: CountryPreset[];
  /** Prints the amount received in words, under this heading (receipts). */
  amountInWords?: string;
  /** Checkbox that turns that line off. */
  amountInWordsToggle?: string;
  /** Prints a full sentence under `amountInWords` instead of the words alone. */
  statement?: DocStatement;
  variantQuestion?: string;
  variants?: DocVariant[];
  /**
   * Tax numbers recognised by length (11 = CPF, 14 = CNPJ) or, when `pattern` is
   * set, by a regular expression on the number without spaces or punctuation
   * (EU VAT numbers start with two letters). `company` selects the plural statement.
   */
  taxIdKinds?: { length?: number; pattern?: string; label: string; company?: boolean }[];
  /** Removes the tax name and rate, where adding a tax on top would be wrong. */
  hideTax?: boolean;
  /**
   * Hint shown under the amounts when the amount received is above a stamp-duty
   * threshold (Indonesia: Rp10.000 meterai above Rp5.000.000). Not printed.
   */
  stampDuty?: { currency: string; above: number; text: string };
  /** Next documents offered for each kind. Only list pages that exist in this language. */
  conversions?: Partial<Record<DocKind, Conversion[]>>;
};

const EN_TO_INVOICE: Conversion[] = [{ slug: "invoice-generator", href: "/tools/invoice-generator", label: "Copy to invoice" }];
const EN_FROM_INVOICE: Conversion[] = [
  { slug: "receipt-generator", href: "/tools/receipt-generator", label: "Make receipt for this" },
  { slug: "credit-note-generator", href: "/tools/credit-note-generator", label: "Issue credit note" },
];

export const EN_UI: DocUi = {
  locale: "en",

  partyName: "Name / business name",
  email: "Email",
  phone: "Phone",
  address: "Address",
  taxIdField: "Tax ID (optional)",
  taxIdFieldProminent: "Tax registration no. (VAT / GST / TRN / NTN)",
  reference: "Reference",
  referenceField: "Reference (optional)",
  originalInvoice: "Original invoice",
  originalInvoiceField: "Original invoice #",
  items: "Items",
  itemDescriptionAria: "Item {n} description",
  itemQuantityAria: "Item {n} quantity",
  itemRateAria: "Item {n} rate",
  itemRemoveAria: "Remove item {n}",
  description: "Description",
  qty: "Qty",
  rate: "Rate",
  amount: "Amount",
  removeLine: "Remove line",
  addLine: "+ Add line",
  moneyLegend: "Currency, tax & payment",
  currency: "Currency",
  taxName: "Tax name",
  taxNamePlaceholder: "VAT, GST, Sales tax",
  taxRate: "Tax rate %",
  discountRate: "Discount %",
  shippingField: "Shipping / other",
  amountPaid: "Amount paid",
  amountAlreadyPaid: "Amount already paid",
  paidInFull: "Paid in full",
  paymentMethod: "Payment method",
  paymentMethods: ["Cash", "Bank transfer", "Card", "Cheque", "PayPal", "Payoneer", "Wise", "JazzCash", "Easypaisa", "UPI"],
  notes: "Notes",
  terms: "Terms",
  termsField: "Terms / payment instructions",
  termsPlaceholder: "e.g. Bank: … IBAN: … or PayPal: you@example.com",
  acknowledgement: "Acknowledgement",
  branding: "Branding",
  uploadLogo: "Upload logo",
  changeLogo: "Change logo",
  removeLogo: "Remove logo",
  colour: "Colour",
  remember: "Remember my business details on this device",
  showCredit: "Show a small “Made with ToolMint” line in the footer",

  creatingPdf: "Creating PDF…",
  download: "Download {doc} PDF",
  creatingShort: "Creating…",
  downloadShort: "Download PDF",
  newBlank: "New blank",
  downloaded: "Downloaded.",
  downloadedDetail: "Your details are saved for next time, and your next document will be numbered {number}.",
  logoTypeError: "Please choose a PNG or JPG logo.",
  logoSizeError: "Logo is over 1.5 MB — please use a smaller image.",
  pdfError: "Sorry — the PDF could not be created. Please try again.",
  privacy: "Everything is created in your browser. Nothing you type is uploaded.",
  previewAria: "Document preview",
  itemCountOne: "{n} item",
  itemCountMany: "{n} items",

  namePlaceholder: "Name",
  itemPlaceholder: "Item description",
  logoAlt: "Logo",
  taxId: "Tax ID",
  taxIdProminent: "Tax reg. no.",
  subtotal: "Subtotal",
  discount: "Discount",
  tax: "Tax",
  shipping: "Shipping",
  total: "Total",
  balance: "Balance",
  balanceDue: "Balance due",
  paidStamp: "PAID",
  credit: "Made with ToolMint.tools – free invoice & receipt generator",

  conversions: {
    quote: EN_TO_INVOICE,
    estimate: EN_TO_INVOICE,
    proforma: EN_TO_INVOICE,
    invoice: EN_FROM_INVOICE,
    "tax-invoice": EN_FROM_INVOICE,
    "purchase-order": [{ slug: "delivery-note-generator", href: "/tools/delivery-note-generator", label: "Make delivery note" }],
  },
};

/** "CPF", "CNPJ"… for a given number, or undefined when it can't be told apart. */
export function taxIdKind(ui: DocUi, value: string) {
  const compact = value.replace(/[^0-9a-z]/gi, "");
  return ui.taxIdKinds?.find((k) => (k.pattern ? new RegExp(k.pattern, "i").test(compact) : k.length === compact.length));
}

/** Fill `{name}` placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
}
