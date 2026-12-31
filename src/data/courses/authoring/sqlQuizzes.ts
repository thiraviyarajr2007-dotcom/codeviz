import type { QuizQuestion } from '../../curriculumTypes';
import { SQL_EXTRA_QUIZZES } from './sqlExtraMaterials';

/**
 * Practice quiz questions for sqlAdditions.ts (6 lessons x 2 = 12 questions: sql-add-q1..sql-add-q12).
 */
export const SQL_ADDITION_QUIZZES: QuizQuestion[] = [
  // sql-add-window-basics: Window Functions: Rank Without Collapsing Rows
  {
    id: 'sql-add-q1',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m3',
    topic: 'RANK vs DENSE_RANK',
    prompt: 'If Sales has salaries 90, 90, 70, what ranks does `RANK() OVER (ORDER BY salary DESC)` assign?',
    codeSnippet: 'SELECT employee_id, RANK() OVER (ORDER BY salary DESC) AS r FROM sales;',
    options: ['1, 2, 3', '1, 1, 2', '1, 1, 3', '1, 1, 1'],
    correctIndex: 2,
    explanation: 'RANK() assigns tied rows the same rank (1, 1) and skips the next rank (3); DENSE_RANK() would assign 1, 1, 2.',
  },
  {
    id: 'sql-add-q2',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m3',
    topic: 'Window Functions vs GROUP BY',
    prompt: 'How many output rows does a `SELECT` with `RANK() OVER (...)` (and no `GROUP BY` or `LIMIT`) return for 10 input rows?',
    codeSnippet: 'SELECT department, employee_id, RANK() OVER (PARTITION BY department ORDER BY salary DESC)\nFROM employees;',
    options: ['One row per department', '10 rows (one per input row)', '1 row', 'Depends on ties'],
    correctIndex: 1,
    explanation: 'Window functions annotate each row using its window frame without collapsing input rows.',
  },

  // sql-add-window-frame: Running Totals and Explicit Window Frames
  {
    id: 'sql-add-q3',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m3',
    topic: 'ROWS vs Default RANGE Frame',
    prompt: 'With `SUM(amount) OVER (PARTITION BY account_id ORDER BY posted_at)` (no frame clause), what happens when two rows share the same `posted_at`?',
    codeSnippet: 'SUM(amount) OVER (PARTITION BY account_id ORDER BY posted_at)',
    options: [
      'PostgreSQL raises an error',
      'The default RANGE frame includes all peers with the same posted_at, giving both rows the same cumulative sum',
      'The second row is ignored',
      'It automatically sorts by amount',
    ],
    correctIndex: 1,
    explanation: 'PostgreSQL defaults to RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW when ORDER BY is present; use a unique tie-breaker + ROWS for row-by-row totals.',
  },
  {
    id: 'sql-add-q4',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m3',
    topic: 'Partition Isolation',
    prompt: 'What does `PARTITION BY account_id` guarantee in a running-balance window?',
    codeSnippet: 'SUM(amount) OVER (PARTITION BY account_id ORDER BY posted_at, event_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)',
    options: [
      'All accounts are summed together',
      'Each account’s running sum restarts at 0 and never includes another account’s events',
      'Accounts with negative amounts are excluded',
      'Rows are grouped into one row per account',
    ],
    correctIndex: 1,
    explanation: 'PARTITION BY splits rows into independent per-account windows before ordering and summing.',
  },

  // sql-add-topn-debug: Top-N per Group and Window Debugging
  {
    id: 'sql-add-q5',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m3',
    topic: 'SQL Evaluation Order',
    prompt: 'Why does `WHERE rn <= 2` fail in the same `SELECT` that defines `ROW_NUMBER() OVER (...) AS rn`?',
    codeSnippet: 'SELECT customer_id, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC) AS rn\nFROM orders\nWHERE rn <= 2;  -- error!',
    options: [
      'ROW_NUMBER() cannot be compared to integers',
      'WHERE is evaluated before window functions, so `rn` does not exist yet',
      'Only RANK() works in WHERE',
      'ORDER BY must come before WHERE',
    ],
    correctIndex: 1,
    explanation: 'SQL evaluates FROM -> WHERE -> GROUP BY -> HAVING -> WINDOW -> SELECT; wrap the window query in a CTE or subquery to filter `rn`.',
  },
  {
    id: 'sql-add-q6',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m3',
    topic: 'Deterministic Tie-Breaking',
    prompt: 'Why add `order_id` to `ORDER BY total DESC, order_id` inside `ROW_NUMBER()`?',
    codeSnippet: 'ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC, order_id) AS rn',
    options: [
      'It is required syntax for ROW_NUMBER()',
      'It makes selection deterministic when two orders have the exact same total',
      'It sorts the final query output automatically',
      'It removes duplicate totals',
    ],
    correctIndex: 1,
    explanation: 'Without a unique tie-breaker, tied totals can receive arbitrary row numbers across runs.',
  },

  // sql-add-upsert: Idempotent Ingestion with INSERT ... ON CONFLICT
  {
    id: 'sql-add-q7',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m4',
    topic: 'EXCLUDED Keyword',
    prompt: 'In `ON CONFLICT (source, external_id) DO UPDATE SET payload = EXCLUDED.payload`, what does `EXCLUDED` refer to?',
    codeSnippet: 'INSERT INTO imported_events (source, external_id, payload)\nVALUES (\'billing\', \'evt-42\', \'{"status":"paid"}\'::jsonb)\nON CONFLICT (source, external_id) DO UPDATE\nSET payload = EXCLUDED.payload;',
    options: [
      'The old row already stored in the table',
      'The incoming row that was proposed for insertion and triggered the conflict',
      'All rows deleted by the query',
      'A temporary table created by the user',
    ],
    correctIndex: 1,
    explanation: 'EXCLUDED exposes the values from the incoming INSERT row that collided with the unique constraint.',
  },
  {
    id: 'sql-add-q8',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m4',
    topic: 'DO NOTHING vs DO UPDATE',
    prompt: 'When should you choose `ON CONFLICT (...) DO NOTHING` instead of `DO UPDATE`?',
    codeSnippet: 'ON CONFLICT (source, external_id) DO NOTHING;',
    options: [
      'When the first accepted event must remain immutable on retries',
      'When there is no unique constraint on the table',
      'When you want PostgreSQL to raise an error on retry',
      'When updating all rows in the table',
    ],
    correctIndex: 0,
    explanation: 'DO NOTHING safely ignores duplicate deliveries while preserving the original stored row unchanged.',
  },

  // sql-add-recursive-cte: Recursive CTEs for Hierarchies and Cycle Safety
  {
    id: 'sql-add-q9',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m4',
    topic: 'Recursive CTE Structure',
    prompt: 'What are the two parts of a PostgreSQL `WITH RECURSIVE` query?',
    codeSnippet: 'WITH RECURSIVE subtree AS (\n  SELECT ... -- part 1\n  UNION ALL\n  SELECT ... FROM categories JOIN subtree ... -- part 2\n)',
    options: [
      'An anchor (non-recursive) term and a recursive term joined by UNION ALL / UNION',
      'Two WHERE clauses',
      'A window function and a trigger',
      'An index and a foreign key',
    ],
    correctIndex: 0,
    explanation: 'The anchor term produces the initial working rows, and the recursive term iterates over newly added rows until none remain.',
  },
  {
    id: 'sql-add-q10',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m4',
    topic: 'Depth Cap Safeguard',
    prompt: 'What is the purpose of `AND s.depth < 50` in the recursive term?',
    codeSnippet: 'WHERE NOT (c.id = ANY(s.path))\n  AND s.depth < 50',
    options: [
      'It guarantees only 50 rows total are returned',
      'It acts as an operational depth bound to prevent runaway recursion on unexpected data',
      'It sorts results by depth',
      'It replaces the anchor term',
    ],
    correctIndex: 1,
    explanation: 'Combining cycle detection (`ANY(s.path)`) with a depth cap protects queries against corrupted or unexpectedly deep graphs.',
  },

  // sql-add-report-project: Mini-Project: Build a Reproducible Customer Activity Report
  {
    id: 'sql-add-q11',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m4',
    topic: 'Half-Open Timestamp Intervals',
    prompt: 'Why is `created_at >= \'2026-01-01\' AND created_at < \'2026-02-01\'` preferred over `BETWEEN \'2026-01-01\' AND \'2026-01-31 23:59:59\'`?',
    codeSnippet: "WHERE created_at >= TIMESTAMPTZ '2026-01-01 00:00:00+00'\n  AND created_at <  TIMESTAMPTZ '2026-02-01 00:00:00+00'",
    options: [
      'BETWEEN does not work on TIMESTAMPTZ',
      'A hard-coded 23:59:59 misses fractional-second timestamps like 23:59:59.500, whereas half-open `< Feb 1` captures all of Jan 31',
      'Half-open intervals skip January 1',
      'BETWEEN ignores indexes',
    ],
    correctIndex: 1,
    explanation: 'Half-open intervals [start, next_month_start) handle arbitrary sub-second precision cleanly without gaps or overlaps.',
  },
  {
    id: 'sql-add-q12',
    courseSlug: 'sql-postgresql',
    moduleId: 'sql-add-m4',
    topic: 'REPEATABLE READ Snapshot',
    prompt: 'Why wrap a multi-query export in `BEGIN ISOLATION LEVEL REPEATABLE READ; ... COMMIT;`?',
    codeSnippet: 'BEGIN ISOLATION LEVEL REPEATABLE READ;\n-- multiple SELECTs for report & totals\nCOMMIT;',
    options: [
      'To lock the entire database against all writes',
      'So all queries in the transaction see the same consistent snapshot even if concurrent transactions commit',
      'To enable ROW_NUMBER()',
      'Because READ COMMITTED forbids CTEs',
    ],
    correctIndex: 1,
    explanation: 'REPEATABLE READ pins a single transaction snapshot across all statements in the transaction, keeping multi-query exports consistent.',
  },
  ...SQL_EXTRA_QUIZZES,
];
