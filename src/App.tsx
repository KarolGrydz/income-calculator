import {
  AnnualSummarySection,
  AppFooter,
  AppHeader,
  CalculatorParametersForm,
  MonthCalendarPicker,
  MonthlyBreakdownSection,
} from './components';
import { APP_SUBTITLE, APP_TITLE } from './constants/calculator';
import { useIncomeCalculator } from './hooks/useIncomeCalculator';

export default function App() {
  const {
    activeMode,
    setActiveMode,
    year,
    setYear,
    months,
    selectedMonthIndex,
    setSelectedMonthIndex,
    formValues,
    fallbacks,
    healthBracket,
    selectedMonthRow,
    totalAnnualHours,
    monthlyRows,
    annualTotals,
    setHourlyRateInput,
    setZusSocialInput,
    setLaborFundInput,
    handleWorkingHoursChange,
    handleResetSelectedMonthHours,
    handleSelectMonthFromAnnual,
  } = useIncomeCalculator();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <AppHeader
        title={APP_TITLE}
        subtitle={APP_SUBTITLE}
        activeMode={activeMode}
        onModeChange={setActiveMode}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <CalculatorParametersForm
          values={formValues}
          fallbacks={fallbacks}
          defaultWorkingHours={selectedMonthRow.month.defaultWorkingHours}
          isCustomWorkingHours={selectedMonthRow.isCustomHours}
          isWorkingHoursDisabled={activeMode === 'year'}
          onHourlyRateChange={setHourlyRateInput}
          onZusSocialChange={setZusSocialInput}
          onLaborFundChange={setLaborFundInput}
          onWorkingHoursChange={handleWorkingHoursChange}
          onResetWorkingHours={handleResetSelectedMonthHours}
        />

        {activeMode === 'month' ? (
          <>
            <MonthCalendarPicker
              year={year}
              months={months}
              selectedMonthIndex={selectedMonthIndex}
              onYearChange={setYear}
              onSelectMonth={setSelectedMonthIndex}
            />

            <MonthlyBreakdownSection
              year={year}
              month={selectedMonthRow.month}
              hoursWorked={selectedMonthRow.hoursWorked}
              healthBracketLabel={healthBracket.label}
              summary={selectedMonthRow.summary}
            />
          </>
        ) : (
          <AnnualSummarySection
            year={year}
            totalHoursWorked={totalAnnualHours}
            healthBracketLabel={healthBracket.label}
            annualTotals={annualTotals}
            monthlyRows={monthlyRows}
            onYearChange={setYear}
            onSelectMonth={handleSelectMonthFromAnnual}
          />
        )}
      </main>

      <AppFooter fallbacks={fallbacks} />
    </div>
  );
}
