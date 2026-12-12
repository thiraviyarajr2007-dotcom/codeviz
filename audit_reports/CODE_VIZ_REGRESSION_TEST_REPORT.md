# CodeViz Regression Test Report

## 1. Test Execution Summary (`verifier` #12)
- **Command Run**: `$env:NODE_OPTIONS="--max-old-space-size=4096"; npx vitest run --pool=forks --poolOptions.forks.singleFork`
- **Exit Code**: `0`
- **Duration**: `30.81s`
- **Test Files**: `4 passed | 1 skipped (5 total)`
- **Individual Tests**: `66 passed | 3 skipped (69 total)`
- **Environment Note**: Default `npm test` (`vitest run`) encountered 4 `tinypool` `Worker exited unexpectedly` errors in the Windows sandbox; single-fork execution with `NODE_OPTIONS="--max-old-space-size=4096"` ran all 4 JSDOM test suites cleanly. `firestore.rules.test.ts` (3 tests) is skipped because it requires a live Firebase Emulator Suite instance.

## 2. Per-Suite Breakdown

| Test File | Passed | Skipped | Failed | Focus |
|---|---|---|---|---|
| `src/test/app.test.tsx` | 35 | 0 | 0 | Core routing, auth/demo mode, dashboard, profile, admin, and UI flows |
| `src/test/curriculum.test.tsx` | 13 | 0 | 0 | Course/module/lesson/quiz integrity, `c-8` & `sql-6` availability + `/workspace` render, C Pointers `Changed` badge |
| `src/test/qaFixes.test.tsx` | 10 | 0 | 0 | `vercel.json` rewrite, PostgreSQL MVCC & B-Tree SVG, Stack/Queue/LL stepper, Landing Page visualizers, BrandLogo, Mobile Workspace, `TraceEngineViewer` Added/Changed/Removed badges, invalid `?lesson=bad-id` notice, scratchpad persistence & reset |
| `src/test/pythonCurriculum.test.tsx` | 8 | 0 | 0 | Python 8 sections, 25 modules, 40 coding problems, DSA 10-lesson integrity |
| `src/test/firestore.rules.test.ts` | 0 | 3 | 0 | Firestore security rules (requires Firebase Emulator) |
| **Total** | **66** | **3** | **0** | **100% pass rate on all runnable suites** |

## 3. New & Updated Phase 1 Regression Tests
1. **`c-8` and `sql-6` availability & workspace rendering** (`src/test/curriculum.test.tsx`): Verifies `availability === 'available'`, `visualSpec` presence, exact `/workspace?course=...` routes, and rendering in `LessonWorkspacePage`.
2. **`TraceEngineViewer` state diff badges** (`src/test/qaFixes.test.tsx`): Verifies `Added`, `Changed`, `Removed`, and `removed` labels render on step transitions.
3. **Invalid `?lesson=bad-id` handling** (`src/test/qaFixes.test.tsx`): Verifies `Lesson not found` heading and link back to `/courses/python`.
4. **Scratchpad `draftCode` persistence & reset** (`src/test/qaFixes.test.tsx`): Verifies `localStorage` persistence under `codeviz_draft_*` across problem switches and cleanup via `Reset to Starter Code`.
5. **Cleanup hook** (`src/test/setup.ts`): Added explicit `afterEach(cleanup)` for deterministic JSDOM test isolation.
