export type ViewMode = 'month' | 'year';

export interface CalendarMonthItem {
  monthIndex: number;
  name: string;
  shortName: string;
  workingDays: number;
  defaultWorkingHours: number;
}

export interface CalculatorFormValues {
  hourlyRateInput: string;
  zusSocialInput: string;
  workingHoursInput: string;
}

export interface CalculatorDefaultFallbacks {
  hourlyRate: number;
  zusSocial: number;
  taxRatePercent: number;
}

export interface FinancialSummary {
  grossRevenue: number;
  zusSocial: number;
  healthInsurance: number;
  incomeTax: number;
  netIncome: number;
}

export interface MonthlyAnnualRow {
  month: CalendarMonthItem;
  hoursWorked: number;
  summary: FinancialSummary;
}
