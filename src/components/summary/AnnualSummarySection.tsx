import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type {
  FinancialSummary,
  MonthlyAnnualRow,
} from '../../types/calculator';
import { formatPln } from '../../utils/formatters';
import { AnnualMonthsTable } from './AnnualMonthsTable';
import { SummaryMetricCard } from './SummaryMetricCard';

export interface AnnualSummarySectionProps {
  year: number;
  totalHoursWorked: number;
  healthBracketLabel: string;
  annualTotals: FinancialSummary;
  monthlyRows: MonthlyAnnualRow[];
  onYearChange: (year: number) => void;
  onSelectMonth: (monthIndex: number) => void;
}

export function AnnualSummarySection({
  year,
  totalHoursWorked,
  healthBracketLabel,
  annualTotals,
  monthlyRows,
  onYearChange,
  onSelectMonth,
}: AnnualSummarySectionProps) {
  const netSharePercent =
    annualTotals.grossRevenue > 0
      ? Math.max(
          0,
          (annualTotals.netIncome / annualTotals.grossRevenue) * 100,
        ).toFixed(1)
      : '0.0';

  return (
    <section aria-labelledby="annual-summary-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2
            id="annual-summary-heading"
            className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
          >
            Podsumowanie roczne:{' '}
            <span className="text-indigo-600">Rok {year}</span>
          </h2>

          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              aria-label="Poprzedni rok"
              onClick={() => onYearChange(year - 1)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="px-2 text-sm font-bold tabular-nums text-slate-900">
              {year}
            </span>
            <button
              type="button"
              aria-label="Następny rok"
              onClick={() => onYearChange(year + 1)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            Zdrowotna: {healthBracketLabel}
          </span>
          <span className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-semibold tabular-nums text-slate-700">
            Łącznie {totalHoursWorked} h w roku
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryMetricCard
          label="Przychód roczny (bez VAT)"
          value={formatPln(annualTotals.grossRevenue)}
          helperText={`Łącznie ${totalHoursWorked} h przepracowanych w roku`}
          icon={<Wallet className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="ZUS społeczny (rok)"
          value={formatPln(annualTotals.zusSocial)}
          helperText="Suma 12 składek odliczanych w PIT-28"
          variant="deduction"
          icon={<ShieldCheck className="h-4 w-4 text-amber-500" />}
        />
        <SummaryMetricCard
          label="Składka zdrowotna (rok)"
          value={formatPln(annualTotals.healthInsurance)}
          helperText="50% odliczane od przychodu w PIT-28"
          variant="deduction"
          icon={<HeartPulse className="h-4 w-4 text-rose-500" />}
        />
        <SummaryMetricCard
          label="Fundusz Pracy i FS (rok)"
          value={formatPln(annualTotals.laborFund)}
          helperText={`Łącznie do ZUS w roku: ${formatPln(annualTotals.totalZus)}`}
          variant="deduction"
          icon={<Briefcase className="h-4 w-4 text-slate-500" />}
        />
        <SummaryMetricCard
          label="Ryczałt PIT-28 12% (rok)"
          value={formatPln(annualTotals.incomeTax)}
          helperText={`Suma podstaw PIT-28: ${formatPln(annualTotals.taxBase)}`}
          variant="deduction"
          icon={<Receipt className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="Na rękę łącznie (rok)"
          value={formatPln(annualTotals.netIncome)}
          helperText={`Zostaje ${netSharePercent}% rocznego przychodu`}
          variant="highlight"
          icon={<TrendingUp className="h-4 w-4 text-emerald-600" />}
        />
      </div>

      <AnnualMonthsTable
        rows={monthlyRows}
        totalHoursWorked={totalHoursWorked}
        annualTotals={annualTotals}
        onSelectMonth={onSelectMonth}
      />
    </section>
  );
}
