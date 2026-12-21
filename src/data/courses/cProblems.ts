import { CodingProblem } from '../curriculumTypes';

export const cProblems: CodingProblem[] = [
  {
    id: 'c-prob-1',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-m1',
    title: 'Update Caller Variable via Pointer',
    difficulty: 'Beginner',
    concepts: ['Address-of (&)', 'Dereference (*)', 'Indirection'],
    statement:
      'Write a function `add_bonus(int *score, int bonus)` that adds `bonus` directly to the integer pointed to by `score`.',
    inputDescription: 'A pointer `score` to an existing `int` and an integer `bonus`.',
    outputDescription: 'The caller’s `score` variable is updated in place without returning a value.',
    constraints: ['Assume `score` is non-NULL when dereferenced, or guard with `if (score != NULL)`'],
    samples: [
      {
        input: 'int points = 80; add_bonus(&points, 15);',
        output: 'points == 95',
        explanation: '`&points` passes the stack address of `points`; `*score += bonus` writes 95 into that address.',
      },
      {
        input: 'int points = 0; add_bonus(&points, 10);',
        output: 'points == 10',
        explanation: 'Dereferencing `score` reads 0, adds 10, and stores 10 back at `&points`.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n\nvoid add_bonus(int *score, int bonus) {\n  // TODO: guard against NULL and add bonus to *score\n}\n',
    hints: [
      'Use `*score` to access the integer stored at the address inside `score`.',
      'Always check `if (score == NULL) return;` before dereferencing.',
    ],
    expectedSteps: [
      'Check whether `score` is `NULL`.',
      'Read the current value at `*score`.',
      'Store `*score + bonus` back into `*score`.',
    ],
    visualWalkthrough: [
      'Stack `main`: `points` at `0x7FF8A0` holds `80`.',
      'Call `add_bonus(&points, 15)`: parameter `score` receives `0x7FF8A0`.',
      '`*score += 15` follows `0x7FF8A0` and updates `points` from `80` to `95`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n\nvoid add_bonus(int *score, int bonus) {\n  if (score == NULL) return;\n  *score += bonus;\n}',
    edgeCases: [
      'Passing `NULL` as `score` should return safely without crashing.',
      'Negative `bonus` values still work via `+` / `+=`.',
      'Signed `int` overflow (`*score + bonus > INT_MAX` or `< INT_MIN`) is undefined behavior in C.',
    ],
    completionCriteria: 'Self-reported after tracing stack address and dereference steps.',
  },
  {
    id: 'c-prob-2',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-2',
    moduleId: 'c-m2',
    title: 'Sum Array Elements Using Pointer Arithmetic',
    difficulty: 'Easy',
    concepts: ['Array Decay', 'Pointer Arithmetic', 'Bounds'],
    statement:
      'Given an integer array `arr` of length `n`, compute the sum of all elements by advancing a pointer `p` from `arr` to `arr + n`.',
    inputDescription: 'Pointer `const int *arr` and length `int n >= 0`.',
    outputDescription: 'Return the integer sum of all `n` elements (0 if `n == 0`).',
    constraints: ['0 <= n <= 1000', 'Return 0 if `arr == NULL` or `n <= 0`', 'Do not dereference `arr + n` (one-past-the-end)'],
    samples: [
      {
        input: 'arr = {7, 14, 21}, n = 3',
        output: '42',
        explanation: '`*p` visits 7 (`arr + 0`), 14 (`arr + 1`), and 21 (`arr + 2`), then stops before `arr + 3`.',
      },
      {
        input: 'arr = {}, n = 0',
        output: '0',
        explanation: 'When `n == 0`, `p == end`, so the loop never dereferences `p`.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n\nint sum_with_pointers(const int *arr, int n) {\n  if (arr == NULL || n <= 0) return 0;\n  int total = 0;\n  // TODO: iterate from arr to arr + n\n  return total;\n}\n',
    hints: [
      'Set `const int *end = arr + n;` and loop `for (const int *p = arr; p < end; ++p)`.',
      'C allows forming the one-past-the-end pointer `arr + n` for comparison, as long as you never dereference it.',
    ],
    expectedSteps: [
      'Compute `end = arr + n`.',
      'Initialize `p = arr` and `total = 0`.',
      'While `p < end`, add `*p` to `total` and increment `p`.',
    ],
    visualWalkthrough: [
      '`p = 0x1000` (`*p = 7`) → `total = 7`.',
      '`p++` advances by `sizeof(int)` (4 bytes) to `0x1004` (`*p = 14`) → `total = 21`.',
      '`p++` advances to `0x1008` (`*p = 21`) → `total = 42`, then `p == end` exits.',
    ],
    referenceSolution:
      '#include <stddef.h>\n\nint sum_with_pointers(const int *arr, int n) {\n  if (arr == NULL || n <= 0) return 0;\n  int total = 0;\n  const int *end = arr + n;\n  for (const int *p = arr; p < end; ++p) {\n    total += *p;\n  }\n  return total;\n}',
    edgeCases: [
      '`arr == NULL` or `n <= 0` must return 0 without reading memory.',
      'Never dereference `arr + n`.',
      'Note: summing large `int` values can overflow `int`; use `long long` if sums may exceed `INT_MAX`.',
    ],
    completionCriteria: 'Self-reported after verifying pointer advance and loop termination.',
  },
  {
    id: 'c-prob-3',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-2',
    moduleId: 'c-m2',
    title: 'Swap Two Integers Using Pointers',
    difficulty: 'Easy',
    concepts: ['Pass-by-Pointer', 'Temporary Variable', 'Dereference'],
    statement:
      'Implement `swap_ints(int *a, int *b)` so the values at addresses `a` and `b` are exchanged.',
    inputDescription: 'Two integer pointers `a` and `b`.',
    outputDescription: 'Values `*a` and `*b` are swapped in caller memory.',
    constraints: ['Handle `a == NULL || b == NULL` safely', 'Handle `a == b` (aliasing) safely'],
    samples: [
      {
        input: 'int x = 12, y = 99; swap_ints(&x, &y);',
        output: 'x == 99, y == 12',
        explanation: 'A temporary `tmp` preserves `*a` before `*a = *b` overwrites it.',
      },
      {
        input: 'int x = 5; swap_ints(&x, &x);',
        output: 'x == 5',
        explanation: 'Using `tmp` preserves 5 even when `a` and `b` alias the same address.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n\nvoid swap_ints(int *a, int *b) {\n  // TODO: swap *a and *b safely\n}\n',
    hints: [
      'Save `*a` in `int tmp = *a;` first.',
      'Avoid the XOR swap trick because it zeroes out aliased pointers (`a == b`).',
    ],
    expectedSteps: [
      'Guard against `NULL` pointers.',
      'Store `*a` in `tmp`.',
      'Assign `*a = *b` and `*b = tmp`.',
    ],
    visualWalkthrough: [
      '`tmp = *a` saves `12`.',
      '`*a = *b` writes `99` into `x` (`0x7FF8A0`).',
      '`*b = tmp` writes `12` into `y` (`0x7FF8A4`).',
    ],
    referenceSolution:
      '#include <stddef.h>\n\nvoid swap_ints(int *a, int *b) {\n  if (a == NULL || b == NULL || a == b) return;\n  int tmp = *a;\n  *a = *b;\n  *b = tmp;\n}',
    edgeCases: ['`a == b` must keep the value intact.', 'Either pointer being `NULL` must not dereference.'],
    completionCriteria: 'Self-reported after tracing aliasing and NULL guards.',
  },
  {
    id: 'c-prob-4',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-m3',
    title: 'Safe Heap Array Allocation & Cleanup',
    difficulty: 'Medium',
    concepts: ['malloc', 'NULL Check', 'free', 'Dangling Pointer Prevention'],
    statement:
      'Allocate a heap array of `count` integers initialized to `0, 1, ..., count - 1`, return it, and write a matching cleanup helper that frees and nulls the caller’s pointer.',
    inputDescription: 'Positive integer `count`, and for cleanup a pointer to the caller pointer (`int **ptr_ref`) so the helper can set the caller pointer to `NULL`.',
    outputDescription: 'Initialized heap array from `create_seq`, and `*ptr_ref == NULL` after `destroy_seq`.',
    constraints: ['Check `malloc` result for `NULL`', 'Guard against `count <= 0` and `size_t` multiplication overflow', 'Set `*ptr_ref = NULL` after `free`'],
    samples: [
      {
        input: 'int *buf = create_seq(3);',
        output: 'buf[0]==0, buf[1]==1, buf[2]==2',
        explanation: '`malloc(3 * sizeof(int))` allocates 12 bytes on the heap; loop fills `0, 1, 2`.',
      },
      {
        input: 'destroy_seq(&buf);',
        output: 'buf == NULL',
        explanation: 'Passing `&buf` lets `destroy_seq` free the heap block and clear `buf` to `NULL`.',
      },
    ],
    starterCode:
      '#include <stdint.h>\n#include <stdlib.h>\n\nint *create_seq(int count) {\n  // TODO: validate count, check overflow, allocate, check NULL, initialize 0..count-1\n  return NULL;\n}\n\nvoid destroy_seq(int **ptr_ref) {\n  // TODO: free(*ptr_ref) and set *ptr_ref = NULL\n}\n',
    hints: [
      'Use `malloc((size_t)count * sizeof(int))` and return `NULL` if `count <= 0` or allocation fails.',
      'In `destroy_seq`, check `if (ptr_ref == NULL || *ptr_ref == NULL) return;` before freeing.',
    ],
    expectedSteps: [
      'Validate `count > 0` and allocate `count * sizeof(int)` bytes.',
      'Check for `NULL` before writing `0..count-1`.',
      'Free `*ptr_ref` and set `*ptr_ref = NULL` to prevent dangling pointers.',
    ],
    visualWalkthrough: [
      'Heap allocates block at `0x6000A0` (12 bytes).',
      'Stack `buf` stores `0x6000A0`.',
      '`destroy_seq(&buf)` calls `free(0x6000A0)` and sets `buf = NULL` (`0x0`).',
    ],
    referenceSolution:
      '#include <stdint.h>\n#include <stdlib.h>\n\nint *create_seq(int count) {\n  if (count <= 0 || (size_t)count > SIZE_MAX / sizeof(int)) return NULL;\n  int *arr = malloc((size_t)count * sizeof(int));\n  if (arr == NULL) return NULL;\n  for (int i = 0; i < count; ++i) arr[i] = i;\n  return arr;\n}\n\nvoid destroy_seq(int **ptr_ref) {\n  if (ptr_ref == NULL || *ptr_ref == NULL) return;\n  free(*ptr_ref);\n  *ptr_ref = NULL;\n}',
    edgeCases: [
      'Calling `destroy_seq(&buf)` twice is a safe no-op because `buf` becomes `NULL`.',
      '`count <= 0` or `count > SIZE_MAX / sizeof(int)` (size_t overflow) returns `NULL`.',
    ],
    completionCriteria: 'Self-reported after tracing heap lifecycle from malloc to NULL.',
  },
  {
    id: 'c-prob-5',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-m3',
    title: 'Spot & Fix Three Memory Bugs',
    difficulty: 'Medium',
    concepts: ['Memory Leak', 'Use-After-Free', 'Double Free', 'AddressSanitizer'],
    statement:
      'The function `process_logs` below contains three distinct memory bugs: a leak, a use-after-free, and a double-free on some path. Rewrite it so every heap block is freed exactly once, no block is used after `free()`, and the function returns safely on allocation failure.',
    inputDescription: '`int n` — number of log lines to allocate (may be 0 or negative).',
    outputDescription: 'A corrected C function with balanced `malloc`/`free` pairs and NULL guards.',
    constraints: [
      'Check every `malloc` result for `NULL` before dereferencing',
      'Free each heap block exactly once on every exit path',
      'Set pointers to `NULL` after `free()`',
    ],
    samples: [
      {
        input: 'process_logs(3);',
        output: 'No leak, no invalid access, no double-free',
        explanation: 'Each of the `n` line buffers is freed before return; failure paths free partial allocations.',
      },
      {
        input: 'process_logs(-1);',
        output: 'Early return, nothing allocated',
        explanation: 'Non-positive `n` must return before any `malloc` call.',
      },
    ],
    starterCode:
      '#include <stdlib.h>\n#include <string.h>\n\nvoid process_logs(int n) {\n  char **lines = malloc(n * sizeof(char *));\n  for (int i = 0; i < n; ++i) {\n    lines[i] = malloc(64);\n    lines[i][0] = \'A\' + i;\n  }\n  free(lines);          // BUG: line buffers still allocated (leak)\n  lines[0][0] = \'Z\';   // BUG: use-after-free\n  free(lines);          // BUG: double-free of the pointer array\n}\n',
    hints: [
      'Loop `free(lines[i])` for every index before freeing `lines` itself.',
      'After `free(lines)`, the variable `lines` still holds the old address — set `lines = NULL` and never index it again.',
      'Freeing the same pointer twice corrupts the heap allocator.',
    ],
    expectedSteps: [
      'Validate `n > 0` and check `lines != NULL` after `malloc`.',
      'Check each `lines[i] != NULL`; on failure, free already-allocated entries and `lines`.',
      'Fill the buffers, then free every `lines[i]`, then `free(lines)`, then `lines = NULL`.',
    ],
    visualWalkthrough: [
      '`malloc(n * 8)` reserves the pointer array on the heap.',
      'Each `lines[i]` gets its own 64-byte heap block.',
      'Cleanup frees children first, then the array, then clears `lines` to `NULL`.',
    ],
    referenceSolution:
      'void process_logs(int n) {\n  if (n <= 0) return;\n  char **lines = malloc((size_t)n * sizeof(char *));\n  if (lines == NULL) return;\n  for (int i = 0; i < n; ++i) {\n    lines[i] = malloc(64);\n    if (lines[i] == NULL) {\n      for (int j = 0; j < i; ++j) free(lines[j]);\n      free(lines);\n      return;\n    }\n    lines[i][0] = \'A\' + i;\n  }\n  for (int i = 0; i < n; ++i) free(lines[i]);\n  free(lines);\n  lines = NULL;\n}',
    edgeCases: ['`n == 0` or negative returns without allocating.', 'A mid-loop `malloc` failure frees all previously allocated entries.', 'Calling cleanup twice is safe only if pointers are NULLed.'],
    completionCriteria: 'Self-reported after mapping each bug to its diagnostic signature (leak / invalid read / double-free).',
  }
];
