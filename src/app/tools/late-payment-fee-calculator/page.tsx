import type { Metadata } from "next";
import LatePaymentFeeCalculatorTool from "@/components/late-payment-fee-calculator-tool";
import SimpleToolPage from "@/components/simple-tool-page";
import { withBrand } from "@/lib/seo";

const title = "Late Payment Interest & Fee Calculator for Invoices";
const description =
  "Calculate interest and fees on an overdue invoice from the amount, due date and your rate. Then add the charges to a new invoice in one click. Free.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/late-payment-fee-calculator" },
  openGraph: { images: ["/opengraph-image"], title: withBrand(title), description, url: "/tools/late-payment-fee-calculator" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return (
    <SimpleToolPage
      slug="late-payment-fee-calculator"
      name="Late Payment Fee Calculator"
      description={description}
      h1="Late Payment Interest & Fee Calculator"
      intro="A client paid late — or still hasn't paid. Enter the invoice amount, the due date and the interest rate in your terms to see exactly what is now owed, then turn the charges into an invoice."
      sections={[
        {
          title: "How late payment interest is calculated",
          body:
            "Most invoices use simple interest: unpaid amount × annual interest rate × days late ÷ 365. A rate quoted per month, such as 1.5% a month, is 18% a year. For a 2,500 invoice paid 45 days late at 1.5% a month: 2,500 × 18% × 45 ÷ 365 ≈ 55.48 in interest.",
        },
        {
          title: "Rules in some countries",
          list: [
            "UK (business-to-business): the Late Payment of Commercial Debts (Interest) Act allows statutory interest of 8% a year above the Bank of England base rate, plus fixed compensation of £40, £70 or £100 depending on the size of the debt.",
            "EU (business-to-business): the Late Payment Directive sets interest of at least 8 percentage points above the European Central Bank reference rate and a minimum of €40 compensation for recovery costs.",
            "US: there is no single federal rule. Late fees must be agreed in your contract or invoice terms, and state usury laws cap how much interest you can charge.",
            "Everywhere: you can usually only charge interest you agreed in advance or that the law gives you. This is general information, not legal advice.",
          ],
        },
        {
          title: "Getting paid without damaging the relationship",
          list: [
            "Put your late-payment terms on every invoice, not only in the contract — clients actually read invoices.",
            "Send a friendly reminder a few days before the due date and on the day it's due.",
            "Offer a small early-payment discount instead (for example 2/10 net 30). It often works better than penalties.",
          ],
        },
      ]}
      faqs={[
        {
          q: "What is a reasonable late fee on an invoice?",
          a: "Common terms are 1–1.5% per month on the overdue balance, or a flat fee such as 25–50. Whatever you choose, write it on the invoice and in your contract before the work starts.",
        },
        {
          q: "Can I charge interest if it wasn't in my terms?",
          a: "It depends on where you and your client are. Some countries give businesses a statutory right to interest (the UK and EU, for business-to-business debts). Elsewhere you generally need the client's agreement in advance.",
        },
        {
          q: "Should I add the interest to the old invoice?",
          a: "No — leave the original invoice unchanged and issue a new invoice for the interest and fees, referencing the original invoice number. The button above does that for you.",
        },
      ]}
      related={["invoice-generator", "payment-due-date-calculator", "credit-note-generator", "receipt-generator"]}
    >
      <LatePaymentFeeCalculatorTool />
    </SimpleToolPage>
  );
}
