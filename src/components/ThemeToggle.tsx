import { useTheme, type Theme } from '../state/ThemeContext';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <label className={className}>
      <span className="sr-only">Color theme</span>
      <select
        className="min-h-11 rounded-lg border-outline bg-surface-container-lowest pl-3 pr-9 text-body-base text-on-surface transition-colors focus-visible:ring-focus"
        value={theme}
        onChange={(event) => setTheme(event.currentTarget.value as Theme)}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  );
}
