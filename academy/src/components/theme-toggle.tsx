'use client';

import { Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';

const themeChange = 'academy-theme-change';

function subscribe(onChange: () => void) {
  window.addEventListener(themeChange, onChange);
  return () => window.removeEventListener(themeChange, onChange);
}

function isDark() {
  return document.documentElement.dataset.theme === 'dark';
}

function isServerDark() {
  return false;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, isServerDark);

  function toggleTheme() {
    const theme = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('academy-theme', theme);
    } catch {
      // The current page remains usable when the browser blocks storage.
    }
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <button aria-label="Dark mode" aria-pressed={dark} className="theme-toggle" onClick={toggleTheme} type="button">
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
