import type { CodingProblem } from '../../curriculumTypes';
import { SQL_EXTRA_PROBLEMS } from './sqlExtraMaterials';
import { SQL_V2_PROBLEMS } from './sqlExpansionV2';

/**
 * Coding problems for src/data/courses/authoring/sqlAdditions.ts (6 lessons -> sql-prob-6..sql-prob-11).
 * Lesson mapping:
 *   sql-add-window-basics  -> sql-prob-6
 *   sql-add-window-frame   -> sql-prob-7
 *   sql-add-topn-debug     -> sql-prob-8
 *   sql-add-upsert         -> sql-prob-9
 *   sql-add-recursive-cte  -> sql-prob-10
 *   sql-add-report-project -> sql-prob-11
 */
export const SQL_ADDITION_PROBLEMS: CodingProblem[] = [
  {
    id: 'sql-prob-6',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-add-m3',
    title: 'Rank Salaries Within Each Department',
    difficulty: 'Easy',
    concepts: ['RANK()', 'OVER (PARTITION BY ... ORDER BY ...)', 'Row preservation'],
    statement:
      'Query `employees(employee_id, department, salary)` to return `department`, `employee_id`, `salary`, and `salary_rank` (highest salary = rank 1 within each `department`), keeping all employee rows and using `RANK()` so ties share a rank.',
    inputDescription: 'Table `employees(employee_id, department, salary)`.',
    outputDescription: 'All rows ordered by `department, salary_rank, employee_id`.',
    constraints: ['Do NOT use `GROUP BY`', 'Use `RANK() OVER (PARTITION BY department ORDER BY salary DESC)`'],
    samples: [
      {
        input: "(1,'Sales',90), (2,'Sales',90), (3,'Sales',70), (4,'Support',80)",
        output: "('Sales',1,90,1), ('Sales',2,90,1), ('Sales',3,70,3), ('Support',4,80,1)",
        explanation: 'Sales ties at rank 1, so the next rank is 3; Support resets to rank 1.',
      },
      {
        input: "(5,'Ops',100)",
        output: "('Ops',5,100,1)",
        explanation: 'Single employee in a department receives rank 1.',
      },
    ],
    starterCode:
      'SELECT department, employee_id, salary,\n       -- TODO: compute salary_rank per department\n       AS salary_rank\nFROM employees\nORDER BY department, salary_rank, employee_id;\n',
    hints: [
      'Use `RANK() OVER (PARTITION BY department ORDER BY salary DESC)`.',
      'Keep the final `ORDER BY department, salary_rank, employee_id;` for deterministic display.',
    ],
    expectedSteps: [
      'Partition rows by `department`.',
      'Order each partition by `salary DESC` inside `OVER (...)`.',
      'Sort final output deterministically.',
    ],
    visualWalkthrough: [
      'Sales partition: `E1 (90) -> 1`, `E2 (90) -> 1`, `E3 (70) -> 3`.',
      'Support partition resets: `E4 (80) -> 1`.',
    ],
    referenceSolution:
      'SELECT department, employee_id, salary,\n       RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS salary_rank\nFROM employees\nORDER BY department, salary_rank, employee_id;',
    edgeCases: [
      'Equal salaries share the same `RANK()` and leave a gap afterward.',
      'Adding `GROUP BY` would collapse rows and fail.',
    ],
    completionCriteria: 'Preserves all rows and restarts rank per department.',
  },
  {
    id: 'sql-prob-7',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-add-m3',
    title: 'Deterministic Running Balance Change',
    difficulty: 'Medium',
    concepts: ['SUM() OVER', 'ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW', 'Tie-breaker'],
    statement:
      'From `ledger_events(account_id, event_id, posted_at, amount)`, compute `running_balance_change` per `account_id` ordered by `posted_at, event_id` using an explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` frame.',
    inputDescription: 'Table `ledger_events(account_id, event_id, posted_at, amount)`.',
    outputDescription: 'Columns `account_id, event_id, posted_at, amount, running_balance_change` ordered by `account_id, posted_at, event_id`.',
    constraints: ['Include `event_id` as secondary sort key', 'Specify `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`'],
    samples: [
      {
        input: "(1, 10, '2026-01-01', 10), (1, 11, '2026-01-01', -3), (1, 12, '2026-01-02', 5)",
        output: "(1,10,...,10, 10), (1,11,..., -3, 7), (1,12,..., 5, 12)",
        explanation: 'Even when `posted_at` ties on `2026-01-01`, `event_id` + `ROWS` gives distinct cumulative steps `10` then `7`.',
      },
      {
        input: "(2, 20, '2026-01-01', 50)",
        output: "(2,20,...,50, 50)",
        explanation: 'Single row in account 2 equals its own amount.',
      },
    ],
    starterCode:
      'SELECT account_id, event_id, posted_at, amount,\n       SUM(amount) OVER (\n         -- TODO: partition, deterministic order, and explicit ROWS frame\n       ) AS running_balance_change\nFROM ledger_events\nORDER BY account_id, posted_at, event_id;\n',
    hints: [
      'Use `PARTITION BY account_id ORDER BY posted_at, event_id`.',
      'Add `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.',
    ],
    expectedSteps: [
      'Partition by `account_id`.',
      'Order by `posted_at, event_id` to break timestamp ties.',
      'Use `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` so tied timestamps do not merge.',
    ],
    visualWalkthrough: [
      'Event 10 (+10) -> frame `[10]` -> `10`.',
      'Event 11 (-3) -> frame `[10, 11]` -> `7`.',
      'Event 12 (+5) -> frame `[10, 11, 12]` -> `12`.',
    ],
    referenceSolution:
      'SELECT account_id, event_id, posted_at, amount,\n       SUM(amount) OVER (\n         PARTITION BY account_id\n         ORDER BY posted_at, event_id\n         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n       ) AS running_balance_change\nFROM ledger_events\nORDER BY account_id, posted_at, event_id;',
    edgeCases: [
      'Omitting `ROWS ...` defaults to `RANGE` in PostgreSQL, giving tied `posted_at` rows identical totals.',
    ],
    completionCriteria: 'Uses explicit `ROWS` frame and unique tie-breaker.',
  },
  {
    id: 'sql-prob-8',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-add-m3',
    title: 'Top 2 Orders per Customer with CTE',
    difficulty: 'Easy',
    concepts: ['CTE', 'ROW_NUMBER()', 'Filtering window results'],
    statement:
      'From `orders(order_id, customer_id, total)`, return at most 2 highest-total orders per `customer_id` (`customer_id, order_id, total`). Break ties deterministically by smallest `order_id`.',
    inputDescription: 'Table `orders(order_id, customer_id, total)`.',
    outputDescription: 'Top 2 rows per `customer_id`, ordered by `customer_id, rn`.',
    constraints: ['Compute `ROW_NUMBER()` inside a CTE', 'Filter `rn <= 2` in the outer `SELECT`'],
    samples: [
      {
        input: "C1: (4,90), (7,90), (9,50); C2: (2,80), (3,30)",
        output: "(C1,4,90), (C1,7,90), (C2,2,80), (C2,3,30)",
        explanation: 'Order 9 is excluded for C1; C2 has only 2 orders so both are returned.',
      },
      {
        input: "C3: (1, 40)",
        output: "(C3,1,40)",
        explanation: 'Customer with fewer than 2 orders returns all their orders.',
      },
    ],
    starterCode:
      'WITH ranked_orders AS (\n  SELECT customer_id, order_id, total,\n         -- TODO: ROW_NUMBER() per customer\n         AS rn\n  FROM orders\n)\nSELECT customer_id, order_id, total\nFROM ranked_orders\n-- TODO: filter rn <= 2 and sort\n;\n',
    hints: [
      'Use `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC, order_id)`.',
      'Window aliases cannot appear in `WHERE` of the same `SELECT`; filter `WHERE rn <= 2` in the outer query.',
    ],
    expectedSteps: [
      'Rank orders per `customer_id` in a CTE.',
      'Include `order_id` as tie-breaker.',
      'Filter `WHERE rn <= 2` in the outer query.',
    ],
    visualWalkthrough: [
      'C1 ranks: `4 -> 1`, `7 -> 2`, `9 -> 3`.',
      'Outer `WHERE rn <= 2` keeps `4` and `7`.',
    ],
    referenceSolution:
      'WITH ranked_orders AS (\n  SELECT customer_id, order_id, total,\n         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY total DESC, order_id) AS rn\n  FROM orders\n)\nSELECT customer_id, order_id, total\nFROM ranked_orders\nWHERE rn <= 2\nORDER BY customer_id, rn;',
    edgeCases: [
      'Using `RANK()` instead of `ROW_NUMBER()` could return more than 2 rows on a tie.',
    ],
    completionCriteria: 'Returns at most 2 deterministic rows per customer.',
  },
  {
    id: 'sql-prob-9',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-add-m4',
    title: 'Idempotent Event Upsert with ON CONFLICT',
    difficulty: 'Easy',
    concepts: ['INSERT ... ON CONFLICT', 'EXCLUDED', 'Idempotency'],
    statement:
      'Write a PostgreSQL `INSERT ... ON CONFLICT` statement for `imported_events(source, external_id, payload, received_at)` (PK `(source, external_id)`) that inserts `(\'billing\', \'evt-42\', \'{"status":"paid"}\'::jsonb)` and on retry updates `payload = EXCLUDED.payload` and `received_at = now()`.',
    inputDescription: 'Table `imported_events` with `PRIMARY KEY (source, external_id)`.',
    outputDescription: 'Exactly one row for `(\'billing\', \'evt-42\')` after both initial insert and retries.',
    constraints: ['Target `(source, external_id)` in `ON CONFLICT`', 'Use `EXCLUDED.payload` in `DO UPDATE`'],
    samples: [
      {
        input: "First run: ('billing', 'evt-42', '{\"status\":\"paid\"}')",
        output: '1 row inserted',
        explanation: 'No conflict exists, so a new row is created.',
      },
      {
        input: "Retry with updated payload '{\"status\":\"settled\"}'",
        output: 'Still 1 row; payload updated to settled',
        explanation: '`ON CONFLICT (source, external_id) DO UPDATE` overwrites the existing row cleanly.',
      },
    ],
    starterCode:
      'INSERT INTO imported_events (source, external_id, payload)\nVALUES (\'billing\', \'evt-42\', \'{"status":"paid"}\'::jsonb)\n-- TODO: add ON CONFLICT (source, external_id) DO UPDATE\n;\n',
    hints: [
      'Syntax: `ON CONFLICT (source, external_id) DO UPDATE SET payload = EXCLUDED.payload, received_at = now();`.',
    ],
    expectedSteps: [
      'Insert `(source, external_id, payload)`.',
      'Catch conflicts on `(source, external_id)`.',
      'Update `payload` from `EXCLUDED.payload` and refresh `received_at`.',
    ],
    visualWalkthrough: [
      '1st delivery -> `INSERT` -> 1 row.',
      '2nd delivery -> PK conflict -> `DO UPDATE` -> still 1 row.',
    ],
    referenceSolution:
      'INSERT INTO imported_events (source, external_id, payload)\nVALUES (\'billing\', \'evt-42\', \'{"status":"paid"}\'::jsonb)\nON CONFLICT (source, external_id) DO UPDATE\nSET payload = EXCLUDED.payload, received_at = now();',
    edgeCases: [
      'If `ON CONFLICT` is omitted, a retry fails with a unique-violation error.',
    ],
    completionCriteria: 'Idempotent upsert targets the primary key and uses `EXCLUDED`.',
  },
  {
    id: 'sql-prob-10',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-add-m4',
    title: 'Cycle-Safe Recursive Subtree Query',
    difficulty: 'Medium',
    concepts: ['WITH RECURSIVE', 'ARRAY path tracking', 'Cycle guard', 'Depth cap'],
    statement:
      'Query `categories(id, parent_id)` using `WITH RECURSIVE` starting at `id = 10` (`depth = 0`, `path = ARRAY[id]`) to return all descendants `(id, parent_id, depth, path)` ordered by `path`, while preventing cycles (`NOT (c.id = ANY(s.path))`) and capping `s.depth < 50`.',
    inputDescription: 'Table `categories(id, parent_id)`.',
    outputDescription: 'Subtree rows `(id, parent_id, depth, path)` ordered by `path`.',
    constraints: ['Use `UNION ALL`', 'Guard cycles with `NOT (c.id = ANY(s.path))` and `s.depth < 50`'],
    samples: [
      {
        input: '(10, NULL), (11, 10), (13, 11), (10, 13)',
        output: '(10,NULL,0,[10]), (11,10,1,[10,11]), (13,11,2,[10,11,13])',
        explanation: 'Cycle edge `13 -> 10` is stopped because `10 = ANY([10,11,13])`.',
      },
      {
        input: '(10, NULL)',
        output: '(10,NULL,0,[10])',
        explanation: 'Root with no children returns only the anchor row.',
      },
    ],
    starterCode:
      'WITH RECURSIVE subtree(id, parent_id, depth, path) AS (\n  SELECT id, parent_id, 0, ARRAY[id]\n  FROM categories\n  WHERE id = 10\n  UNION ALL\n  -- TODO: join categories c to subtree s with cycle and depth guards\n)\nSELECT id, parent_id, depth, path\nFROM subtree\nORDER BY path;\n',
    hints: [
      'Join `categories AS c ON c.parent_id = s.id`.',
      'Filter `WHERE NOT (c.id = ANY(s.path)) AND s.depth < 50`.',
    ],
    expectedSteps: [
      'Anchor at `id = 10` with `depth = 0` and `ARRAY[id]`.',
      'Recurse on `c.parent_id = s.id`, incrementing `depth` and appending `c.id` to `path`.',
      'Reject already-visited IDs and depths `>= 50`.',
    ],
    visualWalkthrough: [
      'Anchor: `10`, path `[10]`.',
      'Iter 1: `11`, path `[10, 11]`.',
      'Iter 2: `13`, path `[10, 11, 13]`.',
      'Iter 3: `10` rejected because `10 = ANY(path)`.',
    ],
    referenceSolution:
      'WITH RECURSIVE subtree(id, parent_id, depth, path) AS (\n  SELECT id, parent_id, 0, ARRAY[id]\n  FROM categories\n  WHERE id = 10\n  UNION ALL\n  SELECT c.id, c.parent_id, s.depth + 1, s.path || c.id\n  FROM categories AS c\n  JOIN subtree AS s ON c.parent_id = s.id\n  WHERE NOT (c.id = ANY(s.path))\n    AND s.depth < 50\n)\nSELECT id, parent_id, depth, path\nFROM subtree\nORDER BY path;',
    edgeCases: [
      'Self-loop `(10, 10)` is blocked on iteration 1 by `NOT (c.id = ANY(s.path))`.',
    ],
    completionCriteria: 'Expands subtree safely with cycle detection and depth bound.',
  },
  {
    id: 'sql-prob-11',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-add-m4',
    title: 'Capstone · Reproducible Top-20 Customer Spend Report',
    difficulty: 'Medium',
    concepts: ['REPEATABLE READ', 'Half-open UTC range', 'Pre-rank aggregation', 'ROW_NUMBER()'],
    statement:
      'Write a `REPEATABLE READ` transaction that aggregates `orders(order_id, customer_id, status, total, created_at)` for `status = \'paid\'` in half-open UTC January 2026 (`>= 2026-01-01` and `< 2026-02-01`), ranks customers by `spend DESC, customer_id`, and returns the top 20 `(customer_id, paid_orders, spend, report_position)`.',
    inputDescription: 'Table `orders` with `TIMESTAMPTZ created_at`.',
    outputDescription: 'At most 20 customer rows ordered by `report_position`.',
    constraints: [
      'Use `BEGIN ISOLATION LEVEL REPEATABLE READ; ... COMMIT;`',
      'Use half-open `[2026-01-01, 2026-02-01)` UTC boundaries (not `BETWEEN`)',
      'Aggregate per `customer_id` before `ROW_NUMBER()`',
    ],
    samples: [
      {
        input: "Paid orders in Jan 2026 for C1 (100, 50), C2 (150); unpaid C3 (999); Feb 1 00:00Z C1 (500)",
        output: "(C1, 2, 150, 1), (C2, 1, 150, 2)",
        explanation: 'Unpaid C3 and Feb 1 boundary order are excluded; C1 beats C2 on `customer_id` tie-break.',
      },
      {
        input: 'No paid orders in Jan 2026',
        output: '(0 rows)',
        explanation: 'Empty month returns 0 rows cleanly.',
      },
    ],
    starterCode:
      'BEGIN ISOLATION LEVEL REPEATABLE READ;\n\nWITH customer_totals AS (\n  -- TODO: filter paid + half-open Jan 2026 UTC, group by customer_id\n), ranked AS (\n  -- TODO: ROW_NUMBER() OVER (ORDER BY spend DESC, customer_id)\n)\nSELECT customer_id, paid_orders, spend, report_position\nFROM ranked\nWHERE report_position <= 20\nORDER BY report_position;\n\nCOMMIT;\n',
    hints: [
      'Filter `created_at >= TIMESTAMPTZ \'2026-01-01 00:00:00+00\' AND created_at < TIMESTAMPTZ \'2026-02-01 00:00:00+00\'`.',
      'Use `COUNT(*) AS paid_orders, SUM(total) AS spend` in `customer_totals`.',
    ],
    expectedSteps: [
      'Start a `REPEATABLE READ` transaction.',
      'Filter `status = \'paid\'` and half-open Jan 2026 UTC range, then `GROUP BY customer_id`.',
      'Rank customer totals with `ROW_NUMBER() OVER (ORDER BY spend DESC, customer_id)` and cap at `<= 20`.',
    ],
    visualWalkthrough: [
      'Boundary `2026-02-01 00:00:00+00` is excluded by `<`.',
      'Customer grain gives 1 row per customer before ranking.',
      'Tie-breaker `customer_id` keeps positions 1–20 deterministic.',
    ],
    referenceSolution:
      'BEGIN ISOLATION LEVEL REPEATABLE READ;\n\nWITH customer_totals AS (\n  SELECT customer_id, COUNT(*) AS paid_orders, SUM(total) AS spend\n  FROM orders\n  WHERE status = \'paid\'\n    AND created_at >= TIMESTAMPTZ \'2026-01-01 00:00:00+00\'\n    AND created_at <  TIMESTAMPTZ \'2026-02-01 00:00:00+00\'\n  GROUP BY customer_id\n), ranked AS (\n  SELECT customer_id, paid_orders, spend,\n         ROW_NUMBER() OVER (ORDER BY spend DESC, customer_id) AS report_position\n  FROM customer_totals\n)\nSELECT customer_id, paid_orders, spend, report_position\nFROM ranked\nWHERE report_position <= 20\nORDER BY report_position;\n\nCOMMIT;',
    edgeCases: [
      'Fractional timestamps like `2026-01-31 23:59:59.999+00` are included by `< 2026-02-01`.',
    ],
    completionCriteria: 'Snapshot-isolated, half-open, customer-grain top-20 report.',
  },
  ...SQL_EXTRA_PROBLEMS,
  ...SQL_V2_PROBLEMS,
];
