import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'ct-theme';

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialTheme(): { theme: Theme; isManual: boolean } {
  if (typeof window === 'undefined') return { theme: 'light', isManual: false };
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return { theme: stored, isManual: true };
    }
  } catch {
    // Ignore storage access issues
  }
  return { theme: getSystemTheme(), isManual: false };
}

export function useTheme() {
  const [{ theme, isManual }, setState] = useState(getInitialTheme);

  // Sync `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  }, [theme]);

  // Listen to OS/browser preference changes automatically when not manually overridden
  useEffect(() => {
    if (isManual) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => {
      setState({ theme: event.matches ? 'dark' : 'light', isManual: false });
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [isManual]);

  const toggleTheme = () => {
    setState((prev) => {
      const next: Theme = prev.theme === 'dark' ? 'light' : 'dark';
      const system = getSystemTheme();
      try {
        if (next === system) {
          // Returning to system preference re-enables automatic tracking
          window.localStorage.removeItem(STORAGE_KEY);
          return { theme: next, isManual: false };
        }
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return { theme: next, isManual: true };
    });
  };

  return { theme, isManual, toggleTheme };
}
