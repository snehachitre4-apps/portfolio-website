import { describe, expect, it } from 'vitest';
import { contrastRatio, readableTextColor, relativeLuminance } from '../../src/lib/color';

describe('color helpers', () => {
  it('computes luminance at the extremes', () => {
    expect(relativeLuminance('#000000')).toBe(0);
    expect(relativeLuminance('#ffffff')).toBeCloseTo(1);
  });

  it('gives 21:1 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21);
  });

  it('picks light text on dark spines and dark text on light spines', () => {
    expect(readableTextColor('#4a4e8c')).toBe('#fbf7ef');
    expect(readableTextColor('#c9a227')).toBe('#33281f');
  });

  it('reaches at least 4.5:1 for every seed spine color', () => {
    for (const c of ['#b5523b', '#c9a227', '#7a5230', '#4e6f31', '#8c2f39', '#356c77', '#4a4e8c', '#454c54']) {
      expect(contrastRatio(c, readableTextColor(c))).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('rejects a malformed color', () => {
    expect(() => relativeLuminance('gold')).toThrow('Expected a color');
  });
});
