import type { StudyGuide } from './types';

export const C_POINTERS_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'c-pointers',
  title: 'C & Pointers Complete Study Guide',
  summary:
    'Essential C memory model cheat-sheet covering pointers, stack vs. heap, array decay, safe realloc, ByteBuffer/ByteView ownership, and endianness.',
  sections: [
    {
      heading: 'Pointers, Addresses & Dereferencing Cheat-Sheet',
      bullets: [
        'A **Pointer** stores a memory address (`int *p = &x;`), not the value itself.',
        '`&x` takes the address of `x`; **Dereferencing** (`*p`) reads or writes the value living at that address.',
        'Always initialize pointers—use `NULL` if no valid target exists yet, and check `if (ptr != NULL)` before dereferencing.',
        'Because of **Array Decay**, passing an array `int a[]` to a function passes a pointer to `a[0]` and loses the length; always pass `size_t len` alongside it.',
      ],
      codeSnippet: `int x = 42;
int *p = &x;
if (p != NULL) {
    *p = 99;  // updates x to 99
}`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-foundations-01', 'c-foundations-02', 'c-foundations-03', 'c-4'],
    },
    {
      heading: 'Stack Memory vs. Heap Memory',
      bullets: [
        '**Stack Memory** holds local variables and is reclaimed automatically when a function returns—never return the address of a local stack variable.',
        '**Heap Memory** is allocated manually (`malloc`, `calloc`, `realloc`) and survives across function calls until you call `free(ptr)`.',
        'Every `malloc` can return `NULL` under memory pressure; check for `NULL` before touching the block.',
        'After `free(ptr)`, set that pointer variable to `NULL` (and reset its metadata). Any other pointer that referred to the same allocation is still a **Dangling Pointer** and must not be used.',
      ],
      codeSnippet: `int *buf = malloc(n * sizeof(int));
if (buf == NULL) {
    return -1;
}
/* use buf ... */
free(buf);
buf = NULL;`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-4', 'c-1', 'c-add-01'],
    },
    {
      heading: 'Safe `realloc` & `size_t` Overflow Guards',
      steps: [
        'Use `size_t` for all byte counts, sizes, and indices.',
        'Before adding `length + extra`, check `if (extra > SIZE_MAX - length)` so unsigned wrap-around cannot produce a tiny allocation.',
        'Grow capacity geometrically (for example, `2x`) to keep repeated appends fast in amortized time.',
        'Store `realloc`’s result in a temporary pointer `tmp` first; if `tmp == NULL`, the old pointer is still valid and not leaked.',
      ],
      codeSnippet: `if (extra > SIZE_MAX - buf->length) return false;
size_t needed = buf->length + extra;
if (needed > buf->capacity) {
    size_t next_cap = buf->capacity ? buf->capacity : 16;
    while (next_cap < needed) {
        if (next_cap > SIZE_MAX / 2) return false;
        next_cap *= 2;
    }
    uint8_t *tmp = realloc(buf->data, next_cap);
    if (tmp == NULL) return false;  // old buf->data is still intact
    buf->data = tmp;
    buf->capacity = next_cap;
}`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-add-02', 'c-add-03'],
    },
    {
      heading: 'Owned `ByteBuffer` vs. Borrowed `ByteView`',
      bullets: [
        'A **ByteBuffer** owns its heap block (`uint8_t *data`, `size_t length`, `size_t capacity`) and is responsible for freeing it.',
        'A **Borrowed View (`ByteView`)** is a non-owning `(const uint8_t *data, size_t length)` slice pointing into an existing buffer.',
        'Keep the owner alive for the entire lifetime of any `ByteView`—resizing or freeing the `ByteBuffer` invalidates views into it.',
        'Update `length` only *after* overflow checks and capacity growth succeed so failed writes never expose out-of-bounds data.',
      ],
      relatedLessonIds: ['c-add-01', 'c-add-02', 'c-add-05'],
    },
    {
      heading: 'Endianness & Portable Binary Decoding',
      bullets: [
        'Casting raw `uint8_t *` bytes directly to `uint32_t *` risks unaligned access, strict-aliasing violations, and wrong values on big-endian CPUs.',
        'In **Little-Endian** format, byte `0` holds the least significant 8 bits (`bits 0..7`).',
        'Decode multi-byte integers explicitly byte-by-byte with shifts and bitwise OR (`|`) after checking that enough bytes remain.',
      ],
      codeSnippet: `uint32_t read_u32_le(const uint8_t *p) {
    return ((uint32_t)p[0])
         | ((uint32_t)p[1] << 8)
         | ((uint32_t)p[2] << 16)
         | ((uint32_t)p[3] << 24);
}`,
      codeLanguage: 'c',
      relatedLessonIds: ['c-add-04', 'c-add-05', 'c-add-06'],
    },
    {
      heading: 'Common C Memory & Pointer Pitfalls',
      bullets: [
        'Off-by-one indexing: for a 3-element array, valid indices are `0..2`, never `3`.',
        'Use-after-free: never read or write through a pointer after `free()`, and reset `ByteBuffer` metadata on release.',
        'Lost pointer on failed `realloc`: never write `ptr = realloc(ptr, new_size);` directly.',
        'Forgetting `\\0` room: C strings need `length + 1` bytes for the null terminator.',
      ],
      relatedLessonIds: ['c-4', 'c-5', 'c-6', 'c-add-01', 'c-add-02', 'c-add-03'],
    },
  ],
};
