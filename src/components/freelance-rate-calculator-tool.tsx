"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Field, NumberInput, Panel, Result, inputCls, inputStyle } from "@/components/calc-ui";
import { CURRENCIES, formatMoney } from "@/lib/business-docs";

export default function FreelanceRateCalculatorTool() {
  const [currency, setCurrency] = useState("USD");
  const [income, setIncome] = useState(60000);
  const [expenses, setExpenses] = useState(6000);
  const [taxRate, setTaxRate] = useState(25);
  const [weeksOff, setWeeksOff] = useState(6);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [billablePct, setBillablePct] = useState(60);
  const [buffer, setBuffer] = useState(10);

  const r = useMemo(() => {
    const workingWeeks = Math.max(0, 52 - (weeksOff || 0));
    const billableHours = workingWeeks * (hoursPerWeek || 0) * ((billablePct || 0) / 100);
    const taxFactor = 1 - Math.min(95, Math.max(0, taxRate || 0)) / 100;
    const revenueNeeded = ((income || 0) + (expenses || 0)) / taxFactor;
    const withBuffer = revenueNeeded * (1 + (buffer || 0) / 100);
    const hourly = billableHours > 0 ? withBuffer / billableHours : 0;
    return {
      workingWeeks,
      billableHours: Math.round(billableHours),
      revenueNeeded: withBuffer,
      hourly,
      day: hourly * 8,
      weekly: workingWeeks > 0 ? withBuffer / workingWeeks : 0,
      monthly: withBuffer / 12,
    };
  }, [income, expenses, taxRate, weeksOff, hoursPerWeek, billablePct, buffer]);

  const m = (n: number) => formatMoney(n, currency);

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
          <Field label="Take-home income you want per year" hint="After tax and business costs">
            <NumberInput value={income} onChange={setIncome} />
          </Field>
          <Field label="Business expenses per year" hint="Software, equipment, internet, fees, insurance">
            <NumberInput value={expenses} onChange={setExpenses} />
          </Field>
          <Field label="Tax rate on profit (%)" hint="Your rough effective rate">
            <NumberInput value={taxRate} onChange={setTaxRate} />
          </Field>
          <Field label="Weeks off per year" hint="Holidays, sick days, public holidays">
            <NumberInput value={weeksOff} onChange={setWeeksOff} />
          </Field>
          <Field label="Hours you work per week">
            <NumberInput value={hoursPerWeek} onChange={setHoursPerWeek} />
          </Field>
          <Field label="Billable share of your hours (%)" hint="Most freelancers bill 50–70%; the rest is admin and sales">
            <NumberInput value={billablePct} onChange={setBillablePct} />
          </Field>
          <Field label="Safety buffer (%)" hint="For quiet months and late payers">
            <NumberInput value={buffer} onChange={setBuffer} />
          </Field>
        </div>
      </Panel>

      <div className="space-y-3">
        <Result big label="Minimum hourly rate" value={m(r.hourly)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Result label="Day rate (8 billable hours)" value={m(r.day)} />
          <Result label="Revenue needed per year" value={m(r.revenueNeeded)} />
          <Result label="Revenue needed per month" value={m(r.monthly)} />
          <Result label="Billable hours per year" value={r.billableHours.toLocaleString("en-US")} />
        </div>
        <p className="text-xs leading-6" style={{ color: "var(--muted)" }}>
          Formula: (take-home + expenses) ÷ (1 − tax rate) × (1 + buffer) ÷ billable hours, where billable hours = (52 − weeks off) ×
          hours per week × billable %.
        </p>
        <Link
          href="/tools/invoice-generator"
          className="inline-block rounded-xl px-5 py-3 text-sm font-semibold text-white"
          style={{ background: "var(--accent)" }}
        >
          Bill at this rate — create an invoice →
        </Link>
      </div>
    </div>
  );
}
