# CodeViz Gemini Phase 2 Handoff

## 1. Current Baseline
- **Build**: `npm run build` (`tsc -b && vite build`) passes with exit code `0` (`110` modules, `11.07s`).
- **Tests**: `66 passed | 3 skipped (69)` via `npx vitest run --pool=forks --poolOptions.forks.singleFork` with `NODE_OPTIONS="--max-old-space-size=4096"`.
- **Audit Artifacts**: All 14 files in `audit_reports/` are complete and verified against disk/verifier output.

## 2. Recommended Phase 2 Priorities
1. **Live Browser Visual QA (`MANUS-020` Unblock)**:
   - Run Playwright or Chrome DevTools against `npm run preview` on `375x812`, `768x1024`, and `1440x900` viewports to capture screenshots and verify zero horizontal overflow across all routes in `CODE_VIZ_RESPONSIVE_TEST_MATRIX.csv`.
2. **In-Browser Sandboxed Execution (Pyodide & SQLite/pg-wasm)**:
   - Upgrade `LessonWorkspacePage.tsx` scratchpads from static persistence to live in-browser Python and SQL execution with deterministic test-case assertions, while keeping C memory safety traces curated or WASM-sandboxed.
3. **Firebase Emulator CI Integration**:
   - Add a CI step running `firebase emulators:exec --only firestore "npm test"` to execute the 3 skipped tests in `src/test/firestore.rules.test.ts`.
4. **Firebase Dynamic Import Optimization**:
   - Dynamically import `firebase/auth` and `firebase/firestore` only when `isFirebaseConfigured` is true to trim `722.60 kB` (`182.13 kB` gzip) from Demo Mode page loads.
5. **Optional Dark Mode Theme**:
   - Define dark-mode CSS variables or `dark:` classes matching `tailwind.config.js` (`darkMode: "class"`).
