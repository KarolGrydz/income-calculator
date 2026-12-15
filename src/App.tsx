import {
  AnnualSummarySection,
  AppFooter,
  AppHeader,
  CalculatorParametersForm,
  MonthCalendarPicker,
  MonthlyBreakdownSection,
} from './components';
import {
  APP_SUBTITLE,
  APP_TITLE,
  DEFAULT_CALCULATOR_FALLBACKS,
  DEFAULT_CALCULATOR_YEAR,
  DEFAULT_VIEW_MODE,
  EMPTY_FINANCIAL_SUMMARY,
  INITIAL_FORM_VALUES,
  NOOP,
  PLACEHOLDER_ANNUAL_ROWS,
  PLACEHOLDER_MONTH,
  PLACEHOLDER_MONTHS,
} from './constants/calculator';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <AppHeader
        title={APP_TITLE}
        subtitle={APP_SUBTITLE}
        activeMode={DEFAULT_VIEW_MODE}
        onModeChange={NOOP}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <CalculatorParametersForm
          values={INITIAL_FORM_VALUES}
          fallbacks={DEFAULT_CALCULATOR_FALLBACKS}
          defaultWorkingHours={PLACEHOLDER_MONTH.defaultWorkingHours}
          isWorkingHoursDisabled={false}
          onHourlyRateChange={NOOP}
          onZusSocialChange={NOOP}
          onWorkingHoursChange={NOOP}
        />

        <MonthCalendarPicker
          year={DEFAULT_CALCULATOR_YEAR}
          months={PLACEHOLDER_MONTHS}
          selectedMonthIndex={PLACEHOLDER_MONTH.monthIndex}
          onYearChange={NOOP}
          onSelectMonth={NOOP}
        />

        <MonthlyBreakdownSection
          year={DEFAULT_CALCULATOR_YEAR}
          month={PLACEHOLDER_MONTH}
          hoursWorked={PLACEHOLDER_MONTH.defaultWorkingHours}
          summary={EMPTY_FINANCIAL_SUMMARY}
        />

        <AnnualSummarySection
          year={DEFAULT_CALCULATOR_YEAR}
          totalHoursWorked={PLACEHOLDER_MONTH.defaultWorkingHours}
          annualTotals={EMPTY_FINANCIAL_SUMMARY}
          monthlyRows={PLACEHOLDER_ANNUAL_ROWS}
          onSelectMonth={NOOP}
        />
      </main>

      <AppFooter fallbacks={DEFAULT_CALCULATOR_FALLBACKS} />
    </div>
  );
}
