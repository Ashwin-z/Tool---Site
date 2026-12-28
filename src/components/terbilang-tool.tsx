"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { analytics } from "@/lib/analytics";
import {
  OTHER_CURRENCIES,
  type LetterCase,
  type ParsedNumber,
  applyCase,
  formatParsed,
  formatRupiah,
  parseIdNumber,
  terbilangAngka,
  terbilangCurrency,
  terbilangRupiah,
} from "@/lib/terbilang";

/** Indonesian "terbilang" converter for /id/terbilang. All text is Indonesian. */

type Mode = "rupiah" | "angka" | "currency";

const MODES: { id: Mode; label: string }[] = [
  { id: "rupiah", label: "Rupiah" },
  { id: "angka", label: "Angka saja" },
  { id: "currency", label: "Mata uang lain" },
];

const CASES: { id: LetterCase; label: string }[] = [
  { id: "lower", label: "huruf kecil" },
  { id: "sentence", label: "Awal kapital" },
  { id: "title", label: "Kapital Tiap Kata" },
  { id: "upper", label: "HURUF BESAR" },
];

const ERRORS = {
  empty: "Ketik angka, misalnya 1.250.000 atau 1.250.000,50.",
  invalid: "Angka tidak terbaca. Gunakan titik untuk ribuan dan koma untuk desimal, misalnya 1.250.000,50.",
  "too-large": "Angka terlalu besar. Batasnya 999 triliun (15 digit sebelum koma).",
} as const;

const inputCls = "w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:border-[var(--accent)]";
const inputStyle = { background: "var(--surface)", borderColor: "var(--border-strong)", color: "var(--foreground)" };
const labelCls = "mb-1 block text-xs font-medium";
const labelStyle = { color: "var(--muted)" };

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="rounded-lg border px-3 py-1.5 text-sm font-medium"
      style={{
        borderColor: active ? "var(--accent)" : "var(--border-strong)",
        background: active ? "rgba(108,99,255,0.15)" : "transparent",
        color: active ? "var(--foreground)" : "var(--muted)",
      }}
    >
      {children}
    </button>
  );
}

function CopyButton({ text, label = "Salin", output }: { text: string; label?: string; output: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
          analytics.toolCopy({ tool_slug: "terbilang", category: "text", output_type: output });
        } catch {
          /* clipboard blocked: the text can still be selected by hand */
        }
      }}
      className="shrink-0 rounded-lg px-3 py-1.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
      style={{ background: "var(--accent)" }}
    >
      {done ? "Tersalin" : label}
    </button>
  );
}

function words(p: ParsedNumber, mode: Mode, currency: string): string {
  if (mode === "angka") return terbilangAngka(p);
  if (mode === "currency") return terbilangCurrency(p, currency);
  return terbilangRupiah(p);
}

export default function TerbilangTool() {
  const [input, setInput] = useState("2.950.000");
  const [mode, setMode] = useState<Mode>("rupiah");
  const [currency, setCurrency] = useState("USD");
  const [letterCase, setLetterCase] = useState<LetterCase>("lower");
  const [hash, setHash] = useState(false);
  const [batch, setBatch] = useState("");

  const finish = (text: string) => (text && hash ? `# ${text} #` : text);
  const parsed = useMemo(() => parseIdNumber(input), [input]);
  const result = parsed.ok ? finish(applyCase(words(parsed.value, mode, currency), letterCase)) : "";
  const formal = parsed.ok && mode === "rupiah" ? `${formatRupiah(parsed.value)} (${terbilangRupiah(parsed.value)})` : "";
  const sen = parsed.ok && mode === "rupiah" && parsed.value.frac !== "";
  const rounded = parsed.ok && mode !== "angka" && parsed.value.frac.length > 2;

  const batchLines = useMemo(() => {
    if (!batch.trim()) return { text: "", bad: 0, count: 0 };
    const lines = batch.replace(/\r/g, "").replace(/\n+$/, "").split("\n");
    let bad = 0;
    const out = lines.map((line) => {
      if (!line.trim()) return "";
      const r = parseIdNumber(line);
      if (!r.ok) {
        bad += 1;
        return "";
      }
      return finish(applyCase(words(r.value, mode, currency), letterCase));
    });
    return { text: out.join("\n"), bad, count: lines.length };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batch, mode, currency, letterCase, hash]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <label htmlFor="terbilang-input" className={labelCls} style={labelStyle}>
          Angka atau nominal
        </label>
        <input
          id="terbilang-input"
          className={`${inputCls} !py-3 !text-lg font-semibold tabular-nums`}
          style={inputStyle}
          inputMode="decimal"
          autoComplete="off"
          placeholder="Contoh: 1.250.000"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <p className="mt-2 text-xs" style={{ color: parsed.ok ? "var(--muted)" : "#e5484d" }} aria-live="polite">
          {parsed.ok ? `Dibaca sebagai: ${formatParsed(parsed.value)}` : ERRORS[parsed.reason]}
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <span className={labelCls} style={labelStyle}>
              Jenis
            </span>
            <div className="flex flex-wrap gap-2">
              {MODES.map((m) => (
                <Choice key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
                  {m.label}
                </Choice>
              ))}
            </div>
            {mode === "currency" && (
              <select
                aria-label="Mata uang"
                className={`${inputCls} mt-3 max-w-xs`}
                style={inputStyle}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {OTHER_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}: {c.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div>
            <span className={labelCls} style={labelStyle}>
              Huruf
            </span>
            <div className="flex flex-wrap gap-2">
              {CASES.map((c) => (
                <Choice key={c.id} active={letterCase === c.id} onClick={() => setLetterCase(c.id)}>
                  {c.label}
                </Choice>
              ))}
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
              <input type="checkbox" checked={hash} onChange={(e) => setHash(e.target.checked)} />
              Apit dengan tanda # (agar tidak bisa ditambah)
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--accent)", background: "rgba(108,99,255,0.06)" }}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
            Terbilang
          </h2>
          <CopyButton text={result} output={mode} />
        </div>
        <p className="mt-3 min-h-[2rem] break-words text-lg font-semibold leading-8 text-foreground md:text-xl" aria-live="polite">
          {result || "—"}
        </p>
        {sen && <p className="mt-2 text-xs text-muted">Angka di belakang koma dibaca sebagai sen (1 rupiah = 100 sen). Kwitansi biasanya ditulis dalam rupiah bulat, tanpa sen.</p>}
        {rounded && <p className="mt-2 text-xs text-muted">Lebih dari dua angka di belakang koma dibulatkan ke dua angka.</p>}

        {formal && (
          <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                Angka dan huruf (untuk akta, kontrak, kwitansi)
              </h3>
              <CopyButton text={formal} output="angka-dan-huruf" />
            </div>
            <p className="mt-2 break-words text-sm leading-7 text-foreground">{formal}</p>
          </div>
        )}
      </div>

      <details className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)" }}>
        <summary className="cursor-pointer font-semibold text-foreground">Banyak angka sekaligus (untuk Excel atau Google Sheets)</summary>
        <p className="mt-3 text-sm leading-7 text-muted">
          Salin satu kolom angka dari Excel, tempel di kotak kiri (satu angka per baris), lalu salin hasilnya dan tempel di kolom sebelahnya. Urutan
          baris tetap sama. Jenis dan huruf mengikuti pilihan di atas.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="terbilang-batch" className={labelCls} style={labelStyle}>
              Angka (satu per baris)
            </label>
            <textarea
              id="terbilang-batch"
              className={`${inputCls} font-mono tabular-nums`}
              style={inputStyle}
              rows={8}
              placeholder={"1500000\n275000\n12.750.000"}
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between gap-3">
              <label htmlFor="terbilang-batch-out" className="block text-xs font-medium" style={labelStyle}>
                Terbilang
              </label>
              <CopyButton text={batchLines.text} label="Salin semua" output="batch" />
            </div>
            <textarea id="terbilang-batch-out" className={inputCls} style={inputStyle} rows={8} readOnly value={batchLines.text} wrap="off" />
          </div>
        </div>
        {batchLines.bad > 0 && (
          <p className="mt-2 text-xs" style={{ color: "#e5484d" }}>
            {batchLines.bad} baris tidak terbaca dan dibiarkan kosong, agar urutannya tidak bergeser.
          </p>
        )}
      </details>

      <p className="text-sm text-muted">
        Butuh kwitansinya sekalian?{" "}
        <Link href="/id/kwitansi-online" className="font-medium text-[#6c63ff] hover:underline">
          Buat kwitansi online
        </Link>{" "}
        dengan terbilang yang terisi otomatis, lalu unduh sebagai PDF.
      </p>
    </div>
  );
}
