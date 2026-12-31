import type { CodingProblem } from '../../curriculumTypes';

/**
 * SQL & Databases Expansion V2 (code-split inside `catalog` chunk).
 * Aligned to docs/MASTER_CURRICULUM_PHASE1_BLUEPRINT.md Track 3 (SQL & Databases):
 * Conditional aggregation, EXISTS anti-joins, window LAG/LEAD, and EXPLAIN plan thinking.
 */
export const SQL_V2_PROBLEMS: CodingProblem[] = [
  {
    id: 'sql-v2-p01',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-1',
    moduleId: 'sql-m1',
    title: 'V2 Drill: Track Completion Counts (Conditional Aggregation)',
    difficulty: 'Easy',
    concepts: ['CASE WHEN', 'SUM', 'GROUP BY'],
    statement:
      'Count total enrollments and completed enrollments per `course_slug` using `SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END)`.',
    inputDescription: 'Table `enrollments(id, student_id, course_slug, completed)`.',
    outputDescription: 'Columns `course_slug, total_enrollments, completed_count`.',
    constraints: ['Group by `course_slug`', 'Order by `course_slug`'],
    samples: [
      { input: '2 rows for python (1 completed, 1 incomplete)', output: 'python | 2 | 1', explanation: 'CASE WHEN turns completed rows into 1.' },
      { input: '1 row for sql (1 completed)', output: 'sql | 1 | 1', explanation: 'Both counts equal 1.' },
    ],
    starterCode: 'SELECT course_slug,\n       COUNT(*) AS total_enrollments,\n       0 AS completed_count\nFROM enrollments\nGROUP BY course_slug\nORDER BY course_slug;\n',
    hints: ['Replace `0` with `SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END)`.'],
    expectedSteps: ['Group by course_slug', 'Count total rows', 'Conditionally sum completed rows'],
    visualWalkthrough: ['Each row contributes `1` if `completed = 1`, else `0`.'],
    referenceSolution: 'SELECT course_slug,\n       COUNT(*) AS total_enrollments,\n       SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) AS completed_count\nFROM enrollments\nGROUP BY course_slug\nORDER BY course_slug;',
    edgeCases: ['Tracks with 0 completed rows return `0`, not `NULL`.'],
    completionCriteria: 'Returns accurate conditional counts per course_slug.',
  },
  {
    id: 'sql-v2-p02',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-1',
    moduleId: 'sql-m1',
    title: 'V2 Drill: Students Without Enrollments (NOT EXISTS)',
    difficulty: 'Easy',
    concepts: ['NOT EXISTS', 'Correlated subquery', 'NULL safety'],
    statement:
      'Return `s.id, s.name` for students who have zero rows in `enrollments`, using `NOT EXISTS` (avoiding the `NOT IN` NULL trap).',
    inputDescription: 'Tables `students(id, name, track, score)` and `enrollments(id, student_id, course_slug, completed)`.',
    outputDescription: 'Columns `id, name` ordered by `id`.',
    constraints: ['Use `NOT EXISTS` instead of `NOT IN`'],
    samples: [
      { input: 'student 5 has no enrollment row', output: 'id=5, name=...', explanation: 'Subquery returns no match so NOT EXISTS is true.' },
      { input: 'enrollments contains NULL student_id', output: 'still returns unmatched students', explanation: 'NOT EXISTS is immune to NULLs in the subquery.' },
    ],
    starterCode: 'SELECT s.id, s.name\nFROM students s\n-- Add NOT EXISTS filter\nORDER BY s.id;\n',
    hints: ['Use `WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id)`.'],
    expectedSteps: ['Correlate on s.id', 'Check NOT EXISTS', 'Order by s.id'],
    visualWalkthrough: ['For each student, SQL short-circuits as soon as one matching enrollment is found.'],
    referenceSolution: 'SELECT s.id, s.name\nFROM students s\nWHERE NOT EXISTS (\n  SELECT 1 FROM enrollments e WHERE e.student_id = s.id\n)\nORDER BY s.id;',
    edgeCases: ['Safe even when `enrollments.student_id` has `NULL` values.'],
    completionCriteria: 'Uses NULL-safe NOT EXISTS anti-join.',
  },
  {
    id: 'sql-v2-p03',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-1',
    moduleId: 'sql-m1',
    title: 'V2 Challenge: Score Delta With LAG()',
    difficulty: 'Medium',
    concepts: ['Window functions', 'LAG()', 'ORDER BY'],
    statement:
      'List `name, score` and the previous student\'s score (`prev_score`) ordered by `score DESC, id ASC` using `LAG(score) OVER (...)`.',
    inputDescription: 'Table `students(id, name, track, score)`.',
    outputDescription: 'Columns `name, score, prev_score`.',
    constraints: ['Use `LAG(score)` window function'],
    samples: [
      { input: 'Top row score=95', output: 'prev_score=NULL', explanation: 'No previous row exists.' },
      { input: 'Second row score=88', output: 'prev_score=95', explanation: 'Reads prior row score.' },
    ],
    starterCode: 'SELECT name, score,\n       NULL AS prev_score\nFROM students\nORDER BY score DESC, id ASC;\n',
    hints: ['Use `LAG(score) OVER (ORDER BY score DESC, id ASC)`.'],
    expectedSteps: ['Define window ordering', 'Apply LAG(score)', 'Keep outer ORDER BY consistent'],
    visualWalkthrough: ['Window shifts `score` down by 1 row without collapsing rows.'],
    referenceSolution: 'SELECT name, score,\n       LAG(score) OVER (ORDER BY score DESC, id ASC) AS prev_score\nFROM students\nORDER BY score DESC, id ASC;',
    edgeCases: ['First row always yields `NULL` unless a default is passed to `LAG`.'],
    completionCriteria: 'Correctly uses `LAG()` window offset.',
  },
  {
    id: 'sql-v2-p04',
    courseSlug: 'sql-postgresql',
    sectionId: 'sql-sec-1',
    moduleId: 'sql-m1',
    title: 'V2 Challenge: SARGable Score Filter',
    difficulty: 'Medium',
    concepts: ['Indexing', 'SARGable predicates', 'EXPLAIN'],
    statement:
      'Rewrite a slow filter (`WHERE score + 10 >= 90`) into a SARGable predicate (`WHERE score >= 80`) so a B-Tree index on `score` can be used.',
    inputDescription: 'Table `students(id, name, track, score)`.',
    outputDescription: 'Columns `id, name, score` ordered by `score DESC`.',
    constraints: ['Do not wrap `score` in arithmetic on the left side'],
    samples: [
      { input: 'score=85', output: 'included', explanation: '85 >= 80 matches.' },
      { input: 'score=79', output: 'excluded', explanation: '79 < 80 filtered out via index range scan.' },
    ],
    starterCode: 'SELECT id, name, score\nFROM students\nWHERE score + 10 >= 90\nORDER BY score DESC;\n',
    hints: ['Move `+ 10` to the right side: `score >= 80`.'],
    expectedSteps: ['Isolate indexed column', 'Subtract 10 from constant', 'Order descending'],
    visualWalkthrough: ['A B-Tree on `score` can seek directly to `80` and scan upward.'],
    referenceSolution: 'SELECT id, name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC;',
    edgeCases: ['Equivalent result set for all non-NULL integer scores.'],
    completionCriteria: 'Clean SARGable predicate without wrapping the column.',
  },
];
