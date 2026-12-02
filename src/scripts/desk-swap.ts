// Clicking a book on the shelf puts its notebook on the desk, then jumps to its card.
const notebooks = [...document.querySelectorAll<HTMLElement>('[data-notebook]')];
const spines = [...document.querySelectorAll<HTMLButtonElement>('[data-project-id]')];

function markSpine(id: string | undefined): void {
  spines.forEach((s) => s.setAttribute('aria-pressed', String(s.dataset.projectId === id)));
}

markSpine(notebooks.find((n) => !n.hidden)?.dataset.notebook);

spines.forEach((spine) => {
  spine.addEventListener('click', () => {
    const id = spine.dataset.projectId;
    const next = notebooks.find((n) => n.dataset.notebook === id);
    if (!next) return;
    notebooks.forEach((n) => (n.hidden = n !== next));
    markSpine(id);
    // Main action: go to the project's card (handled in project-filters.ts).
    document.dispatchEvent(new CustomEvent('project:show', { detail: id }));
  });
});
