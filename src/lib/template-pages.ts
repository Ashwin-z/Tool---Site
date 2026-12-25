import {
  EXCEL_CELLS,
  EXCEL_ITEM_ROWS,
  QUOTE_CELLS,
  RECEIPT_CELLS,
  TEMPLATE_DOCS,
  type TemplateDocKind,
  type TemplateFormat,
} from "@/lib/template-files";

/**
 * Copy for the downloadable template pages (/templates/<slug>).
 *
 * Every page answers the questions people have about that one file type.
 * Do not add a page by swapping words in another page: if there is nothing
 * specific to say about a format, it does not need its own page.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "steps"; items: string[] }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type TemplatePage = {
  slug: string;
  kind: TemplateDocKind;
  format: TemplateFormat;
  /** Short name for breadcrumbs and links. */
  name: string;
  shortDesc: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  facts: string;
  sections: { heading: string; blocks: Block[] }[];
  faqs: { q: string; a: string }[];
  related: { href: string; name: string; desc: string }[];
};

const C = EXCEL_CELLS;
const R = RECEIPT_CELLS;
const Q = QUOTE_CELLS;

const CHECK_SOURCES: Block = {
  type: "list",
  items: [
    "United Kingdom: GOV.UK asks for a unique invoice number, both parties' names and addresses, a clear description, the invoice date, the supply date (when the work was done or the goods were delivered), the amounts and the total. VAT invoices also need your VAT number.",
    "Australia: if you are registered for GST, the ATO expects the document to be identifiable as a tax invoice and to show your ABN and the GST. Sales of $1,000 or more must also show the buyer's identity or ABN. Choose “Tax invoice” as the title above.",
    "Anywhere else: check your tax authority's list before you send your first invoice. If you are not registered for VAT or GST, leave the tax line out.",
  ],
};

export const TEMPLATE_PAGES: TemplatePage[] = [
  {
    slug: "invoice-template-word",
    kind: "invoice",
    format: "word",
    name: "Invoice Template for Word",
    shortDesc: "Editable .docx in three designs, with your currency, tax line and paper size already set.",
    metaTitle: "Free Invoice Template for Word (.docx)",
    metaDescription:
      "Free Word invoice template in three designs. Choose your currency, tax line and paper size, then download an editable .docx. Opens in Google Docs. No signup.",
    h1: "Free Invoice Template for Word",
    intro:
      "Choose a design, your currency and whether you charge tax, then download a Word file you can edit like any other document. It is built from ordinary tables and text, so nothing is locked and nothing breaks when you change it.",
    facts: "Free · No signup · No watermark · Word, Google Docs, Pages and LibreOffice",
    sections: [
      {
        heading: "How to use the Word invoice template",
        blocks: [
          {
            type: "steps",
            items: [
              "Download the file and open it. If Word shows a yellow Protected View bar, click Enable Editing.",
              "Replace the text in [brackets] with your business name, contact details and bank details. Save this version as your master copy.",
              "For each invoice, open the master and use Save As with the invoice number in the file name, such as INV-0007 Acme.docx.",
              "Fill in the client, the dates and one row per item. Work out each amount and the total, because Word does not add them up for you.",
              "Check the total once more, then choose File, Save As (or Export) and PDF. Send the PDF, not the Word file.",
            ],
          },
        ],
      },
      {
        heading: "Changing the layout",
        blocks: [
          {
            type: "list",
            items: [
              "Add a row: click in the last row and press Tab in its last cell, or right-click and choose Insert, then Insert Rows Below.",
              "Add your logo: click in front of your business name, choose Insert, then Pictures, and drag a corner to resize it. A logo about 4 cm (1.5 inches) wide suits this header.",
              "Show a discount or a deposit: right-click a row in the totals, insert a row below it and type the amount with a minus sign.",
              "Long invoices: the column headings repeat at the top of each new page, and a row is never split across two pages.",
            ],
          },
        ],
      },
      {
        heading: "Using it in Google Docs",
        blocks: [
          {
            type: "p",
            text: "Upload the .docx to Google Drive, then open it with Google Docs. The tables, colours and fonts carry over. To keep a Google version, choose File, then Save as Google Docs. When the invoice is ready, choose File, Download, PDF Document.",
          },
        ],
      },
      {
        heading: "Word, Excel or an online generator?",
        blocks: [
          {
            type: "table",
            head: ["", "Word", "Excel", "Online generator"],
            rows: [
              ["Adds up totals", "No, you type them", "Yes", "Yes"],
              ["Changing the layout", "Easiest", "Limited", "Logo and colour only"],
              ["Invoice numbers", "You keep track", "You keep track, with a log sheet", "Next number is remembered"],
              ["What you send", "Save as PDF first", "Save as PDF first", "Downloads as a PDF"],
              ["Best for", "One-off or long-worded invoices", "Many lines, hours or quantities", "Getting one out quickly"],
            ],
          },
        ],
      },
      {
        heading: "Check before you send",
        blocks: [
          {
            type: "p",
            text: "The template has room for what most invoices need. Some details are only required in certain countries, or once you are registered for tax:",
          },
          CHECK_SOURCES,
        ],
      },
    ],
    faqs: [
      {
        q: "Is this Word invoice template really free?",
        a: "Yes, for personal and business use. There is no signup and no watermark, and you can download as many versions as you like.",
      },
      {
        q: "Can Word calculate the invoice total?",
        a: "Only in a limited way. Word has a Formula button on the table's Layout tab, but the result does not update by itself when you change a number. If you want totals that always add up, use the Excel template or the online invoice generator.",
      },
      {
        q: "Which versions of Word can open it?",
        a: "The file is a standard .docx, which Word has used since 2007. It also opens in Word for the web, Google Docs, Apple Pages and LibreOffice Writer. Fonts can look slightly different where Calibri or Georgia is not installed.",
      },
      {
        q: "Should I send the invoice as a Word file or a PDF?",
        a: "Send a PDF. It looks the same on every device and cannot be changed by accident. Keep the Word file as your own editable copy.",
      },
      {
        q: "What is the difference between an invoice and a tax invoice?",
        a: "A tax invoice is an invoice from a business registered for VAT or GST. It shows the tax separately along with the seller's tax number, so that the buyer can claim the tax back. If you are not registered, use the title Invoice and leave the tax line out.",
      },
    ],
    related: [
      { href: "/templates/invoice-template-excel", name: "Invoice Template for Excel", desc: "The same designs with totals that calculate by themselves." },
      { href: "/tools/invoice-generator", name: "Invoice Generator", desc: "Fill in a form and download a finished PDF." },
      { href: "/invoice-templates", name: "Invoice Templates by Profession", desc: "Typical line items and terms for your line of work." },
      { href: "/tools/pdf-to-word", name: "PDF to Word", desc: "Turn an old PDF invoice into an editable document." },
    ],
  },
  {
    slug: "invoice-template-excel",
    kind: "invoice",
    format: "excel",
    name: "Invoice Template for Excel",
    shortDesc: "An .xlsx that calculates amounts, discount, tax and balance due, with an invoice log.",
    metaTitle: "Free Excel Invoice Template with Formulas",
    metaDescription:
      "Free Excel invoice template that adds up lines, discount, tax and balance due for you. Set your currency and tax rate, download .xlsx. Works in Google Sheets.",
    h1: "Free Invoice Template for Excel",
    intro:
      "Type a quantity and a price, and the sheet works out the rest: line amounts, discount, tax, total and what is still owed. Set your currency, tax rate and paper size here first and the file downloads ready to use.",
    facts: "Free · No signup · No macros · Excel, Google Sheets, Numbers and LibreOffice",
    sections: [
      {
        heading: "How to use the Excel invoice template",
        blocks: [
          {
            type: "steps",
            items: [
              "Download the file and open it. Click Enable Editing if Excel shows the Protected View bar.",
              "Replace the grey text with your business and bank details. Save the file as your master copy.",
              "For each invoice, right-click the Invoice tab, choose Move or Copy and tick Create a copy. Rename the new tab with the invoice number.",
              `Change the invoice number, the date in ${C.date} and the client. The due date is the invoice date plus the number of days in ${C.terms}.`,
              "Enter a description, quantity and unit price on each line. If you leave the quantity empty, it counts as 1.",
              "With that sheet open, choose File, Save As (or Export) and PDF. The invoice is set to fit one page.",
            ],
          },
        ],
      },
      {
        heading: "What each formula does",
        blocks: [
          {
            type: "p",
            text: "There are no hidden sheets or macros. These are the cells that calculate in the file as you download it. The addresses move down if you add rows, and the formulas follow.",
          },
          {
            type: "table",
            head: ["Cell", "What it shows", "What you type"],
            rows: [
              [`D${C.firstItem} to D${C.lastItem}`, "Quantity × unit price, rounded to the cent", "Quantity in column B, price in column C"],
              [C.subtotal, "Sum of all line amounts", "Nothing"],
              [C.discount, "Discount on the subtotal", `The percentage in ${C.discountRate}, such as 10%`],
              [C.tax, "Tax on the subtotal after discount", `The rate in ${C.taxRate}, such as 20%`],
              [C.total, "Subtotal, less discount, plus tax and shipping", `Shipping or other charges in ${C.shipping}`],
              [C.balance, "Total less what has been paid", `Any deposit or part payment in ${C.paid}`],
            ],
          },
          {
            type: "p",
            text: "Shipping is added after tax, so it is not taxed. If tax applies to your delivery charge, enter delivery as a normal line instead.",
          },
        ],
      },
      {
        heading: `Adding more than ${EXCEL_ITEM_ROWS} lines`,
        blocks: [
          {
            type: "p",
            text: `Right-click the number of the last line's row (row ${C.lastItem} in a new file) and choose Insert. Because the new row is inside the range that the subtotal adds up, the total includes it. Then copy the Amount cell from the row above into the new row. Adding a row below the last line does not work, as the subtotal would miss it.`,
          },
        ],
      },
      {
        heading: "Keeping track of who has paid",
        blocks: [
          {
            type: "p",
            text: "The second sheet, Invoice log, has one row per invoice: number, date, client, due date, total and amount paid. The balance is worked out for you, and the status changes between Open, Overdue and Paid based on today's date. The cell at the top shows how much you are still owed.",
          },
        ],
      },
      {
        heading: "Using it in Google Sheets",
        blocks: [
          {
            type: "p",
            text: "In Google Sheets, choose File, Import, Upload and pick the downloaded file. You can also upload it to Google Drive and open it with Google Sheets. The formulas use only basic functions (SUM, ROUND, IF, AND and TODAY), which work the same way there. To send the invoice, choose File, Download, PDF, and set Export to Current sheet so the log is not included.",
          },
        ],
      },
      {
        heading: "Check before you send",
        blocks: [
          {
            type: "p",
            text: "The sheet has one tax rate for the whole invoice. If your items have different rates, or you need to show two taxes such as CGST and SGST in India, add a row for the second tax and include it in the total. Some countries ask for extra details:",
          },
          CHECK_SOURCES,
        ],
      },
    ],
    faqs: [
      {
        q: "Does the template calculate VAT, GST or sales tax?",
        a: `Yes. Type your rate in ${C.taxRate} with a percent sign and the tax is worked out on the subtotal after any discount. Set it to 0% if you do not charge tax. The template does not know which rate applies to you, so check it with your tax authority.`,
      },
      {
        q: "Does the invoice number go up by itself?",
        a: "No. A number that changed by itself could also change on invoices you have already sent. Type the number on each copy and note it in the Invoice log so you do not use it twice. The online invoice generator remembers your next number.",
      },
      {
        q: "Why is the invoice date not set to update automatically?",
        a: "An automatic date would change every time you open the file, so an old invoice would show today's date. The sheet uses a fixed date. Press Ctrl and ; in the date cell to enter today's date.",
      },
      {
        q: "Can I change the currency later?",
        a: "Yes. Select the money cells, press Ctrl and 1, and choose another currency. It is quicker to pick the currency above and download the file again. Changing the currency changes the symbol, not the amounts.",
      },
      {
        q: "Can I add my logo?",
        a: "Yes. Choose Insert, then Pictures, and place the logo at the top of the sheet. Make row 1 taller if it needs more space.",
      },
    ],
    related: [
      { href: "/templates/invoice-template-word", name: "Invoice Template for Word", desc: "The same designs as an editable .docx." },
      { href: "/tools/invoice-generator", name: "Invoice Generator", desc: "Fill in a form and download a finished PDF." },
      { href: "/tools/payment-due-date-calculator", name: "Payment Due Date Calculator", desc: "Work out Net 30, Net 60 and early-payment terms." },
      { href: "/tools/gst-calculator", name: "GST / VAT Calculator", desc: "Add tax to a price or take it out." },
    ],
  },
  {
    slug: "receipt-template-word",
    kind: "receipt",
    format: "word",
    name: "Receipt Template for Word",
    shortDesc: "Editable .docx for a payment, cash, rent or deposit receipt, with a signature line.",
    metaTitle: "Free Receipt Template for Word (.docx)",
    metaDescription:
      "Free Word receipt template for payments, cash, rent and deposits. Pick a design and currency, then download an editable .docx to print and sign. No signup.",
    h1: "Free Receipt Template for Word",
    intro:
      "Pick the type of receipt you need, and the wording changes to match: a plain payment, cash, rent or a deposit. Then download a one-page Word file with space for the payer, the payment method, any balance still due and a signature.",
    facts: "Free · No signup · No watermark · Word, Google Docs, Pages and LibreOffice",
    sections: [
      {
        heading: "How to use the Word receipt template",
        blocks: [
          {
            type: "steps",
            items: [
              "Choose the type of receipt, currency and paper size above, then download the file. If Word shows a yellow Protected View bar, click Enable Editing.",
              "Replace the text in [brackets] with your own name and contact details, and save this version as your master copy.",
              "For each payment, open the master and use Save As with the receipt number in the file name, such as RCT-0012 Lopez.docx.",
              "Fill in who paid, the date you received the money, how it was paid and what it was for.",
              "Type the total, the amount received and the balance. Word does not add these up for you, so check them once more.",
              "Print and sign it, or save it as a PDF to send. Keep a copy for your own records.",
            ],
          },
        ],
      },
      {
        heading: "Which type of receipt do you need?",
        blocks: [
          {
            type: "p",
            text: "All four have the same layout. The title, the hint in the first line, the detail at the top right and the note at the bottom are different.",
          },
          {
            type: "table",
            head: ["Type", "Use it for", "Write on it"],
            rows: [
              ["Receipt", "Any payment for goods or work, often after an invoice", "The invoice number, so both sides can match the payment"],
              ["Cash receipt", "Money handed over in person", "Exactly what was sold or done, and both names. There is no bank record to fall back on"],
              ["Rent receipt", "Rent from a tenant or lodger", "The address of the property and the period the rent covers"],
              ["Deposit receipt", "A first payment to hold a booking, an item or a job", "The full price, the deposit, the balance and when the deposit can be refunded"],
            ],
          },
        ],
      },
      {
        heading: "Showing a part payment",
        blocks: [
          {
            type: "p",
            text: "List the full price on the lines, then use the last three rows of the totals. For a job of $800 with a $200 deposit, the total is $800, the amount received is $200 and the balance still due is $600. When the rest is paid, make a second receipt with its own number instead of changing the first one.",
          },
          {
            type: "p",
            text: "If nothing is left to pay, leave the balance at zero. It shows the payer that the account is settled.",
          },
        ],
      },
      {
        heading: "Signing it and giving a copy",
        blocks: [
          {
            type: "list",
            items: [
              "The person who took the money signs, and writes their name beside the signature. This may be an employee and not the owner.",
              "The amount in words is optional. It helps on handwritten and cash receipts, because a figure is easier to alter than a sentence. The Number to Words tool linked below writes it for you.",
              "Two copies on one sheet: choose File, then Print, type 1,1 in the Pages box and change 1 Page Per Sheet to 2 Pages Per Sheet. Cut the sheet in half and keep one side.",
              "Made a mistake after you gave it out? Do not edit the old file. Mark that receipt as cancelled and issue a new one with a new number.",
            ],
          },
        ],
      },
      {
        heading: "Word, Excel or an online generator?",
        blocks: [
          {
            type: "table",
            head: ["", "Word", "Excel", "Online generator"],
            rows: [
              ["Works out the balance", "No, you type it", "Yes", "Yes"],
              ["Signature line", "Yes", "Yes", "On the cash receipt"],
              ["Rent and deposit wording", "Included", "Included", "You type it"],
              ["List of receipts given", "No", "Yes, on a second sheet", "No"],
              ["Best for", "Printing and signing by hand", "Regular or part payments", "Sending a PDF from your phone"],
            ],
          },
        ],
      },
      {
        heading: "When you have to give a receipt",
        blocks: [
          {
            type: "p",
            text: "The rules depend on where you are. In many places a receipt is simply good practice, but some have firm requirements:",
          },
          {
            type: "list",
            items: [
              "Australia: a business must give a receipt for sales over $75 (excluding GST), and within 7 days for smaller sales if the customer asks. It must show the supplier's name and ABN or ACN, the date, the product or service, and the price.",
              "New York State: a landlord must give a written receipt when residential rent is paid in cash, or in any way other than the tenant's personal check. It must show the date, the amount, the property, the period paid for, and the signature and title of the person who received it.",
              "United States, for the payer: to support business travel costs, the IRS generally expects a receipt for lodging and for other expenses of $75 or more. It should show the amount, the date, the place and what the expense was for.",
              "Anywhere else: check your local consumer, tenancy or tax authority. Rules for rent and for businesses registered for VAT or GST are often stricter.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a receipt made in Word valid?",
        a: "Usually, yes. What matters is that it truthfully records a payment that happened and has the details your country asks for, not which program made it. Some countries require official or electronic receipts for certain businesses, so check your local rules.",
      },
      {
        q: "What is the difference between an invoice and a receipt?",
        a: "An invoice asks for payment and is sent before the money arrives. A receipt confirms that the money was received. If you only need to ask for payment, use the invoice template instead.",
      },
      {
        q: "Does a receipt have to be signed?",
        a: "Often not, especially for card and bank payments that leave their own record. A signature is worth having on cash, rent and deposit receipts, and some laws ask for it, such as the New York rule on rent receipts.",
      },
      {
        q: "Can I leave out the tax line?",
        a: "Yes. The template has no tax line unless you choose one above. Add it only if you are registered to charge that tax.",
      },
      {
        q: "Can I open the template in Google Docs?",
        a: "Yes. Upload the .docx to Google Drive and open it with Google Docs. To send the receipt, choose File, Download, PDF Document.",
      },
    ],
    related: [
      { href: "/templates/receipt-template-excel", name: "Receipt Template for Excel", desc: "Works out the balance and keeps a list of receipts." },
      { href: "/tools/receipt-generator", name: "Receipt Generator", desc: "Fill in a form and download a PDF marked PAID." },
      { href: "/tools/number-to-words", name: "Number to Words", desc: "Write the amount in words for a cash receipt." },
      { href: "/templates/invoice-template-word", name: "Invoice Template for Word", desc: "Ask for the payment first, in a matching design." },
    ],
  },
  {
    slug: "receipt-template-excel",
    kind: "receipt",
    format: "excel",
    name: "Receipt Template for Excel",
    shortDesc: "An .xlsx that works out part payments and the balance still due, with a receipt log.",
    metaTitle: "Free Excel Receipt Template with Balance Due",
    metaDescription:
      "Free Excel receipt template that works out tax, part payments and the balance still due. Includes a receipt log with monthly and cash totals. No macros.",
    h1: "Free Receipt Template for Excel",
    intro:
      "Type what was paid for and the price, and the sheet works out the total and marks the receipt as paid in full. Took only part of the money? Enter that amount and it shows what is still owed. A second sheet lists every receipt you give.",
    facts: "Free · No signup · No macros · Excel, Google Sheets, Numbers and LibreOffice",
    sections: [
      {
        heading: "How to use the Excel receipt template",
        blocks: [
          {
            type: "steps",
            items: [
              "Choose the type of receipt and your currency above, then download the file. Click Enable Editing if Excel shows the Protected View bar.",
              "Replace the grey text with your own details and save the file as your master copy.",
              "For each payment, right-click the Receipt tab, choose Move or Copy and tick Create a copy. Rename the new tab with the receipt number.",
              `Change the receipt number, the date in ${R.date} and the payer. Pick the payment method from the list in ${R.method}, or type your own.`,
              "Enter what was paid for, the quantity and the price. If you leave the quantity empty, it counts as 1.",
              `If you did not receive the whole amount, type what you received in ${R.received}.`,
              "Print and sign the sheet, or choose File, Save As (or Export) and PDF to send it.",
            ],
          },
        ],
      },
      {
        heading: "What each formula does",
        blocks: [
          {
            type: "p",
            text: "These are the cells that calculate in a new file. There are no hidden sheets or macros.",
          },
          {
            type: "table",
            head: ["Cell", "What it shows", "What you type"],
            rows: [
              [`D${R.firstItem} to D${R.lastItem}`, "Quantity × unit price", "Quantity in column B, price in column C"],
              [R.discount, "Discount on the subtotal", `The percentage in ${R.discountRate}`],
              [R.tax, "Tax on the subtotal after discount", `The rate in ${R.taxRate}`],
              [R.total, "Full price, with discount and tax", "Nothing"],
              [R.received, "The total, less anything paid earlier", "Nothing if paid in full. Otherwise type the amount received over the formula"],
              [R.balance, "What is still owed after this payment", `Earlier payments in ${R.paidBefore}`],
              [R.status, "“Paid in full”, “Part payment”, or “Overpaid” if the amounts add up to more than the total", "Nothing"],
            ],
          },
          {
            type: "p",
            text: `The deposit version is different in one way: ${R.received} starts empty, because a deposit is never the whole price. To make any receipt count as paid in full again, type =${R.total}-${R.paidBefore} in ${R.received}.`,
          },
        ],
      },
      {
        heading: "Example: one job paid in three parts",
        blocks: [
          {
            type: "p",
            text: `A job costs $800 and the customer pays in three parts. Give a new receipt each time, keep the full price on the lines, and put everything paid so far in ${R.paidBefore}:`,
          },
          {
            type: "table",
            head: ["Receipt", `Paid earlier (${R.paidBefore})`, `Amount received (${R.received})`, `Balance still due (${R.balance})`, "Status"],
            rows: [
              ["RCT-0021", "$0", "$200", "$600", "Part payment"],
              ["RCT-0025", "$200", "$300", "$300", "Part payment"],
              ["RCT-0030", "$500", "$300", "$0", "Paid in full"],
            ],
          },
        ],
      },
      {
        heading: "Keeping a list of receipts",
        blocks: [
          {
            type: "p",
            text: "The Receipt log sheet has one row per receipt: number, date, who paid, what for, how it was paid and the amount. The top of the sheet adds up what you received this month, the total of all receipts and how much of that was cash, which is useful when you count the cash box or prepare your accounts. Enter the amount received, not the full price, or part payments will be counted twice.",
          },
        ],
      },
      {
        heading: `Adding more than ${TEMPLATE_DOCS.receipt.excelRows} lines`,
        blocks: [
          {
            type: "p",
            text: `Right-click the number of the last line's row (row ${R.lastItem} in a new file) and choose Insert, then copy the Amount cell from the row above into the new row. The subtotal includes it, and the cells below move down by one.`,
          },
        ],
      },
      {
        heading: "Using it in Google Sheets",
        blocks: [
          {
            type: "p",
            text: "In Google Sheets, choose File, Import, Upload and pick the downloaded file. The formulas use common functions such as SUM, IF and SUMIFS, which work the same way there. To send a receipt, choose File, Download, PDF, and set Export to Current sheet so your log is not included.",
          },
        ],
      },
      {
        heading: "If you charge VAT or GST",
        blocks: [
          {
            type: "list",
            items: [
              "United Kingdom: for retail sales of £250 or less including VAT, a VAT-registered shop can give a simpler VAT invoice. It shows your name, address and VAT number, the date of supply, what was sold, the VAT rate and the total including VAT for each rate. Larger sales need a fuller VAT invoice if the customer asks for one.",
              "Australia: a receipt for a sale over $75 (excluding GST) must show your name and ABN or ACN, the date, what was supplied and the price. A GST tax invoice also counts as a receipt.",
              "Not registered? Leave the rate at 0%. Showing a tax that you are not registered to charge can cause problems for you and your customer.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can Excel write the amount in words?",
        a: "Excel has no built-in function for this. Add-ins and macros can do it, but macros cause security warnings, so this file has none. Type the words yourself or copy them from the free Number to Words tool. The line is optional.",
      },
      {
        q: "Does the receipt number go up by itself?",
        a: "No. If it did, it could also change on receipts you have already given. Type the next number on each copy and add it to the Receipt log so that none is used twice.",
      },
      {
        q: "Can I use it for rent?",
        a: "Yes. Choose Rent receipt above. The title changes and the sheet asks for the property address and the rent period. Make a copy of the tab each month and change the number, date and period.",
      },
      {
        q: "Can I print it on a small receipt printer?",
        a: "Not as it is. The sheet is laid out for A4 or US Letter paper. Narrow till rolls need a different layout, normally from point-of-sale software.",
      },
      {
        q: "How do I record a refund?",
        a: "Do not change the original receipt. Issue a credit note that refers to its number, and add the refund to the log as a separate row with a minus amount so your totals stay right.",
      },
    ],
    related: [
      { href: "/templates/receipt-template-word", name: "Receipt Template for Word", desc: "The same four types, ready to print and sign." },
      { href: "/tools/receipt-generator", name: "Receipt Generator", desc: "Fill in a form and download a PDF marked PAID." },
      { href: "/templates/invoice-template-excel", name: "Invoice Template for Excel", desc: "Ask for the payment and track who still owes you." },
      { href: "/tools/credit-note-generator", name: "Credit Note Generator", desc: "Record a refund or correct an invoice." },
    ],
  },
  {
    slug: "quotation-template-word",
    kind: "quotation",
    format: "word",
    name: "Quotation Template for Word",
    shortDesc: "Editable .docx for a quotation, quote or estimate, with a validity date, deposit and a place for the client to sign.",
    metaTitle: "Free Quotation Template for Word (.docx)",
    metaDescription:
      "Free Word quotation template in three designs. Choose Quotation, Quote or Estimate, set your currency and tax, and download an editable .docx. No signup.",
    h1: "Free Quotation Template for Word",
    intro:
      "Put your price in writing before you start the work. Pick a design, your currency and the title (Quotation, Quote or Estimate), then download a Word file with a valid-until date, room for a deposit and a place for the client to sign their acceptance.",
    facts: "Free · No signup · No watermark · Word, Google Docs, Pages and LibreOffice",
    sections: [
      {
        heading: "How to use the Word quotation template",
        blocks: [
          {
            type: "steps",
            items: [
              "Choose the title, currency and paper size above, then download the file. If Word shows a yellow Protected View bar, click Enable Editing.",
              "Replace the text in [brackets] with your business name and contact details. Save this version as your master copy.",
              "For each quote, open the master and use Save As with the quote number and client in the file name, such as QUO-0014 Lopez.docx.",
              "Describe the work line by line, with a quantity and price. Work out the amounts and the total yourself, because Word does not add them up.",
              "Set the valid-until date, and the deposit if you ask for one. Change the terms at the bottom so they match how you work.",
              "Choose File, Save As (or Export) and PDF, and send the PDF. Keep the Word file to turn into an invoice later.",
            ],
          },
        ],
      },
      {
        heading: "Quotation, quote or estimate?",
        blocks: [
          {
            type: "p",
            text: "Quotation and Quote mean the same thing and print the same wording; use the word your clients use. Estimate is different, so the template changes its terms and calls the total an estimated total.",
          },
          {
            type: "table",
            head: ["Title", "What it tells the client", "Use it when"],
            rows: [
              ["Quotation or Quote", "This is the price for the work described, as long as it is accepted before the valid-until date", "You know the scope well enough to commit to a price"],
              ["Estimate", "This is your best guess, and the final bill may be higher or lower", "You cannot see the whole job yet, such as a repair you have not opened up"],
            ],
          },
          {
            type: "p",
            text: "Consumer advice services draw the same line. Citizens Advice in the UK describes a quote as a promise to do the work at an agreed price and an estimate as the trader's best guess. New Zealand's Consumer Protection says a final bill should generally stay within 10 to 15% of an estimate. That is why the estimate version promises to ask the client before going more than 10% over. Change the figure if your work needs a different margin.",
          },
        ],
      },
      {
        heading: "What to write so the quote does not cause arguments later",
        blocks: [
          {
            type: "list",
            items: [
              "What is included, and what is not. “Paint walls and ceiling, two coats” is clearer than “Decorating”. If the client supplies anything, such as materials or access, say so.",
              "How long the price stands. Thirty days is common. Use a shorter period if your material prices move quickly.",
              "What happens with extra work. The default terms say that anything outside the scope will be quoted separately before it is done.",
              "Deposit and payment stages, such as 25% on acceptance and the balance on completion. The deposit is part of the total, not added to it.",
              "Whether the prices include tax. If you are registered for VAT, GST or sales tax, choose a tax line above so the client sees it separately.",
              "When you can start and roughly how long it will take, if the client is comparing several quotes.",
            ],
          },
        ],
      },
      {
        heading: "Getting the client's acceptance",
        blocks: [
          {
            type: "p",
            text: "The acceptance block at the bottom has space for the client's name, signature and the date. A reply by email saying they accept also gives you a written record. In many countries an accepted quote is binding on both sides, even when it was accepted by phone, so a signed copy or an email is the best evidence of what was agreed. For large jobs, attach your full terms or a written contract as well.",
          },
          {
            type: "p",
            text: "When the work is done, make the invoice with the same lines and put the quote number in the reference, so the client can match the two. The invoice template for Word comes in the same three designs.",
          },
        ],
      },
      {
        heading: "Word, Excel or an online generator?",
        blocks: [
          {
            type: "table",
            head: ["", "Word", "Excel", "Online generator"],
            rows: [
              ["Adds up totals and deposit", "No, you type them", "Yes", "Yes, without a deposit line"],
              ["Long descriptions of the work", "Easiest", "Possible, in one cell per line", "Possible"],
              ["Keeps a list of quotes sent", "No", "Yes, with follow-up reminders", "No"],
              ["Turning it into an invoice", "Copy the lines by hand", "Copy the lines into the Excel invoice", "One button, while the page is open"],
              ["Best for", "Detailed or one-off quotes", "Many quotes, or prices with quantities", "Getting one out quickly"],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is this quotation template free?",
        a: "Yes, for personal and business use. There is no signup and no watermark, and you can download as many versions as you like.",
      },
      {
        q: "Is a quotation legally binding?",
        a: "Once the client accepts it, a quote usually becomes part of the agreement between you, so both sides are held to the price and the work described. A price that was clearly a mistake, or a quote accepted after its valid-until date, may be treated differently. The rules depend on your country and on whether the client is a consumer or a business. This is general information, not legal advice.",
      },
      {
        q: "How long should a quote be valid?",
        a: "Most businesses use 14 to 30 days. The template starts at 30 days after the date of the quote. After that date you can confirm the same price or send a new quote.",
      },
      {
        q: "Can I charge for writing a quote?",
        a: "You can, but tell the client before you start, and say whether the fee comes off the final bill if they go ahead. Small jobs are usually quoted free.",
      },
      {
        q: "What is the difference between a quotation and a proforma invoice?",
        a: "A quotation offers a price and waits for the client to accept. A proforma invoice is sent after the sale is agreed, often so the buyer can arrange payment or an import licence before the real invoice. Use the proforma invoice generator for that.",
      },
    ],
    related: [
      { href: "/templates/quotation-template-excel", name: "Quotation Template for Excel", desc: "Adds up the total and deposit, and keeps a log of quotes." },
      { href: "/tools/quotation-generator", name: "Quotation Generator", desc: "Fill in a form and download a finished PDF." },
      { href: "/tools/estimate-generator", name: "Estimate Generator", desc: "Labour and materials on separate lines, as a PDF." },
      { href: "/templates/invoice-template-word", name: "Invoice Template for Word", desc: "Bill the accepted quote in the same design." },
    ],
  },
  {
    slug: "quotation-template-excel",
    kind: "quotation",
    format: "excel",
    name: "Quotation Template for Excel",
    shortDesc: "An .xlsx that adds up the total, deposit and valid-until date, with a quote log that flags follow-ups.",
    metaTitle: "Free Excel Quotation Template with Formulas",
    metaDescription:
      "Free Excel quotation template that adds up lines, discount, tax and deposit, and works out the valid-until date. Includes a quote log. No macros, no signup.",
    h1: "Free Quotation Template for Excel",
    intro:
      "Type the work and the prices, and the sheet adds up the lines, discount, tax and total, works out the deposit and shows the date the price runs out. A second sheet lists every quote you send and tells you which ones to chase and which to invoice.",
    facts: "Free · No signup · No macros · Excel, Google Sheets, Numbers and LibreOffice",
    sections: [
      {
        heading: "How to use the Excel quotation template",
        blocks: [
          {
            type: "steps",
            items: [
              "Choose the title, currency and tax above, then download the file. Click Enable Editing if Excel shows the Protected View bar.",
              "Replace the grey text with your business details and save the file as your master copy.",
              "For each quote, right-click the sheet tab, choose Move or Copy and tick Create a copy. Rename the new tab with the quote number.",
              `Change the quote number, the date in ${Q.date} and the client. The valid-until date in ${Q.validUntil} is the date plus the number of days in ${Q.validDays}.`,
              "Enter the work on each line with a quantity and unit price. If you leave the quantity empty, it counts as 1.",
              `If you ask for a deposit, type the percentage in ${Q.depositRate}, such as 25%. The deposit and the balance on completion are worked out for you.`,
              "Choose File, Save As (or Export) and PDF, and send the PDF. The quote is set to fit one page.",
            ],
          },
        ],
      },
      {
        heading: "What each formula does",
        blocks: [
          {
            type: "p",
            text: "These are the cells that calculate in a new file. There are no hidden sheets or macros, and the addresses move down if you add rows.",
          },
          {
            type: "table",
            head: ["Cell", "What it shows", "What you type"],
            rows: [
              [Q.validUntil, "The last day the price stands", `The number of days in ${Q.validDays}`],
              [`D${Q.firstItem} to D${Q.lastItem}`, "Quantity × unit price, rounded to the cent", "Quantity in column B, price in column C"],
              [Q.discount, "Discount on the subtotal", `The percentage in ${Q.discountRate}`],
              [Q.tax, "Tax on the subtotal after discount", `The rate in ${Q.taxRate}`],
              [Q.total, "The price the client is accepting", "Nothing"],
              [Q.deposit, "Deposit due on acceptance, as part of the total", `The percentage in ${Q.depositRate}`],
              [Q.balance, "What is left to pay on completion", "Nothing"],
            ],
          },
          {
            type: "p",
            text: "The deposit is taken from the total including tax, so the deposit and the balance add up to exactly what the client accepted. When you bill it, send a deposit invoice first, then a final invoice that shows the deposit already paid.",
          },
        ],
      },
      {
        heading: "Following up with the quote log",
        blocks: [
          {
            type: "p",
            text: "The Quote log sheet has one row per quote: number, date, client, valid-until date, amount, status and, once you have billed it, the invoice number. Pick Sent, Accepted or Declined in the Status column. The Follow-up column fills in by itself:",
          },
          {
            type: "table",
            head: ["Follow-up says", "When", "What to do"],
            rows: [
              ["Ends soon, follow up", "The quote is still waiting and runs out within 3 days", "Ask the client if they have questions before the price lapses"],
              ["Expired", "The quote is still waiting and the valid-until date has passed", "Send a new quote, or confirm the old price in writing"],
              ["Make the invoice", "The quote was accepted and has no invoice number yet", "Bill the deposit or the work, then type the invoice number"],
            ],
          },
          {
            type: "p",
            text: "At the top, the log adds up the quotes still waiting for an answer and the accepted work you have not invoiced yet. Won shows the share of answered quotes that were accepted, which helps you see if your prices are too high or too low.",
          },
        ],
      },
      {
        heading: `Adding more than ${TEMPLATE_DOCS.quotation.excelRows} lines`,
        blocks: [
          {
            type: "p",
            text: `Right-click the number of the last line's row (row ${Q.lastItem} in a new file) and choose Insert, then copy the Amount cell from the row above into the new row. The subtotal includes it, and the cells below move down by one. Lines start on row ${Q.firstItem}, as in the Excel invoice template, so you can copy them straight across when the quote is accepted.`,
          },
        ],
      },
      {
        heading: "Using it in Google Sheets",
        blocks: [
          {
            type: "p",
            text: "In Google Sheets, choose File, Import, Upload and pick the downloaded file. The formulas use common functions such as SUM, ROUND, SUMIFS, COUNTIF and TODAY, which work the same way there. To send a quote, choose File, Download, PDF, and set Export to Current sheet so your log is not included.",
          },
        ],
      },
      {
        heading: "Check before you send",
        blocks: [
          {
            type: "list",
            items: [
              "Prices for consumers: show the total the client will actually pay, including any tax, so there is no surprise on the invoice.",
              "Not registered for VAT, GST or sales tax? Leave the rate at 0%. Adding a tax you are not registered to charge causes problems for you and your client.",
              "Quoting by the hour? A quote with hours and no limit works more like an estimate. Choose Estimate as the title, or add a line that caps the total.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Does the quote number go up by itself?",
        a: "No. A number that changed by itself could also change on quotes you have already sent. Type the number on each copy and note it in the Quote log so you never use it twice.",
      },
      {
        q: "Is the deposit added to the total?",
        a: "No. The deposit is part of the total, paid when the client accepts. The balance on completion is the total less the deposit, so the two always add up to the accepted price.",
      },
      {
        q: "How do I turn an accepted quote into an invoice?",
        a: `Download the Excel invoice template in the same design and copy the lines from rows ${Q.firstItem} to ${Q.lastItem} into the same rows of the invoice. Put the quote number in the PO / reference cell. If you took a deposit, type it in the invoice's Amount paid cell, and the balance due is worked out for you.`,
      },
      {
        q: "What does Won mean on the quote log?",
        a: "It is the number of accepted quotes divided by the number of quotes that got an answer, accepted or declined. Quotes still waiting are left out until the client answers.",
      },
      {
        q: "Can I use it as an estimate instead?",
        a: "Yes. Choose Estimate above. The title, the total label and the terms change to say that the final price may differ, and that you will ask the client before going more than 10% over.",
      },
    ],
    related: [
      { href: "/templates/quotation-template-word", name: "Quotation Template for Word", desc: "The same designs as an editable .docx." },
      { href: "/tools/quotation-generator", name: "Quotation Generator", desc: "Fill in a form and download a finished PDF." },
      { href: "/templates/invoice-template-excel", name: "Invoice Template for Excel", desc: "Bill the accepted quote with the same rows." },
      { href: "/tools/estimate-generator", name: "Estimate Generator", desc: "Labour and materials on separate lines, as a PDF." },
    ],
  },
];

export function getTemplatePage(slug: string): TemplatePage | undefined {
  return TEMPLATE_PAGES.find((p) => p.slug === slug);
}
