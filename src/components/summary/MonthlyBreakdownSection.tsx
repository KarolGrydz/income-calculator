import {
  Briefcase,
  HeartPulse,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type {
  CalendarMonthItem,
  FinancialSummary,
} from '../../types/calculator';
import { formatPln } from '../../utils/formatters';
import { SummaryMetricCard } from './SummaryMetricCard';

export interface MonthlyBreakdownSectionProps {
  year: number;
  month: CalendarMonthItem;
  hoursWorked: number;
  healthBracketLabel: string;
  summary: FinancialSummary;
}

export function MonthlyBreakdownSection({
  year,
  month,
  hoursWorked,
  healthBracketLabel,
  summary,
}: MonthlyBreakdownSectionProps) {
  const netSharePercent =
    summary.grossRevenue > 0
      ? Math.max(0, (summary.netIncome / summary.grossRevenue) * 100).toFixed(1)
      : '0.0';

  return (
    <section aria-labelledby="monthly-breakdown-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="monthly-breakdown-heading"
          className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
        >
          Rozliczenie miesiąca:{' '}
          <span className="text-indigo-600">
            {month.name} {year}
          </span>
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            Zdrowotna: {healthBracketLabel}
          </span>
          <span className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-medium tabular-nums text-slate-700">
            {month.workingDays} dni roboczych • {hoursWorked} h
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryMetricCard
          label="Przychód (bez VAT)"
          value={formatPln(summary.grossRevenue)}
          helperText={`${month.workingDays} dni kalendarzowych (${hoursWorked} h przepracowane)`}
          icon={<Wallet className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="ZUS społeczny"
          value={formatPln(summary.zusSocial)}
          helperText="100% odliczane od przychodu w PIT-28"
          variant="deduction"
          icon={<ShieldCheck className="h-4 w-4 text-amber-500" />}
        />
        <SummaryMetricCard
          label="Składka zdrowotna"
          value={formatPln(summary.healthInsurance)}
          helperText="50% odliczane od przychodu w PIT-28"
          variant="deduction"
          icon={<HeartPulse className="h-4 w-4 text-rose-500" />}
        />
        <SummaryMetricCard
          label="Fundusz Pracy i FS"
          value={formatPln(summary.laborFund)}
          helperText={`Łączny przelew do ZUS: ${formatPln(summary.totalZus)}`}
          variant="deduction"
          icon={<Briefcase className="h-4 w-4 text-slate-500" />}
        />
        <SummaryMetricCard
          label="Podatek ryczałt PIT-28 (12%)"
          value={formatPln(summary.incomeTax)}
          helperText={`Podstawa opodatkowania: ${formatPln(summary.taxBase)}`}
          variant="deduction"
          icon={<Receipt className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="Kwota na rękę (Netto)"
          value={formatPln(summary.netIncome)}
          helperText={`Zostaje ${netSharePercent}% przychodu po ZUS i PIT-28`}
          variant="highlight"
          icon={<TrendingUp className="h-4 w-4 text-emerald-600" />}
        />
      </div>
    </section>
  );
}
