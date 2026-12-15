import { useState } from 'react';
import { DEFAULT_CALCULATOR_FALLBACKS } from '../constants/calculator';
import type {
  CalculatorFormValues,
  CalendarMonthItem,
  ResolvedMonthHours,
  ViewMode,
} from '../types/calculator';
import { parseFallbackNumber } from '../utils/calculator';

export interface UseCalculatorInputsParams {
  year: number;
  months: CalendarMonthItem[];
  selectedMonthIndex: number;
  activeMode: ViewMode;
}

function buildMonthHoursKey(year: number, monthIndex: number): string {
  return `${year}-${monthIndex}`;
}

export function useCalculatorInputs({
  year,
  months,
  selectedMonthIndex,
  activeMode,
}: UseCalculatorInputsParams) {
  const [hourlyRateInput, setHourlyRateInput] = useState<string>('');
  const [zusSocialInput, setZusSocialInput] = useState<string>('');
  const [laborFundInput, setLaborFundInput] = useState<string>('');
  const [customHoursByMonth, setCustomHoursByMonth] = useState<
    Record<string, string>
  >({});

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

  const resolvedHoursPerMonth: ResolvedMonthHours[] = months.map((month) => {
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
  });

  const totalAnnualHours = resolvedHoursPerMonth.reduce(
    (sum, item) => sum + item.hoursWorked,
    0,
  );

  const selectedMonthHours =
    resolvedHoursPerMonth[selectedMonthIndex] ?? resolvedHoursPerMonth[0];

  const currentMonthHoursKey = buildMonthHoursKey(
    year,
    selectedMonthHours.month.monthIndex,
  );

  const workingHoursInput =
    activeMode === 'year'
      ? String(totalAnnualHours)
      : selectedMonthHours.rawInput;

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

  return {
    fallbacks: DEFAULT_CALCULATOR_FALLBACKS,
    formValues,
    hourlyRate,
    zusSocial,
    laborFund,
    resolvedHoursPerMonth,
    totalAnnualHours,
    setHourlyRateInput,
    setZusSocialInput,
    setLaborFundInput,
    handleWorkingHoursChange,
    handleResetSelectedMonthHours,
  };
}
