import { BarChart3, CalendarDays } from 'lucide-react';
import type { ViewMode } from '../../types/calculator';

export interface ViewModeSwitcherProps {
  activeMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function ViewModeSwitcher({
  activeMode,
  onModeChange,
}: ViewModeSwitcherProps) {
  return (
    <nav
      aria-label="Tryb widoku kalkulatora"
      className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200/80"
    >
      <button
        type="button"
        aria-pressed={activeMode === 'month'}
        onClick={() => onModeChange('month')}
        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
          activeMode === 'month'
            ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/60'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <CalendarDays className="h-4 w-4 text-indigo-600" aria-hidden="true" />
        <span>Widok miesięczny</span>
      </button>
      <button
        type="button"
        aria-pressed={activeMode === 'year'}
        onClick={() => onModeChange('year')}
        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
          activeMode === 'year'
            ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/60'
            : 'text-slate-600 hover:text-slate-900'
        }`}
      >
        <BarChart3 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
        <span>Podsumowanie roczne</span>
      </button>
    </nav>
  );
}
