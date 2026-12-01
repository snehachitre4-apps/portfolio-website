// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Public URL of the deployed site (used for canonical URLs).
  site: 'https://snehachitre4-apps.github.io',

  // If the GitHub repo is NOT named snehachitre4-apps.github.io, the site is
  // served from a sub-path. Set base to '/<repo-name>' at deploy time.
  // base: '/portfolio-website',

  server: { port: 4321 },
});
