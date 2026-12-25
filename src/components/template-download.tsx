"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { analytics } from "@/lib/analytics";
import { CURRENCIES, type Party, todayISO } from "@/lib/business-docs";
import {
  ACCENTS,
  type BusinessDetails,
  EXCEL_CELLS,
  type Line,
  type PaperSize,
  QUOTE_CELLS,
  RECEIPT_CELLS,
  STYLE_FONTS,
  TEMPLATE_DOCS,
  type TemplateDocKind,
  type TemplateFormat,
  type TemplateOptions,
  type TemplateStyle,
  buildTemplateFile,
  buildTemplateModel,
  paperForCurrency,
  rateText,
  templateFileName,
  templateMoney,
  tint,
  wordDetails,
  wordRowCount,
  wordTotals,
} from "@/lib/template-files";

/** Written by the English document generators. Read here, never changed. */
const PROFILE_KEY = "toolmint.business-profile.v1";

const EMPTY: BusinessDetails = { name: "", address: "", email: "", phone: "", taxId: "" };

const STYLES: { id: TemplateStyle; name: string }[] = [
  { id: "modern", name: "Modern" },
  { id: "classic", name: "Classic" },
  { id: "minimal", name: "Minimal" },
];

const TAXES = ["Sales tax", "VAT", "GST", "Tax"];

const inputCls = "w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:border-[var(--accent)]";
const inputStyle = { background: "var(--surface)", borderColor: "var(--border-strong)", color: "var(--foreground)" };
const labelCls = "mb-1 block text-xs font-medium";
const mutedText = { color: "var(--muted)" };

function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; name: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <div className={labelCls} style={mutedText}>
        {label}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.id)}
              className="rounded-lg border px-3 py-2 text-sm font-medium"
              style={{
                borderColor: active ? "var(--accent)" : "var(--border-strong)",
                background: active ? "rgba(108,99,255,0.15)" : "transparent",
                color: active ? "var(--foreground)" : "var(--muted)",
              }}
            >
              {o.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Paper preview, drawn from the same model as the files. Always light. */
function Preview({ format, options }: { format: TemplateFormat; options: TemplateOptions }) {
  const m = buildTemplateModel(options);
  const excel = format === "excel";
  const { accent, style, currency } = options;
  const modern = style === "modern";
  const classic = style === "classic";
  const money = (n: number) => templateMoney(n, currency);
  const ink = "#1f2937";
  const grey = "#6b7280";
  const tone = (l: Line) => ({ color: l.ph ? grey : ink });
  const rec = m.receipt;
  const quo = m.quote;
  // The spreadsheet leaves optional cells empty and calculates some of the others.
  const optional = (l: Line): Line => (l.ph ? { text: "" } : l);
  const excelDetails: [string, Line][] = [
    [m.doc.numberLabel, { text: m.number }],
    [m.doc.dateLabel, m.date.ph ? { text: "Today's date", ph: true } : m.date],
    ...((rec
      ? [
          ["Paid by", rec.method.ph ? { text: "Choose from a list", ph: true } : rec.method],
          [rec.referenceLabel, optional(m.reference)],
          ["Status", rec.received ? { text: rec.balance > 0 ? "Part payment" : "Paid in full" } : { text: "Calculated", ph: true }],
        ]
      : quo
      ? [
          ["Valid for (days)", { text: String(m.doc.termsDays) }],
          [m.doc.dueLabel, m.due.ph ? { text: "Calculated", ph: true } : m.due],
          [quo.referenceLabel, optional(m.reference)],
        ]
      : [
          ["Terms (days)", { text: String(m.doc.termsDays) }],
          [m.doc.dueLabel, m.due.ph ? { text: "Calculated", ph: true } : m.due],
          ["PO / reference", optional(m.reference)],
        ]) as [string, Line][]),
  ];
  const meta = excel ? excelDetails : wordDetails(m);
  const rows = excel ? 8 : wordRowCount(m);
  const cellBorder = classic ? { border: `1px solid ${ink}` } : { borderBottom: "1px solid #d1d5db" };
  const headStyle = modern
    ? { background: accent, color: "#fff" }
    : classic
      ? { background: "#efefef", border: `1px solid ${ink}` }
      : { borderTop: `2px solid ${ink}`, borderBottom: `2px solid ${ink}` };

  const totals: { name: string; rate?: string; value: string; strong?: boolean; ph?: boolean }[] = excel
    ? [
        { name: "Subtotal", value: money(m.subtotal) },
        { name: "Discount", rate: "0%", value: money(0) },
        { name: m.taxName || "Tax", rate: rateText(m.taxName ? m.taxRate : 0), value: money(m.tax) },
        ...(rec
          ? [
              { name: `Total (${currency})`, value: money(m.total) },
              { name: "Paid earlier", value: money(0) },
              { name: "Amount received", value: money(rec.received), strong: true },
              { name: "Balance still due", value: money(rec.balance) },
            ]
          : quo
          ? [
              { name: `${quo.totalLabel} (${currency})`, value: money(m.total), strong: true },
              { name: "Deposit", rate: rateText(quo.depositRate), value: money(quo.deposit) },
              { name: "Balance on completion", value: money(quo.balance) },
            ]
          : [
              { name: "Shipping / other", value: money(0) },
              { name: `Total (${currency})`, value: money(m.total), strong: true },
              { name: "Amount paid", value: money(0) },
              { name: "Balance due", value: money(m.total), strong: true },
            ]),
      ]
    : wordTotals(m, currency).map(([label, value, strong, ph]) => ({ name: label, value, strong, ph }));

  const [name, ...details] = m.from;
  const detailLines = (onBand: boolean) =>
    details.map((l, i) => (
      <div key={i} style={{ color: onBand ? "#fff" : grey }}>
        {l.text}
      </div>
    ));

  return (
    <div
      className="overflow-hidden rounded-xl bg-white p-4 text-[10px] leading-snug shadow-2xl sm:p-6 sm:text-[11px]"
      style={{ fontFamily: `${STYLE_FONTS[style]}, ${classic ? "Georgia, serif" : "Carlito, Helvetica, Arial, sans-serif"}`, color: ink }}
      role="img"
      aria-label={`Preview of the ${style} ${m.title.toLowerCase()} template`}
    >
      <div
        className="flex items-center justify-between gap-4"
        style={modern ? { background: accent, color: "#fff", padding: excel ? "8px 10px" : "14px 10px" } : { padding: "0 8px" }}
      >
        <div className="min-w-0">
          <div className="text-[15px] font-bold" style={{ color: modern ? "#fff" : name.ph ? grey : ink }}>
            {name.text}
          </div>
          {!excel && detailLines(modern)}
        </div>
        <div className="shrink-0 text-lg font-bold uppercase sm:text-xl" style={{ color: modern ? "#fff" : accent }}>
          {m.title}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 px-2">
        <div className="min-w-0">
          {excel && <div className="mb-3">{detailLines(false)}</div>}
          <div className="text-[9px] font-bold uppercase" style={{ color: accent }}>
            {m.doc.toLabel}
          </div>
          {m.to.map((l, i) => (
            <div key={i} className={i === 0 ? "font-bold" : undefined} style={tone(l)}>
              {l.text}
            </div>
          ))}
        </div>
        <dl className="grid grid-cols-[auto_1fr] content-start gap-x-3 gap-y-1">
          {meta.map(([k, v]) => (
            <div key={k} className="contents">
              <dt style={{ color: grey }}>{k}</dt>
              <dd className={`text-right ${v.ph ? "" : "font-bold"}`} style={tone(v)}>
                {v.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <table className="mt-4 w-full border-collapse">
        <thead>
          <tr>
            {["Description", "Qty", "Unit price", "Amount"].map((h, i) => (
              <th key={h} className={`px-2 py-1.5 font-bold ${i ? "text-right" : "text-left"}`} style={headStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }, (_, i) => {
            const it = m.items[i];
            const first = !m.items.length && i === 0;
            const hint = first && !excel;
            const text = it
              ? [it.description, String(it.quantity), money(it.rate), money(it.quantity * it.rate)]
              : hint
                ? [m.lineHint, "1", money(0), money(0)]
                : [first && rec ? m.lineHint : "\u00a0", "", "", ""];
            return (
              <tr key={i} style={{ color: first ? grey : ink }}>
                {text.map((t, c) => (
                  <td key={c} className={`px-2 py-1 ${c ? "whitespace-nowrap text-right" : ""}`} style={cellBorder}>
                    {t}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="ml-auto mt-2 w-[62%] sm:w-1/2">
        {totals.map((t) => (
          <div
            key={t.name}
            className={`grid grid-cols-[1fr_auto_auto] gap-3 px-2 py-0.5 ${t.strong ? "text-[12px] font-bold" : ""}`}
            style={t.strong ? { borderTop: `2px solid ${classic ? ink : accent}`, background: modern ? tint(accent, 0.1) : undefined } : undefined}
          >
            <span style={{ color: t.strong ? ink : grey }}>{t.name}</span>
            <span>{t.rate}</span>
            <span className="min-w-[5em] text-right" style={t.ph ? { color: grey } : undefined}>
              {t.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 px-2">
        {quo ? (
          <>
            {excel && (
              <>
                <div className="text-[9px] font-bold uppercase" style={{ color: accent }}>
                  How to accept
                </div>
                <div>Sign at the bottom and send a copy back, or reply in writing before the date above.</div>
              </>
            )}
            <div className={`${excel ? "mt-3 " : ""}text-[9px] font-bold uppercase`} style={{ color: accent }}>
              Terms
            </div>
            <div style={{ color: grey }}>{m.terms}</div>
            {!excel && (
              <>
                <div className="mt-3 text-[9px] font-bold uppercase" style={{ color: accent }}>
                  Acceptance
                </div>
                <div>{quo.accept}</div>
              </>
            )}
            <div className="mt-4 grid grid-cols-[4fr_4fr_3fr] gap-4">
              {["Accepted by (name)", "Signature", "Date"].map((n) => (
                <div key={n} className="flex h-10 flex-col justify-between pb-1" style={{ borderBottom: `1px solid ${ink}` }}>
                  <div className="text-[9px] font-bold uppercase" style={{ color: accent }}>
                    {n}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : rec ? (
          <>
            <div className="text-[9px] font-bold uppercase" style={{ color: accent }}>
              Amount received, in words
            </div>
            <div style={tone(rec.words)}>{rec.words.text}</div>
            <div className="mt-4 grid grid-cols-2 gap-6">
              {[
                { name: "Received by", line: rec.receivedBy },
                { name: "Signature", line: { text: "\u00a0" } },
              ].map((s) => (
                <div key={s.name} className="flex flex-col justify-between gap-2 pb-1" style={{ borderBottom: `1px solid ${ink}` }}>
                  <div className="text-[9px] font-bold uppercase" style={{ color: accent }}>
                    {s.name}
                  </div>
                  <div style={tone(s.line)}>{s.line.text}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="text-[9px] font-bold uppercase" style={{ color: accent }}>
              How to pay
            </div>
            {m.payment.map((l, i) => (
              <div key={i} style={tone(l)}>
                {l.text}
              </div>
            ))}
          </>
        )}
        {!quo && (
          <>
            <div className="mt-3 text-[9px] font-bold uppercase" style={{ color: accent }}>
              {rec ? "Note" : "Terms"}
            </div>
            <div style={{ color: grey }}>{m.terms}</div>
          </>
        )}
      </div>
    </div>
  );
}

export default function TemplateDownload({ slug, kind, format }: { slug: string; kind: TemplateDocKind; format: TemplateFormat }) {
  const doc = TEMPLATE_DOCS[kind];
  const [style, setStyle] = useState<TemplateStyle>("modern");
  const [accent, setAccent] = useState(ACCENTS[0].hex);
  const [title, setTitle] = useState(doc.titles[0]);
  const [currency, setCurrency] = useState("USD");
  const [paper, setPaper] = useState<PaperSize>("letter");
  const [taxName, setTaxName] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [content, setContent] = useState<"blank" | "example">("blank");
  const [business, setBusiness] = useState<BusinessDetails>(EMPTY);
  const [fromProfile, setFromProfile] = useState(false);
  const [today, setToday] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    setToday(todayISO());
    analytics.toolView({ tool_slug: slug, category: "business-documents" });
    try {
      const raw = window.localStorage.getItem(PROFILE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw) as { from?: Partial<Party>; currency?: string; taxLabel?: string; taxRate?: number };
      if (p.from?.name?.trim()) {
        setBusiness({
          name: p.from.name,
          address: p.from.address ?? "",
          email: p.from.email ?? "",
          phone: p.from.phone ?? "",
          taxId: p.from.taxId ?? "",
        });
        setFromProfile(true);
      }
      if (p.currency && CURRENCIES.some((c) => c.code === p.currency)) {
        setCurrency(p.currency);
        setPaper(paperForCurrency(p.currency));
      }
      if (p.taxRate && p.taxRate > 0) {
        setTaxName(p.taxLabel?.trim() || "Tax");
        setTaxRate(String(p.taxRate));
      }
    } catch {
      /* no saved details — the template simply starts blank */
    }
  }, [slug]);

  const options: TemplateOptions = useMemo(
    () => ({
      kind,
      style,
      accent,
      title,
      currency,
      taxName,
      taxRate: Math.min(100, Math.max(0, parseFloat(taxRate) || 0)),
      paper,
      example: content === "example",
      business,
      // The server has no idea what day it is for the visitor; filled in on load.
      today: today || "2027-01-04",
    }),
    [accent, business, content, currency, kind, paper, style, taxName, taxRate, title, today],
  );

  const app = format === "word" ? "Word" : "Excel";
  const ext = format === "word" ? ".docx" : ".xlsx";
  const firstRow = kind === "receipt" ? RECEIPT_CELLS.firstItem : kind === "quotation" ? QUOTE_CELLS.firstItem : EXCEL_CELLS.firstItem;
  const taxOptions = taxName && !TAXES.includes(taxName) ? [taxName, ...TAXES] : TAXES;

  const download = async () => {
    setBusy(true);
    setError(false);
    const started = performance.now();
    analytics.toolStart({ tool_slug: slug, category: "business-documents" });
    try {
      const blob = await buildTemplateFile(format, { ...options, today: todayISO() });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = templateFileName(format, options);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setDone(true);
      analytics.toolDownload({
        tool_slug: slug,
        category: "business-documents",
        output_type: ext.slice(1),
        duration_ms: Math.round(performance.now() - started),
      });
    } catch (err) {
      setError(true);
      analytics.toolError({ tool_slug: slug, failure_type: "processing_failed" });
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  const setField = (k: keyof BusinessDetails) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFromProfile(false);
    setBusiness((b) => ({ ...b, [k]: e.target.value }));
  };
  const field = (k: Exclude<keyof BusinessDetails, "address">, name: string, type = "text") => (
    <label className="block">
      <span className={labelCls} style={mutedText}>
        {name}
      </span>
      <input className={inputCls} style={inputStyle} type={type} value={business[k]} onChange={setField(k)} />
    </label>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="space-y-5">
        <Choice label="Design" options={STYLES} value={style} onChange={setStyle} />

        <div role="group" aria-label="Colour">
          <div className={labelCls} style={mutedText}>
            Colour
          </div>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((a) => (
              <button
                key={a.hex}
                type="button"
                aria-label={a.name}
                title={a.name}
                aria-pressed={a.hex === accent}
                onClick={() => setAccent(a.hex)}
                className="h-9 w-9 rounded-lg border-2"
                style={{
                  background: a.hex,
                  borderColor: a.hex === accent ? "var(--foreground)" : "var(--border-strong)",
                }}
              />
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={labelCls} style={mutedText}>
              Currency
            </span>
            <select
              className={inputCls}
              style={inputStyle}
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value);
                setPaper(paperForCurrency(e.target.value));
              }}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={labelCls} style={mutedText}>
              Paper size
            </span>
            <select className={inputCls} style={inputStyle} value={paper} onChange={(e) => setPaper(e.target.value as PaperSize)}>
              <option value="letter">US Letter</option>
              <option value="a4">A4</option>
            </select>
          </label>
          <label className="block">
            <span className={labelCls} style={mutedText}>
              Tax line
            </span>
            <select className={inputCls} style={inputStyle} value={taxName} onChange={(e) => setTaxName(e.target.value)}>
              <option value="">No tax</option>
              {taxOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          {taxName && (
            <label className="block">
              <span className={labelCls} style={mutedText}>
                Tax rate %
              </span>
              <input
                className={inputCls}
                style={inputStyle}
                type="number"
                min="0"
                max="100"
                step="any"
                inputMode="decimal"
                placeholder="0"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
              />
            </label>
          )}
        </div>

        {doc.titles.length > 1 && (
          <Choice label={doc.receipts ? "Type of receipt" : "Title on the document"} options={doc.titles.map((t) => ({ id: t, name: t }))} value={title} onChange={setTitle} />
        )}
        <Choice
          label="Start with"
          options={[
            { id: "blank", name: "Blank template" },
            { id: "example", name: "Filled-in example" },
          ]}
          value={content}
          onChange={setContent}
        />

        <details className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
          <summary className="cursor-pointer text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            Add your business details (optional)
          </summary>
          <p className="mt-2 text-xs leading-5" style={mutedText}>
            {fromProfile
              ? "Filled in from the details you saved in our document generators on this device."
              : "Type them once here and the template downloads with them in place. They stay in your browser."}
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">{field("name", "Business name")}</div>
            {field("email", "Email", "email")}
            {field("phone", "Phone")}
            <label className="block sm:col-span-2">
              <span className={labelCls} style={mutedText}>
                Address
              </span>
              <textarea className={inputCls} style={inputStyle} rows={2} value={business.address} onChange={setField("address")} />
            </label>
            <div className="sm:col-span-2">{field("taxId", "Tax or registration number")}</div>
          </div>
        </details>

        <div>
          <button
            type="button"
            onClick={download}
            disabled={busy}
            className="w-full rounded-xl px-5 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            style={{ background: "var(--accent)" }}
          >
            {busy ? "Creating your file…" : `Download ${app} template (${ext})`}
          </button>
          <p className="mt-2 text-xs" style={mutedText}>
            Free, no signup. {format === "excel" ? "No macros. " : ""}The file is made in your browser, so nothing is uploaded.
          </p>
        </div>
        <div aria-live="polite">
          {error && (
            <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm" style={{ color: "var(--foreground)" }}>
              The file could not be created. Reload the page and try again, or use a current version of Chrome, Edge, Firefox or Safari.
            </p>
          )}
          {done && !error && (
            <p className="rounded-xl border px-4 py-3 text-sm leading-6" style={{ borderColor: "var(--border-strong)", color: "var(--muted)" }}>
              <strong style={{ color: "var(--foreground)" }}>Downloaded.</strong>{" "}
              {content === "example"
                ? kind === "receipt"
                  ? "Replace the example names, lines and amounts with your own before you use it."
                  : kind === "quotation"
                  ? "Replace the example names, work and prices with your own before you send it."
                  : "Replace the example names, lines and bank details with your own before you send it."
                : format === "excel"
                  ? `Type over the grey text, then add your lines from row ${firstRow}. The totals follow.`
                  : "Type over the text in [brackets]. If Word opens it in Protected View, click Enable Editing first."}{" "}
              Just need one {kind === "quotation" ? title.toLowerCase() : kind} now?{" "}
              <Link href={title === "Estimate" ? "/tools/estimate-generator" : doc.generatorHref} className="underline" style={{ color: "var(--accent-light)" }}>
                Make the PDF online
              </Link>
              .
            </p>
          )}
        </div>
      </div>

      <div className="min-w-0">
        <Preview format={format} options={options} />
        {format === "excel" && (
          <p className="mt-3 text-xs leading-5" style={mutedText}>
            The file has {doc.excelRows} lines{doc.excelRows > 8 ? " (8 shown here)" : ""} plus {kind === "invoice" ? "an" : "a"} {doc.logName} sheet and a short
            How to use sheet.
          </p>
        )}
      </div>
    </div>
  );
}
