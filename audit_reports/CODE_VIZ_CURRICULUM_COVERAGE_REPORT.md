# CodeViz Curriculum Coverage Report

## 1. Course Catalog Summary (`src/data/catalog.ts`)
CodeViz ships 4 structured courses, all 100% free in Phase 1, with 0 remaining `planned` lessons across C Pointers, SQL/PostgreSQL, and DSA:

| Course Slug | Title | Level | Modules | Lessons | Planned Lessons | Coding Problems | Visualizer Route |
|---|---|---|---|---|---|---|---|
| `python` | Python Programming | Beginner | 25 (8 sections) | 25+ (all `available`) | 0 | 40 (5/section) | `/visualize/python-tracing` |
| `dsa` | Data Structures & Algorithms | Intermediate | 3 (3 sections) | 10 (`dsa-1`..`dsa-10`) | 0 | 4 | `/visualize/bubble-sort` |
| `c-pointers` | C Pointers & Memory Allocation | Intermediate | 3+ | 8 (`c-1`..`c-8`) | 0 | 4 (`c-prob-1`..`c-prob-4`) | `/visualize/c-pointers` |
| `sql-postgresql` | SQL Joins & PostgreSQL Internals | Intermediate | 3+ | 8 (`sql-1`..`sql-8`) | 0 | 4 (`sql-prob-1`..`sql-prob-4`) | `/visualize/sql-joins` |

## 2. Phase 1 Curriculum Remediations (`curriculum` #7)

### 2.1 Completed Planned Lessons
- **`c-8` — Debugging Leaks with Valgrind & ASan** (`src/data/courses/cPointersCourse.ts`):
  - Updated from `planned` to `availability: 'available'` with route `/workspace?course=c-pointers&lesson=c-8`.
  - Includes `conceptOneSentence`, `whyItMatters`, `codeExample`, `walkthroughSteps`, `visualSpec` (`mode: 'simulation'`), `commonMistake`, and `quickCheck`.
- **`sql-6` — Composite Indexes & EXPLAIN ANALYZE** (`src/data/courses/sqlPostgresCourse.ts`):
  - Updated from `planned` to `availability: 'available'` with route `/workspace?course=sql-postgresql&lesson=sql-6`.
  - Includes `visualSpec` (`mode: 'simulation'`) comparing `Seq Scan` vs. `Composite Index Scan`, `commonMistake`, and `quickCheck`.

### 2.2 New Original Lessons Added
- **`dsa-9` — Hash Tables & Collisions** (`src/data/courses/dsaCourse.ts`, module `dsa-m2`): includes simulation `visualSpec`, `commonMistake`, `quickCheck`, and `availability: 'available'`.
- **`dsa-10` — Min-Heaps & Priority Queues** (`src/data/courses/dsaCourse.ts`, module `dsa-m3`): includes simulation `visualSpec`, `commonMistake`, `quickCheck`, and `availability: 'available'`.
- **`sql-8` — GROUP BY, HAVING & Isolation Levels** (`src/data/courses/sqlPostgresCourse.ts`): includes simulation `visualSpec`, `commonMistake`, `quickCheck`, and `availability: 'available'`.

### 2.3 Safety & Correctness Hardening (F5, F6)
- **C Pointers & Problems (`cPointersCourse.ts`, `cProblems.ts`)**:
  - `c-2` & `c-7` updated with `#include <stdlib.h>` and `NULL` guards.
  - `c-prob-1`..`c-prob-4` updated with `#include <stddef.h>` / `<stdlib.h>` / `<stdint.h>`, `NULL` & `n <= 0` guards, `SIZE_MAX / sizeof(int)` overflow check, and signed `int` overflow notes.
- **SQL Transactions (`sqlPostgresCourse.ts`, `sqlProblems.ts`)**:
  - `sql-5` and `sql-prob-3` enhanced with `FOR UPDATE` row locking, account existence verification, `balance >= 150` check, and `READ COMMITTED` isolation notes.

## 3. Quiz Coverage (`src/data/quizzes.ts`)
- Covers all 4 courses (`python`, `dsa`, `c-pointers`, `sql-postgresql`), validated by `curriculum.test.tsx` to ensure unique IDs, valid `courseSlug` and `moduleId` mappings, and valid `correctIndex` bounds.
