# CodeViz Visualization Engine Report

## 1. Architecture Overview
CodeViz provides two complementary visualization layers:
1. **Embedded Lesson Trace Engine (`src/components/TraceEngineViewer.tsx`)**: Renders per-lesson `visualSpec` definitions (`mode: 'simulation'` or static explanation) inside `LessonWorkspacePage.tsx`.
2. **Standalone Interactive Visualizers (`src/components/VisualizerShell.tsx` + `src/pages/visualizers/*`)**: 7 dedicated visualizer pages covering Bubble Sort, Stack/Queue/Linked List, Binary Trees & Graph Traversal, Python Tracing, C Pointers, SQL Joins, and PostgreSQL MVCC & B-Tree Indexes.

## 2. Phase 1 Remediation Improvements

### 2.1 Variable State Diffing & Accessibility (`src/components/TraceEngineViewer.tsx`)
- Compares `prevStep` and `simStep` variable bindings to classify every variable into one of four states:
  - **Added**: newly introduced in the current step
  - **Changed**: value modified between `prevStep` and `simStep` (displays before -> after using `<del>` + arrow + `sr-only` text)
  - **Removed**: present in `prevStep` but absent in `simStep`
  - **Unchanged**: carried forward without modification
- Non-color badges ensure state changes are legible without relying solely on color perception (F2).
- Keyboard navigation (`ArrowLeft` / `ArrowRight`) ignores events originating from `input`, `textarea`, `select`, or `contentEditable` elements so typing in inputs or scratchpads never hijacks step navigation (F8).

### 2.2 Binary Search Custom Target & Line Sync (`src/pages/LessonWorkspacePage.tsx`)
- Added custom target number input (`0–99`) for the interactive Binary Search workspace.
- Added explicit `while` condition check steps (line 3) so `activeLine` accurately matches every execution phase:
  - Init (`line: 2`)
  - Loop condition check (`line: 3`, both true and false exit)
  - Midpoint calculation (`line: 4`)
  - Match return (`line: 6`)
  - `low = mid + 1` update (`line: 8`)
  - `high = mid - 1` update (`line: 9`)
  - Not-found `return -1` (`line: 10`)

### 2.3 Scratchpad Persistence & Honest Problem Completion (`LessonWorkspacePage.tsx`, `AppContext.tsx`)
- Scratchpad `draftCode` persists per `problem.id` in `localStorage` under `'codeviz_draft_' + problem.id`, with a **Reset to Starter Code** button (F3).
- `AppContext.tsx` tracks `completedProblems: string[]` with `toggleProblemComplete(problemId)` as self-reported completion—making no false claims of automated code grading (F4, MANUS-018).

### 2.4 Shareable Visualizer URL State (`src/pages/visualizers/StackQueueLinkedListPage.tsx`)
- Added `useSearchParams` synchronization for `?mode=stack|queue|linked_list` via `parseModeParam(raw)`, safely falling back to `'stack'` for invalid values (MANUS-017).

### 2.5 Honest Unavailable/Planned Lesson Handling (`LessonWorkspacePage.tsx`)
- Navigating to `/workspace?lesson=<invalid-or-planned-id>` renders an explicit Unavailable/Planned notice with links back to the course rather than silently falling back to an unrelated lesson (F7).

### 2.6 Capability Provenance (`VisualizerShell.tsx`, `TraceEngineViewer.tsx`)
- Every visualizer displays an explicit `modeLabel` (`Curated Interactive Simulation`, `Input-Driven Simulation`, or `Static Visual Explanation`) so learners know whether a trace is curated or input-driven.
