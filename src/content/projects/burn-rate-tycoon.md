---
title: Burn Rate Tycoon
pitch: A Node.js proxy that meters AI agent spending and stops runaway loops, wrapped in a tycoon game.
framework: react
frontendLabel: React (Vite, TypeScript)
backend: node
backendLabel: Node.js (Fastify)
databases: [SQLite, better-sqlite3]
topics: [ai-agents, games]
status: building
shelf: 2
order: 4
spineColor: "#454c54"
milestones:
  - label: Cost guard rules with replay and property tests
  - label: Seeded agent simulation and Node.js proxy
  - label: Dashboard, game controls and browser demo
---

**AI Agent Cost Guard.** A Node.js proxy that will sit between AI agents and the model they call. It will meter every request, predict when the budget runs out, and step in with warnings, cheaper model tiers, throttling or a freeze. An agent stuck in a loop gets frozen on its own, without stopping the rest.

**The Game.** Hire simulated workers such as a Coder or a Tester, set the guard's policy, and try to ship the product before the funding is gone. Every worker's action goes through the real guard, and a shared seed replays the same run exactly.

**How it decides.** Plain arithmetic and fixed rules, with made-up model prices. No sign-up or API key will be needed to play.
