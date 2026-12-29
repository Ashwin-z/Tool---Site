"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { analytics } from "@/lib/analytics";
import {
  ES_MONEY,
  type CentsStyle,
  type DecimalWord,
  type EsCase,
  type EsFrame,
  type EsParsed,
  esApplyCase,
  esFrame,
  esMoneyFigure,
  esMoneyWords,
  esNumberWords,
  formatEsParsed,
  parseEsNumber,
} from "@/lib/numeros-a-letras";

/** Spanish numbers-to-words converter for /es/numeros-a-letras. All text is Spanish. */

type Mode = "mxn" | "eur" | "otra" | "numero";

const MODES: { id: Mode; label: string }[] = [
  { id: "mxn", label: "Pesos mexicanos (M.N.)" },
  { id: "eur", label: "Euros" },
  { id: "otra", label: "Otra moneda" },
  { id: "numero", label: "Solo el número" },
];

/** Usual style for each mode: capitals and 50/100 in Mexico, céntimos in words in Spain. */
const DEFAULTS: Record<Mode, { cents: CentsStyle; letterCase: EsCase }> = {
  mxn: { cents: "fraccion", letterCase: "upper" },
  eur: { cents: "letras", letterCase: "sentence" },
  otra: { cents: "letras", letterCase: "sentence" },
  numero: { cents: "letras", letterCase: "lower" },
};

const CASES: { id: EsCase; label: string }[] = [
  { id: "lower", label: "minúsculas" },
  { id: "sentence", label: "Primera mayúscula" },
  { id: "upper", label: "MAYÚSCULAS" },
];

const FRAMES: { id: EsFrame; label: string }[] = [
  { id: "none", label: "Sin marco" },
  { id: "parens", label: "(entre paréntesis)" },
  { id: "son", label: "Son: …" },
  { id: "stars", label: "*** … ***" },
];

const ERRORS = {
  empty: "Escribe un número, por ejemplo 1250.50 o 1.250,50.",
  invalid: "No se entiende el número. Usa un solo separador decimal, por ejemplo 1,250.50 o 1.250,50.",
  "too-large": "El número es demasiado grande. El máximo es 999 billones (15 cifras antes de los decimales).",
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

function CopyButton({ text, label = "Copiar", output }: { text: string; label?: string; output: string }) {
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
          analytics.toolCopy({ tool_slug: "numeros-a-letras", category: "text", output_type: output });
        } catch {
          /* clipboard blocked: the text can still be selected by hand */
        }
      }}
      className="shrink-0 rounded-lg px-3 py-1.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-40"
      style={{ background: "var(--accent)" }}
    >
      {done ? "Copiado" : label}
    </button>
  );
}

export default function NumerosALetrasTool() {
  const [input, setInput] = useState("1250.50");
  const [mode, setMode] = useState<Mode>("mxn");
  const [currency, setCurrency] = useState("COP");
  const [short, setShort] = useState(true);
  const [cents, setCents] = useState<CentsStyle>(DEFAULTS.mxn.cents);
  const [letterCase, setLetterCase] = useState<EsCase>(DEFAULTS.mxn.letterCase);
  const [frame, setFrame] = useState<EsFrame>("none");
  const [decimal, setDecimal] = useState<DecimalWord>("coma");
  const [batch, setBatch] = useState("");

  const code = mode === "mxn" ? "MXN" : mode === "eur" ? "EUR" : currency;
  const money = ES_MONEY.find((m) => m.code === code);
  const canShorten = mode === "otra" && !!money && money.name.includes(" ");

  const chooseMode = (m: Mode) => {
    setMode(m);
    setCents(DEFAULTS[m].cents);
    setLetterCase(DEFAULTS[m].letterCase);
  };

  const words = (p: EsParsed) => {
    const raw = mode === "numero" ? esNumberWords(p, decimal) : esMoneyWords(p, code, { cents, short: canShorten && short });
    return esFrame(esApplyCase(raw, letterCase), frame, letterCase === "upper");
  };

  const parsed = useMemo(() => parseEsNumber(input), [input]);
  const result = parsed.ok ? words(parsed.value) : "";
  const both =
    parsed.ok && mode !== "numero"
      ? `${esMoneyFigure(parsed.value, code)} (${esApplyCase(esMoneyWords(parsed.value, code, { cents, short: canShorten && short }), letterCase)})`
      : "";
  const rounded = parsed.ok && mode !== "numero" && (parsed.value.frac.length > 2 || (!money?.hasCents && parsed.value.frac !== ""));

  const batchLines = useMemo(() => {
    if (!batch.trim()) return { text: "", bad: 0 };
    const lines = batch.replace(/\r/g, "").replace(/\n+$/, "").split("\n");
    let bad = 0;
    const out = lines.map((line) => {
      if (!line.trim()) return "";
      const r = parseEsNumber(line);
      if (!r.ok) {
        bad += 1;
        return "";
      }
      return words(r.value);
    });
    return { text: out.join("\n"), bad };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batch, mode, code, cents, short, letterCase, frame, decimal]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <label htmlFor="nal-input" className={labelCls} style={labelStyle}>
          Número o importe
        </label>
        <input
          id="nal-input"
          className={`${inputCls} !py-3 !text-lg font-semibold tabular-nums`}
          style={inputStyle}
          inputMode="decimal"
          autoComplete="off"
          placeholder="Ejemplo: 1250.50"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <p className="mt-2 text-xs" style={{ color: parsed.ok ? "var(--muted)" : "#e5484d" }} aria-live="polite">
          {parsed.ok
            ? `Leído como: ${formatEsParsed(parsed.value, mode === "mxn" ? "mx" : "es")}`
            : ERRORS[parsed.reason]}
        </p>

        <div className="mt-5">
          <span className={labelCls} style={labelStyle}>
            Tipo
          </span>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <Choice key={m.id} active={mode === m.id} onClick={() => chooseMode(m.id)}>
                {m.label}
              </Choice>
            ))}
          </div>
          {mode === "otra" && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <select
                aria-label="Moneda"
                className={`${inputCls} max-w-xs`}
                style={inputStyle}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {ES_MONEY.filter((m) => m.code !== "MXN" && m.code !== "EUR").map((m) => (
                  <option key={m.code} value={m.code}>
                    {m.code}: {m.name}
                  </option>
                ))}
              </select>
              {canShorten && (
                <label className="flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
                  <input type="checkbox" checked={short} onChange={(e) => setShort(e.target.checked)} />
                  Solo «{money?.name.split(" ")[0]}», sin el país
                </label>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            {mode === "numero" ? (
              <>
                <span className={labelCls} style={labelStyle}>
                  Decimales
                </span>
                <div className="flex flex-wrap gap-2">
                  <Choice active={decimal === "coma"} onClick={() => setDecimal("coma")}>
                    tres coma catorce
                  </Choice>
                  <Choice active={decimal === "con"} onClick={() => setDecimal("con")}>
                    tres con catorce
                  </Choice>
                </div>
              </>
            ) : (
              <>
                <span className={labelCls} style={labelStyle}>
                  Centavos o céntimos
                </span>
                <div className="flex flex-wrap gap-2">
                  <Choice active={cents === "fraccion"} onClick={() => setCents("fraccion")}>
                    Como 50/100
                  </Choice>
                  <Choice active={cents === "letras"} onClick={() => setCents("letras")}>
                    En letra
                  </Choice>
                </div>
              </>
            )}
          </div>
          <div>
            <span className={labelCls} style={labelStyle}>
              Letras
            </span>
            <div className="flex flex-wrap gap-2">
              {CASES.map((c) => (
                <Choice key={c.id} active={letterCase === c.id} onClick={() => setLetterCase(c.id)}>
                  {c.label}
                </Choice>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <span className={labelCls} style={labelStyle}>
            Cerrar el importe (para que no se pueda añadir nada)
          </span>
          <div className="flex flex-wrap gap-2">
            {FRAMES.map((f) => (
              <Choice key={f.id} active={frame === f.id} onClick={() => setFrame(f.id)}>
                {f.label}
              </Choice>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--accent)", background: "rgba(108,99,255,0.06)" }}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
            Cantidad con letra
          </h2>
          <CopyButton text={result} output={mode} />
        </div>
        <p className="mt-3 min-h-[2rem] break-words text-lg font-semibold leading-8 text-foreground md:text-xl" aria-live="polite">
          {result || "—"}
        </p>
        {rounded && (
          <p className="mt-2 text-xs text-muted">
            {money?.hasCents ? "Los importes se redondean a dos decimales." : "Esta moneda no usa centavos: el importe se redondea a la unidad."}
          </p>
        )}

        {both && (
          <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                Cifra y letra (para contratos, facturas y recibos)
              </h3>
              <CopyButton text={both} output="cifra-y-letra" />
            </div>
            <p className="mt-2 break-words text-sm leading-7 text-foreground">{both}</p>
          </div>
        )}
      </div>

      <details className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)" }}>
        <summary className="cursor-pointer font-semibold text-foreground">Muchos números a la vez (para Excel o Google Sheets)</summary>
        <p className="mt-3 text-sm leading-7 text-muted">
          Copia una columna de números de Excel, pégala en el cuadro de la izquierda (un número por línea) y copia el resultado en la columna de al
          lado. Las filas no cambian de orden y las celdas vacías siguen vacías. Se usan las opciones elegidas arriba.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="nal-batch" className={labelCls} style={labelStyle}>
              Números (uno por línea)
            </label>
            <textarea
              id="nal-batch"
              className={`${inputCls} font-mono tabular-nums`}
              style={inputStyle}
              rows={8}
              placeholder={"1500\n2750.80\n12,500.00"}
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between gap-3">
              <label htmlFor="nal-batch-out" className="block text-xs font-medium" style={labelStyle}>
                Con letra
              </label>
              <CopyButton text={batchLines.text} label="Copiar todo" output="batch" />
            </div>
            <textarea id="nal-batch-out" className={inputCls} style={inputStyle} rows={8} readOnly value={batchLines.text} wrap="off" />
          </div>
        </div>
        {batchLines.bad > 0 && (
          <p className="mt-2 text-xs" style={{ color: "#e5484d" }}>
            {batchLines.bad === 1 ? "1 línea no se pudo leer y se ha dejado vacía" : `${batchLines.bad} líneas no se pudieron leer y se han dejado vacías`}, para
            que las filas no se descoloquen.
          </p>
        )}
      </details>

      <p className="text-sm text-muted">
        ¿Necesitas el documento completo?{" "}
        <Link href="/es/generador-de-recibos" className="font-medium text-[#6c63ff] hover:underline">
          Haz un recibo
        </Link>{" "}
        con el importe en letra ya escrito, o una{" "}
        <Link href="/es/generador-de-facturas" className="font-medium text-[#6c63ff] hover:underline">
          factura en PDF
        </Link>
        .
      </p>
    </div>
  );
}
