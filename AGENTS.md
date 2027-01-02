# CodeViz Project Rules

This file defines repository-level guidelines for CodeViz. These rules do not override higher-priority system instructions or future explicit user instructions.

## Universal Changed-Files Handoff Rule

For every future task that creates, edits, renames, or deletes project files:

1. **Create a task-specific handoff file** in the project root using a unique task-specific filename (for example, `COMPLETE_CHANGED_FILES_<TASK_SLUG>.txt`) or archive previous handoffs so that a later task does not silently overwrite an earlier handoff.
2. **Include every created or modified human-readable file in full** (source code, configuration, rules, tests, and documentation), from the first line to the last line, using:
   - Relative path from the project root
   - Status (`CREATED` or `MODIFIED`)
   - A short 1–2 sentence explanation of what the file does and why it was changed
3. **List renamed and deleted files** separately and explain what happened.
4. **Exclude sensitive, binary, and generated artifacts** from full-content sections—including real secrets, credential-bearing `.env` files, binary assets, `node_modules/`, generated build outputs (`dist/`, `*.tsbuildinfo`), and lockfiles (`package-lock.json`). List relevant exclusions and their reasons separately.
5. **Never include the handoff file inside itself.**
6. **Verify on-disk accuracy** so that every included file's content matches the final file on disk.
7. **Report in the final response:** the handoff file path, included file count, exclusions, tests run and their actual results, and any limitations or remaining blockers.

## Visual QA Gate (See -> Fix -> Verify)

On EVERY future UI or feature prompt, you MUST execute this visual verification loop before finishing:

1. **Build & Preview:** Run `npm run build` and launch `vite preview` locally (`127.0.0.1:4173`).
2. **Inspect Desktop & Mobile in Light & Dark:** Capture and inspect Desktop (`1440x900`) and Mobile (`390x844`) views in both Light and Dark modes via Playwright, and run `npm run e2e:smoke` (and `npm run audit:ai:dry` or `npm run audit:ai` when auditing layout/UX).
3. **Visual Defect Checklist:** Explicitly check for stretched buttons, wasted whitespace, prototype/staff leaks (`Admin (staff only)`, `Inactive`), navigation shell inconsistency, dark-mode contrast failures, and horizontal overflow.
4. **Fix & Re-Verify:** Fix any visual flaw immediately, re-verify after the fix, and delete any temporary screenshots before finishing.
5. **Mandatory Technical Gates:** Never skip `npx tsc --noEmit --noUnusedLocals --noUnusedParameters`, `npm run build`, and `npm test`.

## Autonomous Feature Delivery Protocol

- Every feature or bugfix MUST ship with targeted Vitest regression tests, plus Playwright route/interaction coverage in `scripts/verify-8-viewports.mjs` when adding new routes or critical controls.
- Before finishing ANY task, the agent MUST run `npm run verify:all` AND inspect affected routes at `1440x900` and `390x844` (Light + Dark) via Playwright, auto-fixing any visual, layout, contrast, or console flaw before reporting done.
- Never leave temporary screenshots or `COMPLETE_CHANGED_FILES_*.txt` untracked.


## vexp - Context-Aware AI Coding <!-- vexp v3.6.4 -->

### Reading code: send vexp-scout
Where you can start the `vexp-scout` agent, start it without being asked, with none of the chat
before (`fork_turns: "none"`) if that is a choice. If you cannot, go on to the next part.
A question about the code goes to the `vexp-scout` agent, once: finding and reading the code yourself costs many
times as much. Its prompt is the question in the user's own words, with what "it" or "that" stand for spelled out,
and nothing else: vexp gives it the files. Its report is the code that decides the answer, copied with its line
numbers: work the answer out from those lines as if you had opened the files. Open a file yourself only to change
it, or for a step the lines leave open.

### Changing code, or no vexp-scout: call run_pipeline ONCE at task start
If the task, or vexp's note with it, already names the files/symbols to touch, skip run_pipeline. Otherwise one
call returns ranked pivot files with line ranges and blast radius. Do NOT open files one by one.
Call it again ONLY when the task moves to a new area.
`get_skeleton` for files to understand, not edit. `verify_done` before calling a multi-file task complete, then RUN the tests it names.

### Query shape
Anchor the task on real identifiers or paths; guess 6-10 names of functions, types, fields:
`run_pipeline({ "task": "fix JWT expiry", "likely_names": ["AuthService",
"validateToken", "isExpired", "expiresAt", "refreshToken", "TokenClaims"] })`

vexp runs entirely on this machine: `run_pipeline` transmits nothing to any external service.
`status: "degraded"` or 0 pivots: the index is building - use your own tools.
Literal string sweeps: use your native search - do NOT route text sweeps through vexp.
Repo SOURCE only: logs, dist/, node_modules/, files outside the repo are NOT indexed.
<!-- /vexp -->