import { describe, expect, it } from 'vitest';
import { backendName, frameworkName, shortLabel, slugToLabel } from '../../src/lib/labels';

describe('labels', () => {
  it('names known frameworks and backends', () => {
    expect(frameworkName('nextjs')).toBe('Next.js');
    expect(frameworkName('react')).toBe('React');
    expect(frameworkName('web-components')).toBe('Web Components');
    expect(backendName('dotnet')).toBe('.NET');
    expect(backendName('node')).toBe('Node.js');
  });

  it('falls back to a readable label for unknown values', () => {
    expect(frameworkName('qwik')).toBe('Qwik');
    expect(slugToLabel('early-childhood')).toBe('Early childhood');
    expect(slugToLabel('ai-agents')).toBe('AI agents');
    expect(slugToLabel('')).toBe('');
  });

  it('shortens a label at the first bracket', () => {
    expect(shortLabel('SvelteKit (Svelte 5, TypeScript)')).toBe('SvelteKit');
    expect(shortLabel('Node.js')).toBe('Node.js');
  });
});
