import {
  AnnualSummarySection,
  AppFooter,
  AppHeader,
  CalculatorParametersForm,
  MonthCalendarPicker,
  MonthlyBreakdownSection,
} from './components';
import { APP_SUBTITLE, APP_TITLE } from './constants/calculator';
import {
  useCalculatorInputs,
  useCalendarNavigation,
  usePit28Calculations,
} from './hooks';

export default function App() {
  const navigation = useCalendarNavigation();

  const inputs = useCalculatorInputs({
    year: navigation.year,
    months: navigation.months,
    selectedMonthIndex: navigation.selectedMonthIndex,
    activeMode: navigation.activeMode,
  });

  const calculations = usePit28Calculations({
    selectedMonthIndex: navigation.selectedMonthIndex,
    hourlyRate: inputs.hourlyRate,
    zusSocial: inputs.zusSocial,
    laborFund: inputs.laborFund,
    totalAnnualHours: inputs.totalAnnualHours,
    resolvedHoursPerMonth: inputs.resolvedHoursPerMonth,
  });

  const { selectedMonthRow } = calculations;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <AppHeader
        title={APP_TITLE}
        subtitle={APP_SUBTITLE}
        activeMode={navigation.activeMode}
        onModeChange={navigation.setActiveMode}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <CalculatorParametersForm
          values={inputs.formValues}
          fallbacks={inputs.fallbacks}
          defaultWorkingHours={selectedMonthRow.month.defaultWorkingHours}
          isCustomWorkingHours={selectedMonthRow.isCustomHours}
          isWorkingHoursDisabled={navigation.activeMode === 'year'}
          onHourlyRateChange={inputs.setHourlyRateInput}
          onZusSocialChange={inputs.setZusSocialInput}
          onLaborFundChange={inputs.setLaborFundInput}
          onWorkingHoursChange={inputs.handleWorkingHoursChange}
          onResetWorkingHours={inputs.handleResetSelectedMonthHours}
        />

        {navigation.activeMode === 'month' ? (
          <>
            <MonthCalendarPicker
              year={navigation.year}
              months={navigation.months}
              selectedMonthIndex={selectedMonthRow.month.monthIndex}
              onYearChange={navigation.setYear}
              onSelectMonth={navigation.setSelectedMonthIndex}
            />

            <MonthlyBreakdownSection
              year={navigation.year}
              month={selectedMonthRow.month}
              hoursWorked={selectedMonthRow.hoursWorked}
              healthBracketLabel={calculations.healthBracket.label}
              summary={selectedMonthRow.summary}
            />
          </>
        ) : (
          <AnnualSummarySection
            year={navigation.year}
            totalHoursWorked={inputs.totalAnnualHours}
            healthBracketLabel={calculations.healthBracket.label}
            annualTotals={calculations.annualTotals}
            monthlyRows={calculations.monthlyRows}
            onYearChange={navigation.setYear}
            onSelectMonth={navigation.selectMonthFromAnnual}
          />
        )}
      </main>

      <AppFooter fallbacks={inputs.fallbacks} />
    </div>
  );
}
