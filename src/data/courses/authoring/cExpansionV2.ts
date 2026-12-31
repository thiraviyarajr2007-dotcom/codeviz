import type { CodingProblem } from '../../curriculumTypes';

/**
 * C Programming Expansion V2 (code-split inside `catalog` chunk).
 * Aligned to docs/MASTER_CURRICULUM_PHASE1_BLUEPRINT.md Track 1 (C Programming):
 * Bitwise masks, struct padding awareness, function-pointer callbacks, and ring buffers.
 */
export const C_V2_PROBLEMS: CodingProblem[] = [
  {
    id: 'c-v2-p01',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-m1',
    title: 'V2 Drill: Permission Bitmask Toggle',
    difficulty: 'Easy',
    concepts: ['Bitwise operators', 'uint32_t', 'Masks'],
    statement:
      'Write `uint32_t toggle_flag(uint32_t flags, uint32_t mask)` that flips the bits in `mask` using XOR and returns the updated flags.',
    inputDescription: 'Unsigned 32-bit `flags` and `mask`.',
    outputDescription: 'Updated 32-bit `flags`.',
    constraints: ['Include `<stdint.h>`', 'Use unsigned bitwise XOR (`^`)'],
    samples: [
      { input: 'toggle_flag(0b0101u, 0b0001u)', output: '4 (0b0100)', explanation: 'Bit 0 flips from 1 to 0.' },
      { input: 'toggle_flag(0b0100u, 0b0010u)', output: '6 (0b0110)', explanation: 'Bit 1 flips from 0 to 1.' },
    ],
    starterCode: '#include <stdint.h>\n\nuint32_t toggle_flag(uint32_t flags, uint32_t mask) {\n    return flags;\n}\n',
    hints: ['XOR (`^`) toggles any bit where `mask` is `1`.', 'Bits where `mask` is `0` stay unchanged.'],
    expectedSteps: ['Apply `flags ^ mask`', 'Return updated unsigned value'],
    visualWalkthrough: ['`0101 ^ 0001 = 0100`', '`0100 ^ 0010 = 0110`'],
    referenceSolution: '#include <stdint.h>\n\nuint32_t toggle_flag(uint32_t flags, uint32_t mask) {\n    return flags ^ mask;\n}',
    edgeCases: ['Toggling twice with the same `mask` restores the original `flags`.'],
    completionCriteria: 'Uses unsigned XOR cleanly with zero UB.',
  },
  {
    id: 'c-v2-p02',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-m1',
    title: 'V2 Drill: Safe Bounded String Length',
    difficulty: 'Easy',
    concepts: ['C-Strings', 'size_t', 'NULL guard', 'Bounds safety'],
    statement:
      'Write `size_t safe_strnlen(const char *s, size_t max_len)` that returns the length of `s` up to `max_len` without reading past `max_len` bytes, returning `0` if `s == NULL`.',
    inputDescription: 'Nullable `const char *s` and maximum byte bound `max_len`.',
    outputDescription: 'Length in `[0, max_len]`.',
    constraints: ['Include `<stddef.h>`', 'Never read past `max_len` bytes'],
    samples: [
      { input: 'safe_strnlen("codeviz", 4)', output: '4', explanation: 'Stops at max_len.' },
      { input: 'safe_strnlen(NULL, 10)', output: '0', explanation: 'NULL guard prevents dereference.' },
    ],
    starterCode: '#include <stddef.h>\n\nsize_t safe_strnlen(const char *s, size_t max_len) {\n    return 0;\n}\n',
    hints: ['Check `if (s == NULL) return 0;` first.', 'Loop `while (i < max_len && s[i] != \'\\0\') i++;`.'],
    expectedSteps: ['Guard NULL', 'Scan until NUL or max_len', 'Return count'],
    visualWalkthrough: ['`i=0..3` reads `c,o,d,e` and stops at `max_len=4`.'],
    referenceSolution: '#include <stddef.h>\n\nsize_t safe_strnlen(const char *s, size_t max_len) {\n    if (s == NULL) return 0;\n    size_t i = 0;\n    while (i < max_len && s[i] != \'\\0\') {\n        i++;\n    }\n    return i;\n}',
    edgeCases: ['Empty string `""` returns `0`.', '`max_len == 0` returns `0` without dereferencing `s`.'],
    completionCriteria: 'Bounded scan with NULL guard and zero signed/unsigned issues.',
  },
  {
    id: 'c-v2-p03',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-m1',
    title: 'V2 Challenge: Generic qsort Integer Comparator',
    difficulty: 'Medium',
    concepts: ['Function pointers', 'const void *', 'Overflow-safe compare'],
    statement:
      'Write `int cmp_int_asc(const void *a, const void *b)` suitable for `qsort` that avoids signed integer subtraction overflow.',
    inputDescription: 'Two `const void *` pointers to `int`.',
    outputDescription: '`-1`, `0`, or `1` ordering result.',
    constraints: ['Do NOT return `*pa - *pb` (overflow UB)'],
    samples: [
      { input: 'a=-2147483648, b=10', output: '-1', explanation: 'Avoids signed overflow.' },
      { input: 'a=42, b=42', output: '0', explanation: 'Equal values return 0.' },
    ],
    starterCode: 'int cmp_int_asc(const void *a, const void *b) {\n    return 0;\n}\n',
    hints: ['Cast to `const int *`.', 'Use `(x > y) - (x < y)`.'],
    expectedSteps: ['Cast pointers to `const int *`', 'Compare without subtraction', 'Return -1/0/1'],
    visualWalkthrough: ['`(-2147483648 > 10) - (-2147483648 < 10) = 0 - 1 = -1`'],
    referenceSolution: 'int cmp_int_asc(const void *a, const void *b) {\n    int x = *(const int *)a;\n    int y = *(const int *)b;\n    return (x > y) - (x < y);\n}',
    edgeCases: ['Handles `INT_MIN` and `INT_MAX` safely with zero UB.'],
    completionCriteria: 'Overflow-safe comparator ready for standard `qsort`.',
  },
  {
    id: 'c-v2-p04',
    courseSlug: 'c-pointers',
    sectionId: 'c-sec-1',
    moduleId: 'c-m1',
    title: 'V2 Challenge: Ring Buffer Next Index',
    difficulty: 'Medium',
    concepts: ['Circular queue', 'size_t', 'Modulo wrap'],
    statement:
      'Write `size_t ring_next(size_t index, size_t capacity)` returning `(index + 1) % capacity`, or `0` if `capacity == 0`.',
    inputDescription: 'Current `index` and buffer `capacity`.',
    outputDescription: 'Wrapped next slot index.',
    constraints: ['Include `<stddef.h>`', 'Guard `capacity == 0` to prevent division by zero'],
    samples: [
      { input: 'ring_next(3, 4)', output: '0', explanation: 'Wraps around to start of ring.' },
      { input: 'ring_next(1, 4)', output: '2', explanation: 'Advances normally inside buffer.' },
    ],
    starterCode: '#include <stddef.h>\n\nsize_t ring_next(size_t index, size_t capacity) {\n    return 0;\n}\n',
    hints: ['Check `if (capacity == 0) return 0;`.', 'Use `(index + 1) % capacity`.'],
    expectedSteps: ['Guard zero capacity', 'Compute modulo wrap', 'Return next index'],
    visualWalkthrough: ['`index=3, capacity=4` -> `(3 + 1) % 4 = 0`.'],
    referenceSolution: '#include <stddef.h>\n\nsize_t ring_next(size_t index, size_t capacity) {\n    if (capacity == 0) return 0;\n    return (index + 1) % capacity;\n}',
    edgeCases: ['`capacity == 0` safely returns `0`.'],
    completionCriteria: 'Safe modulo wrap-around with zero-capacity guard.',
  },
];
