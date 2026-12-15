import type { CalculatorDefaultFallbacks } from '../../types/calculator';

export interface AppFooterProps {
  fallbacks: CalculatorDefaultFallbacks;
}

export function AppFooter({ fallbacks }: AppFooterProps) {
  return (
    <footer>
      <p>
        Domyślne założenia: stawka {fallbacks.hourlyRate} zł/h | ZUS społeczny{' '}
        {fallbacks.zusSocial} zł | Ryczałt IT {fallbacks.taxRatePercent}% (bez VAT)
      </p>
    </footer>
  );
}
