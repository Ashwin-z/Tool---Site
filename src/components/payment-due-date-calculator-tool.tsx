"use client";

import { useMemo, useState } from "react";
import { Field, NumberInput, Panel, Result, inputCls, inputStyle } from "@/components/calc-ui";
import { CURRENCIES, addDaysISO, formatMoney, todayISO } from "@/lib/business-docs";

const TERMS: { value: string; label: string }[] = [
  { value: "0", label: "Due on receipt" },
  { value: "7", label: "Net 7" },
  { value: "10", label: "Net 10" },
  { value: "14", label: "Net 14" },
  { value: "15", label: "Net 15" },
  { value: "30", label: "Net 30" },
  { value: "45", label: "Net 45" },
  { value: "60", label: "Net 60" },
  { value: "90", label: "Net 90" },
  { value: "eom", label: "EOM (end of month)" },
  { value: "custom", label: "Custom number of days" },
];

function endOfMonthISO(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  const tz = last.getTimezoneOffset() * 60000;
  return new Date(last.getTime() - tz).toISOString().slice(0, 10);
}

function longDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function diffDays(fromISO: string, toISO: string) {
  return Math.round((new Date(`${toISO}T00:00:00`).getTime() - new Date(`${fromISO}T00:00:00`).getTime()) / 86_400_000);
}

export default function PaymentDueDateCalculatorTool() {
  const [invoiceDate, setInvoiceDate] = useState(() => todayISO());
  const [terms, setTerms] = useState("30");
  const [customDays, setCustomDays] = useState(21);
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState(1000);
  const [discountPct, setDiscountPct] = useState(2);
  const [discountDays, setDiscountDays] = useState(10);

  const r = useMemo(() => {
    const due =
      terms === "eom" ? endOfMonthISO(invoiceDate) : addDaysISO(invoiceDate, terms === "custom" ? customDays || 0 : parseInt(terms, 10));
    const today = todayISO();
    const daysLeft = diffDays(today, due);
    const netDays = diffDays(invoiceDate, due);
    const discountDeadline = addDaysISO(invoiceDate, discountDays || 0);
    const discounted = (amount || 0) * (1 - (discountPct || 0) / 100);
    const extraDays = netDays - (discountDays || 0);
    const annualCost =
      discountPct > 0 && discountPct < 100 && extraDays > 0 ? (discountPct / (100 - discountPct)) * (365 / extraDays) * 100 : null;
    return { due, daysLeft, netDays, discountDeadline, discounted, annualCost };
  }, [invoiceDate, terms, customDays, amount, discountPct, discountDays]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Invoice date">
            <input type="date" className={inputCls} style={inputStyle} value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} />
          </Field>
          <Field label="Payment terms">
            <select className={inputCls} style={inputStyle} value={terms} onChange={(e) => setTerms(e.target.value)}>
              {TERMS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </Field>
          {terms === "custom" && (
            <Field label="Days to pay">
              <NumberInput value={customDays} onChange={setCustomDays} />
            </Field>
          )}
          <Field label="Currency">
            <select className={inputCls} style={inputStyle} value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Invoice amount (optional)">
            <NumberInput value={amount} onChange={setAmount} />
          </Field>
          <Field label="Early-payment discount (%)" hint="e.g. 2 for “2/10 net 30”">
            <NumberInput value={discountPct} onChange={setDiscountPct} />
          </Field>
          <Field label="Discount if paid within (days)">
            <NumberInput value={discountDays} onChange={setDiscountDays} />
          </Field>
        </div>
      </Panel>

      <div className="space-y-3">
        <Result big label="Payment due" value={longDate(r.due)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Result
            label={r.daysLeft >= 0 ? "Days until due (from today)" : "Days overdue (from today)"}
            value={String(Math.abs(r.daysLeft))}
          />
          <Result label="Days the client gets" value={String(r.netDays)} />
          {discountPct > 0 && (
            <>
              <Result label={`Pay by ${longDate(r.discountDeadline)} for`} value={formatMoney(r.discounted, currency)} />
              <Result
                label="Discount's cost as an annual rate"
                value={r.annualCost === null ? "—" : `${r.annualCost.toFixed(1)}%`}
              />
            </>
          )}
        </div>
        <p className="text-xs leading-6" style={{ color: "var(--muted)" }}>
          Annual cost of an early-payment discount = discount ÷ (100 − discount) × 365 ÷ (days between discount deadline and due
          date). For 2/10 net 30 that is about 37%, which is why many buyers take it.
        </p>
      </div>
    </div>
  );
}
