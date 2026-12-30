export type GlossaryTrackSlug =
  | 'python'
  | 'dsa'
  | 'dsa-nonlinear'
  | 'c-pointers'
  | 'sql-postgresql';

export interface GlossaryEntry {
  term: string;
  plainDefinition: string;
  tracks: GlossaryTrackSlug[];
  relatedLessonIds?: string[];
}

export const GLOSSARY: GlossaryEntry[] = [
  // ================= PYTHON =================
  {
    term: 'Iterable',
    plainDefinition:
      'A Python value you can loop over because it provides an iterator when passed to iter(); many containers create a new iterator, while an iterator returns itself.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-01'],
  },
  {
    term: 'Iterator',
    plainDefinition:
      'A one-pass cursor object that remembers its position in an iterable or stream and gives the next item on each `next()` call until it raises `StopIteration`.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-01'],
  },
  {
    term: 'Monotonically',
    plainDefinition:
      'Moving strictly in one direction without ever stepping backward or resetting—for example, an iterator cursor that only moves forward.',
    tracks: ['python', 'dsa'],
    relatedLessonIds: ['python-add-01'],
  },
  {
    term: 'Generator & yield',
    plainDefinition:
      'A function containing `yield` that produces values one at a time and pauses its local state until the caller asks for the next item.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-02', 'python-add-03'],
  },
  {
    term: 'Lazy Evaluation',
    plainDefinition:
      'Waiting to compute each value only when a consumer actually asks for it, which saves memory and lets pipelines stop early without doing extra work.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-02', 'python-add-03'],
  },
  {
    term: 'Callable',
    plainDefinition:
      'Anything in Python that you can invoke with parentheses `()`, such as a regular function, a lambda, or a class.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-04', 'python-add-05'],
  },
  {
    term: 'Decorator',
    plainDefinition:
      'A helper function written with `@name` above another function that wraps it with extra behavior (like timing or logging) without editing the original function’s body.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-04', 'python-add-05', 'python-add-06'],
  },
  {
    term: 'Closure',
    plainDefinition:
      'An inner function that remembers variables from the outer function where it was created, even after that outer function has finished running.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-04', 'python-add-05'],
  },
  {
    term: 'Introspection & functools.wraps',
    plainDefinition:
      'Inspecting a function’s name, docstring, or signature at runtime; `@functools.wraps(fn)` copies that metadata onto a decorator’s wrapper so tools still recognize the original function.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-05'],
  },
  {
    term: 'Observability',
    plainDefinition:
      'Measuring what code is doing while it runs—such as timing how long a function takes or logging errors—without changing its return value or hiding exceptions.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-06'],
  },
  {
    term: 'JSONL (JSON Lines)',
    plainDefinition:
      'A text format where each line is its own complete JSON value, often an object, making large event feeds easy to read and validate one line at a time.',
    tracks: ['python'],
    relatedLessonIds: ['python-add-07', 'python-add-08', 'python-add-09'],
  },
  {
    term: 'Adversarial / Edge-Case Inputs',
    plainDefinition:
      'Tricky or boundary inputs—like empty lists, malformed JSON, `NaN`, or booleans disguised as numbers—used in tests to make sure code fails safely instead of silently giving wrong answers.',
    tracks: ['python', 'dsa', 'c-pointers'],
    relatedLessonIds: ['python-add-07', 'python-add-09', 'dsa-linear-add-05'],
  },

  // ================= C / SYSTEMS =================
  {
    term: 'Pointer',
    plainDefinition:
      'A variable whose stored value is the memory address of another variable or heap block rather than the data itself.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-4'],
  },
  {
    term: 'Dereferencing (*)',
    plainDefinition:
      'Following the memory address stored in a pointer to read or change the value living at that location.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-4', 'c-foundations-03'],
  },
  {
    term: 'Stack Memory',
    plainDefinition:
      'Fast, automatic memory used for local variables inside a function; each variable’s space is reclaimed automatically as soon as that function returns.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-4'],
  },
  {
    term: 'Heap Memory',
    plainDefinition:
      'Long-lived memory requested manually with `malloc`, `calloc`, or `realloc`; it stays allocated until your code explicitly releases it with `free`.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-add-01', 'c-add-02'],
  },
  {
    term: 'NULL Pointer',
    plainDefinition:
      'A special null pointer value meaning "points to no object"; check `ptr != NULL` before dereferencing a pointer that may be absent.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-foundations-03', 'c-add-01'],
  },
  {
    term: 'Dangling Pointer',
    plainDefinition:
      'A pointer that still holds an old memory address after that memory was freed or went out of scope; reading or writing through it causes undefined behavior.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-add-01', 'c-add-05'],
  },
  {
    term: 'Array Decay',
    plainDefinition:
      'When you pass a C array to a function, it automatically turns into a pointer to its first element and loses its length, which is why you must pass the element count separately.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-foundations-03'],
  },
  {
    term: 'ByteBuffer',
    plainDefinition:
      'A growable byte container struct pairing a heap pointer (`data`), how many bytes are currently used (`length`), and how many bytes are allocated (`capacity`).',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-add-01', 'c-add-02', 'c-add-03'],
  },
  {
    term: 'realloc & Failure-Atomic Update',
    plainDefinition:
      'Resizing a heap block with `realloc` by saving its return value into a temporary pointer first, so if allocation fails (`NULL`), you do not lose the pointer to your existing data.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-add-02'],
  },
  {
    term: 'size_t & Integer Overflow',
    plainDefinition:
      '`size_t` is C’s unsigned type for byte counts and array indices; checking `count > SIZE_MAX - length` before adding prevents the count from wrapping around to a dangerously small number.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-foundations-03', 'c-add-02', 'c-add-03'],
  },
  {
    term: 'Borrowed View (ByteView)',
    plainDefinition:
      'A lightweight `(pointer, length)` slice pointing into someone else’s buffer without copying it; the caller must keep the original buffer alive while the view is in use.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-add-05'],
  },
  {
    term: 'Endianness (Little-Endian)',
    plainDefinition:
      'The byte order used to store multi-byte numbers; little-endian puts the least significant (smallest-place) byte first, so decoding byte-by-byte avoids machine-dependent struct casts.',
    tracks: ['c-pointers'],
    relatedLessonIds: ['c-add-04', 'c-add-05', 'c-add-06'],
  },

  // ================= DSA (LINEAR & NON-LINEAR) =================
  {
    term: 'Prefix Sum',
    plainDefinition:
      'A precomputed array of running totals starting with `0` so any contiguous range sum `[left, right]` can be answered in one subtraction (`prefix[right + 1] - prefix[left]`).',
    tracks: ['dsa'],
    relatedLessonIds: ['dsa-linear-add-01'],
  },
  {
    term: 'Amortized Analysis',
    plainDefinition:
      'Averaging the cost of a sequence of operations when an occasional slow step (like doubling a dynamic array) is paid for by many fast `O(1)` steps.',
    tracks: ['dsa'],
    relatedLessonIds: ['dsa-linear-add-02'],
  },
  {
    term: 'Geometric Growth',
    plainDefinition:
      'Multiplying capacity by a constant factor (like `2x`) when an array fills up, rather than adding a fixed amount, so total copying stays linear (`O(n)`) across `n` appends.',
    tracks: ['dsa', 'c-pointers'],
    relatedLessonIds: ['dsa-linear-add-02', 'c-add-02'],
  },
  {
    term: 'Monotonic Deque',
    plainDefinition:
      'A double-ended queue that keeps candidate indices sorted from best to worst so you can read the sliding-window maximum from the front in `O(1)` time.',
    tracks: ['dsa'],
    relatedLessonIds: ['dsa-linear-add-03', 'dsa-linear-add-04', 'dsa-linear-add-05'],
  },
  {
    term: 'Undominated Candidate',
    plainDefinition:
      'An older element in a sliding window that has not yet been beaten by a newer, larger-or-equal element and could still become the maximum of a future window.',
    tracks: ['dsa'],
    relatedLessonIds: ['dsa-linear-add-03', 'dsa-linear-add-04'],
  },
  {
    term: 'Extrema',
    plainDefinition:
      'The minimum or maximum values in a collection or range.',
    tracks: ['dsa', 'dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-5'],
  },
  {
    term: 'Binary Search Tree (BST)',
    plainDefinition:
      'A binary tree where every node’s left subtree holds smaller keys and its right subtree holds larger keys, allowing searches along a single root-to-leaf path.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-1'],
  },
  {
    term: 'AVL Tree & Balance Factor',
    plainDefinition:
      'A self-balancing BST where every node’s balance factor (`height(left) - height(right)`) stays within `-1`, `0`, or `+1`, keeping lookup height `O(log n)`.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-2', 'dsa-nonlinear-add-3'],
  },
  {
    term: 'Tree Rotation (Single / Double)',
    plainDefinition:
      'A local pointer re-wiring (left, right, left-right, or right-left) that lowers a tall subtree and lifts a shorter one without changing the sorted in-order key sequence.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-2', 'dsa-nonlinear-add-3'],
  },
  {
    term: 'Disjoint-Set Union (Union-Find)',
    plainDefinition:
      'A data structure that groups items into non-overlapping sets, supporting `find` (which group am I in?) and `union` (merge two groups).',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-4', 'dsa-nonlinear-add-6'],
  },
  {
    term: 'Path Compression',
    plainDefinition:
      'A `find` shortcut that rewires every visited node directly to its group root, making future lookups nearly instant.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-4'],
  },
  {
    term: 'Inverse Ackermann Function (α(n))',
    plainDefinition:
      'An extremely slow-growing function that stays at `5` or less for every realistic input size, which is why Union-Find with path compression and union by size is effectively `O(1)` per operation.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-4'],
  },
  {
    term: 'Segment Tree',
    plainDefinition:
      'A binary tree built over array intervals where each node stores a summary (like a sum) for its range, supporting `O(log n)` point updates and range queries.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-5', 'dsa-nonlinear-add-6'],
  },
  {
    term: 'Canonical Segment-Tree Nodes',
    plainDefinition:
      'The smallest set of tree nodes whose non-overlapping intervals piece together to cover a target range `[ql, qh)` without spilling outside it.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-5', 'dsa-nonlinear-add-6'],
  },
  {
    term: 'Rollback DSU',
    plainDefinition:
      'A Union-Find variant that logs every parent/size change on a stack (skipping path compression) so temporary edge unions can be cleanly undone when backtracking.',
    tracks: ['dsa-nonlinear'],
    relatedLessonIds: ['dsa-nonlinear-add-6'],
  },
  {
    term: 'Half-Open Interval [start, end)',
    plainDefinition:
      'A range that includes `start` and stops just before `end`—useful in both segment trees and SQL date filters so adjacent ranges meet cleanly with no overlap or gap.',
    tracks: ['dsa-nonlinear', 'sql-postgresql'],
    relatedLessonIds: ['dsa-nonlinear-add-5', 'dsa-nonlinear-add-6', 'sql-add-report-project'],
  },

  // ================= SQL / POSTGRESQL =================
  {
    term: 'Primary Key & Foreign Key',
    plainDefinition:
      'A primary key uniquely identifies each row in a table, while a foreign key stores a primary key from another table to link related rows without duplicating data.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-3'],
  },
  {
    term: 'Window Function',
    plainDefinition:
      'A SQL function using `OVER (...)` that computes rankings or running totals across related rows while keeping every original row in the result (unlike `GROUP BY`).',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-window-basics', 'sql-add-window-frame', 'sql-add-topn-debug'],
  },
  {
    term: 'PARTITION BY',
    plainDefinition:
      'The clause inside `OVER (...)` that splits rows into independent groups—such as per department or per account—so rankings or running sums reset for each group.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-window-basics', 'sql-add-window-frame', 'sql-add-topn-debug'],
  },
  {
    term: 'Window Frame',
    plainDefinition:
      'The exact slice of rows inside a partition (for example, `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`) that a window aggregate reads for the current row.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-window-frame'],
  },
  {
    term: 'Peer-Aware (RANGE Frame)',
    plainDefinition:
      'Behavior where rows sharing the same `ORDER BY` value ("peers") are grouped together under SQL’s default `RANGE` frame, causing tied rows to get the same running total unless you specify `ROWS`.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-window-frame'],
  },
  {
    term: 'CTE (Common Table Expression)',
    plainDefinition:
      'A named temporary query step defined with `WITH name AS (...)` that makes multi-step SQL easier to read and lets an outer query filter window-function columns.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-topn-debug', 'sql-add-report-project'],
  },
  {
    term: 'Recursive CTE & Working Table',
    plainDefinition:
      'A `WITH RECURSIVE` query with a starting anchor and a repeating step that reads only the newly produced rows ("working table") until no new rows appear or a cycle/depth guard stops it.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-recursive-cte'],
  },
  {
    term: 'Upsert (INSERT ... ON CONFLICT)',
    plainDefinition:
      'An insert statement that catches unique-key collisions and either updates the existing row (`DO UPDATE` using `EXCLUDED`) or skips it (`DO NOTHING`) so retries stay idempotent.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-upsert'],
  },
  {
    term: 'MVCC (Multi-Version Concurrency Control)',
    plainDefinition:
      'PostgreSQL’s way of keeping row versions so ordinary readers and writers can usually work concurrently while each query sees a consistent snapshot.',
    tracks: ['sql-postgresql'],
  },
  {
    term: 'Snapshot Isolation (REPEATABLE READ)',
    plainDefinition:
      'A transaction isolation level that pins one consistent point-in-time view of the database across multiple queries so concurrent writes cannot skew a multi-step report.',
    tracks: ['sql-postgresql'],
    relatedLessonIds: ['sql-add-report-project'],
  },
  {
    term: 'Big-O Notation',
    plainDefinition:
      'A way to describe how the number of steps or memory used by an algorithm grows as the input size n gets larger (for example, O(log n) halves the search range each step, while O(n) checks up to every element).',
    tracks: ['dsa', 'dsa-nonlinear', 'python'],
    relatedLessonIds: ['dsa-6'],
  },
  {
    term: 'Variable Rebinding',
    plainDefinition:
      'Assigning a Python variable name to point to a different object (like b = [9, 10]); unlike mutating a shared list in place, rebinding only moves that single variable label.',
    tracks: ['python'],
    relatedLessonIds: ['py-3', 'py-7'],
  },
  {
    term: 'LIFO (Last-In, First-Out)',
    plainDefinition:
      'The ordering rule of a stack: whichever item was pushed most recently is the first one popped back off, like a stack of plates.',
    tracks: ['dsa'],
  },
  {
    term: 'Pyodide (Browser Python Sandbox)',
    plainDefinition:
      'A WebAssembly build of Python that runs your code directly inside your own browser tab with no remote server execution required.',
    tracks: ['python'],
    relatedLessonIds: ['py-7'],
  },
  {
    term: 'PERFORM ... FOR UPDATE',
    plainDefinition:
      'A PL/pgSQL statement that locks selected rows for the current transaction (like `SELECT ... FOR UPDATE`) when you do not need to return the queried columns to a caller.',
    tracks: ['sql-postgresql'],
  },
];

export function getGlossaryForTrack(slug: string): GlossaryEntry[] {
  return GLOSSARY.filter((entry) => entry.tracks.includes(slug as GlossaryTrackSlug));
}
