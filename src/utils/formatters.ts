const plnCurrencyFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPln(amount: number): string {
  return plnCurrencyFormatter.format(amount);
}
