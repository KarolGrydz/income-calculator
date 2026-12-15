import { useState } from 'react';
import { DEFAULT_VIEW_MODE } from '../constants/calculator';
import type { ViewMode } from '../types/calculator';
import { getCalendarMonthsForYear } from '../utils/calendar';

export function useCalendarNavigation() {
  const [activeMode, setActiveMode] = useState<ViewMode>(DEFAULT_VIEW_MODE);
  const [year, setYear] = useState<number>(() => new Date().getFullYear());
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(() =>
    new Date().getMonth(),
  );

  const months = getCalendarMonthsForYear(year);

  const selectMonthFromAnnual = (monthIndex: number) => {
    setSelectedMonthIndex(monthIndex);
    setActiveMode('month');
  };

  return {
    activeMode,
    setActiveMode,
    year,
    setYear,
    months,
    selectedMonthIndex,
    setSelectedMonthIndex,
    selectMonthFromAnnual,
  };
}
