// Desk lamp: switches day/evening and remembers the choice.
// The saved choice is applied before first paint by the inline script in BaseLayout.astro.
import { readSavedTheme, resolveInitialTheme, saveTheme, toggleTheme, type Theme } from '../lib/theme';

const lamp = document.querySelector<HTMLButtonElement>('[data-lamp]');
const hint = document.querySelector<HTMLElement>('[data-lamp-hint]');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

function storage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

function current(): Theme {
  return resolveInitialTheme(document.documentElement.dataset.theme ?? readSavedTheme(storage()), systemDark.matches);
}

function show(theme: Theme): void {
  lamp?.setAttribute('aria-pressed', String(theme === 'evening'));
  if (hint) hint.textContent = theme === 'evening' ? 'Turn off the lamp →' : 'Turn on the lamp →';
}

// A saved choice means the visitor has found the lamp already, so the hint can rest.
if (readSavedTheme(storage())) lamp?.classList.add('used');

lamp?.addEventListener('click', () => {
  const next = toggleTheme(current());
  document.documentElement.dataset.theme = next;
  saveTheme(storage(), next);
  lamp.classList.add('used');
  show(next);
});

// With no saved choice, follow the system when it changes.
systemDark.addEventListener('change', () => show(current()));
show(current());
