# CodeViz Portfolio & Placement Launch Kit

Use this guide for live technical interviews, project showcases, LinkedIn posts, and resume bullets.

## 1. 3-Minute Live Demo Script

1. **0:00–0:35 — Hook on `/`:**
   - Open [https://codeviz-roan.vercel.app/](https://codeviz-roan.vercel.app/).
   - Show the live `binary_search.py` trace running right above the fold (*"Students don't just read static code — every line updates `low`, `mid`, `high`, pointers, and plain-English reasoning in sync."*).
   - Press `Ctrl+K` to show instant navigation across courses, all 9 visual labs, lessons, and glossary terms.
2. **0:35–1:40 — Guided Learning Loop + Zero-Backend Python Sandbox (`/workspace?course=python&lesson=py-7`):**
   - Point out the 5-step **Recommended Path**, step through lines with `ArrowRight`, answer **Quick Check**, and open the collapsible **Plain-language glossary**.
   - In the syntax-highlighted `CodeEditor`, intentionally enter an unindented `if True:` line -> run -> highlight the beginner-friendly `IndentationError` explanation. Fix it and click **Verify Solution** -> show sample-based auto-grading running Python locally inside an isolated **Pyodide WebAssembly Worker** (`5s` infinite-loop kill switch).
3. **1:40–2:30 — Interactive Visualizers (`/visualize/c-pointers` & `/visualize/python-tracing`):**
   - Open **C Pointers & Dynamic Memory Allocation**: step through `stack-heap` Step 4 showing live SVG arrows from stack variables (`p -> x`) and heap allocations (`arr -> 0x600001A04000`), then switch to **Dangling Pointer Hazard** + update the custom value.
   - Jump to **Python Variable Tracing & Loops** -> **Custom Code (Live Trace)** -> demonstrate real `sys.settrace` execution on custom code with list reference visualization and step-cap safety.
4. **2:30–3:00 — Accessibility, Progress Portability & Engineering Discipline (`/profile`):**
   - Show **High Contrast Mode**, **Dyslexia-Friendly Reading**, **Light/Dark Theme**, **Daily Study Streak**, and **Export/Import Progress (JSON)** — plus explain how Firebase Auth custom claims & Firestore security rules (`firestore.rules`) cleanly separate local demo fallback from authenticated cloud accounts.

## 2. Architecture & Engineering Talking Points

- **Bundle Budget Discipline:** Kept entry JS at **~76 kB raw (~22.5 kB gzip)** via route-level `React.lazy`, dynamic SDK imports (`firebase`, `Pyodide`, `sql.js`), and precomputed landing metadata so mobile loads stay fast.
- **Safety Without a Paid Server:** Executed untrusted learner Python (`Pyodide` Web Worker, `5s` timeout + worker termination) and SQL (`sql.js` WASM Worker, `3s` timeout) entirely client-side with zero RCE server exposure.
- **Deterministic Simulation Engines:** Built pure, unit-tested trace generators (`AVLTree`, `SegmentTree`, `DisjointSet`, `MonotonicDeque`, `SqlWindow`, `BubbleSort`) syncing pseudocode line numbers, array/tree/heap states, counters, and URL search params.
- **Verification Rigor:** Backed by Vitest unit/integration suites (`vitest run`), strict TypeScript (`--noUnusedLocals --noUnusedParameters`), and automated Playwright checks across 8 viewports (`360x800`–`1920x1080`) in both Light & Dark themes.

## 3. Ready-to-Use Resume & LinkedIn Bullets

- **Short Project Summary (LinkedIn / Portfolio):**  
  *Built **CodeViz** (`https://codeviz-roan.vercel.app/`), an interactive CS learning platform with 5 tracks and 9 live visualizers (Python `sys.settrace`, C stack/heap pointers, BFS/DFS trees & graphs, SQL joins, PostgreSQL MVCC). Engineered worker-isolated Pyodide & SQLite WASM sandboxes for zero-backend code verification while maintaining a ~76 kB initial JS bundle and full keyboard/theme accessibility.*

- **Resume Bullets:**
  - *Architected **CodeViz**, a React 18 + TypeScript interactive coding platform spanning 5 curriculum tracks and 9 algorithm/systems visualizers, achieving a **76.2 kB** (`22.4 kB` gzip) initial JS bundle via lazy route and SDK splitting.*
  - *Engineered sandboxed Web Worker execution & auto-grading pipelines using **Pyodide (`sys.settrace`)** and **SQLite WASM (`sql.js`)** with hard timeout termination (`5s`/`3s`), syntax-highlighted `CodeEditor`, and beginner error diagnostics.*
  - *Implemented dual-mode persistence combining instant browser `localStorage` portability with optional **Firebase Auth + Cloud Firestore** (`1-doc-per-user` model, custom-claim admin rules) and automated Playwright responsive regression checks across `360px`–`1920px` viewports.*
