'use client';

import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

export type MineralTheme = 'light' | 'dark';

interface ThemeContextValue {
  theme: MineralTheme;
  toggleTheme: () => void;
  setTheme: (theme: MineralTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): MineralTheme {
  try {
    return window.localStorage.getItem('enne-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getServerSnapshot(): MineralTheme {
  return 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const setTheme = (next: MineralTheme) => {
    try {
      window.localStorage.setItem('enne-theme', next);
    } catch {
      // Ignore storage failures
    }
    listeners.forEach((cb) => cb());
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useMineralTheme() {
  return useContext(ThemeContext);
}
