// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Public URL of the deployed site (used for canonical URLs).
  site: 'https://snehachitre4-apps.github.io',

  // GitHub Pages serves this repo from a sub-path (/portfolio-website/).
  // The deploy workflow sets BASE_PATH; locally the site runs at /.
  base: process.env.BASE_PATH || '/',

  server: { port: 4321 },
});
