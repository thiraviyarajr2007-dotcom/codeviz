# CodeViz

> *"Don't just read the code. See how it works."*

**Live App:** [https://codeviz-roan.vercel.app/](https://codeviz-roan.vercel.app/)

CodeViz is a visualization-first interactive computer science learning platform built with **React 18**, **TypeScript**, **Vite 5**, **Tailwind CSS**, **Pyodide (Python WebAssembly)**, and **sql.js (SQLite WebAssembly)**. Learners trace program execution line by line, inspect stack vs. heap memory, experiment with custom inputs, verify coding solutions inside browser sandboxes, and build confidence across five structured tracks.

## Key Capabilities

- **Five Curriculum Tracks:** Python Programming (`11` sections, `28` modules, `36` lessons), DSA — Linear (`8` sections, `14` lessons), DSA — Non-Linear (`8` sections, `10` lessons), Complete C Programming (`9` sections), and SQL & PostgreSQL (`8` sections).
- **Interactive Visualizers:**
  - **Bubble Sort:** Custom bounded arrays, live swap/comparison counters, shareable URL state (`?input=`, `?step=`, `?speed=`).
  - **Stack, Queue & Linked List:** Push/Pop/Enqueue/Dequeue/Append/Delete Head backed by a synchronized step trace and operation history.
  - **Binary Trees & Graph Traversal:** Balanced BST, true Left-Skewed / Right-Skewed trees, BFS, Pre-order, In-order, Post-order, plus 5-node Graph BFS & DFS with visited-set cycle guards.
  - **Computed Traces:** Deterministic simulators for AVL Tree rotations, Monotonic Deque sliding windows, Segment Tree range queries, Disjoint Set (Union-Find), and SQL Window frames.
  - **Python Variable Tracing & Loops:** Curated traces plus live **Browser Trace (Pyodide `sys.settrace`)** stepping through arbitrary learner Python code safely (capped at `80` steps, `5s` timeout).
  - **C Pointers & Dynamic Memory:** Stack vs. heap SVG pointer routing across 5 scenarios (`stack-heap`, `aliasing`, `null-guard`, `dangling`, `array-arith`).
  - **SQL Joins & PostgreSQL Internals:** Editable sandbox tables with duplicate-key validation (`INNER`, `LEFT`, `RIGHT`, `FULL OUTER`, `CROSS`) plus `MVCC`, `REPEATABLE READ` vs. `SERIALIZABLE` isolation, `B-Tree` lookups, and `EXPLAIN ANALYZE` plans.
- **In-Browser Code Execution & Auto-Grading:**
  - **Python Sandbox (`Pyodide` Web Worker):** Syntax-highlighted `CodeEditor` (line numbers, 4-space indentation, Python colon auto-indent), concise beginner error explanations (`IndentationError`, `SyntaxError`, `NameError`, etc.), stale-code detection, and sample-based auto-verification.
  - **SQL Sandbox (`sql.js` WebAssembly Worker):** Live `SELECT`/`JOIN`/CTE/window query execution against pre-seeded curriculum tables with query verification.
- **Accessibility & Learner Controls:** Light/Dark themes, High Contrast Mode, Dyslexia-Friendly typography toggle, full keyboard playback (`Space`, `ArrowLeft`, `ArrowRight`, `Home`, `End`, `R`), `Ctrl+K` global command palette, portable JSON progress export/import, printable track study guides, and track progress certificates.

## Architecture & Performance Highlights

- **Lazy Route & SDK Splitting:** Main entry JS bundle stays at **~76 kB raw (~22.5 kB gzip)**; curriculum catalogs, visualizers, and optional Firebase Auth/Firestore SDKs load on demand.
- **Worker-Isolated Execution:** Pyodide and SQLite WASM load lazily from CDN inside dedicated Web Workers with hard timeout termination (`5s` Python / `3s` SQL) — keeping the main UI thread responsive and handling infinite loops safely.
- **Optional Firebase Spark Cloud Sync + Local Demo Fallback:** Runs cleanly in browser `localStorage` out of the box; adding `VITE_FIREBASE_*` environment variables enables Email/Google/GitHub Auth + 1-document-per-user Firestore sync guarded by custom-claim `firestore.rules`.
- **Optional Beta Analytics:** Set `VITE_CLARITY_PROJECT_ID` to enable Microsoft Clarity session heatmaps for beta studies.

## Quick Start

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` to configure Firebase Spark or Microsoft Clarity (never commit `.env.local`).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run preview` | Preview production build locally |
| `npm test` | Run unit & integration test suite (`vitest run`) |
| `npm run e2e:smoke` | Run Playwright multi-viewport (`360px`–`1920px`, light/dark) & keyboard shortcut smoke verification |

## Additional Documentation

- [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) — Free-tier Firebase Spark setup, Auth custom claims, Firestore quotas, and Emulator commands.
- [docs/BETA_TESTING_KIT.md](./docs/BETA_TESTING_KIT.md) — 10-learner beta protocol, guided test tasks, 2-minute feedback form, and Microsoft Clarity setup.
- [docs/PORTFOLIO_LAUNCH_KIT.md](./docs/PORTFOLIO_LAUNCH_KIT.md) — 3-minute live demo script, engineering talking points, and resume/LinkedIn highlights.
