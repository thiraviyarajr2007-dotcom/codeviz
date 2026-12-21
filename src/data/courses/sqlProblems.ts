import { ATOMIC_TRANSFER_SQL } from './atomicTransfer';
import { CodingProblem } from '../curriculumTypes';

export const sqlProblems: CodingProblem[] = [
  {
    id: 'sql-prob-1',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-1',
    moduleId: 'sql-m1',
    title: 'Filter Active Track Students',
    difficulty: 'Beginner',
    concepts: ['SELECT', 'FROM', 'WHERE', 'ORDER BY'],
    statement:
      'Write a query on `students(id, name, track, active)` that returns the `name` and `track` of active students in the `Python` track, ordered alphabetically by `name`.',
    inputDescription: 'Table `students` with columns `id`, `name`, `track`, `active` (boolean).',
    outputDescription: 'Rows matching `track = \'Python\' AND active = TRUE`, sorted by `name ASC`.',
    constraints: ['Return only `name` and `track` columns', 'Exclude inactive students'],
    samples: [
      {
        input: "students: (1,'Asha','Python',true), (2,'Dev','SQL',true), (3,'Meera','Python',false)",
        output: "('Asha', 'Python')",
        explanation: 'Dev has the wrong track and Meera is inactive, so only Asha remains.',
      },
      {
        input: "students: (1,'Zoe','Python',true), (2,'Arun','Python',true)",
        output: "('Arun', 'Python'), ('Zoe', 'Python')",
        explanation: '`ORDER BY name ASC` sorts Arun before Zoe.',
      },
    ],
    starterCode:
      "SELECT name, track\nFROM students\n-- TODO: filter for Python + active and sort by name\n;",
    hints: [
      "Combine conditions with `WHERE track = 'Python' AND active = TRUE`.",
      'Add `ORDER BY name ASC;` at the end.',
    ],
    expectedSteps: [
      'Scan `students` table in `FROM`.',
      'Keep rows where `track = \'Python\'` and `active = TRUE`.',
      'Project `name, track` and sort by `name`.',
    ],
    visualWalkthrough: [
      'Row `(1, Asha, Python, true)` passes `WHERE` predicate.',
      'Row `(2, Dev, SQL, true)` fails `track = \'Python\'`.',
      'Row `(3, Meera, Python, false)` fails `active = TRUE`.',
    ],
    referenceSolution:
      "SELECT name, track\nFROM students\nWHERE track = 'Python' AND active = TRUE\nORDER BY name ASC;",
    edgeCases: ['Empty table returns 0 rows.', 'Case-sensitive equality on `track` in PostgreSQL.'],
    completionCriteria: 'Self-reported after checking filter predicate and sort order.',
  },
  {
    id: 'sql-prob-2',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-1',
    moduleId: 'sql-m1',
    title: 'Find Students Without Enrollments (LEFT JOIN)',
    difficulty: 'Easy',
    concepts: ['LEFT JOIN', 'NULL Matching', 'IS NULL'],
    statement:
      'Using `students(id, name)` and `enrollments(id, student_id, course)`, return the `name` of every student who has zero rows in `enrollments`.',
    inputDescription: 'Tables `students` and `enrollments` linked by `students.id = enrollments.student_id`.',
    outputDescription: 'Names of unmatched students.',
    constraints: ['Use `LEFT JOIN` rather than `INNER JOIN`', 'Filter unmatched rows with `IS NULL`'],
    samples: [
      {
        input: "students: (1,'Asha'), (2,'Kabir'); enrollments: (10, 1, 'Python')",
        output: "('Kabir')",
        explanation: 'LEFT JOIN keeps Kabir with `e.id = NULL`, and `WHERE e.id IS NULL` isolates him.',
      },
      {
        input: "students: (1,'Asha'); enrollments: (10, 1, 'Python')",
        output: '(0 rows)',
        explanation: 'Every student has a matching enrollment, so none have `e.id IS NULL`.',
      },
    ],
    starterCode:
      'SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON s.id = e.student_id\n-- TODO: keep only unmatched students\n;',
    hints: [
      'In SQL, `e.id = NULL` is always UNKNOWN — use `e.id IS NULL`.',
      'Do not put `e.id IS NULL` inside `INNER JOIN` because `INNER JOIN` drops unmatched rows first.',
    ],
    expectedSteps: [
      'Join `students` to `enrollments` with `LEFT JOIN`.',
      'Notice unmatched students receive `NULL` in all `e.*` columns.',
      'Filter with `WHERE e.id IS NULL`.',
    ],
    visualWalkthrough: [
      'Asha (`id=1`) matches enrollment `10` → `e.id = 10` (filtered out).',
      'Kabir (`id=2`) has no match → `e.id = NULL` (kept by `IS NULL`).',
    ],
    referenceSolution:
      'SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON s.id = e.student_id\nWHERE e.id IS NULL;',
    edgeCases: ['Using `= NULL` instead of `IS NULL` returns 0 rows.', 'A student with 2 enrollments appears twice before `WHERE` but is excluded anyway.'],
    completionCriteria: 'Self-reported after tracing NULL-padded join rows.',
  },
  {
    id: 'sql-prob-3',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-m2',
    title: 'Atomic Balance Transfer Transaction',
    difficulty: 'Easy',
    concepts: ['BEGIN', 'UPDATE', 'COMMIT', 'ROLLBACK'],
    statement:
      'Write a PostgreSQL transaction block that transfers `150` from account `1` to account `2` only if both accounts exist and account `1` has sufficient balance (`>= 150`), rolling back otherwise.',
    inputDescription: 'Table `accounts(id PK, balance CHECK (balance >= 0))`.',
    outputDescription: 'Both balances update atomically on `COMMIT`, or neither changes on `ROLLBACK`.',
    constraints: [
      'Wrap both `UPDATE` statements in `BEGIN ... COMMIT`',
      'Verify both accounts exist (`id IN (1, 2)`) and `id = 1` has `balance >= 150`',
      'Preserve total sum across accounts even under concurrent transactions',
    ],
    samples: [
      {
        input: 'acct 1 = 500, acct 2 = 200, transfer = 150',
        output: 'acct 1 = 350, acct 2 = 350',
        explanation: 'Both updates succeed and `COMMIT` makes the new tuple versions visible together.',
      },
      {
        input: 'acct 1 = 100, acct 2 = 200, transfer = 150',
        output: 'ROLLBACK → acct 1 = 100, acct 2 = 200',
        explanation: 'The conditional debit affects no row; the explicit exception aborts the transaction without crediting the destination.',
      },
    ],
    starterCode:
      'BEGIN;\n-- Lock rows in a consistent order to prevent concurrent overdraft races under READ COMMITTED:\nSELECT id, balance FROM accounts WHERE id IN (1, 2) ORDER BY id FOR UPDATE;\n-- TODO: verify both accounts exist, debit id = 1 (balance >= 150), credit id = 2\nCOMMIT;',
    hints: [
      'Use `WHERE id = 1 AND balance >= 150` on the debit and verify both `UPDATE`s affect 1 row. If either check fails, abort the transaction: use `RAISE EXCEPTION` inside PL/pgSQL, or have your client issue `ROLLBACK` before `COMMIT`.',
      'Under `READ COMMITTED`, `SELECT ... FOR UPDATE` (or `REPEATABLE READ` / `SERIALIZABLE`) prevents two concurrent transfers from reading the same balance simultaneously.',
      'The worked solution uses PL/pgSQL (`DO $$ ... $$`): `PERFORM ... FOR UPDATE` locks rows, `GET DIAGNOSTICS ... ROW_COUNT` counts them, `IF NOT FOUND` catches a missing row, and `RAISE EXCEPTION` aborts the transaction.',
    ],
    expectedSteps: [
      'Start atomic unit with `BEGIN;` and lock `id IN (1, 2)` with `FOR UPDATE`.',
      'Confirm both accounts exist and `id = 1` has `balance >= 150`. If not, raise an exception inside PL/pgSQL or have the client issue `ROLLBACK` instead of `COMMIT`.',
      'Update `id = 1` (`balance - 150`), update `id = 2` (`balance + 150`), and `COMMIT;`.',
    ],
    visualWalkthrough: [
      '`BEGIN;` opens transaction `xid = 101` and `FOR UPDATE` acquires row locks on accounts 1 and 2.',
      'Debit checks `balance >= 150` and creates uncommitted tuple `v2 = 350` (`xmin = 101`).',
      '`COMMIT;` releases locks and makes both updates visible together; missing account or low balance triggers `ROLLBACK;`.',
    ],
    referenceSolution: ATOMIC_TRANSFER_SQL,
    edgeCases: [
      'Without `BEGIN ... COMMIT`, a crash between the two `UPDATE` statements loses money.',
      'If account `1` or `2` does not exist, an unchecked `UPDATE` affects 0 rows; verify row counts, then raise an exception in PL/pgSQL or have the client issue `ROLLBACK` on a missing account.',
      'Conditional UPDATE rechecks its predicate after waiting for a concurrent writer. Always check its result; retry deadlocks and serialization failures.',
    ],
    completionCriteria: 'Self-reported after tracing COMMIT vs ROLLBACK.',
  },
  {
    id: 'sql-prob-4',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-m2',
    title: 'Trace READ COMMITTED Snapshot Visibility',
    difficulty: 'Medium',
    concepts: ['MVCC', 'xmin / xmax', 'READ COMMITTED'],
    statement:
      'Given Tx A updating `accounts.balance` from `500` (`v1, xmin=90`) to `350` (`v2, xmin=101`) and committing, determine which tuple version Tx B (`READ COMMITTED`) sees before and after Tx A commits.',
    inputDescription: 'Two concurrent transactions under PostgreSQL `READ COMMITTED` isolation.',
    outputDescription: 'Visibility result for Tx B Statement 1 (before Tx A commits) and Statement 2 (after Tx A commits).',
    constraints: ['Each `READ COMMITTED` statement takes a fresh snapshot at statement start'],
    samples: [
      {
        input: 'Tx B runs SELECT before Tx A COMMIT',
        output: 'Sees v1 (balance = 500)',
        explanation: 'At Statement 1, `xid = 101` is still in progress, so `v2` is invisible and `v1` remains visible.',
      },
      {
        input: 'Tx B runs SELECT after Tx A COMMIT',
        output: 'Sees v2 (balance = 350)',
        explanation: 'Statement 2 takes a fresh snapshot; `xid = 101` is now committed, so `v2` is visible and `v1` is expired (`xmax = 101`).',
      },
    ],
    starterCode:
      '-- Trace scenario:\n-- 1. Tx A: BEGIN; UPDATE accounts SET balance = 350 WHERE id = 1;\n-- 2. Tx B (READ COMMITTED): SELECT balance FROM accounts WHERE id = 1;  -- ?\n-- 3. Tx A: COMMIT;\n-- 4. Tx B (READ COMMITTED): SELECT balance FROM accounts WHERE id = 1;  -- ?',
    hints: [
      'Ordinary MVCC SELECT reads do not wait for row-level write locks; locking reads and schema locks can block.',
      'Under `READ COMMITTED`, each statement gets a new snapshot; under `REPEATABLE READ`, the whole transaction keeps the first snapshot.',
    ],
    expectedSteps: [
      'Check `xmin` and `xmax` against Tx B’s statement snapshot.',
      'Before `COMMIT`, `v2` is uncommitted → Tx B reads `v1` (500).',
      'After `COMMIT`, a new statement snapshot sees `v2` (350).',
    ],
    visualWalkthrough: [
      'Snapshot S1 (before Tx A commit): `v1 (500)` visible, `v2 (350)` hidden.',
      'Snapshot S2 (after Tx A commit): `v1 (500)` hidden (`xmax = 101` committed), `v2 (350)` visible.',
    ],
    referenceSolution:
      '-- Statement 1 (before Tx A commits): 500 (v1)\n-- Statement 2 (after Tx A commits): 350 (v2)',
    edgeCases: ['Under `REPEATABLE READ`, Statement 2 would still see `500` (`v1`) because the snapshot is frozen at Statement 1.'],
    completionCriteria: 'Self-reported after verifying both MVCC snapshots.',
  },
  {
    id: 'sql-prob-5',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-2',
    moduleId: 'sql-m2',
    title: 'Design a Composite Index for Mixed Predicates',
    difficulty: 'Medium',
    concepts: ['Composite Index', 'Column Order', 'Equality vs Range', 'EXPLAIN'],
    statement:
      'Table `events(user_id, status, created_at)` has 2M rows. Two hot queries run constantly: (A) `WHERE user_id = 42 AND status = \'paid\' AND created_at > \'2026-01-01\'` and (B) `WHERE status = \'paid\' ORDER BY created_at DESC LIMIT 20`. Choose the best composite index column order for each query and explain why the other order is weaker.',
    inputDescription: 'Two query shapes over the same `events` table.',
    outputDescription: 'Index definitions plus the expected plan node (Index Scan vs Bitmap/Seq Scan) for each.',
    constraints: ['Equality columns come before range/ORDER BY columns in a B-Tree composite index'],
    samples: [
      {
        input: 'Query A: user_id = ? AND status = ? AND created_at > ?',
        output: "CREATE INDEX idx_events_a ON events(user_id, status, created_at);",
        explanation: 'Two equality columns first let the B-Tree seek directly to the matching range; `created_at` last supports the range predicate.',
      },
      {
        input: 'Query B: status = ? ORDER BY created_at DESC LIMIT 20',
        output: "CREATE INDEX idx_events_b ON events(status, created_at DESC);",
        explanation: 'Equality on `status` narrows the scan; `created_at` in the index satisfies ORDER BY without a sort step.',
      },
    ],
    starterCode:
      '-- events(user_id, status, created_at) — 2,000,000 rows\n-- Query A: WHERE user_id = 42 AND status = \'paid\' AND created_at > \'2026-01-01\'\n-- Query B: WHERE status = \'paid\' ORDER BY created_at DESC LIMIT 20\n-- TODO: write CREATE INDEX statements and predict EXPLAIN output',
    hints: [
      'B-Tree composite indexes are ordered left-to-right: put equality predicates first.',
      'A range or ORDER BY column can still use the index only if all columns before it are equality-constrained.',
      'Index `(created_at, status)` cannot efficiently serve Query B because `created_at` is unconstrained.',
    ],
    expectedSteps: [
      'Identify equality vs range/ordering columns per query.',
      'Order index columns: equality columns first, then range/sort column.',
      'Predict the plan: Index Scan (or Index Only Scan) instead of Seq Scan for selective predicates.',
    ],
    visualWalkthrough: [
      'Root → internal → leaf pages narrow by `user_id`, then `status`, then `created_at` range.',
      'Only matching leaf pages are visited — estimated rows drop from ~2M to the selective subset.',
      'EXPLAIN ANALYZE confirms `Index Scan` with actual rows close to estimates.',
    ],
    referenceSolution:
      "CREATE INDEX idx_events_a ON events(user_id, status, created_at);\nCREATE INDEX idx_events_b ON events(status, created_at DESC);\n-- EXPLAIN ANALYZE SELECT ... -- expect Index Scan / Index Only Scan, not Seq Scan",
    edgeCases: ['A separate single-column index on `user_id` still helps Query A but cannot combine equality+range as efficiently.', 'Low-selectivity `status` alone may make the planner prefer a Seq Scan — check actual vs estimated rows.'],
    completionCriteria: 'Self-reported after justifying column order for both query shapes.',
  },
];
