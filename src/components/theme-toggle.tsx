'use client';

import { useSyncExternalStore } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

type ThemeMode = 'light' | 'dark' | 'system';

const THEME_KEY = 'nexviora-theme';
const THEME_EVENT = 'nexviora-theme-change';

function subscribe(cb: () => void) {
  window.addEventListener(THEME_EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(THEME_EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}

function getSnapshot(): ThemeMode {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // Ignore restricted storage
  }
  return 'system';
}

function getServerSnapshot(): ThemeMode {
  return 'system';
}

function applyTheme(mode: ThemeMode) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const shouldBeDark = mode === 'dark' || (mode === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', shouldBeDark);
}

export function ThemeToggle() {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function selectMode(next: ThemeMode) {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage error
    }
    applyTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-0.5"
    >
      {(
        [
          { key: 'light', label: 'Light theme', icon: Sun },
          { key: 'dark', label: 'Dark theme', icon: Moon },
          { key: 'system', label: 'System theme', icon: Monitor },
        ] as const
      ).map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => selectMode(key)}
          aria-label={label}
          aria-pressed={mode === key}
          className={cn(
            'inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors',
            mode === key
              ? 'bg-[var(--surface)] text-[var(--fg)] shadow-xs'
              : 'text-[var(--fg-muted)] hover:text-[var(--fg)]',
          )}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
