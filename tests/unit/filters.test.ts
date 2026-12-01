import { describe, expect, it } from 'vitest';
import {
  EMPTY_FILTERS,
  buildFilterOptions,
  filterProjects,
  isEmptyFilter,
  matchesFilters,
  toggleValue,
  type FilterableProject,
} from '../../src/lib/filters';

const garden: FilterableProject = { id: 'sun-and-soil', framework: 'svelte', backend: 'spring-boot', topics: ['gardening', 'science'] };
const wood: FilterableProject = { id: 'joinery', framework: 'vue', backend: 'aspnet-core', topics: ['woodworking', 'crafts'] };
const kata: FilterableProject = { id: 'kata', framework: 'solid', backend: 'spring-boot', topics: ['martial-arts'] };
const all = [garden, wood, kata];

describe('matchesFilters', () => {
  it('shows every project when nothing is selected', () => {
    expect(filterProjects(all, EMPTY_FILTERS)).toEqual(all);
  });

  it('treats values in one group as OR', () => {
    const ids = filterProjects(all, { ...EMPTY_FILTERS, frameworks: ['svelte', 'vue'] }).map((p) => p.id);
    expect(ids).toEqual(['sun-and-soil', 'joinery']);
  });

  it('treats different groups as AND', () => {
    const filters = { frameworks: [], backends: ['spring-boot'], topics: ['gardening'] };
    expect(filterProjects(all, filters).map((p) => p.id)).toEqual(['sun-and-soil']);
  });

  it('matches a topic if any of the project topics is selected', () => {
    expect(matchesFilters(wood, { ...EMPTY_FILTERS, topics: ['crafts'] })).toBe(true);
  });

  it('returns an empty list when nothing matches', () => {
    const filters = { frameworks: ['vue'], backends: ['spring-boot'], topics: [] };
    expect(filterProjects(all, filters)).toEqual([]);
  });
});

describe('buildFilterOptions', () => {
  it('lists unique, sorted values from the data', () => {
    expect(buildFilterOptions(all)).toEqual({
      frameworks: ['solid', 'svelte', 'vue'],
      backends: ['aspnet-core', 'spring-boot'],
      topics: ['crafts', 'gardening', 'martial-arts', 'science', 'woodworking'],
    });
  });

  it('returns empty lists for no projects', () => {
    expect(buildFilterOptions([])).toEqual(EMPTY_FILTERS);
  });
});

describe('toggleValue and isEmptyFilter', () => {
  it('adds a missing value and removes a present one without mutating', () => {
    const start = ['vue'];
    expect(toggleValue(start, 'svelte')).toEqual(['vue', 'svelte']);
    expect(toggleValue(start, 'vue')).toEqual([]);
    expect(start).toEqual(['vue']);
  });

  it('detects when no filter is selected', () => {
    expect(isEmptyFilter(EMPTY_FILTERS)).toBe(true);
    expect(isEmptyFilter({ ...EMPTY_FILTERS, topics: ['crafts'] })).toBe(false);
  });
});
