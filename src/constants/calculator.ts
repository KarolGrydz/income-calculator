import type {
  CalculatorDefaultFallbacks,
  HealthInsuranceBracket,
  ViewMode,
} from '../types/calculator';

export const APP_TITLE = 'Kalkulator B2B IT';
export const APP_SUBTITLE =
  'Ryczałt ewidencjonowany 12% (PIT-28, bez VAT)';

export const DEFAULT_VIEW_MODE: ViewMode = 'month';

export const DEFAULT_CALCULATOR_FALLBACKS: CalculatorDefaultFallbacks = {
  hourlyRate: 110,
  zusSocial: 1649.82,
  laborFund: 138.47,
  taxRatePercent: 12,
};

export const HEALTH_INSURANCE_DEDUCTION_RATE = 0.5;

export const HEALTH_INSURANCE_BRACKETS_2026: readonly HealthInsuranceBracket[] =
  [
    {
      maxAnnualRevenue: 60_000,
      monthlyAmount: 498.35,
      label: 'I próg (do 60 tys. zł/rok)',
    },
    {
      maxAnnualRevenue: 300_000,
      monthlyAmount: 830.58,
      label: 'II próg (60–300 tys. zł/rok)',
    },
    {
      maxAnnualRevenue: null,
      monthlyAmount: 1495.04,
      label: 'III próg (powyżej 300 tys. zł/rok)',
    },
  ];
