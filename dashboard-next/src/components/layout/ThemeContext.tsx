'use client';
import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
/** What the reader chose: a fixed theme, or 'system' to follow the device (the default). */
export type ThemePreference = Theme | 'system';

const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
  preference: ThemePreference;
  setPreference: (p: ThemePreference) => void;
}>({
  theme: 'light',
  toggle: () => {},
  preference: 'system',
  setPreference: () => {},
});

/** localStorage key for an explicit choice (DESIGN.md §8.2). Absent = follow the OS. */
export const THEME_KEY = 'atlas-theme';

// Apply a theme to the DOM: <html data-theme> (which tokens.css keys the Night Band palette on) AND the
// <meta name="theme-color"> so the mobile browser chrome tracks it. Kept in sync with the pre-paint
// script in layout.tsx.
function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'dark' ? '#0F1622' : '#FFFFFF');
}

function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'dark' || t === 'light' ? t : null;
  } catch {
    return null;
  }
}

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [preference, setPref] = useState<ThemePreference>('system');

  // The pre-paint script already resolved + applied the theme (saved choice, else OS preference)
  // before hydration. Read what it applied so React state matches the DOM.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    setPref(storedTheme() ?? 'system');

    // Until the visitor picks a theme, keep following the OS if it changes mid-visit.
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const onChange = (e: MediaQueryListEvent) => {
      if (storedTheme()) return;
      const next: Theme = e.matches ? 'dark' : 'light';
      applyTheme(next);
      setTheme(next);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode */ }
      applyTheme(next);
      setPref(next);
      return next;
    });
  };

  // The account page's Appearance setting. 'system' forgets the saved choice, so the device decides
  // again (and the media-query listener above resumes following it).
  const setPreference = (p: ThemePreference) => {
    try {
      if (p === 'system') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, p);
    } catch { /* private mode */ }
    const next = p === 'system' ? systemTheme() : p;
    applyTheme(next);
    setTheme(next);
    setPref(p);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle, preference, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
