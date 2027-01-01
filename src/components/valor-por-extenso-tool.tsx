"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { analytics } from "@/lib/analytics";
import {
  PT_MONEY,
  type PtCase,
  type PtDecimalStyle,
  type PtFrame,
  type PtParsed,
  formatPtParsed,
  parsePtNumber,
  ptApplyCase,
  ptFrame,
  ptMoneyFigure,
  ptMoneyWords,
  ptNumberFigure,
  ptNumberWords,
  ptPercentWords,
} from "@/lib/valor-por-extenso";

/** Brazilian Portuguese numbers-to-words converter for /pt/valor-por-extenso. All text is Portuguese. */

type Mode = "reais" | "moeda" | "numero" | "porcentagem";

const MODES: { id: Mode; label: string }[] = [
  { id: "reais", label: "Reais (R$)" },
  { id: "moeda", label: "Outra moeda" },
  { id: "numero", label: "Só o número" },
  { id: "porcentagem", label: "Porcentagem (%)" },
];

const CASES: { id: PtCase; label: string }[] = [
  { id: "lower", label: "minúsculas" },
  { id: "sentence", label: "Primeira maiúscula" },
  { id: "upper", label: "MAIÚSCULAS" },
];

const FRAMES: { id: PtFrame; label: string }[] = [
  { id: "none", label: "Sem marca" },
  { id: "parens", label: "(entre parênteses)" },
  { id: "stars", label: "*** … ***" },
  { id: "hash", label: "# … #" },
];

const ERRORS = {
  empty: "Digite um número, por exemplo 1.250,50.",
  invalid: "Não foi possível ler o número. Use a vírgula para os centavos, por exemplo 1.250,50.",
  "too-large": "O número é grande demais. O máximo é 999 trilhões (15 algarismos antes da vírgula).",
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
          analytics.toolCopy({ tool_slug: "valor-por-extenso", category: "text", output_type: output });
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

export default function ValorPorExtensoTool() {
  const [input, setInput] = useState("1.250,50");
  const [mode, setMode] = useState<Mode>("reais");
  const [currency, setCurrency] = useState("USD");
  const [decimal, setDecimal] = useState<PtDecimalStyle>("virgula");
  const [letterCase, setLetterCase] = useState<PtCase>("sentence");
  const [frame, setFrame] = useState<PtFrame>("none");
  const [batch, setBatch] = useState("");

  const isMoney = mode === "reais" || mode === "moeda";
  const code = mode === "reais" ? "BRL" : currency;
  const money = PT_MONEY.find((m) => m.code === code);

  /** Lower-case words, before case and frame. */
  const raw = (p: PtParsed) =>
    isMoney ? ptMoneyWords(p, code) : mode === "porcentagem" ? ptPercentWords(p, decimal) : ptNumberWords(p, decimal);
  const words = (p: PtParsed) => ptFrame(ptApplyCase(raw(p), letterCase), frame);

  const parsed = useMemo(() => parsePtNumber(input), [input]);
  const result = parsed.ok ? words(parsed.value) : "";
  const both = parsed.ok
    ? `${isMoney ? ptMoneyFigure(parsed.value, code) : ptNumberFigure(parsed.value, mode === "porcentagem")} (${ptApplyCase(
        raw(parsed.value),
        letterCase === "upper" ? "upper" : "lower",
      )})`
    : "";
  const rounded = parsed.ok && isMoney && (parsed.value.frac.length > 2 || (!money?.hasCents && parsed.value.frac !== ""));

  const batchLines = useMemo(() => {
    if (!batch.trim()) return { text: "", bad: 0 };
    const lines = batch.replace(/\r/g, "").replace(/\n+$/, "").split("\n");
    let bad = 0;
    const out = lines.map((line) => {
      if (!line.trim()) return "";
      const r = parsePtNumber(line);
      if (!r.ok) {
        bad += 1;
        return "";
      }
      return words(r.value);
    });
    return { text: out.join("\n"), bad };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batch, mode, code, decimal, letterCase, frame]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <label htmlFor="vpe-input" className={labelCls} style={labelStyle}>
          Número ou valor
        </label>
        <input
          id="vpe-input"
          className={`${inputCls} !py-3 !text-lg font-semibold tabular-nums`}
          style={inputStyle}
          inputMode="decimal"
          autoComplete="off"
          placeholder="Exemplo: 1.250,50"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <p className="mt-2 text-xs" style={{ color: parsed.ok ? "var(--muted)" : "#e5484d" }} aria-live="polite">
          {parsed.ok ? `Lido como: ${formatPtParsed(parsed.value)}${mode === "porcentagem" ? "%" : ""}` : ERRORS[parsed.reason]}
        </p>

        <div className="mt-5">
          <span className={labelCls} style={labelStyle}>
            Tipo
          </span>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <Choice key={m.id} active={mode === m.id} onClick={() => setMode(m.id)}>
                {m.label}
              </Choice>
            ))}
          </div>
          {mode === "moeda" && (
            <select
              aria-label="Moeda"
              className={`${inputCls} mt-3 max-w-xs`}
              style={inputStyle}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {PT_MONEY.filter((m) => m.code !== "BRL").map((m) => (
                <option key={m.code} value={m.code}>
                  {m.code}: {m.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {!isMoney && (
            <div>
              <span className={labelCls} style={labelStyle}>
                Casas decimais
              </span>
              <div className="flex flex-wrap gap-2">
                <Choice active={decimal === "virgula"} onClick={() => setDecimal("virgula")}>
                  dois vírgula cinco
                </Choice>
                <Choice active={decimal === "fracao"} onClick={() => setDecimal("fracao")}>
                  dois inteiros e cinco décimos
                </Choice>
              </div>
            </div>
          )}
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
          <div className={isMoney ? "" : "md:col-span-2"}>
            <span className={labelCls} style={labelStyle}>
              Fechar o valor (para ninguém acrescentar nada)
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
      </div>

      <div className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--accent)", background: "rgba(108,99,255,0.06)" }}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
            Por extenso
          </h2>
          <CopyButton text={result} output={mode} />
        </div>
        <p className="mt-3 min-h-[2rem] break-words text-lg font-semibold leading-8 text-foreground md:text-xl" aria-live="polite">
          {result || "—"}
        </p>
        {rounded && (
          <p className="mt-2 text-xs text-muted">
            {money?.hasCents ? "Os valores são arredondados para duas casas decimais (centavos)." : "Esta moeda não tem centavos: o valor é arredondado para a unidade."}
          </p>
        )}

        {both && (
          <div className="mt-5 border-t pt-4" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
                Número e extenso (para contratos, recibos e propostas)
              </h3>
              <CopyButton text={both} output="numero-e-extenso" />
            </div>
            <p className="mt-2 break-words text-sm leading-7 text-foreground">{both}</p>
          </div>
        )}
      </div>

      <details className="rounded-2xl border p-5 sm:p-6" style={{ borderColor: "var(--border)" }}>
        <summary className="cursor-pointer font-semibold text-foreground">Vários valores de uma vez (para Excel ou Planilhas Google)</summary>
        <p className="mt-3 text-sm leading-7 text-muted">
          Copie uma coluna de valores do Excel, cole no quadro da esquerda (um valor por linha) e copie o resultado para a coluna ao lado. As linhas
          ficam na mesma ordem e as células vazias continuam vazias. Valem as opções escolhidas acima.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="vpe-batch" className={labelCls} style={labelStyle}>
              Valores (um por linha)
            </label>
            <textarea
              id="vpe-batch"
              className={`${inputCls} font-mono tabular-nums`}
              style={inputStyle}
              rows={8}
              placeholder={"1500\n2.750,80\nR$ 12.500,00"}
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between gap-3">
              <label htmlFor="vpe-batch-out" className="block text-xs font-medium" style={labelStyle}>
                Por extenso
              </label>
              <CopyButton text={batchLines.text} label="Copiar tudo" output="batch" />
            </div>
            <textarea id="vpe-batch-out" className={inputCls} style={inputStyle} rows={8} readOnly value={batchLines.text} wrap="off" />
          </div>
        </div>
        {batchLines.bad > 0 && (
          <p className="mt-2 text-xs" style={{ color: "#e5484d" }}>
            {batchLines.bad === 1 ? "1 linha não pôde ser lida e ficou vazia" : `${batchLines.bad} linhas não puderam ser lidas e ficaram vazias`}, para
            que as linhas não saiam do lugar.
          </p>
        )}
      </details>

      <p className="text-sm text-muted">
        Precisa do documento inteiro?{" "}
        <Link href="/pt/gerador-de-recibo" className="font-medium text-[#6c63ff] hover:underline">
          Faça um recibo
        </Link>{" "}
        com o valor por extenso já escrito, ou uma{" "}
        <Link href="/pt/gerador-de-fatura" className="font-medium text-[#6c63ff] hover:underline">
          fatura em PDF
        </Link>
        .
      </p>
    </div>
  );
}
