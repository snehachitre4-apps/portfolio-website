// Shelf ordering and desk selection. Pure functions: no DOM, no Astro imports.

export interface ShelfProject {
  id: string;
  shelf: number;
  order: number;
  status: 'planned' | 'building' | 'done';
  onDesk: boolean;
}

export interface Shelf<T> {
  shelf: number;
  projects: T[];
}

function byPosition(a: ShelfProject, b: ShelfProject): number {
  return a.shelf - b.shelf || a.order - b.order || a.id.localeCompare(b.id);
}

/** Groups projects by shelf number (ascending), each shelf sorted by `order`. */
export function arrangeShelves<T extends ShelfProject>(projects: readonly T[]): Shelf<T>[] {
  const shelves = new Map<number, T[]>();
  for (const p of [...projects].sort(byPosition)) {
    const list = shelves.get(p.shelf) ?? [];
    list.push(p);
    shelves.set(p.shelf, list);
  }
  return [...shelves.entries()].map(([shelf, list]) => ({ shelf, projects: list }));
}

export class DeskSelectionError extends Error {
  constructor(public readonly ids: string[]) {
    super(`Only one project can have onDesk: true, but found ${ids.length}: ${ids.join(', ')}`);
    this.name = 'DeskSelectionError';
  }
}

/**
 * The project open on the desk:
 * 1. the one marked onDesk (more than one is a data error),
 * 2. otherwise the first project with status "building",
 * 3. otherwise none.
 */
export function pickDeskProject<T extends ShelfProject>(projects: readonly T[]): T | undefined {
  const marked = projects.filter((p) => p.onDesk);
  if (marked.length > 1) throw new DeskSelectionError(marked.map((p) => p.id).sort());
  if (marked.length === 1) return marked[0];
  return [...projects].sort(byPosition).find((p) => p.status === 'building');
}

/** Previous and next project in shelf order, wrapping around, for links at the bottom of a project page. */
export function neighbors<T extends ShelfProject>(projects: readonly T[], id: string): { prev?: T; next?: T } {
  const ordered = [...projects].sort(byPosition);
  const i = ordered.findIndex((p) => p.id === id);
  if (i === -1 || ordered.length < 2) return {};
  return {
    prev: ordered[(i - 1 + ordered.length) % ordered.length],
    next: ordered[(i + 1) % ordered.length],
  };
}

const STATUS_RANK = { done: 0, building: 1, planned: 2 } as const;

/**
 * Order for the projects index: the project on the desk ("up next") first, then
 * finished work, then work in progress, then planned; shelf order within each group.
 */
export function indexOrder<T extends ShelfProject>(projects: readonly T[]): T[] {
  return [...projects].sort(
    (a, b) => Number(b.onDesk) - Number(a.onDesk) || STATUS_RANK[a.status] - STATUS_RANK[b.status] || byPosition(a, b),
  );
}
