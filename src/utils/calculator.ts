import {
  HEALTH_INSURANCE_BRACKETS_2026,
  HEALTH_INSURANCE_DEDUCTION_RATE,
} from '../constants/calculator';
import type {
  FinancialSummary,
  HealthInsuranceBracket,
  MonthlyAnnualRow,
} from '../types/calculator';

export interface MonthlyCalculationParams {
  hoursWorked: number;
  hourlyRate: number;
  zusSocial: number;
  laborFund: number;
  healthInsurance: number;
  taxRatePercent: number;
}

export function roundToCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Zaokrąglenie podstawy opodatkowania i podatku do pełnych złotych
 * zgodnie z art. 63 § 1 Ordynacji podatkowej (końcówki >= 50 gr w górę).
 */
export function roundToFullPln(value: number): number {
  if (value <= 0) {
    return 0;
  }
  return Math.floor(value + 0.5 + 1e-9);
}

export function parseFallbackNumber(input: string, fallback: number): number {
  const normalized = input.trim().replace(',', '.');
  if (normalized === '') {
    return fallback;
  }

  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0;
  }

  return parsed;
}

export function resolveHealthInsuranceBracket(
  annualGrossRevenue: number,
): HealthInsuranceBracket {
  for (const bracket of HEALTH_INSURANCE_BRACKETS_2026) {
    if (
      bracket.maxAnnualRevenue === null ||
      annualGrossRevenue <= bracket.maxAnnualRevenue
    ) {
      return bracket;
    }
  }

  return HEALTH_INSURANCE_BRACKETS_2026[
    HEALTH_INSURANCE_BRACKETS_2026.length - 1
  ];
}

/**
 * Wylicza rozliczenie miesięczne dla ryczałtu ewidencjonowanego PIT-28 (12%):
 * - Podstawa PIT-28 = zaokrąglij_do_zł(Przychód - 100% ZUS społecznego - 50% składki zdrowotnej)
 * - Fundusz Pracy (np. 138,47 zł) nie pomniejsza podstawy PIT-28, ale wchodzi w łączny przelew ZUS.
 * - Ryczałt PIT-28 = zaokrąglij_do_zł(Podstawa * 12%)
 */
export function calculateMonthlyPit28Summary({
  hoursWorked,
  hourlyRate,
  zusSocial,
  laborFund,
  healthInsurance,
  taxRatePercent,
}: MonthlyCalculationParams): FinancialSummary {
  const grossRevenue = roundToCents(hoursWorked * hourlyRate);
  const healthDeduction = roundToCents(
    healthInsurance * HEALTH_INSURANCE_DEDUCTION_RATE,
  );

  const rawTaxBase = Math.max(0, grossRevenue - zusSocial - healthDeduction);
  const taxBase = roundToFullPln(rawTaxBase);
  const incomeTax = roundToFullPln(taxBase * (taxRatePercent / 100));

  const totalZus = roundToCents(zusSocial + healthInsurance + laborFund);
  const netIncome = roundToCents(grossRevenue - totalZus - incomeTax);

  return {
    grossRevenue,
    zusSocial: roundToCents(zusSocial),
    healthInsurance: roundToCents(healthInsurance),
    laborFund: roundToCents(laborFund),
    totalZus,
    taxBase,
    incomeTax,
    netIncome,
  };
}

export function calculateAnnualTotals(
  rows: MonthlyAnnualRow[],
): FinancialSummary {
  return rows.reduce<FinancialSummary>(
    (totals, { summary }) => ({
      grossRevenue: roundToCents(totals.grossRevenue + summary.grossRevenue),
      zusSocial: roundToCents(totals.zusSocial + summary.zusSocial),
      healthInsurance: roundToCents(
        totals.healthInsurance + summary.healthInsurance,
      ),
      laborFund: roundToCents(totals.laborFund + summary.laborFund),
      totalZus: roundToCents(totals.totalZus + summary.totalZus),
      taxBase: roundToCents(totals.taxBase + summary.taxBase),
      incomeTax: roundToCents(totals.incomeTax + summary.incomeTax),
      netIncome: roundToCents(totals.netIncome + summary.netIncome),
    }),
    {
      grossRevenue: 0,
      zusSocial: 0,
      healthInsurance: 0,
      laborFund: 0,
      totalZus: 0,
      taxBase: 0,
      incomeTax: 0,
      netIncome: 0,
    },
  );
}
