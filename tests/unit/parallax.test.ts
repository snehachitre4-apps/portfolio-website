import { describe, expect, it } from 'vitest';
import { pointerOffset } from '../../src/lib/parallax';

describe('pointerOffset', () => {
  it('is zero at the centre', () => {
    expect(pointerOffset(500, 300, 1000, 600)).toEqual({ x: 0, y: 0 });
  });

  it('reaches -1 and 1 at the edges', () => {
    expect(pointerOffset(0, 0, 1000, 600)).toEqual({ x: -1, y: -1 });
    expect(pointerOffset(1000, 600, 1000, 600)).toEqual({ x: 1, y: 1 });
  });

  it('clamps positions outside the room', () => {
    expect(pointerOffset(-50, 900, 1000, 600)).toEqual({ x: -1, y: 1 });
  });

  it('returns no offset for a zero-sized room', () => {
    expect(pointerOffset(10, 10, 0, 0)).toEqual({ x: 0, y: 0 });
  });
});
