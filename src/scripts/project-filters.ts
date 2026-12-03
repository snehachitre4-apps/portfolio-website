// Filter chips for the projects index, and jumping to a project's row.
import { EMPTY_FILTERS, filterProjects, isEmptyFilter, toggleValue, type FilterState } from '../lib/filters';

type GroupKey = keyof FilterState;

const root = document.querySelector<HTMLElement>('[data-filters]');
const cards = [...document.querySelectorAll<HTMLElement>('[data-project-card]')];
const chips = [...document.querySelectorAll<HTMLButtonElement>('[data-filters] .chip')];
const clear = document.querySelector<HTMLButtonElement>('[data-clear]');
const count = document.querySelector<HTMLElement>('[data-count]');
const empty = document.querySelector<HTMLElement>('[data-empty]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const items = cards.map((el) => ({
  id: el.id,
  framework: el.dataset.framework ?? '',
  backend: el.dataset.backend ?? '',
  topics: (el.dataset.topics ?? '').split(' ').filter(Boolean),
}));

let filters: FilterState = EMPTY_FILTERS;

function render(): void {
  const visible = new Set(filterProjects(items, filters).map((p) => p.id));
  cards.forEach((el) => (el.hidden = !visible.has(el.id)));
  chips.forEach((chip) => {
    const values = filters[chip.dataset.group as GroupKey];
    chip.setAttribute('aria-pressed', String(values.includes(chip.dataset.value ?? '')));
  });
  if (clear) clear.hidden = isEmptyFilter(filters);
  if (empty) empty.hidden = visible.size > 0;
  if (count) {
    count.textContent = isEmptyFilter(filters)
      ? `Showing all ${cards.length} projects`
      : `Showing ${visible.size} of ${cards.length} projects`;
  }
}

root?.addEventListener('click', (event) => {
  const chip = (event.target as HTMLElement).closest<HTMLButtonElement>('.chip');
  if (!chip) return;
  const group = chip.dataset.group as GroupKey;
  filters = { ...filters, [group]: toggleValue(filters[group], chip.dataset.value ?? '') };
  render();
});

clear?.addEventListener('click', () => {
  filters = EMPTY_FILTERS;
  render();
  chips[0]?.focus();
});

/** Scrolls to a project's card and highlights it, clearing filters first if they hide it. */
function showCard(id: string): void {
  const card = document.getElementById(`project-${id}`);
  if (!card) return;
  if (card.hidden) {
    filters = EMPTY_FILTERS;
    render();
  }
  card.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
  card.focus({ preventScroll: true });
  card.classList.add('flash');
  window.setTimeout(() => card.classList.remove('flash'), 1600);
}

// Links to a card (e.g. the desk notebook's "See it in the project list") land here; so does a project:show event.
document.addEventListener('click', (event) => {
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#project-"]');
  if (!link) return;
  event.preventDefault();
  showCard(link.hash.slice('#project-'.length));
});
document.addEventListener('project:show', (event) => showCard((event as CustomEvent<string>).detail));
