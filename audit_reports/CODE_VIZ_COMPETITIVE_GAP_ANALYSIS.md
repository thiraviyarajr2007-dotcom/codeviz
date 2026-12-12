# CodeViz Competitive Gap Analysis

## 1. Benchmark Comparison

| Capability | CodeViz (Phase 1) | Python Tutor | VisuAlgo | LeetCode / HackerRank |
|---|---|---|---|---|
| **Multi-track Curriculum (Python, DSA, C, SQL)** | 4 structured courses with modules, lessons, quizzes, & coding prompts | Code execution visualizer only (no structured curriculum) | Algorithm animations & quizzes (no full-stack curriculum) | Problem bank & tracks (minimal visual execution tracing) |
| **Step-by-Step Variable Diffing** | Added / Changed / Removed / Unchanged badges + before->after (`TraceEngineViewer`) | Frame & heap arrows (no explicit diff badges) | Array/graph state highlights | Debugger only on paid tiers |
| **C Memory / Pointer Visualization** | Curated stack/heap hex address inspector + Valgrind/ASan lesson (`c-8`) | Live C/C++ execution via backend sandbox | Not focused on C pointers | No memory diagram |
| **PostgreSQL MVCC & B-Tree Internals** | Dedicated MVCC tuple visibility & B-Tree SVG visualizer + `sql-6` / `sql-8` | Not supported | B-Tree only (no MVCC) | SQL execution only (no MVCC/plan viz) |
| **Arbitrary User Code Execution** | Curated/input-driven simulations + persistent scratchpad (no live compiler/runner) | Live server-side execution sandbox | Curated/parameterized inputs | Live server-side judge & testcases |
| **Automated Problem Grading** | Self-reported completion (`completedProblems`); honest disclaimer | N/A | Quiz auto-grading | Full automated test-case judge |
| **Offline / Zero-Backend Demo** | Full client-side SPA + `localStorage` + optional Firebase sync | Requires backend server | Client-side + server quizzes | Requires backend |

## 2. Key Differentiators
- **Unified Pedagogy**: Combines structured lessons, inline `visualSpec` simulations, 7 standalone visualizers, coding prompts, and module quizzes in one coherent UI.
- **Systems & Database Depth**: Covers C pointer/heap safety (`c-8` Valgrind/ASan) and PostgreSQL MVCC + Composite Indexes (`sql-6`, `sql-8`), which are rarely paired with visual steppers in beginner platforms.
- **Transparency**: Explicitly labels curated vs. input-driven simulations and self-reported coding problem completion.

## 3. Remaining Gaps (Phase 2 Opportunities)
1. **Live Sandboxed Code Execution**: Integrating Pyodide (in-browser Python) and SQLite/pg-wasm (in-browser SQL) would upgrade scratchpads from persistent editors to executable sandboxes without server infrastructure.
2. **Automated Test-Case Verification**: Running unit assertions against user-submitted Python/SQL/C code.
3. **Interactive Custom Inputs Across All Visualizers**: Expanding input-driven trace generation beyond Binary Search, Bubble Sort, and Stack/Queue/Linked List to Trees/Graphs, C Pointers, and SQL Joins.
