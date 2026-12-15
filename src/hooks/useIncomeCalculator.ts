import { useMemo, useState } from 'react';
import {
  DEFAULT_CALCULATOR_FALLBACKS,
  DEFAULT_VIEW_MODE,
} from '../constants/calculator';
import type {
  CalculatorFormValues,
  MonthlyAnnualRow,
  ViewMode,
} from '../types/calculator';
import { buildCalendarMonthsForYear } from '../utils/calendar';
import {
  calculateAnnualTotals,
  calculateMonthlyPit28Summary,
  parseFallbackNumber,
  resolveHealthInsuranceBracket,
} from '../utils/calculator';

function buildMonthHoursKey(year: number, monthIndex: number): string {
  return `${year}-${monthIndex}`;
}

export function useIncomeCalculator() {
  const now = new Date();
  const [activeMode, setActiveMode] = useState<ViewMode>(DEFAULT_VIEW_MODE);
  const [year, setYear] = useState<number>(now.getFullYear());
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(
    now.getMonth(),
  );

  const [hourlyRateInput, setHourlyRateInput] = useState<string>('');
  const [zusSocialInput, setZusSocialInput] = useState<string>('');
  const [laborFundInput, setLaborFundInput] = useState<string>('');
  const [customHoursByMonth, setCustomHoursByMonth] = useState<
    Record<string, string>
  >({});

  const months = useMemo(() => buildCalendarMonthsForYear(year), [year]);

  const hourlyRate = parseFallbackNumber(
    hourlyRateInput,
    DEFAULT_CALCULATOR_FALLBACKS.hourlyRate,
  );
  const zusSocial = parseFallbackNumber(
    zusSocialInput,
    DEFAULT_CALCULATOR_FALLBACKS.zusSocial,
  );
  const laborFund = parseFallbackNumber(
    laborFundInput,
    DEFAULT_CALCULATOR_FALLBACKS.laborFund,
  );

  const resolvedHoursPerMonth = useMemo(
    () =>
      months.map((month) => {
        const rawInput =
          customHoursByMonth[buildMonthHoursKey(year, month.monthIndex)] ?? '';
        const isCustomHours = rawInput.trim() !== '';
        const hoursWorked = parseFallbackNumber(
          rawInput,
          month.defaultWorkingHours,
        );

        return {
          month,
          rawInput,
          isCustomHours,
          hoursWorked,
        };
      }),
    [customHoursByMonth, months, year],
  );

  const totalAnnualHours = useMemo(
    () =>
      resolvedHoursPerMonth.reduce((sum, item) => sum + item.hoursWorked, 0),
    [resolvedHoursPerMonth],
  );

  const estimatedAnnualGrossRevenue = totalAnnualHours * hourlyRate;
  const healthBracket = resolveHealthInsuranceBracket(
    estimatedAnnualGrossRevenue,
  );

  const monthlyRows: MonthlyAnnualRow[] = useMemo(
    () =>
      resolvedHoursPerMonth.map(({ month, hoursWorked, isCustomHours }) => ({
        month,
        hoursWorked,
        isCustomHours,
        summary: calculateMonthlyPit28Summary({
          hoursWorked,
          hourlyRate,
          zusSocial,
          laborFund,
          healthInsurance: healthBracket.monthlyAmount,
          taxRatePercent: DEFAULT_CALCULATOR_FALLBACKS.taxRatePercent,
        }),
      })),
    [
      healthBracket.monthlyAmount,
      hourlyRate,
      laborFund,
      resolvedHoursPerMonth,
      zusSocial,
    ],
  );

  const annualTotals = useMemo(
    () => calculateAnnualTotals(monthlyRows),
    [monthlyRows],
  );

  const selectedMonthRow =
    monthlyRows[selectedMonthIndex] ?? monthlyRows[0];

  const currentMonthHoursKey = buildMonthHoursKey(
    year,
    selectedMonthRow.month.monthIndex,
  );
  const workingHoursInput =
    activeMode === 'year'
      ? String(totalAnnualHours)
      : (customHoursByMonth[currentMonthHoursKey] ?? '');

  const formValues: CalculatorFormValues = {
    hourlyRateInput,
    zusSocialInput,
    laborFundInput,
    workingHoursInput,
  };

  const handleWorkingHoursChange = (value: string) => {
    setCustomHoursByMonth((prev) => ({
      ...prev,
      [currentMonthHoursKey]: value,
    }));
  };

  const handleResetSelectedMonthHours = () => {
    setCustomHoursByMonth((prev) => {
      const next = { ...prev };
      delete next[currentMonthHoursKey];
      return next;
    });
  };

  const handleSelectMonthFromAnnual = (monthIndex: number) => {
    setSelectedMonthIndex(monthIndex);
    setActiveMode('month');
  };

  return {
    activeMode,
    setActiveMode,
    year,
    setYear,
    months,
    selectedMonthIndex: selectedMonthRow.month.monthIndex,
    setSelectedMonthIndex,
    formValues,
    fallbacks: DEFAULT_CALCULATOR_FALLBACKS,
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
  };
}
