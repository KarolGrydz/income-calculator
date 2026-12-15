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
    <section aria-labelledby="calendar-picker-heading">
      <div>
        <h2 id="calendar-picker-heading">Kalendarz miesięcy ({year})</h2>
        <div>
          <button type="button" onClick={() => onYearChange(year - 1)}>
            Poprzedni rok
          </button>
          <span>{year}</span>
          <button type="button" onClick={() => onYearChange(year + 1)}>
            Następny rok
          </button>
        </div>
      </div>

      <div role="listbox" aria-label="Wybierz miesiąc">
        {months.map((month) => (
          <button
            key={month.monthIndex}
            type="button"
            role="option"
            aria-selected={month.monthIndex === selectedMonthIndex}
            onClick={() => onSelectMonth(month.monthIndex)}
          >
            <span>{month.name}</span>
            <small>
              {' '}
              ({month.workingDays} dni / {month.defaultWorkingHours} h)
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
