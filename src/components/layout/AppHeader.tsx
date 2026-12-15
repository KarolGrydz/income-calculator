import { Calculator } from 'lucide-react';
import type { ViewMode } from '../../types/calculator';
import { ViewModeSwitcher } from '../navigation/ViewModeSwitcher';

export interface AppHeaderProps {
  title: string;
  subtitle: string;
  activeMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function AppHeader({
  title,
  subtitle,
  activeMode,
  onModeChange,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h1>
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                B2B IT • 12%
              </span>
            </div>
            <p className="text-xs text-slate-500 sm:text-sm">{subtitle}</p>
          </div>
        </div>

        <ViewModeSwitcher activeMode={activeMode} onModeChange={onModeChange} />
      </div>
    </header>
  );
}
