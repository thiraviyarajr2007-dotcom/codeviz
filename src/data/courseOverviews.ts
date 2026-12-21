import { COURSE_IDS } from './courseIds';

export type CourseOverviewSlug = (typeof COURSE_IDS)[number];

export interface CourseOverview {
  slug: CourseOverviewSlug;
  tagline: string;
  description: string;
  learningOutcomes: string[];
  prerequisites: string[];
  estimatedHours: number;
}

export const COURSE_OVERVIEWS: Record<CourseOverviewSlug, CourseOverview> = {
  python: {
    slug: 'python',
    tagline: 'From your first variable to generators, decorators, and safe JSON data processing.',
    description:
      'Learn Python step by step with visual traces that show how variables, lists, dictionaries, and objects behave in memory. After functions, file handling, and classes, you will learn iterators, lazy generators, decorators, and how to check real-world JSON Lines (JSONL) data for tricky or invalid inputs.',
    learningOutcomes: [
      'Write clean Python functions, loops, comprehensions, and safe `with open(...)` file readers.',
      'Design classes with `__init__` and `self` while avoiding shared mutable state bugs.',
      'Build memory-efficient data streams one item at a time using iterators, `yield` generators, and lazy evaluation.',
      'Use decorators, closures, and `@functools.wraps` to add timing without hiding errors.',
      'Validate JSONL records and floating-point values safely, including booleans, `NaN`, and edge cases.',
    ],
    prerequisites: [
      'No prior programming experience required for the Basic section.',
      'Comfort reading basic arithmetic and step-by-step instructions.',
    ],
    estimatedHours: 18,
  },

  dsa: {
    slug: 'dsa',
    tagline: 'Master sequence algorithms: binary search, two pointers, prefix sums, and monotonic deques.',
    description:
      'Focuses on linear data structures and sequential problem-solving where items sit in a single ordered line: arrays, linked lists, stacks, queues, and hash tables. Unlike the Non-Linear track (which covers trees and graphs), this course builds mastery over Big-O reasoning, binary search, two pointers, prefix sums, amortized dynamic arrays, and monotonic deques for sliding-window analytics.',
    learningOutcomes: [
      'Compare worst-case time and space complexity using Big-O notation before writing code.',
      'Solve sorted-array and contiguous-subarray problems in `O(log n)` or `O(n)` using binary search and two pointers.',
      'Answer repeated range-sum queries in `O(1)` with prefix sums and explain why geometric growth gives `O(1)` amortized appends.',
      'Maintain a monotonic deque of undominated candidate indices to compute sliding-window extrema in linear time.',
      'Choose between stacks, queues, linked lists, and hash buckets based on operation costs.',
    ],
    prerequisites: [
      'Basic familiarity with variables, loops, and arrays or lists (covered in Python or C Basics).',
    ],
    estimatedHours: 14,
  },

  'dsa-nonlinear': {
    slug: 'dsa-nonlinear',
    tagline: 'Explore branching trees, graphs, AVL rotations, Union-Find, and segment trees.',
    description:
      'Pick up where linear sequences end by working with branching hierarchies and connected networks: trees, graphs, heaps, and priority queues. While the Linear DSA track focuses on arrays, lists, and sliding windows, this track teaches BFS/DFS, Dijkstra shortest paths with non-negative edge weights, self-balancing AVL trees, Union-Find with path compression, segment trees over half-open intervals, and rollback DSU for offline connectivity.',
    learningOutcomes: [
      'Traverse trees and graphs with BFS and DFS, and find shortest paths in graphs with non-negative edge weights using Dijkstra and min-heaps.',
      'Explain why unbalanced Binary Search Trees degrade to linear chains and restore `O(log n)` height with AVL rotations.',
      'Track connected components in near-constant `O(α(n))` time using Union-Find with union by size and path compression.',
      'Build segment trees over half-open `[start, end)` intervals to run `O(log n)` point updates and range queries.',
      'Combine a segment tree over time with a Rollback DSU to answer offline dynamic-connectivity queries.',
    ],
    prerequisites: [
      'Comfort with loops, recursion, and basic Big-O complexity (recommended: DSA Linear).',
    ],
    estimatedHours: 14,
  },

  'c-pointers': {
    slug: 'c-pointers',
    tagline: 'Understand stack vs. heap memory, pointers, array decay, and safe binary buffers.',
    description:
      'Build a clear mental model of how C stores data in stack memory and heap memory, using live address-and-pointer visualizations. Starting from variables, control flow, and array decay, you will progress to safe `malloc`/`realloc`/`free` ownership, `size_t` overflow guards, growable `ByteBuffer` and borrowed `ByteView` slices, and little-endian binary decoding.',
    learningOutcomes: [
      'Trace memory addresses, pointer dereferencing (`*`), `NULL` checks, and array decay across function calls.',
      'Manage heap memory safely with `malloc`, failure-atomic `realloc`, and `free` without dangling pointers.',
      'Guard byte-length arithmetic against `size_t` unsigned integer overflow before allocating or copying.',
      'Separate owned `ByteBuffer` storage from non-owning `ByteView` slices with clear lifetime contracts.',
      'Decode and serialize multi-byte integers portably in little-endian byte order without unsafe pointer casts.',
    ],
    prerequisites: [
      'No prior C experience required; basic familiarity with variables and loops helps.',
    ],
    estimatedHours: 16,
  },

  'sql-postgresql': {
    slug: 'sql-postgresql',
    tagline: 'From relational keys and joins to window frames, recursive CTEs, upserts, and MVCC.',
    description:
      'Learn how relational databases organize data with primary and foreign keys, handle `NULL` three-valued logic, and combine tables with joins. Then move into PostgreSQL analytics and concurrency: `PARTITION BY` window functions, `ROWS` vs. peer-aware `RANGE` frames, cycle-guarded recursive CTEs, idempotent `ON CONFLICT` upserts, MVCC, and `REPEATABLE READ` snapshot isolation.',
    learningOutcomes: [
      'Model clean relational tables with primary keys, foreign keys, and accurate `INNER` vs. `LEFT JOIN` filters.',
      'Avoid `NULL` three-valued logic traps and read query plans using B-tree indexes and `GROUP BY`.',
      'Rank rows and compute running totals with window functions, `PARTITION BY`, and explicit `ROWS` frames.',
      'Write cycle-safe `WITH RECURSIVE` queries and idempotent `INSERT ... ON CONFLICT` upserts.',
      'Protect multi-step financial or analytical reports using MVCC, `REPEATABLE READ` snapshots, and half-open `[start, end)` time ranges.',
    ],
    prerequisites: [
      'No prior database experience required; basic spreadsheet or table familiarity is plenty.',
    ],
    estimatedHours: 14,
  },
};

export const COURSE_OVERVIEW_LIST: CourseOverview[] = COURSE_IDS.map((slug) => COURSE_OVERVIEWS[slug]);

export function getCourseOverview(slug: string): CourseOverview | undefined {
  return (COURSE_OVERVIEWS as Record<string, CourseOverview | undefined>)[slug];
}
