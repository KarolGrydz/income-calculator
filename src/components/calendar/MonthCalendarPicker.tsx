import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CalendarMonthItem } from '../../types/calculator';

export interface MonthCalendarPickerProps {
  year: number;
  months: CalendarMonthItem[];
  selectedMonthIndex: number;
  onYearChange: (year: number) => void;
  onSelectMonth: (monthIndex: number) => void;
}

export function MonthCalendarPicker({
  year,
  months,
  selectedMonthIndex,
  onYearChange,
  onSelectMonth,
}: MonthCalendarPickerProps) {
  return (
    <section
      aria-labelledby="calendar-picker-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Calendar className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          <h2
            id="calendar-picker-heading"
            className="text-sm font-semibold uppercase tracking-wider text-slate-700"
          >
            Kalendarz miesięcy
          </h2>
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            aria-label="Poprzedni rok"
            onClick={() => onYearChange(year - 1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-slate-900 hover:shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="px-2.5 text-sm font-bold tabular-nums text-slate-900">
            {year}
          </span>
          <button
            type="button"
            aria-label="Następny rok"
            onClick={() => onYearChange(year + 1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-slate-900 hover:shadow-sm"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        role="listbox"
        aria-label="Wybierz miesiąc"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
      >
        {months.map((month) => {
          const isSelected = month.monthIndex === selectedMonthIndex;

          return (
            <button
              key={month.monthIndex}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelectMonth(month.monthIndex)}
              className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm shadow-indigo-600/20'
                  : 'border-slate-200/80 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80'
              }`}
            >
              <span className="text-sm font-semibold">{month.name}</span>
              <small
                className={`mt-0.5 text-xs tabular-nums ${
                  isSelected ? 'text-indigo-100' : 'text-slate-500'
                }`}
              >
                {month.workingDays} dni • {month.defaultWorkingHours} h
              </small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
