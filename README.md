# CodeViz

> *"Don't just read the code. See how it works."*

CodeViz is an interactive, visualization-first programming learning platform built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router v6
- **Auth & Cloud Sync (Optional):** Firebase Auth + Firestore (`FIREBASE_SETUP.md`) with local guest persistence fallback
- **Testing:** Vitest, Testing Library (`jsdom`), Playwright + `@axe-core/playwright`

## Getting Started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` if connecting a Firebase project; without Firebase credentials, the app runs in local guest/demo mode.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run build` | Type-check (`tsc -b`) and build production bundle (`vite build`) |
| `npm run preview` | Preview production build locally |
| `npm test` | Run unit & integration tests (`vitest run`) |
| `npm run e2e:smoke` | Run Playwright viewport smoke check (`scripts/verify-8-viewports.mjs`) |

## Project Structure

- `src/App.tsx` — Route configuration and lazy-loaded page boundaries
- `src/state/` — `AppContext` (user, progress, quizzes), `ThemeContext`, `guestProgress`
- `src/data/` — Canonical 5-track curriculum (`python`, `dsa`, `dsa-nonlinear`, `c-pointers`, `sql-postgresql`), quizzes, glossary, and study guides
- `src/simulators/` — Deterministic trace engines (AVL Tree, Disjoint Set, Monotonic Deque, Segment Tree, SQL Window)
- `src/pages/visualizers/` — Interactive visualization labs (Bubble Sort, Stack/Queue/Linked List, Trees/Graphs, Computed Traces, Python Tracing, C Pointers, SQL Joins, PostgreSQL)
- `src/components/` — Shared layouts, `TraceEngineViewer`, `VisualizerShell`, banners, and diagrams
- `src/styles/` — Centralized Stitch design tokens (`tokens.css`), motion, and print styles
