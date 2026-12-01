import { describe, expect, it } from 'vitest';
import {
  THEME_STORAGE_KEY,
  parseTheme,
  readSavedTheme,
  resolveInitialTheme,
  saveTheme,
  toggleTheme,
} from '../../src/lib/theme';

const memoryStorage = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    data,
  };
};

const brokenStorage = {
  getItem: () => {
    throw new Error('blocked');
  },
  setItem: () => {
    throw new Error('blocked');
  },
};

describe('resolveInitialTheme', () => {
  it('follows the system setting when nothing is saved', () => {
    expect(resolveInitialTheme(null, true)).toBe('evening');
    expect(resolveInitialTheme(null, false)).toBe('day');
  });

  it('lets a saved lamp choice win over the system setting', () => {
    expect(resolveInitialTheme('day', true)).toBe('day');
    expect(resolveInitialTheme('evening', false)).toBe('evening');
  });

  it('ignores an unknown saved value', () => {
    expect(resolveInitialTheme('neon', true)).toBe('evening');
  });
});

describe('parseTheme and toggleTheme', () => {
  it('accepts only day or evening', () => {
    expect(parseTheme('day')).toBe('day');
    expect(parseTheme('Day')).toBeNull();
    expect(parseTheme(undefined)).toBeNull();
  });

  it('switches between day and evening', () => {
    expect(toggleTheme('day')).toBe('evening');
    expect(toggleTheme('evening')).toBe('day');
  });
});

describe('readSavedTheme and saveTheme', () => {
  it('round-trips through storage', () => {
    const storage = memoryStorage();
    expect(saveTheme(storage, 'evening')).toBe(true);
    expect(storage.data.get(THEME_STORAGE_KEY)).toBe('evening');
    expect(readSavedTheme(storage)).toBe('evening');
  });

  it('treats blocked or missing storage as nothing saved', () => {
    expect(readSavedTheme(brokenStorage)).toBeNull();
    expect(readSavedTheme(undefined)).toBeNull();
    expect(saveTheme(brokenStorage, 'day')).toBe(false);
    expect(saveTheme(undefined, 'day')).toBe(false);
  });

  it('ignores a corrupted saved value', () => {
    expect(readSavedTheme(memoryStorage({ [THEME_STORAGE_KEY]: '{bad' }))).toBeNull();
  });
});
