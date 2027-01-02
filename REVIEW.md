# Site Review — `https://codeviz-roan.vercel.app`

- **Tested URL:** `https://codeviz-roan.vercel.app`
- **Viewports & Themes:** `360×800`, `768×1024`, `1440×900` in both Light and Dark modes (`60` route/viewport/theme checks across `/`, `/courses`, `/courses/python`, `/workspace?course=python&lesson=py-7`, `/workspace?course=sql-postgresql&lesson=sql-1`, `/workspace?course=c-pointers&lesson=c-1`, `/visualize/bubble-sort`, `/practice`, `/arena`, `/dashboard`).
- **Baseline Health:** `0` horizontal overflows, `0` console errors, `0` uncaught page errors, `0` raw markdown `**` leaks.

---

## Issues Found

### 1. Keyboard shortcuts (`ArrowRight` and `Ctrl+K`) did not respond on `/workspace?course=python&lesson=py-7`
- **Page:** `/workspace?course=python&lesson=py-7` (`1440×900`, Light)
- **What the user was doing:** Keyboard-only user landed on the Python lesson and pressed `ArrowRight` to advance the trace from `Step 1 / 3` to `Step 2 / 3`, then pressed `Ctrl+K` to open the search palette.
- **What went wrong:** *"I pressed the right arrow key to step through the Python trace, and nothing happened—it stayed on Step 1 / 3. Then I pressed Ctrl+K to jump to another lesson and no search dialog opened."*
- **Severity:** `broken`
- **Screenshot:** `audit_reports/review-screenshots/workspace_course_python_lesson_py_7_360_light.png`
- **Suggested Fix:** Ensure `PythonWorkspace` / `LessonWorkspacePage` binds `ArrowRight` / `ArrowLeft` / `Space` (when not focused inside an editor/input) and deploy `CommandPaletteHost` (`Ctrl+K`) on `main`.

### 2. Mobile workspace buttons & problem pills are 36px tall on `360px` screens
- **Page:** `/workspace?course=python&lesson=py-7`, `/workspace?course=sql-postgresql&lesson=sql-1`, `/workspace?course=c-pointers&lesson=c-1` (`360×800`, Light & Dark)
- **What the user was doing:** Student on a `360px` phone tapping `Next Lesson →`, `Problem 1`, `Problem 2`, `Reset to Starter Code`, and `Show Hints`.
- **What went wrong:** *"On my phone, the lesson navigation and problem buttons feel cramped vertically (36px tall), making it easy to mistap."*
- **Severity:** `polish`
- **Screenshots:**
  - `audit_reports/review-screenshots/workspace_course_python_lesson_py_7_360_light.png`
  - `audit_reports/review-screenshots/workspace_course_sql_postgresql_lesson_sql_1_360_dark.png`
  - `audit_reports/review-screenshots/workspace_course_c_pointers_lesson_c_1_360_light.png`
- **Suggested Fix:** Upgrade workspace action buttons and problem pills to `min-h-[44px] sm:min-h-[36px]`.

### 3. Course syllabus action links & lesson Open buttons are 36px tall on `360px` mobile
- **Page:** `/courses/python` (`360×800`, Light & Dark)
- **What the user was doing:** First-time visitor on a phone tapping `Open` on a lesson or `Next Track: Linear DSA →`.
- **What went wrong:** *"The Open buttons and header links on the Python syllabus are only 36px tall on my phone."*
- **Severity:** `polish`
- **Screenshot:** `audit_reports/review-screenshots/courses_python_360_light.png`
- **Suggested Fix:** Update `Open`, `Next Track`, and `Profile & Backup` links in `CourseDetailsPage` / `CodeVizViews` to `min-h-[44px] sm:min-h-[36px]`.

### 4. Bubble Sort visualizer toolbar controls are 36px tall on `360px` mobile
- **Page:** `/visualize/bubble-sort` (`360×800`, Light & Dark)
- **What the user was doing:** Student on a phone switching sort algorithm, presets, `Apply`, `Compare Race (2x)`, and `Predict Mode`.
- **What went wrong:** *"The dropdowns and mode toggles at the top of the sorting visualizer are 36px tall on mobile."*
- **Severity:** `polish`
- **Screenshot:** `audit_reports/review-screenshots/visualize_bubble_sort_360_light.png`
- **Suggested Fix:** Apply `min-h-[44px] sm:min-h-[36px]` to `BubbleSortPage.tsx` selects and mode buttons.

### 5. Dashboard quick actions (`Start Fresh`, `Shuffle Practice`, `Solve Now`) are 36–38px tall on `360px` mobile
- **Page:** `/dashboard` (`360×800`, Light & Dark)
- **What the user was doing:** Student on a phone tapping `Solve Now →` on the Daily Challenge or `Shuffle Practice`.
- **What went wrong:** *"The buttons on the Dashboard cards are slightly under 40px tall on mobile."*
- **Severity:** `polish`
- **Screenshot:** `audit_reports/review-screenshots/dashboard_360_light.png`
- **Suggested Fix:** Upgrade Dashboard action buttons/links to `min-h-[44px] sm:min-h-[36px]`.

---

## What Could Not Be Tested
- **Live Pyodide Python execution & SQLite WASM query execution** on `https://codeviz-roan.vercel.app` (timed-out/untested in this headless pass; requires ~3–5s WASM CDN fetch + `Run`/`Verify` interaction).
- **Full end-to-end Quiz completion & Certificate download** flow on live Vercel.
- **Secondary routes** (`/profile`, `/internships`, `/notifications`, `/support`, `/login`, `/signup`) were not included in this 10-route live pass (already covered locally by `npm run e2e:smoke`).

---

**Next Step:** Reply with which issue numbers from `REVIEW.md` you want me to fix (for example: `1, 2, 3, 4, 5` or `all`), and I will create the implementation plan and execute it!
