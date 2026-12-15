export type ViewMode = 'month' | 'year';

export interface CalendarMonthItem {
  monthIndex: number;
  name: string;
  shortName: string;
  workingDays: number;
  defaultWorkingHours: number;
}

export interface ResolvedMonthHours {
  month: CalendarMonthItem;
  rawInput: string;
  isCustomHours: boolean;
  hoursWorked: number;
}

export interface CalculatorFormValues {
  hourlyRateInput: string;
  zusSocialInput: string;
  laborFundInput: string;
  workingHoursInput: string;
}

export interface CalculatorDefaultFallbacks {
  hourlyRate: number;
  zusSocial: number;
  laborFund: number;
  taxRatePercent: number;
}

export interface HealthInsuranceBracket {
  maxAnnualRevenue: number | null;
  monthlyAmount: number;
  label: string;
}

export interface FinancialSummary {
  grossRevenue: number;
  zusSocial: number;
  healthInsurance: number;
  laborFund: number;
  totalZus: number;
  taxBase: number;
  incomeTax: number;
  netIncome: number;
}

export interface MonthlyAnnualRow {
  month: CalendarMonthItem;
  hoursWorked: number;
  isCustomHours: boolean;
  summary: FinancialSummary;
}
