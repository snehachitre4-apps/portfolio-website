// Human-readable names for filter chips and stack tags. Pure: no DOM, no Astro imports.

const FRAMEWORK_NAMES: Record<string, string> = {
  nextjs: 'Next.js',
  angular: 'Angular',
  vue: 'Vue',
  svelte: 'SvelteKit',
  react: 'React',
  solid: 'SolidJS',
  astro: 'Astro',
  'web-components': 'Web Components',
};

const BACKEND_NAMES: Record<string, string> = {
  node: 'Node.js',
  python: 'Python',
  java: 'Java',
  dotnet: '.NET',
};

/** Turns a slug like "early-childhood" into "Early childhood". */
export function slugToLabel(slug: string): string {
  const words = slug.split('-').filter(Boolean).join(' ');
  return (words.charAt(0).toUpperCase() + words.slice(1)).replace(/^Ai\b/, 'AI');
}

export function frameworkName(value: string): string {
  return FRAMEWORK_NAMES[value] ?? slugToLabel(value);
}

export function backendName(value: string): string {
  return BACKEND_NAMES[value] ?? slugToLabel(value);
}

/** Short frontend name for a stack tag: "SvelteKit (Svelte 5, TypeScript)" becomes "SvelteKit". */
export function shortLabel(label: string): string {
  return label.split(' (')[0]?.trim() || label;
}
