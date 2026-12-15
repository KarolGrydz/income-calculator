import {
  CHRISTMAS_EVE_HOLIDAY_START_YEAR,
  CHRISTMAS_EVE_MM_DD,
  FIXED_POLISH_HOLIDAYS_MM_DD,
  HOURS_PER_WORKING_DAY,
  POLISH_MONTH_NAMES,
  POLISH_MONTH_SHORT_NAMES,
} from '../constants/calendar';
import type { CalendarMonthItem } from '../types/calculator';

const calendarYearCache = new Map<number, CalendarMonthItem[]>();

function formatMonthDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

function addDays(base: Date, days: number): Date {
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
}

/**
 * Oblicza datę Niedzieli Wielkanocnej algorytmem Meeusa/Jonesa/Butchera.
 */
function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(year, month, day);
}

function getPolishHolidaySet(year: number): Set<string> {
  const holidays = new Set<string>(FIXED_POLISH_HOLIDAYS_MM_DD);

  if (year >= CHRISTMAS_EVE_HOLIDAY_START_YEAR) {
    holidays.add(CHRISTMAS_EVE_MM_DD);
  }

  const easterSunday = getEasterSunday(year);
  const easterMonday = addDays(easterSunday, 1);
  const corpusChristi = addDays(easterSunday, 60);

  holidays.add(formatMonthDay(easterMonday));
  holidays.add(formatMonthDay(corpusChristi));

  return holidays;
}

function buildCalendarMonthsForYear(year: number): CalendarMonthItem[] {
  const holidays = getPolishHolidaySet(year);

  return POLISH_MONTH_NAMES.map((name, monthIndex) => {
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    let workingDays = 0;

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, monthIndex, day);
      const dayOfWeek = date.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

      if (!isWeekend && !holidays.has(formatMonthDay(date))) {
        workingDays += 1;
      }
    }

    return {
      monthIndex,
      name,
      shortName: POLISH_MONTH_SHORT_NAMES[monthIndex] ?? name.slice(0, 3),
      workingDays,
      defaultWorkingHours: workingDays * HOURS_PER_WORKING_DAY,
    };
  });
}

/**
 * Zwraca listę 12 miesięcy z dniami roboczymi dla podanego roku,
 * cache'ując wynik na poziomie modułu (poza cyklem renderowania Reacta).
 */
export function getCalendarMonthsForYear(year: number): CalendarMonthItem[] {
  const cached = calendarYearCache.get(year);
  if (cached) {
    return cached;
  }

  const computed = buildCalendarMonthsForYear(year);
  calendarYearCache.set(year, computed);
  return computed;
}
