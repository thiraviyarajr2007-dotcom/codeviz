# CodeViz Remaining Limitations

1. **No Live Code Execution / Automated Grading**:
   - Coding problem scratchpads (`LessonWorkspacePage.tsx`) are client-side text editors persisted in `localStorage`. There is no in-browser or server-side Python/C/SQL compiler or automated test-case runner. Completion checkboxes are explicitly labeled self-reported.
2. **Chrome Viewport Screenshots Blocked (`MANUS-020`)**:
   - Live browser screenshots and computed layout/overflow checks at 375px, 768px, and 1440px could not be captured because `DevToolsActivePort` is unavailable in this sandbox environment.
3. **Default `npm test` Worker Pool OOM in Windows Sandbox**:
   - Running `vitest run` with default multi-worker `tinypool` hit 4 `Worker exited unexpectedly` errors in the sandbox; running with `$env:NODE_OPTIONS="--max-old-space-size=4096"; npx vitest run --pool=forks --poolOptions.forks.singleFork` passes 66/66 runnable tests cleanly.
4. **Firestore Rules Tests Require Emulator (`3` skipped)**:
   - `src/test/firestore.rules.test.ts` (`3` tests) was skipped because no live Firebase Emulator Suite instance was running during the Vitest run.
5. **Firebase Vendor Bundle Size**:
   - `dist/assets/vendor-firebase-50GVIz0v.js` is `722.60 kB` raw (`182.13 kB` gzip) and is included in the build even when running in unconfigured Local Demo Mode.
6. **Light Mode Only**:
   - `tailwind.config.js` configures `darkMode: "class"`, but `index.html` pins `class="light"` and dark-mode surface tokens are not implemented.
