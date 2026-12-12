# CodeViz Before & After Comparison (Phase 1)

| Area | Before Phase 1 | After Phase 1 |
|---|---|---|
| **Planned Lessons (`c-8`, `sql-6`)** | Marked `availability: 'planned'` with no `route` or `visualSpec` | Both `availability: 'available'` with full educational content, `visualSpec` simulations, and `/workspace` routes |
| **DSA & SQL Lesson Depth** | DSA had 8 lessons; SQL had 7 lessons | Added `dsa-9` (Hash Tables & Collisions), `dsa-10` (Min-Heaps & Priority Queues), and `sql-8` (GROUP BY, HAVING & Isolation Levels) |
| **C & SQL Example Safety (F5, F6)** | Missing some `NULL`/overflow guards, headers, and `FOR UPDATE` locking notes | `c-2`, `c-7`, `c-prob-1..4` include headers/`NULL`/overflow guards; `sql-5`, `sql-prob-3` include `FOR UPDATE`, balance check, and isolation notes |
| **Variable Diffing (`TraceEngineViewer`)** | Displayed current step variables without transition state indicators | Distinguishes `Added`, `Changed` (with `<del>` before->after), `Removed`, and `Unchanged` with non-color badges |
| **Keyboard Navigation (F8)** | `ArrowLeft`/`ArrowRight` could interfere when typing in form controls | Ignores keydown events from `input`, `textarea`, `select`, and `contentEditable` |
| **Binary Search Workspace (F1)** | Fixed target; `while` condition check lacked dedicated step | Custom target input (`0–99`) + explicit `line: 3` while-loop condition steps |
| **Scratchpad Persistence (F3)** | Edits lost on problem switch or page refresh | Persisted per problem in `localStorage` (`codeviz_draft_<id>`) with `Reset to Starter Code` button |
| **Problem Completion (F4)** | Not persisted in `AppState` | `completedProblems: string[]` persisted in `AppContext` with honest self-reported label |
| **Invalid `?lesson=` Handling (F7)** | Risk of silent fallback to unrelated lesson | Explicit `Lesson not found` / Planned notice with link back to course |
| **Stack/Queue/LL URL State** | Mode state not reflected in URL | Validated `?mode=stack\|queue\|linked_list` synced via `useSearchParams` |
| **Regression Test Coverage** | 4 runnable suites without `c-8`/`sql-6`/diff-badge/draft tests | 66 passed / 3 skipped (69 total) across 5 test files; `afterEach(cleanup)` in `setup.ts` |
