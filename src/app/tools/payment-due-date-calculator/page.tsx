import type { Metadata } from "next";
import PaymentDueDateCalculatorTool from "@/components/payment-due-date-calculator-tool";
import SimpleToolPage from "@/components/simple-tool-page";
import { withBrand } from "@/lib/seo";

const title = "Invoice Due Date Calculator – Net 30, Net 60, 2/10";
const description =
  "Find the exact due date for Net 7, 15, 30, 45, 60, 90 and EOM payment terms, and see what a 2/10 net 30 early-payment discount really costs. Free.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/payment-due-date-calculator" },
  openGraph: { images: ["/opengraph-image"], title: withBrand(title), description, url: "/tools/payment-due-date-calculator" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return (
    <SimpleToolPage
      slug="payment-due-date-calculator"
      name="Payment Due Date Calculator"
      description={description}
      h1="Invoice Payment Due Date Calculator"
      intro="Pick the invoice date and your payment terms to get the exact due date, how many days are left, and the deadline and value of any early-payment discount."
      sections={[
        {
          title: "What payment terms mean",
          list: [
            "Due on receipt — payment is expected as soon as the client gets the invoice.",
            "Net 30 — the full amount is due 30 calendar days after the invoice date. Net 7, 15, 45, 60 and 90 work the same way.",
            "EOM — due at the end of the month in which the invoice is dated.",
            "2/10 net 30 — the client may deduct 2% if they pay within 10 days; otherwise the full amount is due in 30 days.",
          ],
        },
        {
          title: "Which terms get you paid fastest?",
          body:
            "Shorter terms (Net 7 or Net 14) and a clear due date on the invoice get small businesses paid faster than “due on receipt”, which clients often treat as “whenever”. Large companies frequently insist on Net 30 to Net 60 — agree it before you start and put the exact date on the invoice.",
        },
        {
          title: "The real cost of an early-payment discount",
          body:
            "Offering 2/10 net 30 means giving up 2% to be paid 20 days earlier. As an annual rate that is 2 ÷ 98 × 365 ÷ 20 ≈ 37%. It is expensive money for you but an excellent return for the client, which is why discounts speed up payment.",
        },
      ]}
      faqs={[
        {
          q: "Does Net 30 count weekends and holidays?",
          a: "Yes. Net terms count calendar days, not business days. If the due date falls on a weekend, many clients pay the next business day — state your preference in the invoice terms if it matters.",
        },
        {
          q: "When does Net 30 start — invoice date or delivery date?",
          a: "Usually the invoice date. Some contracts start the clock when the client receives the invoice or the goods; if so, write that in your terms.",
        },
        {
          q: "What does “Net 30 EOM” mean?",
          a: "It usually means payment is due 30 days after the end of the month in which the invoice was issued — so an invoice dated 5 March is due around 30 April. Confirm the meaning with your client, because usage varies.",
        },
      ]}
      related={["invoice-generator", "late-payment-fee-calculator", "quotation-generator", "freelance-rate-calculator"]}
    >
      <PaymentDueDateCalculatorTool />
    </SimpleToolPage>
  );
}
