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
