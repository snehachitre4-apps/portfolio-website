// Schema for project files in src/content/projects/.
// A missing or invalid field fails `astro check` / `astro build` with a clear message.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Frontend frameworks used for the shelf's framework filter. */
export const FRAMEWORKS = ['nextjs', 'angular', 'vue', 'svelte', 'solid', 'astro', 'web-components'] as const;

/** Backend languages/runtimes used for the backend filter. The exact framework goes in backendLabel. */
export const BACKENDS = ['node', 'python', 'java', 'dotnet'] as const;

/** Display names for the backend filter chips. */
export const BACKEND_NAMES: Record<(typeof BACKENDS)[number], string> = {
  node: 'Node.js',
  python: 'Python',
  java: 'Java',
  dotnet: '.NET',
};

/** Controlled topic list, so filter chips never drift apart through typos. */
export const TOPICS = [
  'astronomy',
  'acrylic-painting',
  'origami',
  'crafts',
  'ancient-architecture',
  'science',
  'woodworking',
  'gardening',
  'martial-arts',
  'meditation',
  'early-childhood',
  'philosophy',
] as const;

export const STATUSES = ['planned', 'building', 'done'] as const;

const milestone = z.object({
  label: z.string().min(1),
  done: z.boolean().default(false),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1).max(40),
    pitch: z.string().min(1).max(160),
    framework: z.enum(FRAMEWORKS),
    frontendLabel: z.string().min(1),
    backend: z.enum(BACKENDS),
    backendLabel: z.string().min(1),
    databases: z.array(z.string().min(1)).min(1),
    topics: z.array(z.enum(TOPICS)).min(1),
    status: z.enum(STATUSES),
    onDesk: z.boolean().default(false),
    shelf: z.number().int().min(1).max(2),
    order: z.number().int().min(1),
    spineColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'spineColor must be a hex color like #8b5e3c'),
    milestones: z.array(milestone).default([]),
    repoUrl: z.url().optional(),
    demoUrl: z.url().optional(),
  }),
});

export const collections = { projects };
