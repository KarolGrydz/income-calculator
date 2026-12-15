import {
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
import { AnnualMonthsTable } from './AnnualMonthsTable';
import { SummaryMetricCard } from './SummaryMetricCard';

export interface AnnualSummarySectionProps {
  year: number;
  totalHoursWorked: number;
  annualTotals: FinancialSummary;
  monthlyRows: MonthlyAnnualRow[];
  onSelectMonth: (monthIndex: number) => void;
}

export function AnnualSummarySection({
  year,
  totalHoursWorked,
  annualTotals,
  monthlyRows,
  onSelectMonth,
}: AnnualSummarySectionProps) {
  return (
    <section aria-labelledby="annual-summary-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="annual-summary-heading"
          className="text-base font-bold tracking-tight text-slate-900 sm:text-lg"
        >
          Podsumowanie roczne:{' '}
          <span className="text-indigo-600">Rok {year}</span>
        </h2>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tabular-nums text-indigo-700">
          Łącznie {totalHoursWorked} h w roku
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <SummaryMetricCard
          label="Przychód roczny (bez VAT)"
          value={`${annualTotals.grossRevenue} PLN`}
          helperText={`Łącznie ${totalHoursWorked} h w roku`}
          icon={<Wallet className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="ZUS społeczny (rok)"
          value={`${annualTotals.zusSocial} PLN`}
          helperText="Suma 12 składek"
          variant="deduction"
          icon={<ShieldCheck className="h-4 w-4 text-amber-500" />}
        />
        <SummaryMetricCard
          label="Składka zdrowotna (rok)"
          value={`${annualTotals.healthInsurance} PLN`}
          helperText="Zależna od progu przychodu"
          variant="deduction"
          icon={<HeartPulse className="h-4 w-4 text-rose-500" />}
        />
        <SummaryMetricCard
          label="Ryczałt 12% (rok)"
          value={`${annualTotals.incomeTax} PLN`}
          helperText="Łączny podatek dochodowy"
          variant="deduction"
          icon={<Receipt className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="Na rękę łącznie (rok)"
          value={`${annualTotals.netIncome} PLN`}
          helperText="Roczny dochód netto"
          variant="highlight"
          icon={<TrendingUp className="h-4 w-4 text-emerald-600" />}
        />
      </div>

      <AnnualMonthsTable rows={monthlyRows} onSelectMonth={onSelectMonth} />
    </section>
  );
}
