import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOptionalTheme, useTheme, type Theme } from '../state/ThemeContext';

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

interface ThemeIconButtonProps {
  compact?: boolean;
  variant?: 'outline' | 'ghost';
  showLabel?: boolean;
  className?: string;
}

export const ThemeIconButton: React.FC<ThemeIconButtonProps> = ({
  compact = true,
  variant = 'outline',
  showLabel = false,
  className = '',
}) => {
  const themeCtx = useOptionalTheme();
  const [fallbackDark, setFallbackDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark',
  );
  const isDark = themeCtx ? themeCtx.resolvedTheme === 'dark' : fallbackDark;

  const toggle = () => {
    const next = isDark ? 'light' : 'dark';
    if (themeCtx) {
      themeCtx.setTheme(next);
    } else {
      setFallbackDark(next === 'dark');
      if (typeof document !== 'undefined') document.documentElement.dataset.theme = next;
    }
  };

  const baseClasses =
    variant === 'ghost'
      ? 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
      : 'border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={`inline-flex items-center gap-2 rounded-lg transition-colors shrink-0 ${compact ? 'justify-center' : ''} ${
        compact ? 'min-h-[40px] min-w-[40px] p-2' : 'min-h-[40px] px-3 py-2 text-xs font-semibold'
      } ${baseClasses} ${className}`}
    >
      <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>
      {showLabel && <span>{isDark ? 'Light mode' : 'Dark mode'}</span>}
    </button>
  );
};

export const EscapeFooter: React.FC<{ className?: string }> = ({ className = '' }) => (
  <footer className={`border-t border-outline-variant/60 bg-surface-container-lowest/80 px-4 sm:px-6 py-4 ${className}`}>
    <nav aria-label="Escape footer navigation" className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs text-on-surface-variant">
      <span className="font-medium text-on-surface">CodeViz Learning Platform</span>
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/" className="hover:text-primary-ink hover:underline font-medium">
          Home
        </Link>
        <Link to="/courses" className="hover:text-primary-ink hover:underline font-medium">
          All Courses
        </Link>
        <Link to="/support" className="hover:text-primary-ink hover:underline font-medium">
          Support
        </Link>
      </div>
    </nav>
  </footer>
);
