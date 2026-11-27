"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { analytics } from "@/lib/analytics";
import {
  CURRENCIES,
  type DocConfig,
  type DocDraft,
  type LineItem,
  type Party,
  addDaysISO,
  blankDraft,
  computeTotals,
  formatDate,
  formatMoney,
  getDocConfig,
} from "@/lib/business-docs";

const PROFILE_KEY = "toolmint.business-profile.v1";
const TRANSFER_KEY = "toolmint.doc-transfer.v1";

type SavedProfile = {
  from: Party;
  currency: string;
  taxLabel: string;
  taxRate: number;
  logo: string | null;
  accent: string;
  showCredit: boolean;
  nextNumbers: Record<string, number>;
};

type Props = {
  slug: string;
  /** Pre-filled values, e.g. from a profession template. */
  initial?: Partial<DocDraft>;
};

function readProfile(): SavedProfile | null {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as SavedProfile) : null;
  } catch {
    return null;
  }
}

function writeProfile(p: SavedProfile) {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  } catch {
    /* storage full or blocked — remembering details is a convenience only */
  }
}

function formatNumber(prefix: string, n: number) {
  return `${prefix}${String(n).padStart(4, "0")}`;
}

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return [79, 70, 229];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const inputCls =
  "w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:border-[var(--accent)]";
const inputStyle = { background: "var(--surface)", borderColor: "var(--border-strong)", color: "var(--foreground)" };
const labelCls = "mb-1 block text-xs font-medium";
const labelStyle = { color: "var(--muted)" };

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className={labelCls} style={labelStyle}>
        {label}
      </span>
      {children}
    </label>
  );
}

function PartyFields({
  title,
  party,
  onChange,
  taxIdLabel,
}: {
  title: string;
  party: Party;
  onChange: (p: Party) => void;
  taxIdLabel: string;
}) {
  const set = (k: keyof Party) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    onChange({ ...party, [k]: e.target.value });
  return (
    <fieldset className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
      <legend className="px-1 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
        {title}
      </legend>
      <div className="grid gap-3">
        <Field label="Name / business name">
          <input className={inputCls} style={inputStyle} value={party.name} onChange={set("name")} />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Email">
            <input className={inputCls} style={inputStyle} type="email" value={party.email} onChange={set("email")} />
          </Field>
          <Field label="Phone">
            <input className={inputCls} style={inputStyle} value={party.phone} onChange={set("phone")} />
          </Field>
        </div>
        <Field label="Address">
          <textarea className={inputCls} style={inputStyle} rows={2} value={party.address} onChange={set("address")} />
        </Field>
        <Field label={taxIdLabel}>
          <input className={inputCls} style={inputStyle} value={party.taxId} onChange={set("taxId")} />
        </Field>
      </div>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* PDF rendering                                                        */
/* ------------------------------------------------------------------ */

async function renderPdf(cfg: DocConfig, d: DocDraft, showCredit: boolean): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const t = computeTotals(d);
  const money = (n: number) => formatMoney(n, d.currency, true);
  const [ar, ag, ab] = hexToRgb(d.accent);
  const W = 210;
  const M = 16;
  const right = W - M;
  let y = M;

  // Logo
  if (d.logo) {
    try {
      const fmt = d.logo.startsWith("data:image/png") ? "PNG" : "JPEG";
      const props = doc.getImageProperties(d.logo);
      const maxW = 42;
      const maxH = 22;
      const scale = Math.min(maxW / props.width, maxH / props.height);
      doc.addImage(d.logo, fmt, M, y, props.width * scale, props.height * scale);
    } catch {
      /* unreadable image — skip it rather than fail the whole PDF */
    }
  }

  // Title + meta (right column)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(ar, ag, ab);
  doc.text(cfg.docTitle, right, y + 7, { align: "right" });
  doc.setFontSize(9);
  doc.setTextColor(60, 60, 70);
  let my = y + 14;
  const meta: [string, string][] = [[cfg.numberLabel, d.number]];
  meta.push([cfg.dateLabel, formatDate(d.date)]);
  if (cfg.dueLabel && d.dueDate) meta.push([cfg.dueLabel, formatDate(d.dueDate)]);
  if (d.reference) meta.push([cfg.kind === "credit-note" ? "Original invoice" : "Reference", d.reference]);
  for (const [k, v] of meta) {
    doc.setFont("helvetica", "normal");
    doc.text(`${k}:`, right - 38, my, { align: "right" });
    doc.setFont("helvetica", "bold");
    doc.text(v || "-", right, my, { align: "right" });
    my += 5;
  }

  if (cfg.paidStamp && t.balance <= 0.004 && t.total > 0) {
    doc.setTextColor(22, 163, 74);
    doc.setDrawColor(22, 163, 74);
    doc.setLineWidth(0.8);
    doc.roundedRect(right - 30, my + 1, 30, 11, 2, 2);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("PAID", right - 15, my + 9, { align: "center" });
    my += 14;
  }

  y = Math.max(y + 30, my + 4);

  // Parties
  const partyBlock = (label: string, p: Party, x: number, width: number) => {
    let py = y;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(ar, ag, ab);
    doc.text(label.toUpperCase(), x, py);
    py += 5;
    doc.setTextColor(25, 25, 35);
    doc.setFontSize(10.5);
    if (p.name) {
      doc.text(doc.splitTextToSize(p.name, width), x, py);
      py += 5 * doc.splitTextToSize(p.name, width).length;
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(70, 70, 85);
    const lines = [
      ...(p.address ? p.address.split("\n") : []),
      p.email,
      p.phone,
      p.taxId ? `${cfg.taxIdProminent ? "Tax reg. no." : "Tax ID"}: ${p.taxId}` : "",
    ].filter(Boolean);
    for (const line of lines) {
      const wrapped = doc.splitTextToSize(line, width);
      doc.text(wrapped, x, py);
      py += 4.4 * wrapped.length;
    }
    return py;
  };
  const yA = partyBlock(cfg.fromLabel, d.from, M, 82);
  const yB = partyBlock(cfg.toLabel, d.to, 112, 82);
  y = Math.max(yA, yB) + 8;

  // Table
  const cols = cfg.showPrices
    ? { desc: M + 3, qty: 128, rate: 158, amt: right - 3, descW: 100 }
    : { desc: M + 3, qty: right - 3, rate: 0, amt: 0, descW: 140 };
  const header = () => {
    doc.setFillColor(ar, ag, ab);
    doc.rect(M, y, W - 2 * M, 8, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("Description", cols.desc, y + 5.4);
    doc.text("Qty", cols.qty, y + 5.4, { align: "right" });
    if (cfg.showPrices) {
      doc.text("Rate", cols.rate, y + 5.4, { align: "right" });
      doc.text("Amount", cols.amt, y + 5.4, { align: "right" });
    }
    y += 8;
  };
  header();
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  d.items.forEach((it, i) => {
    const lines: string[] = doc.splitTextToSize(it.description || "-", cols.descW);
    const h = Math.max(7, lines.length * 4.6 + 3);
    if (y + h > 270) {
      doc.addPage();
      y = M;
      header();
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
    }
    if (i % 2 === 1) {
      doc.setFillColor(246, 246, 250);
      doc.rect(M, y, W - 2 * M, h, "F");
    }
    doc.setTextColor(30, 30, 40);
    doc.text(lines, cols.desc, y + 4.8);
    doc.text(String(it.quantity ?? 0), cols.qty, y + 4.8, { align: "right" });
    if (cfg.showPrices) {
      doc.text(money(Number(it.rate) || 0), cols.rate, y + 4.8, { align: "right" });
      doc.text(money((Number(it.quantity) || 0) * (Number(it.rate) || 0)), cols.amt, y + 4.8, { align: "right" });
    }
    y += h;
  });
  doc.setDrawColor(220, 220, 228);
  doc.setLineWidth(0.3);
  doc.line(M, y, right, y);
  y += 6;

  // Totals
  if (cfg.showPrices) {
    if (y > 240) {
      doc.addPage();
      y = M;
    }
    const row = (label: string, value: string, bold = false) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(bold ? 11 : 9.5);
      doc.setTextColor(bold ? 20 : 60, bold ? 20 : 60, bold ? 30 : 70);
      doc.text(label, right - 52, y, { align: "right" });
      doc.text(value, right - 3, y, { align: "right" });
      y += bold ? 7 : 5.5;
    };
    row("Subtotal", money(t.subtotal));
    if (t.discount) row(`Discount (${d.discountRate}%)`, money(-t.discount));
    if (d.taxRate) row(`${d.taxLabel || "Tax"} (${d.taxRate}%)`, money(t.tax));
    if (t.shipping) row("Shipping", money(t.shipping));
    doc.setDrawColor(ar, ag, ab);
    doc.line(right - 80, y - 3, right, y - 3);
    y += 1;
    row("Total", money(t.total), true);
    if (t.paid) {
      row("Amount paid", money(-t.paid));
      row(cfg.paidStamp ? "Balance" : "Balance due", money(t.balance), true);
    }
    if (cfg.showPayment && d.paymentMethod) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(70, 70, 85);
      doc.text(`Payment method: ${d.paymentMethod}`, M, y - 6);
    }
    y += 4;
  }

  const block = (label: string, text: string) => {
    if (!text.trim()) return;
    const lines: string[] = doc.splitTextToSize(text, W - 2 * M);
    if (y + 8 + lines.length * 4.4 > 282) {
      doc.addPage();
      y = M;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(ar, ag, ab);
    doc.text(label.toUpperCase(), M, y);
    y += 4.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(60, 60, 70);
    doc.text(lines, M, y);
    y += lines.length * 4.4 + 5;
  };
  block("Notes", d.notes);
  block(cfg.kind === "delivery-note" ? "Acknowledgement" : "Terms", d.terms);

  if (showCredit) {
    const pages = doc.getNumberOfPages();
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(150, 150, 165);
      doc.text("Made with ToolMint.tools – free invoice & receipt generator", W / 2, 291, { align: "center" });
    }
  }

  return doc.output("blob");
}

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */

export default function BusinessDocGenerator({ slug, initial }: Props) {
  const cfg = getDocConfig(slug);
  const [draft, setDraft] = useState<DocDraft>(() => ({ ...blankDraft(cfg), ...initial }));
  const [remember, setRemember] = useState(true);
  const [showCredit, setShowCredit] = useState(true);
  const [busy, setBusy] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loaded = useRef(false);

  // Load the saved business profile and any document handed over from another generator.
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const profile = readProfile();
    let transfer: Partial<DocDraft> | null = null;
    try {
      const raw = window.sessionStorage.getItem(TRANSFER_KEY);
      if (raw) {
        transfer = JSON.parse(raw) as Partial<DocDraft>;
        window.sessionStorage.removeItem(TRANSFER_KEY);
      }
    } catch {
      transfer = null;
    }
    setDraft((prev) => {
      const next: DocDraft = { ...prev };
      const date = new Date();
      const iso = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      next.date = iso;
      next.dueDate = cfg.dueLabel ? addDaysISO(iso, cfg.dueDays) : "";
      if (profile) {
        next.from = profile.from;
        next.currency = initial?.currency ?? profile.currency;
        // Plain payment receipts (rent, cash) rarely carry tax; don't surprise
        // the user with the rate remembered from their invoices.
        const carriesTax = cfg.kind !== "receipt" && cfg.kind !== "cash-receipt";
        if (carriesTax) {
          next.taxLabel = initial?.taxLabel ?? (cfg.taxIdProminent && profile.taxLabel === "Tax" ? cfg.defaultTaxLabel : profile.taxLabel);
          next.taxRate = initial?.taxRate ?? profile.taxRate;
        }
        next.logo = profile.logo;
        next.accent = profile.accent;
        const n = profile.nextNumbers?.[cfg.kind];
        if (n) next.number = formatNumber(cfg.numberPrefix, n);
      }
      if (transfer) {
        Object.assign(next, transfer);
        next.number = profile?.nextNumbers?.[cfg.kind]
          ? formatNumber(cfg.numberPrefix, profile.nextNumbers[cfg.kind])
          : `${cfg.numberPrefix}0001`;
        next.notes = cfg.defaultNotes;
        next.terms = cfg.defaultTerms;
      }
      return next;
    });
    if (profile) setShowCredit(profile.showCredit ?? true);
    analytics.toolView({ tool_slug: cfg.slug, category: "business-documents" });
  }, [cfg, initial]);

  const totals = useMemo(() => computeTotals(draft), [draft]);
  const set = useCallback(<K extends keyof DocDraft>(k: K, v: DocDraft[K]) => setDraft((d) => ({ ...d, [k]: v })), []);

  const setItem = (i: number, patch: Partial<LineItem>) =>
    setDraft((d) => ({ ...d, items: d.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) }));
  const addItem = () => setDraft((d) => ({ ...d, items: [...d.items, { description: "", quantity: 1, rate: 0 }] }));
  const removeItem = (i: number) =>
    setDraft((d) => ({ ...d, items: d.items.length > 1 ? d.items.filter((_, j) => j !== i) : d.items }));

  const onLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpe?g)$/.test(file.type)) {
      setError("Please choose a PNG or JPG logo.");
      return;
    }
    if (file.size > 1_500_000) {
      setError("Logo is over 1.5 MB — please use a smaller image.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("logo", String(reader.result));
    reader.readAsDataURL(file);
  };

  const saveProfile = useCallback(
    (bumpNumber: boolean) => {
      const existing = readProfile();
      const nextNumbers = { ...(existing?.nextNumbers ?? {}) };
      if (bumpNumber) {
        const m = /(\d+)\s*$/.exec(draft.number);
        nextNumbers[cfg.kind] = m ? parseInt(m[1], 10) + 1 : (nextNumbers[cfg.kind] ?? 1) + 1;
      }
      writeProfile({
        from: draft.from,
        currency: draft.currency,
        taxLabel: draft.taxLabel,
        taxRate: draft.taxRate,
        logo: draft.logo,
        accent: draft.accent,
        showCredit,
        nextNumbers,
      });
    },
    [cfg.kind, draft, showCredit],
  );

  const download = async () => {
    setError(null);
    setBusy(true);
    const started = performance.now();
    analytics.toolStart({ tool_slug: cfg.slug, category: "business-documents" });
    try {
      const blob = await renderPdf(cfg, draft, showCredit);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const who = draft.to.name ? `-${draft.to.name.replace(/[^\w-]+/g, "-").slice(0, 30)}` : "";
      a.href = url;
      a.download = `${draft.number || cfg.kind}${who}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (remember) saveProfile(true);
      setDownloaded(true);
      analytics.toolDownload({
        tool_slug: cfg.slug,
        category: "business-documents",
        output_type: draft.currency,
        duration_ms: Math.round(performance.now() - started),
      });
      // The number on screen stays as downloaded (re-downloading after fixing
      // a typo must not create a second number). The next one is saved for
      // "New blank" and the next visit.
    } catch (err) {
      setError("Sorry — the PDF could not be created. Please try again.");
      analytics.toolError({ tool_slug: cfg.slug, failure_type: "unknown" });
      console.error(err);
    } finally {
      setBusy(false);
    }
  };

  const transferTo = (targetSlug: string) => {
    const payload: Partial<DocDraft> = {
      from: draft.from,
      to: draft.to,
      items: draft.items,
      currency: draft.currency,
      taxLabel: draft.taxLabel,
      taxRate: draft.taxRate,
      discountRate: draft.discountRate,
      shipping: draft.shipping,
      logo: draft.logo,
      accent: draft.accent,
      reference: draft.number,
    };
    try {
      window.sessionStorage.setItem(TRANSFER_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
    analytics.toolNextAction({ tool_slug: cfg.slug, output_type: targetSlug });
    window.location.href = `/tools/${targetSlug}`;
  };

  const nextNumber = (() => {
    const m = /^(.*?)(\d+)\s*$/.exec(draft.number);
    return m ? `${m[1]}${String(parseInt(m[2], 10) + 1).padStart(m[2].length, "0")}` : draft.number;
  })();

  const resetDoc = () => {
    setDraft((d) => ({
      ...blankDraft(cfg),
      from: d.from,
      logo: d.logo,
      accent: d.accent,
      currency: d.currency,
      taxLabel: d.taxLabel,
      taxRate: d.taxRate,
      number: downloaded ? nextNumber : d.number,
    }));
    setDownloaded(false);
    analytics.toolReset({ tool_slug: cfg.slug });
  };

  const convertTargets =
    cfg.kind === "quote" || cfg.kind === "estimate" || cfg.kind === "proforma"
      ? [{ slug: "invoice-generator", label: "Copy to invoice" }]
      : cfg.kind === "invoice" || cfg.kind === "tax-invoice"
        ? [
            { slug: "receipt-generator", label: "Make receipt for this" },
            { slug: "credit-note-generator", label: "Issue credit note" },
          ]
        : cfg.kind === "purchase-order"
          ? [{ slug: "delivery-note-generator", label: "Make delivery note" }]
          : [];

  const money = (n: number) => formatMoney(n, draft.currency);
  const taxIdLabel = cfg.taxIdProminent ? "Tax registration no. (VAT / GST / TRN / NTN)" : "Tax ID (optional)";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      {/* ---------------- Form ---------------- */}
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label={cfg.numberLabel}>
            <input className={inputCls} style={inputStyle} value={draft.number} onChange={(e) => set("number", e.target.value)} />
          </Field>
          <Field label={cfg.dateLabel}>
            <input className={inputCls} style={inputStyle} type="date" value={draft.date} onChange={(e) => set("date", e.target.value)} />
          </Field>
          {cfg.dueLabel ? (
            <Field label={cfg.dueLabel}>
              <input className={inputCls} style={inputStyle} type="date" value={draft.dueDate} onChange={(e) => set("dueDate", e.target.value)} />
            </Field>
          ) : (
            <Field label={cfg.kind === "credit-note" ? "Original invoice #" : "Reference (optional)"}>
              <input className={inputCls} style={inputStyle} value={draft.reference} onChange={(e) => set("reference", e.target.value)} />
            </Field>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <PartyFields title={cfg.fromLabel} party={draft.from} onChange={(p) => set("from", p)} taxIdLabel={taxIdLabel} />
          <PartyFields title={cfg.toLabel} party={draft.to} onChange={(p) => set("to", p)} taxIdLabel={taxIdLabel} />
        </div>

        <fieldset className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
          <legend className="px-1 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            Items
          </legend>
          <div className="space-y-3">
            {draft.items.map((it, i) => (
              <div key={i} className="grid grid-cols-12 gap-2">
                <input
                  aria-label={`Item ${i + 1} description`}
                  placeholder="Description"
                  className={`${inputCls} ${cfg.showPrices ? "col-span-12 sm:col-span-6" : "col-span-9"}`}
                  style={inputStyle}
                  value={it.description}
                  onChange={(e) => setItem(i, { description: e.target.value })}
                />
                <input
                  aria-label={`Item ${i + 1} quantity`}
                  placeholder="Qty"
                  type="number"
                  min="0"
                  step="any"
                  className={`${inputCls} ${cfg.showPrices ? "col-span-3 sm:col-span-2" : "col-span-2"}`}
                  style={inputStyle}
                  value={Number.isFinite(it.quantity) ? it.quantity : ""}
                  onChange={(e) => setItem(i, { quantity: parseFloat(e.target.value) })}
                />
                {cfg.showPrices && (
                  <>
                    <input
                      aria-label={`Item ${i + 1} rate`}
                      placeholder="Rate"
                      type="number"
                      min="0"
                      step="any"
                      className={`${inputCls} col-span-4 sm:col-span-2`}
                      style={inputStyle}
                      value={Number.isFinite(it.rate) ? it.rate : ""}
                      onChange={(e) => setItem(i, { rate: parseFloat(e.target.value) })}
                    />
                    <div className="col-span-4 flex items-center justify-end text-sm sm:col-span-1" style={{ color: "var(--muted)" }}>
                      {formatMoney((Number(it.quantity) || 0) * (Number(it.rate) || 0), draft.currency).replace(/\.00$/, "")}
                    </div>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => removeItem(i)}
                  className="col-span-1 rounded-lg text-lg leading-none"
                  style={{ color: "var(--muted)" }}
                  aria-label={`Remove item ${i + 1}`}
                  title="Remove line"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addItem}
            className="mt-3 rounded-lg border px-3 py-1.5 text-sm font-medium"
            style={{ borderColor: "var(--border-strong)", color: "var(--accent-light)" }}
          >
            + Add line
          </button>
        </fieldset>

        {cfg.showPrices && (
          <fieldset className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
            <legend className="px-1 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              Currency, tax & payment
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Currency" className="sm:col-span-3">
                <select className={inputCls} style={inputStyle} value={draft.currency} onChange={(e) => set("currency", e.target.value)}>
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Tax name">
                <input className={inputCls} style={inputStyle} value={draft.taxLabel} onChange={(e) => set("taxLabel", e.target.value)} placeholder="VAT, GST, Sales tax" />
              </Field>
              <Field label="Tax rate %">
                <input className={inputCls} style={inputStyle} type="number" min="0" step="any" value={draft.taxRate} onChange={(e) => set("taxRate", parseFloat(e.target.value) || 0)} />
              </Field>
              <Field label="Discount %">
                <input className={inputCls} style={inputStyle} type="number" min="0" max="100" step="any" value={draft.discountRate} onChange={(e) => set("discountRate", parseFloat(e.target.value) || 0)} />
              </Field>
              <Field label="Shipping / other">
                <input className={inputCls} style={inputStyle} type="number" min="0" step="any" value={draft.shipping} onChange={(e) => set("shipping", parseFloat(e.target.value) || 0)} />
              </Field>
              <Field label={cfg.paidStamp ? "Amount paid" : "Amount already paid"}>
                <input className={inputCls} style={inputStyle} type="number" min="0" step="any" value={draft.amountPaid} onChange={(e) => set("amountPaid", parseFloat(e.target.value) || 0)} />
              </Field>
              {cfg.paidStamp && (
                <button
                  type="button"
                  className="self-end rounded-lg border px-3 py-2 text-xs font-medium"
                  style={{ borderColor: "var(--border-strong)", color: "var(--accent-light)" }}
                  onClick={() => set("amountPaid", totals.total)}
                >
                  Paid in full
                </button>
              )}
              {cfg.showPayment && (
                <Field label="Payment method" className="sm:col-span-3">
                  <input
                    className={inputCls}
                    style={inputStyle}
                    list="payment-methods"
                    value={draft.paymentMethod}
                    onChange={(e) => set("paymentMethod", e.target.value)}
                  />
                  <datalist id="payment-methods">
                    {["Cash", "Bank transfer", "Card", "Cheque", "PayPal", "Payoneer", "Wise", "JazzCash", "Easypaisa", "UPI"].map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </Field>
              )}
            </div>
          </fieldset>
        )}

        <div className="grid gap-3">
          <Field label="Notes">
            <textarea className={inputCls} style={inputStyle} rows={2} value={draft.notes} onChange={(e) => set("notes", e.target.value)} />
          </Field>
          <Field label={cfg.kind === "delivery-note" ? "Acknowledgement" : "Terms / payment instructions"}>
            <textarea
              className={inputCls}
              style={inputStyle}
              rows={3}
              value={draft.terms}
              onChange={(e) => set("terms", e.target.value)}
              placeholder="e.g. Bank: … IBAN: … or PayPal: you@example.com"
            />
          </Field>
        </div>

        <fieldset className="rounded-xl border p-4" style={{ borderColor: "var(--border)" }}>
          <legend className="px-1 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            Branding
          </legend>
          <div className="flex flex-wrap items-center gap-4">
            <label className="cursor-pointer rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--border-strong)", color: "var(--foreground)" }}>
              {draft.logo ? "Change logo" : "Upload logo"}
              <input type="file" accept="image/png,image/jpeg" className="hidden" onChange={onLogo} />
            </label>
            {draft.logo && (
              <button type="button" className="text-xs underline" style={{ color: "var(--muted)" }} onClick={() => set("logo", null)}>
                Remove logo
              </button>
            )}
            <label className="flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
              Colour
              <input type="color" value={draft.accent} onChange={(e) => set("accent", e.target.value)} className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent" />
            </label>
          </div>
          <div className="mt-3 space-y-2 text-sm" style={{ color: "var(--muted)" }}>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Remember my business details on this device
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={showCredit} onChange={(e) => setShowCredit(e.target.checked)} />
              Show a small “Made with ToolMint” line in the footer
            </label>
          </div>
        </fieldset>
      </div>

      {/* ---------------- Preview + actions ---------------- */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="mb-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={download}
            disabled={busy}
            className="rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60"
            style={{ background: "var(--accent)" }}
          >
            {busy ? "Creating PDF…" : `Download ${cfg.docTitle.toLowerCase()} PDF`}
          </button>
          {convertTargets.map((t) => (
            <button
              key={t.slug}
              type="button"
              onClick={() => transferTo(t.slug)}
              className="rounded-xl border px-4 py-3 text-sm font-medium"
              style={{ borderColor: "var(--border-strong)", color: "var(--foreground)" }}
            >
              {t.label} →
            </button>
          ))}
          <button type="button" onClick={resetDoc} className="rounded-xl px-3 py-3 text-sm" style={{ color: "var(--muted)" }}>
            New blank
          </button>
        </div>
        {error && (
          <p className="mb-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300" role="alert">
            {error}
          </p>
        )}
        {downloaded && (
          <div className="mb-3 rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "var(--border-strong)", color: "var(--muted)" }}>
            <strong style={{ color: "var(--foreground)" }}>Downloaded.</strong> Your details are saved for next time, and your
            next document will be numbered {nextNumber}. Need to merge or sign it?{" "}
            <Link href="/tools/sign-pdf" className="underline" style={{ color: "var(--accent-light)" }}>
              Sign PDF
            </Link>{" "}
            ·{" "}
            <Link href="/tools/merge-pdf" className="underline" style={{ color: "var(--accent-light)" }}>
              Merge PDF
            </Link>
          </div>
        )}

        {/* Paper preview — always light, like the PDF. */}
        <div
          className="overflow-hidden rounded-xl bg-white text-[11px] leading-snug text-slate-800 shadow-2xl"
          style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
          aria-label="Document preview"
        >
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-h-[40px]">
                {draft.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={draft.logo} alt="Logo" className="max-h-12 max-w-[140px] object-contain" />
                ) : null}
              </div>
              <div className="text-right">
                <div className="text-xl font-bold tracking-wide" style={{ color: draft.accent }}>
                  {cfg.docTitle}
                </div>
                <div className="mt-1 space-y-0.5 text-[10px] text-slate-600">
                  <div>
                    {cfg.numberLabel}: <b className="text-slate-900">{draft.number}</b>
                  </div>
                  <div>
                    {cfg.dateLabel}: <b className="text-slate-900">{formatDate(draft.date)}</b>
                  </div>
                  {cfg.dueLabel && draft.dueDate && (
                    <div>
                      {cfg.dueLabel}: <b className="text-slate-900">{formatDate(draft.dueDate)}</b>
                    </div>
                  )}
                  {draft.reference && (
                    <div>
                      {cfg.kind === "credit-note" ? "Original invoice" : "Reference"}: <b className="text-slate-900">{draft.reference}</b>
                    </div>
                  )}
                </div>
                {cfg.paidStamp && totals.balance <= 0.004 && totals.total > 0 && (
                  <div className="mt-2 inline-block rounded border-2 border-green-600 px-3 py-0.5 text-sm font-bold text-green-600">PAID</div>
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              {[
                { label: cfg.fromLabel, p: draft.from },
                { label: cfg.toLabel, p: draft.to },
              ].map(({ label, p }) => (
                <div key={label}>
                  <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: draft.accent }}>
                    {label}
                  </div>
                  <div className="mt-1 font-semibold text-slate-900">{p.name || <span className="text-slate-400">Name</span>}</div>
                  <div className="whitespace-pre-line text-slate-600">{p.address}</div>
                  {p.email && <div className="text-slate-600">{p.email}</div>}
                  {p.phone && <div className="text-slate-600">{p.phone}</div>}
                  {p.taxId && <div className="text-slate-600">Tax ID: {p.taxId}</div>}
                </div>
              ))}
            </div>

            <table className="mt-5 w-full border-collapse">
              <thead>
                <tr className="text-left text-[10px] text-white" style={{ background: draft.accent }}>
                  <th className="px-2 py-1.5 font-semibold">Description</th>
                  <th className="px-2 py-1.5 text-right font-semibold">Qty</th>
                  {cfg.showPrices && (
                    <>
                      <th className="px-2 py-1.5 text-right font-semibold">Rate</th>
                      <th className="px-2 py-1.5 text-right font-semibold">Amount</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody>
                {draft.items.map((it, i) => (
                  <tr key={i} className={i % 2 ? "bg-slate-50" : ""}>
                    <td className="px-2 py-1.5">{it.description || <span className="text-slate-400">Item description</span>}</td>
                    <td className="px-2 py-1.5 text-right">{Number.isFinite(it.quantity) ? it.quantity : 0}</td>
                    {cfg.showPrices && (
                      <>
                        <td className="px-2 py-1.5 text-right">{money(Number(it.rate) || 0)}</td>
                        <td className="px-2 py-1.5 text-right">{money((Number(it.quantity) || 0) * (Number(it.rate) || 0))}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>

            {cfg.showPrices && (
              <div className="ml-auto mt-3 w-60 space-y-1 text-right">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span>{money(totals.subtotal)}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Discount ({draft.discountRate}%)</span>
                    <span>-{money(totals.discount)}</span>
                  </div>
                )}
                {draft.taxRate > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">
                      {draft.taxLabel || "Tax"} ({draft.taxRate}%)
                    </span>
                    <span>{money(totals.tax)}</span>
                  </div>
                )}
                {totals.shipping > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shipping</span>
                    <span>{money(totals.shipping)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t pt-1 text-sm font-bold text-slate-900" style={{ borderColor: draft.accent }}>
                  <span>Total</span>
                  <span>{money(totals.total)}</span>
                </div>
                {totals.paid > 0 && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Amount paid</span>
                      <span>-{money(totals.paid)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{cfg.paidStamp ? "Balance" : "Balance due"}</span>
                      <span>{money(totals.balance)}</span>
                    </div>
                  </>
                )}
              </div>
            )}
            {cfg.showPayment && draft.paymentMethod && <div className="mt-2 text-slate-600">Payment method: {draft.paymentMethod}</div>}

            {draft.notes.trim() && (
              <div className="mt-4">
                <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: draft.accent }}>
                  Notes
                </div>
                <div className="whitespace-pre-line text-slate-600">{draft.notes}</div>
              </div>
            )}
            {draft.terms.trim() && (
              <div className="mt-3">
                <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: draft.accent }}>
                  {cfg.kind === "delivery-note" ? "Acknowledgement" : "Terms"}
                </div>
                <div className="whitespace-pre-line text-slate-600">{draft.terms}</div>
              </div>
            )}
            {showCredit && <div className="mt-6 text-center text-[9px] text-slate-400">Made with ToolMint.tools – free invoice &amp; receipt generator</div>}
          </div>
        </div>
        <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
          Everything is created in your browser. Nothing you type is uploaded.
        </p>
      </div>

      {/* On phones the preview sits below a long form — keep the action in reach. */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t px-4 py-3 lg:hidden"
        style={{ background: "var(--background)", borderColor: "var(--border-strong)" }}
      >
        <div className="text-sm" style={{ color: "var(--muted)" }}>
          {cfg.showPrices ? (
            <>
              Total <strong style={{ color: "var(--foreground)" }}>{money(totals.total)}</strong>
            </>
          ) : (
            <>{draft.items.length} item{draft.items.length === 1 ? "" : "s"}</>
          )}
        </div>
        <button
          type="button"
          onClick={download}
          disabled={busy}
          className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          style={{ background: "var(--accent)" }}
        >
          {busy ? "Creating…" : "Download PDF"}
        </button>
      </div>
    </div>
  );
}
