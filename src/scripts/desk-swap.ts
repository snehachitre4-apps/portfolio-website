// Clicking a book on the shelf opens its notebook on the desk and scrolls there.
// The notebook's highlighted "See it in the project list" link and the "See all projects" cue lead deeper.
const notebooks = [...document.querySelectorAll<HTMLElement>('[data-notebook]')];
const spines = [...document.querySelectorAll<HTMLButtonElement>('[data-project-id]')];
const cue = document.querySelector<HTMLElement>('[data-cue]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function markSpine(id: string | undefined): void {
  spines.forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.projectId === id)));
}

function popCue(): void {
  if (!cue) return;
  cue.classList.remove('pop');
  void cue.offsetWidth; // restart the animation
  cue.classList.add('pop');
}

markSpine(notebooks.find((n) => !n.hidden)?.dataset.notebook);

spines.forEach((spine) => {
  spine.addEventListener('click', () => {
    const id = spine.dataset.projectId;
    const next = notebooks.find((n) => n.dataset.notebook === id);
    if (!next) return;
    notebooks.forEach((n) => (n.hidden = n !== next));
    markSpine(id);
    next.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
    next.focus({ preventScroll: true });
    popCue();
  });
});
