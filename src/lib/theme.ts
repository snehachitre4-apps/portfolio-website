// Day / evening theme rules. Pure functions; storage is passed in so tests need no browser.

export type Theme = 'day' | 'evening';

export const THEME_STORAGE_KEY = 'snehas-workstation:theme';

export function parseTheme(value: unknown): Theme | null {
  return value === 'day' || value === 'evening' ? value : null;
}

/** A saved lamp choice wins; otherwise follow the visitor's system setting. */
export function resolveInitialTheme(saved: unknown, systemPrefersDark: boolean): Theme {
  return parseTheme(saved) ?? (systemPrefersDark ? 'evening' : 'day');
}

export function toggleTheme(theme: Theme): Theme {
  return theme === 'day' ? 'evening' : 'day';
}

type ReadableStorage = Pick<Storage, 'getItem'>;
type WritableStorage = Pick<Storage, 'setItem'>;

/** Reads the saved theme. Blocked or broken storage counts as "nothing saved". */
export function readSavedTheme(storage: ReadableStorage | undefined): Theme | null {
  try {
    return parseTheme(storage?.getItem(THEME_STORAGE_KEY));
  } catch {
    return null;
  }
}

/** Saves the theme. Returns false when storage is unavailable (for example, private browsing). */
export function saveTheme(storage: WritableStorage | undefined, theme: Theme): boolean {
  if (!storage) return false;
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}
