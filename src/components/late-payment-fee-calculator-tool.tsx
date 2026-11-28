"use client";

import { useMemo, useState } from "react";
import { Field, NumberInput, Panel, Result, inputCls, inputStyle } from "@/components/calc-ui";
import { CURRENCIES, addDaysISO, formatMoney, todayISO } from "@/lib/business-docs";

const TRANSFER_KEY = "toolmint.doc-transfer.v1";

function daysBetween(fromISO: string, toISO: string) {
  const a = new Date(`${fromISO}T00:00:00`).getTime();
  const b = new Date(`${toISO}T00:00:00`).getTime();
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86_400_000);
}

export default function LatePaymentFeeCalculatorTool() {
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState(2500);
  const [dueDate, setDueDate] = useState(() => addDaysISO(todayISO(), -45));
  const [payDate, setPayDate] = useState(() => todayISO());
  const [rate, setRate] = useState(1.5);
  const [period, setPeriod] = useState<"month" | "year">("month");
  const [flatFee, setFlatFee] = useState(25);

  const r = useMemo(() => {
    const daysLate = Math.max(0, daysBetween(dueDate, payDate));
    const annualRate = period === "month" ? (rate || 0) * 12 : rate || 0;
    const interest = Math.round((amount || 0) * (annualRate / 100) * (daysLate / 365) * 100) / 100;
    const fee = daysLate > 0 ? flatFee || 0 : 0;
    return { daysLate, annualRate, interest, fee, total: (amount || 0) + interest + fee };
  }, [amount, dueDate, payDate, rate, period, flatFee]);

  const m = (n: number) => formatMoney(n, currency);

  const addToInvoice = () => {
    const items = [];
    if (r.interest > 0)
      items.push({
        description: `Late payment interest – ${r.daysLate} days at ${r.annualRate.toFixed(2).replace(/\.00$/, "")}% per year`,
        quantity: 1,
        rate: r.interest,
      });
    if (r.fee > 0) items.push({ description: "Late payment fee", quantity: 1, rate: r.fee });
    if (!items.length) return;
    try {
      window.sessionStorage.setItem(TRANSFER_KEY, JSON.stringify({ items, currency }));
    } catch {
      /* ignore */
    }
    window.location.href = "/tools/invoice-generator";
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Currency">
            <select className={inputCls} style={inputStyle} value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Unpaid invoice amount">
            <NumberInput value={amount} onChange={setAmount} />
          </Field>
          <Field label="Invoice due date">
            <input type="date" className={inputCls} style={inputStyle} value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </Field>
          <Field label="Date paid (or today)">
            <input type="date" className={inputCls} style={inputStyle} value={payDate} onChange={(e) => setPayDate(e.target.value)} />
          </Field>
          <Field label="Interest rate (%)" hint="Use the rate in your contract or invoice terms">
            <NumberInput value={rate} onChange={setRate} />
          </Field>
          <Field label="Rate is per">
            <select className={inputCls} style={inputStyle} value={period} onChange={(e) => setPeriod(e.target.value as "month" | "year")}>
              <option value="month">Month</option>
              <option value="year">Year</option>
            </select>
          </Field>
          <Field label="Flat late fee (optional)">
            <NumberInput value={flatFee} onChange={setFlatFee} />
          </Field>
        </div>
      </Panel>

      <div className="space-y-3">
        <Result big label="Total now owed" value={m(r.total)} />
        <div className="grid gap-3 sm:grid-cols-3">
          <Result label="Days late" value={String(r.daysLate)} />
          <Result label="Interest" value={m(r.interest)} />
          <Result label="Flat fee" value={m(r.fee)} />
        </div>
        <p className="text-xs leading-6" style={{ color: "var(--muted)" }}>
          Simple interest: amount × annual rate × days late ÷ 365. A monthly rate is converted to annual (× 12).
        </p>
        <button
          type="button"
          onClick={addToInvoice}
          disabled={r.daysLate === 0}
          className="rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
          style={{ background: "var(--accent)" }}
        >
          Add these charges to an invoice →
        </button>
      </div>
    </div>
  );
}
