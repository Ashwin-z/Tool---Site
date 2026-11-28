"use client";

/** Small shared form primitives for the business calculators. */

export const inputCls =
  "w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:border-[var(--accent)]";
export const inputStyle = { background: "var(--surface)", borderColor: "var(--border-strong)", color: "var(--foreground)" };

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium" style={{ color: "var(--muted)" }}>
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1 block text-[11px]" style={{ color: "var(--muted-3)" }}>
          {hint}
        </span>
      )}
    </label>
  );
}

export function NumberInput({
  value,
  onChange,
  min = 0,
  step = "any",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  step?: string;
}) {
  return (
    <input
      type="number"
      inputMode="decimal"
      min={min}
      step={step}
      className={inputCls}
      style={inputStyle}
      value={Number.isFinite(value) ? value : ""}
      onChange={(e) => onChange(parseFloat(e.target.value))}
    />
  );
}

export function Result({ label, value, big = false }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="rounded-xl border p-4" style={{ borderColor: big ? "var(--accent)" : "var(--border)" }}>
      <div className="text-xs" style={{ color: "var(--muted)" }}>
        {label}
      </div>
      <div className={`mt-1 font-display font-bold ${big ? "text-3xl" : "text-xl"}`} style={{ color: "var(--foreground)" }}>
        {value}
      </div>
    </div>
  );
}

export function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
      {children}
    </div>
  );
}
