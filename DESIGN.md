# CodeViz design system

## Direction
Use the approved CodeViz reference images and the original logo in
`public/assets/code_viz_logo.png`. Keep the blue and violet identity defined in
`src/styles/tokens.css`. The existing application routes, course data and access
controls remain authoritative.

## Foundations
The application uses Inter with system font fallbacks, blue for primary actions,
violet for the active execution state, and light neutral surfaces. Use the
existing semantic color variables for general components. Reference layouts
use 8–15 px radii, compact spacing, restrained shadows and visible focus rings.
Press feedback is brief and respects reduced-motion preferences.

## Components
- `CourseTile` combines a course illustration, actual curriculum statistics,
  course navigation and a visualizer link.
- `LabArt` provides scalable, decorative SVG concept illustrations.
- `SectionArt` illustrates curriculum sections.
- `LandingPage` contains the interactive binary-search preview with play, pause,
  step, reset and direct step selection.
- `CourseDetailsPage` keeps section and module data and completion controls.
- `StudentDashboardPage` uses the existing account state for enrolled courses.

## Responsive layouts
The reference layouts use two-column course cards and a four-column lab grid on
desktop. At 850 px the course grid becomes one column and the lab grid becomes
two columns. At 560 px the trace and curriculum rows stack. Code panels scroll
horizontally when needed.

## Route map
| Entry | Destination |
| --- | --- |
| Start Learning Free | /courses |
| Visualizers | /visualize, searchable lab catalog |
| Open Workspace | /workspace |
| Open course | /courses/:slug |
| Course Visualizer | The course's visualizerRoute |
| Start First Lesson / Continue Learning | The next available lesson route |
| Course Practice Quiz | /practice?course=:slug |
| Dashboard | /dashboard, protected |
| Internship applications | /internships/applications, protected |
| Admin | /admin, admin protected |

## Verification
Run `npm test` and `npm run build`. For responsive screenshots, install a
Playwright Chromium browser and run `node scripts/reference-visual-qa.mjs` with
the Vite server running on port 4173. Set `QA_BASE_URL`, `QA_OUTPUT` or
`CHROMIUM_PATH` to override the defaults. Protected routes require an authorized
session for authenticated coverage. Screenshot comparison and real-user
performance measurements require separate evidence.

The landing trace uses the shared binary-search engine for midpoint and match states. The visualizer catalog filters the existing lab destinations and supports clearing empty results.
