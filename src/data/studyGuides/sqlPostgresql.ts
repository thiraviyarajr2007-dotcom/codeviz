import type { StudyGuide } from './types';

export const SQL_POSTGRESQL_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'sql-postgresql',
  title: 'SQL & PostgreSQL Complete Study Guide',
  summary:
    'Revision sheet for relational keys, joins, NULL three-valued logic, window functions and frames, CTEs/recursive CTEs, upserts, and MVCC snapshots.',
  sections: [
    {
      heading: 'Keys, Joins & `NULL` Three-Valued Logic',
      bullets: [
        'Use **Primary Keys** to uniquely identify rows and **Foreign Keys** to link tables instead of duplicating names across tables.',
        '`INNER JOIN` keeps only matching pairs; `LEFT JOIN` keeps every left row (filling unmatched right columns with `NULL`).',
        'In SQL three-valued logic, `col = NULL` and `col != NULL` both evaluate to `UNKNOWN`—always test with `IS NULL` or `IS NOT NULL`.',
        'Aggregate functions (`COUNT(col)`, `SUM`, `AVG`) ignore `NULL`s, whereas `COUNT(*)` counts every row.',
      ],
      relatedLessonIds: ['sql-3', 'sql-4', 'sql-1'],
    },
    {
      heading: 'Window Functions & `PARTITION BY`',
      bullets: [
        'Unlike `GROUP BY`, a **Window Function** (`OVER (...)`) computes rankings or running totals while keeping every input row.',
        '**`PARTITION BY`** resets the calculation per group (for example, per department or account).',
        'Filter window results (`ROW_NUMBER()`, `DENSE_RANK()`) in an outer query or **CTE** because `WHERE` runs before window functions are evaluated.',
      ],
      codeSnippet: `WITH ranked AS (
    SELECT
        employee_id,
        dept_id,
        salary,
        DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
    FROM employees
)
SELECT * FROM ranked WHERE rnk <= 3;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-add-window-basics', 'sql-add-topn-debug'],
    },
    {
      heading: 'Window Frames: `ROWS` vs. Peer-Aware `RANGE`',
      bullets: [
        'A **Window Frame** controls which rows inside the partition are aggregated for the current row.',
        'By default, `ORDER BY` uses a **Peer-Aware `RANGE`** frame: rows with identical sort keys ("peers") receive the same cumulative total.',
        'Use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` (plus a unique tie-breaker like `, id`) when you want a strict row-by-row running total.',
      ],
      codeSnippet: `SUM(amount) OVER (
    PARTITION BY account_id
    ORDER BY created_at, id
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
) AS running_balance`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-add-window-frame'],
    },
    {
      heading: 'CTEs & Recursive CTEs with Cycle Guards',
      steps: [
        'A **CTE** (`WITH step AS (...)`) breaks complex multi-step SQL into readable named stages.',
        'A **Recursive CTE** (`WITH RECURSIVE`) has an anchor query and a recursive step joined with `UNION ALL` (or `UNION` when duplicate removal is intended); the recursive step reads newly produced rows from the **Working Table**.',
        'Always carry a visited-path array (`NOT (child_id = ANY(path))`) and a depth limit (`depth < 20`) so cyclic graphs cannot loop forever.',
      ],
      codeSnippet: `WITH RECURSIVE tree AS (
    SELECT id, parent_id, 0 AS depth, ARRAY[id] AS path
    FROM categories WHERE parent_id IS NULL
    UNION ALL
    SELECT c.id, c.parent_id, t.depth + 1, t.path || c.id
    FROM categories c
    JOIN tree t ON c.parent_id = t.id
    WHERE t.depth < 20 AND NOT (c.id = ANY(t.path))
)
SELECT * FROM tree;`,
      codeLanguage: 'sql',
      relatedLessonIds: ['sql-add-topn-debug', 'sql-add-recursive-cte'],
    },
    {
      heading: 'Idempotent Upserts, MVCC & Snapshot Isolation',
      bullets: [
        '**Upsert** (`INSERT ... ON CONFLICT (key) DO UPDATE SET ...`) uses `EXCLUDED` to read the incoming row and keeps retries safe.',
        '**MVCC** lets readers read a consistent snapshot without blocking writers.',
        'Use `BEGIN ISOLATION LEVEL REPEATABLE READ` (**Snapshot Isolation**) for multi-query reports so concurrent writes cannot skew totals mid-report.',
        'Prefer **Half-Open Intervals** (`ts >= start AND ts < end`) over `BETWEEN` for timestamps so fractional seconds at boundaries are never missed or double-counted.',
      ],
      relatedLessonIds: ['sql-add-upsert', 'sql-6', 'sql-7', 'sql-add-report-project'],
    },
    {
      heading: 'Common SQL & Reporting Pitfalls',
      bullets: [
        'A `NULL`-rejecting filter on a `LEFT JOIN`’s right-table column in `WHERE` removes unmatched rows and acts like an `INNER JOIN`. Put right-table filters in `ON` when unmatched left rows must remain.',
        'Never reference a window-function alias directly in `WHERE`; wrap it in a CTE or subquery.',
        'Use `WHERE` on `UPDATE` or `DELETE` unless changing every row is deliberate; preview the matching rows first when possible.',
        'Consider indexes for frequently used `WHERE` and `JOIN` predicates after checking the query plan. A half-open range can often use a normal B-Tree index more directly than `DATE(ts) = ...`, unless an appropriate expression index exists.',
      ],
      relatedLessonIds: ['sql-2', 'sql-5', 'sql-add-window-basics', 'sql-add-window-frame', 'sql-add-topn-debug', 'sql-add-report-project'],
    },
  ],
};
