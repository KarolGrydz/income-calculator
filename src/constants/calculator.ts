import type {
  CalculatorDefaultFallbacks,
  CalculatorFormValues,
  CalendarMonthItem,
  FinancialSummary,
  MonthlyAnnualRow,
  ViewMode,
} from '../types/calculator';

export const APP_TITLE = 'Kalkulator B2B IT';
export const APP_SUBTITLE = 'Ryczałt ewidencjonowany 12% (bez VAT)';

export const DEFAULT_CALCULATOR_YEAR = 2026;
export const DEFAULT_VIEW_MODE: ViewMode = 'month';

export const DEFAULT_CALCULATOR_FALLBACKS: CalculatorDefaultFallbacks = {
  hourlyRate: 110,
  zusSocial: 1649.82,
  taxRatePercent: 12,
};

export const INITIAL_FORM_VALUES: CalculatorFormValues = {
  hourlyRateInput: '',
  zusSocialInput: '',
  workingHoursInput: '',
};

export const EMPTY_FINANCIAL_SUMMARY: FinancialSummary = {
  grossRevenue: 0,
  zusSocial: 0,
  healthInsurance: 0,
  incomeTax: 0,
  netIncome: 0,
};

export const PLACEHOLDER_MONTH: CalendarMonthItem = {
  monthIndex: 0,
  name: 'Styczeń',
  shortName: 'Sty',
  workingDays: 20,
  defaultWorkingHours: 160,
};

export const PLACEHOLDER_MONTHS: CalendarMonthItem[] = [PLACEHOLDER_MONTH];

export const PLACEHOLDER_ANNUAL_ROWS: MonthlyAnnualRow[] = [
  {
    month: PLACEHOLDER_MONTH,
    hoursWorked: PLACEHOLDER_MONTH.defaultWorkingHours,
    summary: EMPTY_FINANCIAL_SUMMARY,
  },
];

export const NOOP = (): void => undefined;
