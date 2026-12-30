import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = Exclude<Theme, 'system'>;
const storageKey = 'codeviz.theme';
const query = '(prefers-color-scheme: dark)';

const ThemeContext = createContext<{
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
} | null>(null);

function readTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage may be unavailable in private browsing.
  }
  return 'system';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, updateTheme] = useState<Theme>(readTheme);
  const [dark, setDark] = useState(() =>
    typeof window !== 'undefined' && Boolean(window.matchMedia?.(query).matches)
  );
  const resolvedTheme = theme === 'system' ? (dark ? 'dark' : 'light') : theme;

  useLayoutEffect(() => {
    const media = window.matchMedia?.(query);
    if (!media) return;
    const sync = () => setDark(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const previous = root.dataset.theme;
    root.dataset.theme = resolvedTheme;
    return () => {
      if (previous === undefined) delete root.dataset.theme;
      else root.dataset.theme = previous;
    };
  }, [resolvedTheme]);

  function setTheme(next: Theme) {
    updateTheme(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Keep the selection for this session.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useOptionalTheme() {
  return useContext(ThemeContext);
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme requires a ThemeProvider');
  return value;
}
