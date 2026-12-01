// Shelf filter rules. Pure functions: no DOM, no Astro imports.

export interface FilterableProject {
  id: string;
  framework: string;
  backend: string;
  topics: readonly string[];
}

export interface FilterState {
  frameworks: readonly string[];
  backends: readonly string[];
  topics: readonly string[];
}

export const EMPTY_FILTERS: FilterState = { frameworks: [], backends: [], topics: [] };

/**
 * A project matches when every filter group with a selection matches.
 * Inside one group, any selected value is enough (OR). Across groups, all must hold (AND).
 */
export function matchesFilters(project: FilterableProject, filters: FilterState): boolean {
  const frameworkOk = filters.frameworks.length === 0 || filters.frameworks.includes(project.framework);
  const backendOk = filters.backends.length === 0 || filters.backends.includes(project.backend);
  const topicOk = filters.topics.length === 0 || project.topics.some((t) => filters.topics.includes(t));
  return frameworkOk && backendOk && topicOk;
}

export function filterProjects<T extends FilterableProject>(projects: readonly T[], filters: FilterState): T[] {
  return projects.filter((p) => matchesFilters(p, filters));
}

export function isEmptyFilter(filters: FilterState): boolean {
  return filters.frameworks.length === 0 && filters.backends.length === 0 && filters.topics.length === 0;
}

/** Chip values to show, taken from the data so a new project's values appear automatically. */
export function buildFilterOptions(projects: readonly FilterableProject[]): FilterState {
  const unique = (values: string[]) => [...new Set(values)].sort();
  return {
    frameworks: unique(projects.map((p) => p.framework)),
    backends: unique(projects.map((p) => p.backend)),
    topics: unique(projects.flatMap((p) => [...p.topics])),
  };
}

/** Adds the value if absent, removes it if present. Returns a new array. */
export function toggleValue(values: readonly string[], value: string): string[] {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
}
