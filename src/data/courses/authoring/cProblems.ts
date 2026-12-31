import type { CodingProblem } from '../../curriculumTypes';
import { C_EXTRA_PROBLEMS } from './cExtraMaterials';
import { C_V2_PROBLEMS } from './cExpansionV2';
import { C_ADVANCED_PROBLEMS } from './cAdvancedTier';

/**
 * Coding problems for C Foundations (cFoundations.ts) and C Additions (cAdditions.ts).
 * 9 lessons -> c-prob-6..c-prob-14.
 * Lesson mapping:
 *   c-foundations-01 -> c-prob-6
 *   c-foundations-02 -> c-prob-7
 *   c-foundations-03 -> c-prob-8
 *   c-add-01         -> c-prob-9
 *   c-add-02         -> c-prob-10
 *   c-add-03         -> c-prob-11
 *   c-add-04         -> c-prob-12
 *   c-add-05         -> c-prob-13
 *   c-add-06         -> c-prob-14
 */
export const C_ADDITION_PROBLEMS: CodingProblem[] = [
  // ================= cFoundations (c-foundations-m1) =================
  {
    id: 'c-prob-6',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-foundations-m1',
    title: 'Print Formatted Inventory Line',
    difficulty: 'Beginner',
    concepts: ['#include <stdio.h>', 'main(void)', 'printf', 'Return status'],
    statement:
      'Complete a minimal hosted C program that declares `int apples = 3;` and `int oranges = 5;`, prints `apples=3 oranges=5` followed by a newline, and returns `0`.',
    inputDescription: 'No input required.',
    outputDescription: 'Prints `apples=3 oranges=5\\n` to standard output and exits with status `0`.',
    constraints: ['Include `<stdio.h>`', 'Use `int main(void)` and `return 0;`'],
    samples: [
      {
        input: '(none)',
        output: 'apples=3 oranges=5',
        explanation: '`printf` formats both integer variables with `%d` and ends with `\\n`.',
      },
      {
        input: '(none)',
        output: 'apples=3 oranges=5',
        explanation: 'Exit status `0` signals successful completion to the OS.',
      },
    ],
    starterCode:
      '#include <stdio.h>\n\nint main(void) {\n    int apples = 3;\n    int oranges = 5;\n    // TODO: print apples=3 oranges=5 followed by newline and return 0\n}\n',
    hints: [
      'Use `printf("apples=%d oranges=%d\\n", apples, oranges);`.',
      'End `main` with `return 0;`.',
    ],
    expectedSteps: [
      'Include `<stdio.h>` so `printf` is declared.',
      'Format both `int` values with `%d` and a trailing `\\n`.',
      'Return `0` from `main(void)`.',
    ],
    visualWalkthrough: [
      'Stack frame `main`: `apples = 3`, `oranges = 5`.',
      '`printf` writes `"apples=3 oranges=5\\n"` to stdout.',
      '`return 0;` hands exit code `0` to the OS.',
    ],
    referenceSolution:
      '#include <stdio.h>\n\nint main(void) {\n    int apples = 3;\n    int oranges = 5;\n    printf("apples=%d oranges=%d\\n", apples, oranges);\n    return 0;\n}',
    edgeCases: [
      'Omitting `<stdio.h>` causes an implicit-declaration warning/error in modern C.',
      'Omitting `\\n` can leave output buffered without flushing on interactive terminals.',
    ],
    completionCriteria: 'Compiles cleanly with `-Wall -Wextra` and prints exact output.',
  },
  {
    id: 'c-prob-7',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-foundations-m1',
    title: 'Sum Even Numbers Below N',
    difficulty: 'Beginner',
    concepts: ['for loop', 'Modulo (%)', 'Half-open bounds (i < n)'],
    statement:
      'Write `sum_even_below(int n)` that returns the sum of all non-negative even integers strictly less than `n` (`0 <= i < n`). Return `0` when `n <= 0`.',
    inputDescription: 'An integer `n`.',
    outputDescription: 'Integer sum of even values in `[0, n)`.',
    constraints: ['Use `i < n` (strictly less than `n`)', 'Handle `n <= 0` safely'],
    samples: [
      {
        input: 'n = 6',
        output: '6',
        explanation: 'Even integers below 6 are 0, 2, 4 -> sum = 6.',
      },
      {
        input: 'n = 7',
        output: '12',
        explanation: 'Even integers below 7 are 0, 2, 4, 6 -> sum = 12.',
      },
    ],
    starterCode:
      'int sum_even_below(int n) {\n    int total = 0;\n    // TODO: loop i from 0 while i < n and add even values\n    return total;\n}\n',
    hints: [
      'Use `for (int i = 0; i < n; ++i)`.',
      'Check `if (i % 2 == 0) total += i;`.',
    ],
    expectedSteps: [
      'Initialize `total = 0`.',
      'Loop `i` from `0` while `i < n`.',
      'Add `i` to `total` when `i % 2 == 0`.',
    ],
    visualWalkthrough: [
      '`n = 6`: `i = 0` (+0), `1` (skip), `2` (+2), `3` (skip), `4` (+4), `5` (skip).',
      'At `i = 6`, `6 < 6` is false -> loop exits and returns `6`.',
    ],
    referenceSolution:
      'int sum_even_below(int n) {\n    int total = 0;\n    for (int i = 0; i < n; ++i) {\n        if (i % 2 == 0) {\n            total += i;\n        }\n    }\n    return total;\n}',
    edgeCases: [
      '`n <= 0` skips the loop body and returns `0`.',
      'Using `i <= n` would wrongly include `n` when `n` is even.',
    ],
    completionCriteria: 'Verified loop bounds `i < n` and `n <= 0` behavior.',
  },
  {
    id: 'c-prob-8',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-foundations-m1',
    title: 'Count Positive Array Elements with Explicit Length',
    difficulty: 'Easy',
    concepts: ['Array parameter decay', 'size_t length', 'Bounds check'],
    statement:
      'Write `count_positive(const int values[], size_t length)` that returns how many elements in `values[0..length-1]` are strictly greater than `0`. Return `0` if `values == NULL` or `length == 0`.',
    inputDescription: 'Array `const int values[]` and element count `size_t length`.',
    outputDescription: 'Number of elements `> 0` as `size_t`.',
    constraints: ['Do not use `sizeof(values)` inside the function', 'Guard against `values == NULL`'],
    samples: [
      {
        input: 'values = {-2, 0, 4, 7}, length = 4',
        output: '2',
        explanation: 'Only 4 and 7 are strictly positive.',
      },
      {
        input: 'values = NULL, length = 0',
        output: '0',
        explanation: 'Empty or NULL input returns 0 without dereferencing.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n\nsize_t count_positive(const int values[], size_t length) {\n    // TODO: guard NULL and count elements > 0\n    return 0;\n}\n',
    hints: [
      'Check `if (values == NULL || length == 0) return 0;`.',
      'Loop `for (size_t i = 0; i < length; ++i)` and increment a counter when `values[i] > 0`.',
    ],
    expectedSteps: [
      'Guard against `values == NULL` or `length == 0`.',
      'Iterate `i` from `0` to `length - 1`.',
      'Increment `count` whenever `values[i] > 0`.',
    ],
    visualWalkthrough: [
      '`i = 0`: `-2 > 0` false.',
      '`i = 1`: `0 > 0` false.',
      '`i = 2`: `4 > 0` true -> `count = 1`.',
      '`i = 3`: `7 > 0` true -> `count = 2`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n\nsize_t count_positive(const int values[], size_t length) {\n    if (values == NULL || length == 0) return 0;\n    size_t count = 0;\n    for (size_t i = 0; i < length; ++i) {\n        if (values[i] > 0) {\n            ++count;\n        }\n    }\n    return count;\n}',
    edgeCases: [
      '`0` is not strictly positive (`> 0`).',
      'Single-element array `length = 1` checks only index `0`.',
    ],
    completionCriteria: 'Uses explicit `length` without relying on `sizeof` on the decayed parameter.',
  },

  // ================= cAdditions (c-add-m1, c-add-m2) =================
  {
    id: 'c-prob-9',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-add-m1',
    title: 'Initialize, Clear, and Destroy a ByteBuffer',
    difficulty: 'Easy',
    concepts: ['Representation invariant', 'Ownership', 'Idempotent destroy'],
    statement:
      'Implement `buffer_init(ByteBuffer *b)` and `buffer_destroy(ByteBuffer *b)` so `ByteBuffer` always satisfies `data == NULL` when `capacity == 0 && length == 0`, and `buffer_destroy` can be called safely even on an already-destroyed buffer.',
    inputDescription: 'Pointer `ByteBuffer *b` (may be `NULL`).',
    outputDescription: 'Owned memory is freed and fields are reset to the empty invariant.',
    constraints: ['Handle `b == NULL` safely', 'Reset `data = NULL`, `length = 0`, `capacity = 0` after `free`'],
    samples: [
      {
        input: 'ByteBuffer b; buffer_init(&b); buffer_destroy(&b); buffer_destroy(&b);',
        output: 'b.data == NULL && b.length == 0 && b.capacity == 0',
        explanation: 'First `free(NULL)` is a safe no-op; resetting all fields keeps the second destroy safe too.',
      },
      {
        input: 'buffer_destroy(NULL);',
        output: 'no-op (no crash)',
        explanation: 'NULL guard prevents dereferencing `b`.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n#include <stdlib.h>\n\ntypedef struct {\n    unsigned char *data;\n    size_t length;\n    size_t capacity;\n} ByteBuffer;\n\nvoid buffer_init(ByteBuffer *b) {\n    // TODO\n}\n\nvoid buffer_destroy(ByteBuffer *b) {\n    // TODO\n}\n',
    hints: [
      'In `buffer_init`, guard `if (b == NULL) return;` then zero all three fields.',
      'In `buffer_destroy`, guard `if (b == NULL) return;`, call `free(b->data);`, then call `buffer_init(b);`.',
    ],
    expectedSteps: [
      'Guard against `b == NULL`.',
      'Set `data = NULL`, `length = 0`, `capacity = 0` in `buffer_init`.',
      'Free `b->data` and re-invoke `buffer_init(b)` in `buffer_destroy`.',
    ],
    visualWalkthrough: [
      'Before destroy: `data = 0x5000`, `length = 3`, `capacity = 8`.',
      '`free(0x5000)` releases heap block.',
      '`buffer_init(b)` restores `data = NULL, length = 0, capacity = 0`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n#include <stdlib.h>\n\ntypedef struct {\n    unsigned char *data;\n    size_t length;\n    size_t capacity;\n} ByteBuffer;\n\nvoid buffer_init(ByteBuffer *b) {\n    if (b == NULL) return;\n    b->data = NULL;\n    b->length = 0;\n    b->capacity = 0;\n}\n\nvoid buffer_destroy(ByteBuffer *b) {\n    if (b == NULL) return;\n    free(b->data);\n    buffer_init(b);\n}',
    edgeCases: [
      'Double `buffer_destroy(&b)` must not cause double-free.',
      'Calling `buffer_init` on an uninitialized struct does not free garbage.',
    ],
    completionCriteria: 'Maintains empty-state invariant across init and repeated destroy.',
  },
  {
    id: 'c-prob-10',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-add-m1',
    title: 'Failure-Atomic buffer_reserve with Overflow Guard',
    difficulty: 'Medium',
    concepts: ['realloc', 'Temporary pointer', 'SIZE_MAX overflow guard'],
    statement:
      'Implement `buffer_reserve(ByteBuffer *b, size_t wanted)` so it ensures `b->capacity >= wanted` using geometric doubling (starting at 16), guards `next * 2` against `SIZE_MAX` overflow, and preserves the original `b->data` and `b->capacity` if `realloc` returns `NULL`.',
    inputDescription: 'Pointer `ByteBuffer *b` and minimum required `size_t wanted`.',
    outputDescription: 'Returns `1` on success, `0` on `b == NULL` or allocation failure.',
    constraints: ['Never overwrite `b->data` directly with `realloc`', 'Check `next > SIZE_MAX / 2` before doubling'],
    samples: [
      {
        input: 'b = {NULL, 0, 0}; buffer_reserve(&b, 20)',
        output: 'returns 1; b.capacity == 32, b.length == 0',
        explanation: 'Starts at 16, doubles to 32 (>= 20), commits `data` and `capacity`.',
      },
      {
        input: 'b = {0x5000, 4, 16}; realloc fails (returns NULL)',
        output: 'returns 0; b.data == 0x5000, b.capacity == 16',
        explanation: 'Temporary `tmp` is NULL, so original pointer and metadata stay intact.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n#include <stdint.h>\n#include <stdlib.h>\n\ntypedef struct {\n    unsigned char *data;\n    size_t length;\n    size_t capacity;\n} ByteBuffer;\n\nint buffer_reserve(ByteBuffer *b, size_t wanted) {\n    // TODO: early-exit if capacity >= wanted, double safely, realloc into tmp\n    return 0;\n}\n',
    hints: [
      'If `b == NULL` return `0`; if `wanted <= b->capacity` return `1`.',
      'Use `if (next > SIZE_MAX / 2) { next = wanted; break; }` inside the doubling loop.',
      'Assign `unsigned char *tmp = realloc(b->data, next);` and check `if (tmp == NULL) return 0;`.',
    ],
    expectedSteps: [
      'Return `0` if `b == NULL`; return `1` if `wanted <= b->capacity`.',
      'Compute `next` starting from `b->capacity ? b->capacity : 16` with `SIZE_MAX / 2` guard.',
      'Call `realloc` into `tmp`; only update `b->data` and `b->capacity` if `tmp != NULL`.',
    ],
    visualWalkthrough: [
      '`capacity = 16`, `wanted = 20` -> `next` doubles to `32`.',
      '`tmp = realloc(b->data, 32)`.',
      'If `tmp == NULL`, return `0` with `b->data` untouched; else commit `b->data = tmp; b->capacity = 32;`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n#include <stdint.h>\n#include <stdlib.h>\n\ntypedef struct {\n    unsigned char *data;\n    size_t length;\n    size_t capacity;\n} ByteBuffer;\n\nint buffer_reserve(ByteBuffer *b, size_t wanted) {\n    if (b == NULL) return 0;\n    if (wanted <= b->capacity) return 1;\n    size_t next = b->capacity ? b->capacity : 16;\n    while (next < wanted) {\n        if (next > SIZE_MAX / 2) {\n            next = wanted;\n            break;\n        }\n        next *= 2;\n    }\n    unsigned char *tmp = realloc(b->data, next);\n    if (tmp == NULL) return 0;\n    b->data = tmp;\n    b->capacity = next;\n    return 1;\n}',
    edgeCases: [
      '`wanted == 0` when `capacity == 0` returns `1` immediately.',
      '`wanted` near `SIZE_MAX` clamps `next` to `wanted` instead of wrapping.',
    ],
    completionCriteria: 'Failure-atomic realloc and overflow-safe capacity doubling.',
  },
  {
    id: 'c-prob-11',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-add-m1',
    title: 'Offset-Based Self-Append on ByteBuffer',
    difficulty: 'Medium',
    concepts: ['Offset vs aliased pointer', 'memmove', 'Overflow check'],
    statement:
      'Implement `buffer_append_from_self(ByteBuffer *b, size_t offset, size_t count)` to append `count` bytes starting at `b->data + offset` onto the end of `b`, surviving any relocation inside `buffer_reserve`.',
    inputDescription: 'Buffer `b`, `offset`, and `count`.',
    outputDescription: 'Returns `1` on success, `0` on invalid range, overflow, or allocation failure.',
    constraints: [
      'Validate `offset <= b->length && count <= b->length - offset`',
      'Check `count <= SIZE_MAX - b->length` before adding',
      'Use `memmove` after `buffer_reserve` and update `b->length` last',
    ],
    samples: [
      {
        input: 'b has bytes {0x41, 0x42}; buffer_append_from_self(&b, 0, 2)',
        output: 'returns 1; payload becomes {0x41, 0x42, 0x41, 0x42}',
        explanation: 'Even if `buffer_reserve` moves `b->data`, `b->data + offset` points to the relocated source bytes.',
      },
      {
        input: 'b.length = 2; buffer_append_from_self(&b, 1, 2)',
        output: 'returns 0; b.length remains 2',
        explanation: 'Range `[1, 3)` exceeds `b.length` (2), so it is rejected.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n#include <stdint.h>\n#include <string.h>\n\nint buffer_append_from_self(ByteBuffer *b, size_t offset, size_t count) {\n    // TODO: validate offset/count, check overflow, reserve, memmove, commit length\n    return 0;\n}\n',
    hints: [
      'Check `offset > b->length || count > b->length - offset` to avoid unsigned underflow.',
      'Save `size_t old_length = b->length;` before calling `buffer_reserve(b, old_length + count)`.',
    ],
    expectedSteps: [
      'Reject `b == NULL` and out-of-bounds `(offset, count)`.',
      'Reject `count > SIZE_MAX - b->length`.',
      'Reserve `old_length + count`, copy via `memmove`, then commit `b->length = old_length + count`.',
    ],
    visualWalkthrough: [
      '`b->data = 0x5000`, `length = 2`, `offset = 0`, `count = 2`.',
      '`buffer_reserve` relocates `b->data` to `0x6200` with capacity 4.',
      '`memmove(b->data + 2, b->data + 0, 2)` copies `41 42`, then `b->length = 4`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n#include <stdint.h>\n#include <string.h>\n\nint buffer_append_from_self(ByteBuffer *b, size_t offset, size_t count) {\n    if (b == NULL || offset > b->length || count > b->length - offset) return 0;\n    if (count > SIZE_MAX - b->length) return 0;\n    if (count == 0) return 1;\n    size_t old_length = b->length;\n    if (!buffer_reserve(b, old_length + count)) return 0;\n    memmove(b->data + old_length, b->data + offset, count);\n    b->length = old_length + count;\n    return 1;\n}',
    edgeCases: [
      '`count == 0` with valid `offset <= b->length` returns `1` without reallocating.',
      'Adding `offset + count` directly could overflow `size_t`; subtracting `b->length - offset` avoids it.',
    ],
    completionCriteria: 'Self-append survives realloc and rejects out-of-bounds offsets.',
  },
  {
    id: 'c-prob-12',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-add-m2',
    title: 'Decode 16-Bit Little-Endian Integer Safely',
    difficulty: 'Easy',
    concepts: ['Portable byte decoding', 'Underflow-safe bounds check', 'Bitwise shift'],
    statement:
      'Implement `read_u16_le(const unsigned char *bytes, size_t size, size_t offset, uint16_t *out)` to decode a 2-byte little-endian unsigned integer without casting `bytes + offset` to `uint16_t *`.',
    inputDescription: 'Byte buffer `bytes` of length `size`, byte `offset`, and output pointer `out`.',
    outputDescription: 'Returns `1` and writes `*out` on success; returns `0` leaving `*out` unchanged on failure.',
    constraints: ['Check `offset <= size` before `size - offset < 2`', 'Do not cast `bytes + offset` to `uint16_t *`'],
    samples: [
      {
        input: 'bytes = {0x00, 0x34, 0x12, 0xFF}, size = 4, offset = 1',
        output: 'returns 1; *out == 0x1234',
        explanation: 'Low byte is `0x34`, high byte is `0x12` shifted left by 8.',
      },
      {
        input: 'bytes = {0x00, 0x34, 0x12, 0xFF}, size = 4, offset = 3',
        output: 'returns 0; *out unchanged',
        explanation: 'Only 1 byte remains (`4 - 3 < 2`), so decoding fails safely.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n#include <stdint.h>\n\nint read_u16_le(const unsigned char *bytes, size_t size, size_t offset, uint16_t *out) {\n    // TODO: validate pointers and bounds, then assemble little-endian uint16_t\n    return 0;\n}\n',
    hints: [
      'Check `if (bytes == NULL || out == NULL || offset > size) return 0;`.',
      'Then check `if (size - offset < 2) return 0;`.',
    ],
    expectedSteps: [
      'Guard `NULL` pointers and `offset > size`.',
      'Verify `size - offset >= 2`.',
      'Combine `bytes[offset] | ((uint16_t)bytes[offset + 1] << 8)` and store into `*out`.',
    ],
    visualWalkthrough: [
      '`bytes[1] = 0x34` (low), `bytes[2] = 0x12` (high).',
      '`0x34 | (0x12 << 8) = 0x1234`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n#include <stdint.h>\n\nint read_u16_le(const unsigned char *bytes, size_t size, size_t offset, uint16_t *out) {\n    if (bytes == NULL || out == NULL || offset > size) return 0;\n    if (size - offset < 2) return 0;\n    uint16_t value = (uint16_t)bytes[offset] |\n                     (uint16_t)((uint16_t)bytes[offset + 1] << 8);\n    *out = value;\n    return 1;\n}',
    edgeCases: [
      '`offset > size` must be checked before `size - offset` to prevent unsigned wrap.',
      'Works identically on both little-endian and big-endian CPUs.',
    ],
    completionCriteria: 'Decodes little-endian `uint16_t` portably with underflow-safe bounds checking.',
  },
  {
    id: 'c-prob-13',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-add-m2',
    title: 'Transactional Length-Prefixed Record Parser',
    difficulty: 'Medium',
    concepts: ['Borrowed ByteView', 'Transactional output', 'Header validation'],
    statement:
      'Implement `parse_record(const unsigned char *in, size_t size, ByteView *payload)` for format `[version=1 (1B)][length LE (2B)][payload]`. Require exact consumption (`declared_len == size - 3`) and write `*payload` only on full validation.',
    inputDescription: 'Input buffer `in` of `size` bytes and output `ByteView *payload`.',
    outputDescription: 'Returns `1` with `*payload` borrowing `in + 3`, or `0` leaving `*payload` untouched.',
    constraints: ['Reject `size < 3` and `in[0] != 1`', 'Reject truncated or trailing-byte inputs (`(size_t)n != size - 3`)'],
    samples: [
      {
        input: 'in = {1, 2, 0, 0xAA, 0xBB}, size = 5',
        output: 'returns 1; payload->data == in + 3, payload->length == 2',
        explanation: 'Version is 1, declared length is 2, and `size - 3 == 2`.',
      },
      {
        input: 'in = {1, 4, 0, 0xAA, 0xBB}, size = 5',
        output: 'returns 0; *payload unchanged',
        explanation: 'Declared length 4 does not match remaining 2 bytes.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n#include <stdint.h>\n\ntypedef struct {\n    const unsigned char *data;\n    size_t length;\n} ByteView;\n\nint parse_record(const unsigned char *in, size_t size, ByteView *payload) {\n    // TODO: validate header, exact length, and commit ByteView only on success\n    return 0;\n}\n',
    hints: [
      'Check `in == NULL || payload == NULL || size < 3` and `in[0] != 1`.',
      'Decode `n` from `in[1]` and `in[2]`, check `(size_t)n != size - 3`, then assign `*payload = result;`.',
    ],
    expectedSteps: [
      'Validate `in`, `payload`, `size >= 3`, and `in[0] == 1`.',
      'Decode 16-bit little-endian `n` from `in[1..2]`.',
      'Ensure `(size_t)n == size - 3`, then publish `ByteView { in + 3, (size_t)n }`.',
    ],
    visualWalkthrough: [
      'Header `[01 02 00]` -> `version = 1`, `n = 2`.',
      '`remaining = 5 - 3 = 2 == n` -> valid.',
      '`*payload = { in + 3, 2 }` borrows `{0xAA, 0xBB}`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n#include <stdint.h>\n\ntypedef struct {\n    const unsigned char *data;\n    size_t length;\n} ByteView;\n\nint parse_record(const unsigned char *in, size_t size, ByteView *payload) {\n    if (in == NULL || payload == NULL || size < 3) return 0;\n    if (in[0] != 1) return 0;\n    uint16_t n = (uint16_t)in[1] | (uint16_t)((uint16_t)in[2] << 8);\n    size_t remaining = size - 3;\n    if ((size_t)n != remaining) return 0;\n    ByteView result = { in + 3, (size_t)n };\n    *payload = result;\n    return 1;\n}',
    edgeCases: [
      'Empty payload `{1, 0, 0}` (size 3) is valid with `length == 0`.',
      'Unsupported version `{2, 0, 0}` returns `0`.',
    ],
    completionCriteria: 'Parses valid records transactionally and rejects truncated or version-mismatched input.',
  },
  {
    id: 'c-prob-14',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-3',
    moduleId: 'c-add-m2',
    title: 'Capstone · Serialize Length-Prefixed Binary Record',
    difficulty: 'Medium',
    concepts: ['Binary serialization', 'UINT16_MAX guard', 'Transactional length commit'],
    statement:
      'Implement `serialize_record(ByteBuffer *out, const unsigned char *payload, size_t n)` to encode `[version=1][n LE (2B)][payload]` into `out`, rejecting `n > UINT16_MAX` before reserving and updating `out->length` only after writing.',
    inputDescription: 'Owned `ByteBuffer *out`, optional `payload` pointer, and payload byte count `n`.',
    outputDescription: 'Returns `1` with `out->length == 3 + n`, or `0` leaving `out` unchanged.',
    constraints: ['Reject `n > UINT16_MAX` and `(n != 0 && payload == NULL)`', 'Reserve `3 + n` before writing bytes', 'Update `out->length` last'],
    samples: [
      {
        input: 'payload = {0xAA, 0xBB}, n = 2',
        output: 'returns 1; out->data[0..4] == {1, 2, 0, 0xAA, 0xBB}, out->length == 5',
        explanation: 'Header `01 02 00` followed by `AA BB`.',
      },
      {
        input: 'payload = NULL, n = 0',
        output: 'returns 1; out->data[0..2] == {1, 0, 0}, out->length == 3',
        explanation: 'Zero-length payload is valid even with `payload == NULL` because 0 bytes are read.',
      },
    ],
    starterCode:
      '#include <stddef.h>\n#include <stdint.h>\n#include <string.h>\n\nint serialize_record(ByteBuffer *out, const unsigned char *payload, size_t n) {\n    // TODO: validate inputs & UINT16_MAX, reserve 3 + n, write header + payload, commit length\n    return 0;\n}\n',
    hints: [
      'Check `out == NULL || n > UINT16_MAX || (n != 0 && payload == NULL)` first.',
      'Write `out->data[0] = 1;`, `out->data[1] = (unsigned char)(n & 0xffu);`, `out->data[2] = (unsigned char)((n >> 8) & 0xffu);`.',
    ],
    expectedSteps: [
      'Validate `out`, `n <= UINT16_MAX`, and non-NULL `payload` when `n != 0`.',
      'Guard `n > SIZE_MAX - 3` and call `buffer_reserve(out, 3 + n)`.',
      'Write 3-byte header and `n` payload bytes, then commit `out->length = 3 + n`.',
    ],
    visualWalkthrough: [
      '`n = 2` passes `n <= UINT16_MAX`.',
      '`buffer_reserve(out, 5)` succeeds.',
      'Bytes `[01, 02, 00, AA, BB]` are written, then `out->length = 5`.',
    ],
    referenceSolution:
      '#include <stddef.h>\n#include <stdint.h>\n#include <string.h>\n\nint serialize_record(ByteBuffer *out, const unsigned char *payload, size_t n) {\n    if (out == NULL || n > UINT16_MAX || (n != 0 && payload == NULL)) return 0;\n    if (n > SIZE_MAX - 3) return 0;\n    size_t total = 3 + n;\n    if (!buffer_reserve(out, total)) return 0;\n    out->data[0] = 1;\n    out->data[1] = (unsigned char)(n & 0xffu);\n    out->data[2] = (unsigned char)((n >> 8) & 0xffu);\n    if (n != 0) memmove(out->data + 3, payload, n);\n    out->length = total;\n    return 1;\n}',
    edgeCases: [
      '`n = 65536` (`UINT16_MAX + 1`) is rejected before calling `buffer_reserve`.',
      'Failed `buffer_reserve` leaves `out->length` and existing data unchanged.',
    ],
    completionCriteria: 'Round-trips cleanly with `parse_record` across empty, 2-byte, and limit cases.',
  },
  ...C_EXTRA_PROBLEMS,
  ...C_V2_PROBLEMS,
  ...C_ADVANCED_PROBLEMS,
];
