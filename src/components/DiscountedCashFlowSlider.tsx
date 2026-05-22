"use client";

import { useState, useMemo } from "react";
import { TrendingUp, DollarSign, Percent, Calculator } from "lucide-react";

function formatCurrency(value: number): string {
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
  return `$${value.toLocaleString()}`;
}

export default function DiscountedCashFlowSlider() {
  const [fcf, setFcf] = useState(100);       // in millions
  const [growthRate, setGrowthRate] = useState(8);
  const [discountRate, setDiscountRate] = useState(10);

  const TERMINAL_GROWTH = 3;
  const YEARS = 5;

  const result = useMemo(() => {
    const g = growthRate / 100;
    const r = discountRate / 100;
    const tg = TERMINAL_GROWTH / 100;

    const projectedFCFs: number[] = [];
    let pvSum = 0;

    for (let i = 1; i <= YEARS; i++) {
      const projected = fcf * 1e6 * Math.pow(1 + g, i);
      const pv = projected / Math.pow(1 + r, i);
      projectedFCFs.push(projected);
      pvSum += pv;
    }

    const terminalFCF = projectedFCFs[YEARS - 1] * (1 + tg);
    const terminalValue = terminalFCF / (r - tg);
    const pvTerminal = terminalValue / Math.pow(1 + r, YEARS);

    const intrinsicValue = pvSum + pvTerminal;

    return { projectedFCFs, pvSum, pvTerminal, terminalValue, intrinsicValue };
  }, [fcf, growthRate, discountRate]);

  return (
    <div className="my-10 rounded-xl border border-[var(--color-border)] bg-white overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-accent)] to-[#6366f1] px-6 py-4">
        <div className="flex items-center gap-3">
          <Calculator size={20} className="text-white/80" />
          <div>
            <h3 className="text-base font-bold text-white">
              DCF Valuation Model
            </h3>
            <p className="text-xs text-white/70">
              {YEARS}-Year Projection · Terminal Growth {TERMINAL_GROWTH}%
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Inputs */}
          <div className="space-y-6">
            {/* FCF */}
            <SliderInput
              icon={<DollarSign size={16} />}
              label="Free Cash Flow (Year 1)"
              value={fcf}
              min={10}
              max={500}
              step={5}
              suffix="M"
              prefix="$"
              onChange={setFcf}
            />

            {/* Growth Rate */}
            <SliderInput
              icon={<TrendingUp size={16} />}
              label="Expected Growth Rate"
              value={growthRate}
              min={1}
              max={25}
              step={0.5}
              suffix="%"
              onChange={setGrowthRate}
            />

            {/* Discount Rate */}
            <SliderInput
              icon={<Percent size={16} />}
              label="Discount Rate (WACC)"
              value={discountRate}
              min={5}
              max={20}
              step={0.5}
              suffix="%"
              onChange={setDiscountRate}
            />
          </div>

          {/* Output */}
          <div className="flex flex-col justify-between">
            {/* Intrinsic Value */}
            <div className="rounded-xl bg-gradient-to-br from-[var(--color-accent-light)] to-white border border-[var(--color-accent)]/20 p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-2">
                Implied Intrinsic Value
              </p>
              <p className="text-3xl md:text-4xl font-extrabold font-mono text-[var(--color-accent)] tracking-tight">
                {formatCurrency(result.intrinsicValue)}
              </p>
            </div>

            {/* Breakdown */}
            <div className="mt-4 space-y-3">
              <BreakdownRow
                label="PV of FCFs (Yr 1–5)"
                value={formatCurrency(result.pvSum)}
              />
              <BreakdownRow
                label="Terminal Value"
                value={formatCurrency(result.terminalValue)}
              />
              <BreakdownRow
                label="PV of Terminal Value"
                value={formatCurrency(result.pvTerminal)}
              />
            </div>

            {/* Year-by-year */}
            <div className="mt-5 pt-4 border-t border-[var(--color-border)]">
              <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-3">
                Projected FCF
              </p>
              <div className="flex items-end gap-2 h-16">
                {result.projectedFCFs.map((val, i) => {
                  const max = Math.max(...result.projectedFCFs);
                  const pct = (val / max) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t bg-[var(--color-accent)]/20 hover:bg-[var(--color-accent)]/40 transition-colors relative group"
                        style={{ height: `${pct}%`, minHeight: "8px" }}
                      >
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {formatCurrency(val)}
                        </span>
                      </div>
                      <span className="text-[10px] text-[var(--color-muted)] font-mono">
                        Y{i + 1}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function SliderInput({
  icon,
  label,
  value,
  min,
  max,
  step,
  suffix,
  prefix,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  prefix?: string;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="flex items-center gap-2 text-sm font-medium text-[var(--color-foreground)]">
          <span className="text-[var(--color-accent)]">{icon}</span>
          {label}
        </label>
        <span className="font-mono text-sm font-bold text-[var(--color-accent)] bg-[var(--color-accent-light)] px-2.5 py-0.5 rounded-md">
          {prefix}{value}{suffix}
        </span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--color-accent)] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-125
            [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[var(--color-accent)] [&::-moz-range-thumb]:border-none [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
          style={{
            background: `linear-gradient(to right, var(--color-accent) ${pct}%, var(--color-border) ${pct}%)`,
          }}
        />
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-[var(--color-muted)] font-mono">{prefix}{min}{suffix}</span>
          <span className="text-[10px] text-[var(--color-muted)] font-mono">{prefix}{max}{suffix}</span>
        </div>
      </div>
    </div>
  );
}

function BreakdownRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <span className="text-sm font-mono font-semibold text-[var(--color-foreground)]">
        {value}
      </span>
    </div>
  );
}
