import {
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
import { SummaryMetricCard } from './SummaryMetricCard';

export interface MonthlyBreakdownSectionProps {
  year: number;
  month: CalendarMonthItem;
  hoursWorked: number;
  summary: FinancialSummary;
}

export function MonthlyBreakdownSection({
  year,
  month,
  hoursWorked,
  summary,
}: MonthlyBreakdownSectionProps) {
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
        <span className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-medium tabular-nums text-slate-700">
          {month.workingDays} dni roboczych • {hoursWorked} h
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        <SummaryMetricCard
          label="Przychód (bez VAT)"
          value={`${summary.grossRevenue} PLN`}
          helperText={`${month.workingDays} dni roboczych (${hoursWorked} h)`}
          icon={<Wallet className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="ZUS społeczny"
          value={`${summary.zusSocial} PLN`}
          helperText="Odliczany od przychodu"
          variant="deduction"
          icon={<ShieldCheck className="h-4 w-4 text-amber-500" />}
        />
        <SummaryMetricCard
          label="Składka zdrowotna"
          value={`${summary.healthInsurance} PLN`}
          helperText="50% odliczane od podstawy"
          variant="deduction"
          icon={<HeartPulse className="h-4 w-4 text-rose-500" />}
        />
        <SummaryMetricCard
          label="Podatek ryczałt (12%)"
          value={`${summary.incomeTax} PLN`}
          helperText="Stawka dla usług IT"
          variant="deduction"
          icon={<Receipt className="h-4 w-4 text-indigo-500" />}
        />
        <SummaryMetricCard
          label="Kwota na rękę (Netto)"
          value={`${summary.netIncome} PLN`}
          helperText="Czysty zysk po ZUS i PIT"
          variant="highlight"
          icon={<TrendingUp className="h-4 w-4 text-emerald-600" />}
        />
      </div>
    </section>
  );
}
