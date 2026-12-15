import { DEFAULT_CALCULATOR_FALLBACKS } from '../constants/calculator';
import type {
  MonthlyAnnualRow,
  ResolvedMonthHours,
} from '../types/calculator';
import {
  calculateAnnualTotals,
  calculateMonthlyPit28Summary,
  resolveHealthInsuranceBracket,
} from '../utils/calculator';

export interface UsePit28CalculationsParams {
  selectedMonthIndex: number;
  hourlyRate: number;
  zusSocial: number;
  laborFund: number;
  totalAnnualHours: number;
  resolvedHoursPerMonth: ResolvedMonthHours[];
}

export function usePit28Calculations({
  selectedMonthIndex,
  hourlyRate,
  zusSocial,
  laborFund,
  totalAnnualHours,
  resolvedHoursPerMonth,
}: UsePit28CalculationsParams) {
  const estimatedAnnualGrossRevenue = totalAnnualHours * hourlyRate;
  const healthBracket = resolveHealthInsuranceBracket(
    estimatedAnnualGrossRevenue,
  );

  const monthlyRows: MonthlyAnnualRow[] = resolvedHoursPerMonth.map(
    ({ month, hoursWorked, isCustomHours }) => ({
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
    }),
  );

  const annualTotals = calculateAnnualTotals(monthlyRows);
  const selectedMonthRow = monthlyRows[selectedMonthIndex] ?? monthlyRows[0];

  return {
    healthBracket,
    monthlyRows,
    annualTotals,
    selectedMonthRow,
  };
}
