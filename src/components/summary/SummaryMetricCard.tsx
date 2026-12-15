export interface SummaryMetricCardProps {
  label: string;
  value: string;
  helperText?: string;
}

export function SummaryMetricCard({
  label,
  value,
  helperText,
}: SummaryMetricCardProps) {
  return (
    <article>
      <h3>{label}</h3>
      <p>{value}</p>
      {helperText ? <small>{helperText}</small> : null}
    </article>
  );
}
