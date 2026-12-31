import type { StudyGuide } from './types';

export const SQL_POSTGRESQL_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'sql-postgresql',
  title: 'SQL & PostgreSQL Complete Study Guide',
  summary:
    'Complete revision sheet covering SQL clause execution order, joins, NULL three-valued logic, GROUP BY/HAVING, window functions, CTEs/recursive CTEs, upserts, MVCC snapshots, and 3 sandbox mini-projects.',
  sections: [
    {
      heading: 'SQL Clause Order & Relational Joins Cheat Sheet',
      bullets: [
        'Logical Clause Evaluation Order: `FROM` -> `JOIN` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `WINDOW` -> `SELECT` -> `DISTINCT` -> `ORDER BY` -> `LIMIT`.',
        '`INNER JOIN` keeps only matching pairs; `LEFT JOIN` keeps every left row and fills unmatched right columns with `NULL`.',
        'Worked Example: `SELECT e.id FROM enrollments e LEFT JOIN students s ON e.student_id = s.id WHERE s.id IS NULL;` finds orphan enrollments.',
        'Common Pitfall: Filtering a right-table column in `WHERE` (`WHERE e.completed = 1`) after a `LEFT JOIN` drops `NULL`-padded rows and turns it into an `INNER JOIN`; move right-table filters to `ON` when unmatched left rows must remain.',
      ],
      codeSnippet: `SELECT s.name, COALESCE(SUM(e.completed), 0) AS completed_count
FROM students s
LEFT JOIN enrollments e ON s.id = e.student_id
GROUP BY s.id, s.name
ORDER BY s.id;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-3', 'sql-4', 'sql-1'],
    },
    {
      heading: 'NULL Three-Valued Logic, Grouping & Conditional Pivots',
      bullets: [
        'In SQL three-valued logic, `col = NULL` and `col != NULL` both evaluate to `UNKNOWN`; always test with `IS NULL` or `IS NOT NULL`.',
        '`COUNT(*)` counts every row (including `NULL`-padded `LEFT JOIN` rows), whereas `COUNT(col)` ignores `NULL`s.',
        'Worked Example: `GROUP BY track HAVING AVG(score) >= 85` filters grouped tracks *after* averages are computed (`WHERE` runs before grouping).',
        'Common Pitfall: Ordering `WHEN score >= 80` before `WHEN score >= 90` inside `CASE` classifies `95` as `"Merit"` instead of `"Distinction"`.',
      ],
      codeSnippet: `SELECT CASE
         WHEN score >= 90 THEN 'Distinction'
         WHEN score >= 80 THEN 'Merit'
         ELSE 'Foundation'
       END AS band,
       COUNT(*) AS student_count
FROM students
GROUP BY band;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-8'],
    },
    {
      heading: 'Window Functions, Frames & Top-N CTEs',
      bullets: [
        'Unlike `GROUP BY`, a **Window Function** (`OVER (...)`) computes rankings (`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`) or running totals while keeping every input row.',
        '**`PARTITION BY`** resets the calculation per group (for example, per `department` or `customer_name`).',
        'Worked Example: `SUM(amount) OVER (PARTITION BY customer_name ORDER BY order_date, id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` avoids peer-merging ties that default `RANGE` produces.',
        'Common Pitfall: Writing `WHERE rn <= 2` in the same `SELECT` that defines `ROW_NUMBER() ... AS rn` fails because `WHERE` runs before window functions; wrap it in a CTE.',
      ],
      codeSnippet: `WITH ranked AS (
  SELECT department, name, salary,
         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC, id) AS rn
  FROM employees
)
SELECT department, name, salary FROM ranked WHERE rn = 1;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-add-window-basics', 'sql-add-window-frame', 'sql-add-topn-debug'],
    },
    {
      heading: 'Idempotent Upserts & Recursive CTEs',
      steps: [
        '**Upsert** (`INSERT ... ON CONFLICT (key) DO UPDATE SET ...`) uses `EXCLUDED` (or `excluded` in SQLite) to read incoming values so retries never create duplicates.',
        '**Recursive CTE** (`WITH RECURSIVE`) combines an anchor query and a recursive step joined with `UNION ALL`, reading newly produced rows from the **Working Table**.',
        'Worked Example: `WITH RECURSIVE tree AS (...)` walks `categories(id, name, parent_id)` from `parent_id IS NULL` (`depth = 0`) down to leaf nodes.',
        'Common Pitfall: Omitting a depth guard (`t.depth < 10`) or cycle check lets corrupt parent links loop indefinitely.',
      ],
      codeSnippet: `WITH RECURSIVE tree AS (
  SELECT id, name, 0 AS depth FROM categories WHERE parent_id IS NULL
  UNION ALL
  SELECT c.id, c.name, t.depth + 1
  FROM categories c JOIN tree t ON c.parent_id = t.id
  WHERE t.depth < 10
)
SELECT id, name, depth FROM tree ORDER BY depth, id;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-add-upsert', 'sql-add-recursive-cte'],
    },
    {
      heading: 'PostgreSQL B-Tree Indexes, MVCC & Snapshot Isolation',
      bullets: [
        '**MVCC** lets readers query a consistent snapshot without blocking concurrent writers.',
        'Use `BEGIN ISOLATION LEVEL REPEATABLE READ;` for multi-query audit reports so concurrent commits cannot skew totals between statements.',
        'Worked Example: Rewriting `WHERE DATE(created_at) = \'2026-02-01\'` into `created_at >= \'2026-02-01T00:00:00Z\' AND created_at < \'2026-02-02T00:00:00Z\'` enables a B-Tree **Index Scan**.',
        'Common Pitfall: Wrapping an indexed column in a function (`DATE(ts)`, `LOWER(email)`) prevents a plain B-Tree index from being used.',
      ],
      relatedLessonIds: ['sql-2', 'sql-5', 'sql-6', 'sql-7', 'sql-add-report-project'],
    },
    {
      heading: '3 Hands-On SQL Sandbox Mini-Projects',
      bullets: [
        '1. **Student Enrollment Audit** (runnable in `/visualize/sql-joins` Playground or `/workspace`): Left-join `students` and `enrollments` to report `total_enrollments`, `COALESCE(SUM(completed), 0)`, and orphan rows (`s.id IS NULL`).',
        '2. **E-Commerce Revenue Cohort Report**: Aggregate `orders(customer_name, category, amount, order_date)` with `GROUP BY`, `CASE WHEN` spend bands, and a `SUM(amount) OVER (PARTITION BY customer_name ORDER BY order_date, id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` running total.',
        '3. **Recursive Category Tree Rollup**: Traverse `categories(id, name, parent_id)` with `WITH RECURSIVE`, computing `depth` and ordering by `depth, id`.',
      ],
      codeSnippet: `-- Mini-Project 1 Starter (Student Enrollment Audit)
SELECT s.name, COUNT(e.id) AS total_enrollments, COALESCE(SUM(e.completed), 0) AS completed_count
FROM students s
LEFT JOIN enrollments e ON s.id = e.student_id
GROUP BY s.id, s.name
ORDER BY s.id;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-1', 'sql-8', 'sql-add-window-frame', 'sql-add-recursive-cte'],
    },
  ],
};
