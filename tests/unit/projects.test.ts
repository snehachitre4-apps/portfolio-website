import { describe, expect, it } from 'vitest';
import { DeskSelectionError, arrangeShelves, indexOrder, neighbors, pickDeskProject, type ShelfProject } from '../../src/lib/projects';

const p = (id: string, shelf: number, order: number, extra: Partial<ShelfProject> = {}): ShelfProject => ({
  id,
  shelf,
  order,
  status: 'planned',
  onDesk: false,
  ...extra,
});

describe('arrangeShelves', () => {
  it('groups by shelf and sorts by order', () => {
    const shelves = arrangeShelves([p('c', 2, 1), p('b', 1, 2), p('a', 1, 1)]);
    expect(shelves.map((s) => [s.shelf, s.projects.map((x) => x.id)])).toEqual([
      [1, ['a', 'b']],
      [2, ['c']],
    ]);
  });

  it('breaks ties in order by id so the result is stable', () => {
    const shelves = arrangeShelves([p('zeta', 1, 1), p('alpha', 1, 1)]);
    expect(shelves[0]?.projects.map((x) => x.id)).toEqual(['alpha', 'zeta']);
  });

  it('returns no shelves for no projects', () => {
    expect(arrangeShelves([])).toEqual([]);
  });
});

describe('pickDeskProject', () => {
  it('uses the project marked onDesk', () => {
    expect(pickDeskProject([p('a', 1, 1), p('b', 1, 2, { onDesk: true })])?.id).toBe('b');
  });

  it('falls back to the first building project by shelf position', () => {
    const projects = [p('late', 2, 1, { status: 'building' }), p('early', 1, 3, { status: 'building' })];
    expect(pickDeskProject(projects)?.id).toBe('early');
  });

  it('returns undefined when nothing is marked or building', () => {
    expect(pickDeskProject([p('a', 1, 1, { status: 'done' })])).toBeUndefined();
  });

  it('throws when more than one project is marked onDesk', () => {
    const projects = [p('b', 1, 2, { onDesk: true }), p('a', 1, 1, { onDesk: true })];
    expect(() => pickDeskProject(projects)).toThrow(DeskSelectionError);
    expect(() => pickDeskProject(projects)).toThrow('found 2: a, b');
  });
});

describe('neighbors', () => {
  const list = [p('c', 2, 1), p('a', 1, 1), p('b', 1, 2)];

  it('returns previous and next in shelf order, wrapping at the ends', () => {
    expect(neighbors(list, 'b')).toEqual({ prev: list[1], next: list[0] });
    expect(neighbors(list, 'a')).toEqual({ prev: list[0], next: list[2] });
  });

  it('returns nothing for an unknown id or a single project', () => {
    expect(neighbors(list, 'zzz')).toEqual({});
    expect(neighbors([p('a', 1, 1)], 'a')).toEqual({});
  });
});

describe('indexOrder', () => {
  it('puts the desk project first, then building, planned and done, each in shelf order', () => {
    const list = indexOrder([
      p('done', 1, 1, { status: 'done' }),
      p('planned-b', 2, 1),
      p('planned-a', 1, 2),
      p('building', 2, 2, { status: 'building' }),
      p('desk', 2, 3, { onDesk: true }),
    ]);
    expect(list.map((x) => x.id)).toEqual(['desk', 'building', 'planned-a', 'planned-b', 'done']);
  });

  it('does not change the input array', () => {
    const input = [p('b', 1, 2), p('a', 1, 1, { onDesk: true })];
    indexOrder(input);
    expect(input.map((x) => x.id)).toEqual(['b', 'a']);
  });
});
