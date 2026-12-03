import { describe, expect, it } from 'vitest';
import { withBase } from '../../src/lib/paths';

describe('withBase', () => {
  it('joins the root base and a path', () => {
    expect(withBase('/', 'projects/kata/')).toBe('/projects/kata/');
    expect(withBase('/')).toBe('/');
  });

  it('keeps a sub-path base with or without its trailing slash', () => {
    expect(withBase('/portfolio-website/', '/projects/kata/')).toBe('/portfolio-website/projects/kata/');
    expect(withBase('/portfolio-website', 'projects/kata/')).toBe('/portfolio-website/projects/kata/');
  });
});
