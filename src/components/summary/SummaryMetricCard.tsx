import type { ReactNode } from 'react';

export type SummaryMetricVariant = 'default' | 'highlight' | 'deduction';

export interface SummaryMetricCardProps {
  label: string;
  value: string;
  helperText?: string;
  variant?: SummaryMetricVariant;
  icon?: ReactNode;
}

const VARIANT_CONTAINER_STYLES: Record<SummaryMetricVariant, string> = {
  default: 'border-slate-200/80 bg-white text-slate-900',
  deduction: 'border-slate-200/80 bg-slate-50/70 text-slate-900',
  highlight:
    'border-emerald-500/30 bg-gradient-to-br from-emerald-50/90 to-white text-slate-900 ring-1 ring-emerald-500/20',
};

const VARIANT_VALUE_STYLES: Record<SummaryMetricVariant, string> = {
  default: 'text-slate-900',
  deduction: 'text-slate-800',
  highlight: 'text-emerald-700',
};

export function SummaryMetricCard({
  label,
  value,
  helperText,
  variant = 'default',
  icon,
}: SummaryMetricCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition ${VARIANT_CONTAINER_STYLES[variant]}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </h3>
        {icon ? <span className="text-slate-400">{icon}</span> : null}
      </div>

      <p
        className={`mt-2 text-xl font-bold tracking-tight tabular-nums sm:text-2xl ${VARIANT_VALUE_STYLES[variant]}`}
      >
        {value}
      </p>

      {helperText ? (
        <small className="mt-1.5 text-xs text-slate-500">{helperText}</small>
      ) : null}
    </article>
  );
}
