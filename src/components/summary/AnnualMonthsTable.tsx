import { ArrowUpRight } from 'lucide-react';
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
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <caption className="sr-only">
            Zestawienie miesięczne w skali roku
          </caption>
          <thead className="bg-slate-50/90">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Miesiąc
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Godziny
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Przychód
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                ZUS społeczny
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Zdrowotna
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Ryczałt 12%
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-emerald-700"
              >
                Na rękę
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Akcja
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((row) => (
              <tr
                key={row.month.monthIndex}
                className="transition-colors hover:bg-slate-50/80"
              >
                <th
                  scope="row"
                  className="whitespace-nowrap px-4 py-3 text-left font-semibold text-slate-900"
                >
                  {row.month.name}
                </th>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {row.hoursWorked} h
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-medium tabular-nums text-slate-900">
                  {row.summary.grossRevenue} PLN
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {row.summary.zusSocial} PLN
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {row.summary.healthInsurance} PLN
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {row.summary.incomeTax} PLN
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-bold tabular-nums text-emerald-700">
                  {row.summary.netIncome} PLN
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onSelectMonth(row.month.monthIndex)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600"
                  >
                    <span>Szczegóły</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
