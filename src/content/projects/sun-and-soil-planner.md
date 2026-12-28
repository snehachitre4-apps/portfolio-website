---
title: Sun & Soil Planner
pitch: Turn a ZIP code, a bed size and a crop list into a bed layout and a planting calendar, using cited garden guides.
framework: svelte
frontendLabel: SvelteKit (Svelte 5, TypeScript)
backend: node
backendLabel: Node.js (Fastify)
databases: [PostgreSQL, Drizzle ORM]
topics: [gardening, science]
status: done
onDesk: true
shelf: 1
order: 4
spineColor: "#4e6f31"
milestones:
  - label: Zone, frost-date and companion-planting data
    done: true
  - label: Bed layout and planting-date rules with tests
    done: true
  - label: Bed planner UI with compass and capacity check
    done: true
  - label: Care and watering log
    done: true
repoUrl: https://github.com/snehachitre4-apps/sun-and-soil-planner
demoUrl: https://sun-and-soil.onrender.com
---

**Bed Planner.** Enter a ZIP code, a bed size and the crops you want to grow. The app looks up the gardening zone and frost dates, checks that everything fits, places tall crops on the north side and keeps good companions together.

**Planting Calendar.** Dates for starting seeds, planting out and thinning are counted from the local average last frost. Add them to your own calendar, or turn on phone reminders.

**Seeds & Care Log.** Keep a list of seeds, record what was done and when, and total up the harvest. No account is needed; signing in saves it all across devices.

**How it decides.** The answers come from tested rules and cited extension, USDA and NOAA data, not a trained model. The browser and the API share the same rules package.
