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
    <section aria-labelledby="monthly-breakdown-heading">
      <h2 id="monthly-breakdown-heading">
        Rozliczenie miesiąca: {month.name} {year}
      </h2>

      <div>
        <SummaryMetricCard
          label="Przychód (bez VAT)"
          value={`${summary.grossRevenue} PLN`}
          helperText={`${month.workingDays} dni roboczych (${hoursWorked} h)`}
        />
        <SummaryMetricCard
          label="ZUS społeczny"
          value={`${summary.zusSocial} PLN`}
        />
        <SummaryMetricCard
          label="Składka zdrowotna"
          value={`${summary.healthInsurance} PLN`}
        />
        <SummaryMetricCard
          label="Podatek ryczałt (12%)"
          value={`${summary.incomeTax} PLN`}
        />
        <SummaryMetricCard
          label="Kwota na rękę (Netto)"
          value={`${summary.netIncome} PLN`}
        />
      </div>
    </section>
  );
}
