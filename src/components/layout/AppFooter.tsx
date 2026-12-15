import type { CalculatorDefaultFallbacks } from '../../types/calculator';
import { formatPln } from '../../utils/formatters';

export interface AppFooterProps {
  fallbacks: CalculatorDefaultFallbacks;
}

export function AppFooter({ fallbacks }: AppFooterProps) {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <span>Domyślne parametry (fallback):</span>
        <p className="flex flex-wrap items-center gap-2 font-medium text-slate-600">
          <span className="rounded-md bg-slate-100 px-2 py-1 tabular-nums">
            Stawka: {formatPln(fallbacks.hourlyRate)}/h
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-1 tabular-nums">
            ZUS społ.: {formatPln(fallbacks.zusSocial)}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-1 tabular-nums">
            FP i FS: {formatPln(fallbacks.laborFund)}
          </span>
          <span className="rounded-md bg-slate-100 px-2 py-1 tabular-nums">
            PIT-28: {fallbacks.taxRatePercent}% (bez VAT)
          </span>
        </p>
      </div>
    </footer>
  );
}
