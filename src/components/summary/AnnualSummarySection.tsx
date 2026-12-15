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
    <section aria-labelledby="annual-summary-heading">
      <h2 id="annual-summary-heading">Podsumowanie roczne ({year})</h2>

      <div>
        <SummaryMetricCard
          label="Przychód roczny (bez VAT)"
          value={`${annualTotals.grossRevenue} PLN`}
          helperText={`Łącznie ${totalHoursWorked} h w roku`}
        />
        <SummaryMetricCard
          label="ZUS społeczny (rok)"
          value={`${annualTotals.zusSocial} PLN`}
        />
        <SummaryMetricCard
          label="Składka zdrowotna (rok)"
          value={`${annualTotals.healthInsurance} PLN`}
        />
        <SummaryMetricCard
          label="Ryczałt 12% (rok)"
          value={`${annualTotals.incomeTax} PLN`}
        />
        <SummaryMetricCard
          label="Na rękę łącznie (rok)"
          value={`${annualTotals.netIncome} PLN`}
        />
      </div>

      <AnnualMonthsTable rows={monthlyRows} onSelectMonth={onSelectMonth} />
    </section>
  );
}
