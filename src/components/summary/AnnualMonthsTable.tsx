import { ArrowUpRight } from 'lucide-react';
import type {
  FinancialSummary,
  MonthlyAnnualRow,
} from '../../types/calculator';
import { formatPln } from '../../utils/formatters';

export interface AnnualMonthsTableProps {
  rows: MonthlyAnnualRow[];
  totalHoursWorked: number;
  annualTotals: FinancialSummary;
  onSelectMonth: (monthIndex: number) => void;
}

export function AnnualMonthsTable({
  rows,
  totalHoursWorked,
  annualTotals,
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
                ZUS społ.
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
                FP i FS
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                PIT-28 (12%)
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
                  <span>{row.month.name}</span>
                  {row.isCustomHours ? (
                    <span className="ml-2 rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-600">
                      własne h
                    </span>
                  ) : null}
                </th>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {row.hoursWorked} h
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-medium tabular-nums text-slate-900">
                  {formatPln(row.summary.grossRevenue)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {formatPln(row.summary.zusSocial)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {formatPln(row.summary.healthInsurance)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {formatPln(row.summary.laborFund)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600">
                  {formatPln(row.summary.incomeTax)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-bold tabular-nums text-emerald-700">
                  {formatPln(row.summary.netIncome)}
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
          <tfoot className="border-t-2 border-slate-200 bg-slate-50/90 font-semibold">
            <tr>
              <th
                scope="row"
                className="whitespace-nowrap px-4 py-3 text-left text-slate-900"
              >
                Suma roczna
              </th>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-700">
                {totalHoursWorked} h
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-900">
                {formatPln(annualTotals.grossRevenue)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-700">
                {formatPln(annualTotals.zusSocial)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-700">
                {formatPln(annualTotals.healthInsurance)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-700">
                {formatPln(annualTotals.laborFund)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-700">
                {formatPln(annualTotals.incomeTax)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right font-bold tabular-nums text-emerald-700">
                {formatPln(annualTotals.netIncome)}
              </td>
              <td className="px-4 py-3" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
