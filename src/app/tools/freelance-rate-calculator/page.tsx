import type { Metadata } from "next";
import FreelanceRateCalculatorTool from "@/components/freelance-rate-calculator-tool";
import SimpleToolPage from "@/components/simple-tool-page";
import { withBrand } from "@/lib/seo";

const title = "Freelance Hourly Rate Calculator – What Should I Charge?";
const description =
  "Work out the minimum hourly and day rate you need as a freelancer from your target income, expenses, tax, time off and billable hours. Free, any currency.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/freelance-rate-calculator" },
  openGraph: { images: ["/opengraph-image"], title: withBrand(title), description, url: "/tools/freelance-rate-calculator" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return (
    <SimpleToolPage
      slug="freelance-rate-calculator"
      name="Freelance Rate Calculator"
      description={description}
      h1="Freelance Hourly Rate Calculator"
      intro="Most new freelancers divide their old salary by 2,080 hours and end up underpaid. This calculator starts from what you want to take home, then adds expenses, tax, time off and the hours you can't bill, so you see the real minimum rate."
      sections={[
        {
          title: "Why your freelance rate must be higher than your old hourly wage",
          list: [
            "You can't bill every hour. Finding clients, quoting, invoicing and admin usually take 30–50% of a freelancer's working time.",
            "Nobody pays you for holidays, sick days or public holidays — those weeks have to be funded by the weeks you work.",
            "You pay your own costs: software, hardware, internet, payment-platform fees and insurance.",
            "Tax comes out of your revenue, not from a payslip, so your rate has to cover it.",
          ],
        },
        {
          title: "Worked example",
          body:
            "A designer wants 60,000 take-home a year, spends 6,000 on business costs, pays about 25% tax, takes 6 weeks off, works 40 hours a week and bills 60% of them. Revenue needed: (60,000 + 6,000) ÷ 0.75 = 88,000, plus a 10% buffer = 96,800. Billable hours: 46 weeks × 40 × 0.6 = 1,104. Minimum rate: 96,800 ÷ 1,104 ≈ 88 per hour, or about 700 per 8-hour day.",
        },
        {
          title: "Hourly, day rate or fixed price?",
          body:
            "Use this hourly figure as your floor, not your price. For well-defined work, quote a fixed project price built from your estimated hours × this rate, then add a margin for risk. Day rates suit workshops and on-site work. Once you know your number, send a quote with the Quotation Generator and bill with the Invoice Generator.",
        },
      ]}
      faqs={[
        {
          q: "How many billable hours does a freelancer have in a year?",
          a: "Typically 1,000 to 1,400. A 40-hour week over 46 working weeks is 1,840 hours, and at a realistic 55–75% billable share that becomes roughly 1,000–1,380 billable hours.",
        },
        {
          q: "Should I charge international clients more?",
          a: "Price for the value and the market you're selling into, not for your local cost of living. Clients in the US, UK, EU and Gulf usually compare you with local freelancers, so a rate that is low by their standards can be very good by yours.",
        },
        {
          q: "What is a good safety buffer?",
          a: "10–20% is common. It covers quiet months, late payers and the time between finishing work and getting paid.",
        },
        {
          q: "Does this include payment platform fees?",
          a: "Add them to your yearly expenses. For example, if a platform keeps 20% of what clients pay, your rate on that platform needs to be 25% higher to net the same amount.",
        },
      ]}
      related={["invoice-generator", "quotation-generator", "profit-margin-calculator", "work-hours-calculator"]}
    >
      <FreelanceRateCalculatorTool />
    </SimpleToolPage>
  );
}
