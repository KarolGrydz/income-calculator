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
    <div>
      <AppHeader
        title={APP_TITLE}
        subtitle={APP_SUBTITLE}
        activeMode={DEFAULT_VIEW_MODE}
        onModeChange={NOOP}
      />

      <main>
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
