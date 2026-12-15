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
    <header>
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <ViewModeSwitcher activeMode={activeMode} onModeChange={onModeChange} />
    </header>
  );
}
