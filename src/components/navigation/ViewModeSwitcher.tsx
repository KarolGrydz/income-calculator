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
    <nav aria-label="Tryb widoku kalkulatora">
      <button
        type="button"
        aria-pressed={activeMode === 'month'}
        onClick={() => onModeChange('month')}
      >
        Widok miesięczny
      </button>
      <button
        type="button"
        aria-pressed={activeMode === 'year'}
        onClick={() => onModeChange('year')}
      >
        Podsumowanie roczne
      </button>
    </nav>
  );
}
