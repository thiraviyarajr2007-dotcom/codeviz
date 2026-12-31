import type { StudyGuide } from './types';

export const C_POINTERS_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'c-pointers',
  title: 'C & Pointers Complete Study Guide',
  summary:
    'Complete C memory-safety cheat sheet: const pointers, sizeof/array decay, stack vs. heap ownership, safe realloc, memmove vs. memcpy, UB red flags, and 3 interactive /visualize/c-pointers lab checkpoints.',
  sections: [
    {
      heading: 'Pointer & Memory-Safety Cheat Sheet',
      bullets: [
        '`const int *p`: pointer to read-only `int` (`p` can move, `*p` cannot be modified through `p`). `int *const p`: constant pointer to mutable `int` (`*p` can change, `p` cannot move).',
        '`sizeof(arr)` returns total bytes only in the array’s own scope; once passed to a function, **array-to-pointer decay** turns it into a pointer (`sizeof` = pointer size). Always pass `size_t len` separately.',
        'Ownership checklist: every `malloc`/`calloc`/`realloc` has one clear owner responsible for calling `free`, checking `NULL` first, and resetting the pointer to `NULL`.',
        '`memcpy` is UB on overlapping memory regions—always use `memmove` when source and destination can overlap.',
        '`size_t` underflow trap: write `i < len` (never `i <= len - 1`, which wraps to `SIZE_MAX` when `len == 0`).',
      ],
      codeSnippet: `if (arr == NULL || len < 2) return;
memmove(arr + 1, arr, (len - 1) * sizeof(int));  // overlap-safe`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-foundations-03', 'c-4', 'c-5', 'c-6'],
    },
    {
      heading: 'Undefined Behavior (UB) Red-Flags Table',
      bullets: [
        'Dangling stack pointer: `return &local;` -> UB (stack frame destroyed). **Safe fix:** write into caller-owned `*out` buffer or heap-allocate.',
        'Use-after-free: `free(p); *p = 1;` -> UB. **Safe fix:** set `p = NULL;` immediately and never dereference after `free`.',
        'Double free: `free(p); free(p);` -> UB. **Safe fix:** use `safe_free((void **)&p)` clearing `*p = NULL`.',
        'Signed overflow: `if (a + b < a)` -> UB. **Safe fix:** pre-check `if (b > 0 && a > INT_MAX - b)`.',
        'Missing NUL terminator: `char s[3] = "abc";` -> UB in `printf("%s", s)`. **Safe fix:** reserve `dst_cap - 1` bytes and always write `dst[i] = \'\\0\'`.',
        '`realloc` leak on failure: `p = realloc(p, n);` -> leaks old block if `NULL`. **Safe fix:** assign to `tmp` first.',
      ],
      codeSnippet: `int *tmp = realloc(v->data, next * sizeof(int));
if (tmp == NULL) return -1;  // old v->data remains valid
v->data = tmp;`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-1', 'c-2', 'c-8', 'c-add-02'],
    },
    {
      heading: 'Safe Allocation, calloc & Single-Exit cleanup:',
      steps: [
        'Check `rows == 0 || cols == 0 || rows > SIZE_MAX / cols` before allocating a matrix with `calloc(rows * cols, sizeof(int))`.',
        'When allocating multiple heap buffers in one function, centralize error release behind a single `cleanup:` label so partial allocations are freed exactly once.',
        'Use `const uint8_t *` borrowed views (`ByteView`) for read-only parsing and keep the owning `ByteBuffer` alive for the view’s entire lifetime.',
      ],
      codeSnippet: `int *a = malloc(n * sizeof(int));
if (a == NULL) return -1;
int *b = malloc(n * sizeof(int));
if (b == NULL) goto cleanup;
/* success */
cleanup:
    free(a);
    return -1;`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-8', 'c-add-01', 'c-add-03'],
    },
    {
      heading: 'Portable Endianness, Strict Aliasing & TLV Bounds',
      bullets: [
        'Decode multi-byte integers byte-by-byte with explicit casts to `uint32_t` and shifts (`<< 24`, `<< 16`, `<< 8`) instead of casting `uint8_t *` to `uint32_t *`.',
        'For raw bit inspection (`float` -> `uint32_t`), use `memcpy(&bits, &x, sizeof(bits))` to comply with strict aliasing.',
        'Validate TLV headers with subtraction (`if (len < 2 || buf[1] > len - 2) return -1;`) to avoid unsigned addition overflow.',
      ],
      codeSnippet: `uint32_t bits = 0;
memcpy(&bits, &x, sizeof(bits));  // strict-aliasing safe`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-add-04', 'c-add-05', 'c-add-06'],
    },
    {
      heading: '3 Hands-On Memory Lab Checkpoints',
      bullets: [
        '1. **Stack vs. Heap & Aliasing** (`/visualize/c-pointers?scenario=stack-heap` & `?scenario=aliasing`): Trace `p -> x` on the stack vs. `arr -> heap` allocation blocks.',
        '2. **NULL Guard & Dangling Pointer** (`/visualize/c-pointers?scenario=null-guard` & `?scenario=dangling`): Confirm why freed heap pointers must never be dereferenced.',
        '3. **Array Pointer Arithmetic** (`/visualize/c-pointers?scenario=array-arith`): Step through `arr + i` scaled by `sizeof(int)`.',
      ],
      relatedLessonIds: ['c-4', 'c-1', 'c-5', 'c-6', 'c-8'],
    },
  ],
};
