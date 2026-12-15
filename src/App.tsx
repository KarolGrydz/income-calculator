import {
  AnnualSummarySection,
  AppFooter,
  AppHeader,
  CalculatorParametersForm,
  MonthCalendarPicker,
  MonthlyBreakdownSection,
} from './components';
import type {
  CalculatorDefaultFallbacks,
  CalculatorFormValues,
  CalendarMonthItem,
  FinancialSummary,
  MonthlyAnnualRow,
  ViewMode,
} from './types/calculator';

const PLACEHOLDER_FALLBACKS: CalculatorDefaultFallbacks = {
  hourlyRate: 110,
  zusSocial: 1649.82,
  taxRatePercent: 12,
};

const PLACEHOLDER_MONTH: CalendarMonthItem = {
  monthIndex: 0,
  name: 'Styczeń',
  shortName: 'Sty',
  workingDays: 20,
  defaultWorkingHours: 160,
};

const PLACEHOLDER_FORM_VALUES: CalculatorFormValues = {
  hourlyRateInput: '',
  zusSocialInput: '',
  workingHoursInput: '',
};

const PLACEHOLDER_SUMMARY: FinancialSummary = {
  grossRevenue: 0,
  zusSocial: 0,
  healthInsurance: 0,
  incomeTax: 0,
  netIncome: 0,
};

const PLACEHOLDER_ANNUAL_ROWS: MonthlyAnnualRow[] = [
  {
    month: PLACEHOLDER_MONTH,
    hoursWorked: 160,
    summary: PLACEHOLDER_SUMMARY,
  },
];

const noop = () => undefined;

export default function App() {
  const activeMode: ViewMode = 'month';

  return (
    <div>
      <AppHeader
        title="Kalkulator B2B IT"
        subtitle="Ryczałt ewidencjonowany 12% (bez VAT)"
        activeMode={activeMode}
        onModeChange={noop}
      />

      <main>
        <CalculatorParametersForm
          values={PLACEHOLDER_FORM_VALUES}
          fallbacks={PLACEHOLDER_FALLBACKS}
          defaultWorkingHours={PLACEHOLDER_MONTH.defaultWorkingHours}
          isWorkingHoursDisabled={false}
          onHourlyRateChange={noop}
          onZusSocialChange={noop}
          onWorkingHoursChange={noop}
        />

        <MonthCalendarPicker
          year={2026}
          months={[PLACEHOLDER_MONTH]}
          selectedMonthIndex={PLACEHOLDER_MONTH.monthIndex}
          onYearChange={noop}
          onSelectMonth={noop}
        />

        <MonthlyBreakdownSection
          year={2026}
          month={PLACEHOLDER_MONTH}
          hoursWorked={PLACEHOLDER_MONTH.defaultWorkingHours}
          summary={PLACEHOLDER_SUMMARY}
        />

        <AnnualSummarySection
          year={2026}
          totalHoursWorked={PLACEHOLDER_MONTH.defaultWorkingHours}
          annualTotals={PLACEHOLDER_SUMMARY}
          monthlyRows={PLACEHOLDER_ANNUAL_ROWS}
          onSelectMonth={noop}
        />
      </main>

      <AppFooter fallbacks={PLACEHOLDER_FALLBACKS} />
    </div>
  );
}
