// Desk lamp and the top bar switch: both toggle day/evening and remember the choice.
// The saved choice is applied before first paint by the inline script in BaseLayout.astro.
import { readSavedTheme, resolveInitialTheme, saveTheme, toggleTheme, type Theme } from '../lib/theme';

const lamp = document.querySelector<HTMLButtonElement>('[data-lamp]');
const toggles = [...document.querySelectorAll<HTMLButtonElement>('[data-lamp], [data-theme-switch]')];
const themeSwitch = document.querySelector<HTMLButtonElement>('[data-theme-switch]');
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

// Each control's name includes its visible words (WCAG "label in name"), so it changes with the theme.
function show(theme: Theme): void {
  const evening = theme === 'evening';
  toggles.forEach((t) => (t.dataset.evening = String(evening)));
  lamp?.setAttribute('aria-label', evening ? 'Turn off the lamp' : 'Turn on the lamp');
  themeSwitch?.setAttribute('aria-label', evening ? 'Evening. Switch to day' : 'Day. Switch to evening');
  if (hint) hint.textContent = evening ? 'Turn off the lamp →' : 'Turn on the lamp →';
}

// A saved choice means the visitor has found the lamp already, so the hint can rest.
if (readSavedTheme(storage())) lamp?.classList.add('used');

toggles.forEach((toggle) =>
  toggle.addEventListener('click', () => {
    const next = toggleTheme(current());
    document.documentElement.dataset.theme = next;
    saveTheme(storage(), next);
    lamp?.classList.add('used');
    show(next);
  }),
);

// With no saved choice, follow the system when it changes.
systemDark.addEventListener('change', () => show(current()));
show(current());
