import type { MonthlyAnnualRow } from '../../types/calculator';

export interface AnnualMonthsTableProps {
  rows: MonthlyAnnualRow[];
  onSelectMonth: (monthIndex: number) => void;
}

export function AnnualMonthsTable({
  rows,
  onSelectMonth,
}: AnnualMonthsTableProps) {
  return (
    <table>
      <caption>Zestawienie miesięczne w skali roku</caption>
      <thead>
        <tr>
          <th scope="col">Miesiąc</th>
          <th scope="col">Godziny</th>
          <th scope="col">Przychód</th>
          <th scope="col">ZUS społeczny</th>
          <th scope="col">Składka zdrowotna</th>
          <th scope="col">Ryczałt 12%</th>
          <th scope="col">Na rękę</th>
          <th scope="col">Akcja</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.month.monthIndex}>
            <th scope="row">{row.month.name}</th>
            <td>{row.hoursWorked} h</td>
            <td>{row.summary.grossRevenue} PLN</td>
            <td>{row.summary.zusSocial} PLN</td>
            <td>{row.summary.healthInsurance} PLN</td>
            <td>{row.summary.incomeTax} PLN</td>
            <td>{row.summary.netIncome} PLN</td>
            <td>
              <button
                type="button"
                onClick={() => onSelectMonth(row.month.monthIndex)}
              >
                Szczegóły
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
