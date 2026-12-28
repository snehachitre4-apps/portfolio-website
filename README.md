# Sneha's Workstation

*Full-stack projects, grown from the things I love.*

My portfolio site, built as a cozy study room. The bookshelf holds my portfolio projects. Click a book to open it in the notebook on the desk, turn on the desk lamp for the evening look, then scroll down for a numbered index of every project, with a page per project.

**Live site:** https://snehachitre4-apps.github.io/portfolio-website/

## What it solves

A plain list of repos says little about how someone thinks. This site presents each project with its stack, its milestones and the hobby behind it, in a space that is fun to explore but still quick to scan: the room is the playful entry, and the sections below are a clean, filterable grid.

## Stack

| Part | Choice |
| --- | --- |
| Framework | [Astro](https://astro.build) 7, static output, no backend |
| Language | TypeScript (strict) |
| Styling | Plain CSS with design tokens, CSS 3D for the 2.5D room |
| Fonts | Source Serif 4 and Source Sans 3 via Fontsource (self-hosted) |
| Tests | Vitest (unit), Playwright (end-to-end smoke tests) |
| Hosting | GitHub Pages, deployed by GitHub Actions |

Everything is free and open source.

## Source of truth

- **Projects:** one Markdown file per project in `src/content/projects/`. The frontmatter (title, pitch, stack, topics, status, milestones, spine color, links) is validated by a schema in `src/content.config.ts`, so a typo fails the build instead of reaching the site. The shelf, notebook, cards, filters and project pages are all generated from these files.
- **Site settings:** name, tagline, links and bio in `src/data/site.ts`.
- **Look:** every color, font and timing lives in `src/styles/tokens.css`, with day and evening values.

To keep a project in the repo but off the site, add `hidden: true` to its Markdown file; delete the line to show it. Filters appear once five or more projects are visible.

To add a code or demo link to a project, add `repoUrl:` or `demoUrl:` to its Markdown file.

## Run it locally

Requires Node.js 22.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Builds the site and runs the Playwright smoke tests |
| `npm run build` | Type-checks and builds to `dist/` |
| `npm run preview` | Serves the built site |

The first time you run the end-to-end tests, install the browser with `npx playwright install chromium`.

## How it is built and checked

- **Logic is kept out of the components.** Filtering, shelf order, theme choice, color contrast and URL helpers are small pure functions in `src/lib/`, each with unit tests in `tests/unit/`.
- **Accessible by default.** Every book, chip and the lamp is a real button with a name screen readers announce. Pages pass an automated axe check in both day and evening. Text contrast is at least 4.5:1 (spine text colors are picked by a tested contrast helper). Motion is turned off for visitors who ask for reduced motion.
- **Smoke tests** in `tests/e2e/` cover the main journeys: opening a book, finished work first, the lamp, a project page, hidden projects staying off the site, the 404 page, and no sideways scrolling on a 320px phone.
- **Day and evening.** The site follows the visitor's system setting. The desk lamp and the top bar switch override it, and the choice is remembered.

## Deploying

Pushing to `main` runs the tests and, if they pass, publishes to GitHub Pages (`.github/workflows/deploy.yml`). One-time setup: in the repo's **Settings > Pages**, set **Source** to **GitHub Actions**.

## Project structure

```
src/
  components/   Room, bookshelf, desk items, cards, top bar, footer
  content/      One Markdown file per project
  data/         Site settings
  layouts/      Page shell
  lib/          Pure logic (tested)
  pages/        Home, project pages, 404
  scripts/      Small browser scripts (lamp, filters, desk notebook, hover card)
  styles/       Tokens and global styles
tests/
  unit/         Vitest
  e2e/          Playwright
```

## License

[MIT](LICENSE)
