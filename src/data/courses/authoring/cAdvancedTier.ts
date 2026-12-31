import type { CodingProblem, CourseModule, QuizQuestion } from '../../curriculumTypes';

/**
 * Track 1: C Programming Advanced Certification Tier (Sections 6-10, 32 lessons).
 * Generated from docs/specs/codeviz_track1_c_advanced_sec6_to_10.json.
 * Code-split inside the lazy catalog chunk (0 bytes added to entry JS).
 */
export const C_ADVANCED_MODULES: CourseModule[] = [
  {
    "id": "c-adv-m6",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "problemIds": [
      "c-adv-p01",
      "c-adv-p02",
      "c-adv-p03",
      "c-adv-p04",
      "c-adv-p05",
      "c-adv-p06",
      "c-adv-p07"
    ],
    "title": "Section 6: Pointers & Indirection Mastery",
    "objective": "Advanced Certification Tier (Level 3 — Intermediate) — 7 guided systems lessons.",
    "lessons": [
      {
        "id": "c-adv-6-1",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.1: Introduction to Pointers, Memory Addresses (`&`) & Dereferencing (`*`)",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Trace how a pointer stores a variable's RAM address (`&`) and reads or mutates that variable via dereferencing (`*`).",
        "conceptOneSentence": "A variable is a house holding a value; a pointer is a slip of paper with that house's street address written on it. Dereferencing (`*p`) means walking to that address and opening the front door.",
        "whyItMatters": "Mutating caller variables, sharing large structs without copying, dynamic heap memory, and building linked data structures.",
        "explanation": "Every variable lives at a numeric byte address in RAM obtained via the address-of operator `&x`. A pointer variable `int *p = &x;` stores that address. Applying the dereference operator `*p` accesses the `int` stored at address `p`, so `*p = 99;` updates `x` directly. Print raw addresses with `%p` cast to `(void *)`.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint main(void) {\n    int x = 10;\n    int *p = &x;\n    *p = 42;\n    printf(\"x=%d *p=%d addr=%p\\n\", x, *p, (void *)p);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 5: `&x` yields `x`'s address and stores it in pointer `p`.",
          "Line 6: `*p = 42` modifies `x` indirectly through `p`.",
          "Line 7: `%p` with `(void *)p` prints the pointer address portably."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.1)",
          "caption": "stack-pointers",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int x = 10;",
              "middle": "Step 1",
              "right": "Stack [x @ 0x7ff0] = 10"
            },
            {
              "left": "int *p = &x;",
              "middle": "Step 2",
              "right": "Stack [p @ 0x7ff8] = 0x7ff0 (arrow -> x)"
            },
            {
              "left": "*p = 42;",
              "middle": "Step 3",
              "right": "Follows p -> writes 42 into [x @ 0x7ff0]; x is now 42"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int x = 5, *p = &x;\np = 20; // Compile error/warning: assigns integer 20 as a raw memory address!",
          "fixedCode": "int x = 5, *p = &x;\n*p = 20; // Updates x to 20",
          "explanation": "Without `*`, assigning to `p` tries to overwrite the stored address instead of the target integer."
        },
        "quickCheck": {
          "prompt": "In the example code above, what is the value of `x` after `*p = 42;`?",
          "options": [
            "10",
            "42",
            "The address of p",
            "Undefined"
          ],
          "correctIndex": 1,
          "explanation": "`p` points to `x`, so writing through `*p` updates `x` directly to `42`."
        },
        "problemIds": [
          "c-adv-p01"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-1",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-6-2",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.2: Pointer Declaration, Initialization & `NULL` Safety",
        "durationMinutes": 15,
        "duration": "15 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Initialize every pointer cleanly to a valid address or `NULL` and guard against wild and null dereferences.",
        "conceptOneSentence": "An uninitialized (wild) pointer is a blindfolded dart throw into RAM; initializing it to `NULL` is putting a clear 'Empty' label on the envelope so you know not to open it.",
        "whyItMatters": "Safe linked-list traversal, optional output parameters, and guarding failed `malloc()` allocations.",
        "explanation": "Always initialize pointers on declaration (`int *p = NULL;`). Watch the classic multi-declaration trap: `int *a, b;` declares `a` as `int *` and `b` as plain `int`—the `*` binds to the variable name, not the base type! Always check `if (p != NULL)` before dereferencing `*p`.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nvoid print_if_present(const int *p) {\n    if (p == NULL) {\n        printf(\"No value\\n\");\n        return;\n    }\n    printf(\"Value = %d\\n\", *p);\n}\n\nint main(void) {\n    int x = 77;\n    int *p = NULL;\n    print_if_present(p);\n    p = &x;\n    print_if_present(p);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 4: Explicit `p == NULL` check prevents a segmentation fault.",
          "Line 13: Initializes `p` to `NULL` until a valid target is assigned."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.2)",
          "caption": "stack-pointers",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int *p = NULL;",
              "middle": "Step 1",
              "right": "Stack [p] = 0x0 (NULL sentinel)"
            },
            {
              "left": "if (p != NULL) *p = 5;",
              "middle": "Step 2",
              "right": "Guard prevents crash (skips dereference)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int* a, b = NULL; // Warning/Error: b is an int, NOT an int*!",
          "fixedCode": "int *a = NULL;\nint *b = NULL;",
          "explanation": "In C grammar, `*` attaches to each declarator individually; putting one declaration per line eliminates the trap."
        },
        "quickCheck": {
          "prompt": "In `int* x, y;`, what is the type of `y`?",
          "options": [
            "`int *`",
            "`int`",
            "`void *`",
            "`int **`"
          ],
          "correctIndex": 1,
          "explanation": "Only `x` has the `*` declarator; `y` is a plain `int`."
        },
        "problemIds": [
          "c-adv-p02"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-2",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-6-3",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.3: Pointer Arithmetic & Type-Size Scaling",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Calculate scaled pointer offsets (`p + k`, `p2 - p1`) and traverse memory safely within `[arr, arr + n]`.",
        "conceptOneSentence": "Adding `1` to a pointer doesn't move 1 byte—it moves 1 *apartment* forward: for `char *` that's 1 byte, for `int *` it's 4 bytes, and for `double *` it's 8 bytes.",
        "whyItMatters": "Fast string scanners, custom allocators, and C++ STL-style `[begin, end)` iterator ranges.",
        "explanation": "If `T *p` points into an array, `p + k` advances by `k * sizeof(T)` bytes. Subtracting two pointers into the same array (`p2 - p1`) returns the element distance as `ptrdiff_t` (printed with `%td`). Forming a pointer one-past-the-end (`arr + n`) is legal for loop bounds, but dereferencing `*(arr + n)` is Undefined Behavior.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stddef.h>\n\nint main(void) {\n    int a[4] = {10, 20, 30, 40};\n    int *end = a + 4; // One-past-the-end sentinel\n    int sum = 0;\n    for (int *p = a; p < end; p++) sum += *p;\n    printf(\"Sum=%d Elements=%td\\n\", sum, end - a);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: `a + 4` points right after `a[3]`; valid for comparison, never dereferenced.",
          "Line 8: `p++` steps by `sizeof(int)` bytes each iteration."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.3)",
          "caption": "array-pointers",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int a[3] = {10,20,30}; int *p = a;",
              "middle": "Step 1",
              "right": "p = 0x1000 (*p = 10)"
            },
            {
              "left": "p = p + 2;",
              "middle": "Step 2",
              "right": "p = 0x1000 + 2*4 = 0x1008 (*p = 30)"
            },
            {
              "left": "ptrdiff_t d = p - a;",
              "middle": "Step 3",
              "right": "d = (0x1008 - 0x1000) / 4 = 2 elements"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int *p = a;\np = p + sizeof(int); // Jumps 4 ints (16 bytes), NOT 1 int!",
          "fixedCode": "int *p = a;\np = p + 1; // Compiler automatically scales by sizeof(int)",
          "explanation": "C scales pointer arithmetic automatically by `sizeof(*p)`."
        },
        "quickCheck": {
          "prompt": "If `double *p` holds address `0x4000` and `sizeof(double) == 8`, what address does `p + 3` hold?",
          "options": [
            "0x4003",
            "0x4018",
            "0x400C",
            "0x4024"
          ],
          "correctIndex": 1,
          "explanation": "`3 * 8 = 24 = 0x18`, so `0x4000 + 0x18 = 0x4018`."
        },
        "problemIds": [
          "c-adv-p03"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-3",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-6-4",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.4: Pointers & Arrays (Array Decay & Pointer-to-Array Syntax)",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Explain array-to-pointer decay, its 2 exceptions (`sizeof`, `&`), and how `int (*p)[C]` traverses 2D arrays.",
        "conceptOneSentence": "An array name is like a full freight train; the moment you pass it to a function, it decays into just the address of the front locomotive (`&arr[0]`), losing the car count unless you pass `n` separately.",
        "whyItMatters": "Avoiding the classic `sizeof(arr)` bug inside helper functions and writing clean 2D matrix functions.",
        "explanation": "In almost every expression, an array `int a[5]` decays into `int *` pointing to `a[0]`. The two key exceptions are `sizeof(a)` (full byte size of the array, `20`) and `&a` (pointer to the entire 5-element array, type `int (*)[5]`). Inside a function parameter `void f(int a[])`, the compiler silently rewrites `a` as `int *a`, so `sizeof(a)` is 8 bytes (pointer size)!",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint row_sum(const int (*row)[3]) {\n    return (*row)[0] + (*row)[1] + (*row)[2];\n}\n\nint main(void) {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf(\"Row 0=%d Row 1=%d\\n\", row_sum(&m[0]), row_sum(&m[1]));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 3: `const int (*row)[3]` accepts the address of a 3-int row.",
          "Line 9: `&m[1]` advances cleanly to row 1."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.4)",
          "caption": "array-pointers",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "In main: int a[5];",
              "middle": "Step 1",
              "right": "sizeof(a) = 20B; a decays to &a[0] when passed to f(a)"
            },
            {
              "left": "In f(int a[])",
              "middle": "Step 2",
              "right": "a is actually int *; sizeof(a) = 8B (pointer size!)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "void print_all(int arr[]) {\n    size_t n = sizeof(arr) / sizeof(arr[0]); // BUG: 8 / 4 = 2 regardless of real size!\n}",
          "fixedCode": "void print_all(const int arr[], size_t n) {\n    for (size_t i = 0; i < n; i++) printf(\"%d \", arr[i]);\n}",
          "explanation": "Array parameters decay to pointers, so `sizeof(arr)` returns `sizeof(int *)` (8 bytes on 64-bit), not the array's size."
        },
        "quickCheck": {
          "prompt": "Inside `void foo(int a[100])`, what does `sizeof(a)` return on a 64-bit system?",
          "options": [
            "400",
            "100",
            "8 (the size of an `int *` pointer)",
            "4"
          ],
          "correctIndex": 2,
          "explanation": "Function parameter `int a[100]` is adjusted by the compiler to `int *a`, whose size is 8 bytes on 64-bit."
        },
        "problemIds": [
          "c-adv-p04"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-4",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-6-5",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.5: Pointers & Functions (Pass-by-Reference & Out-Parameters)",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Mutate caller variables and return multiple values cleanly by passing addresses into functions.",
        "conceptOneSentence": "Instead of handing a mechanic a photocopy of your car registration (pass-by-value), you hand them the garage address (`&car`) so they can repair the actual car.",
        "whyItMatters": "`swap(&a, &b)`, returning `(min, max)` simultaneously, and passing large `struct`s by pointer (`const Student *s`) to avoid copying.",
        "explanation": "Passing `&a` and `&b` to `void swap(int *x, int *y)` lets the function dereference `*x` and `*y` to mutate the caller's stack frame directly. For structs accessed through a pointer `Student *p`, use the arrow operator `p->gpa` (shorthand for `(*p).gpa`).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int tmp = *x;\n    *x = *y;\n    *y = tmp;\n}\n\nint main(void) {\n    int a = 3, b = 8;\n    swap(&a, &b);\n    printf(\"a=%d b=%d\\n\", a, b);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 4: Reads `a` via `*x` into `tmp`.",
          "Line 5: Writes `b` (`*y`) into `a`'s address (`*x`).",
          "Line 11: Caller passes addresses `&a, &b`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.5)",
          "caption": "stack-frames",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "main: a=3@0x10, b=8@0x14",
              "middle": "Step 1",
              "right": "Calls swap(&a, &b)"
            },
            {
              "left": "swap: x=0x10, y=0x14",
              "middle": "Step 2",
              "right": "tmp=*x(3); *x=*y(8); *y=tmp(3)"
            },
            {
              "left": "swap pops",
              "middle": "Step 3",
              "right": "main now has a=8, b=3!"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int *bad_make(void) {\n    int local = 42;\n    return &local; // local is destroyed when bad_make returns!\n}",
          "fixedCode": "void good_make(int *out) { if (out) *out = 42; }",
          "explanation": "Once `bad_make` pops off the Call Stack, `&local` points to reclaimed stack memory."
        },
        "quickCheck": {
          "prompt": "If `Student *p = &s;`, which expression is equivalent to `p->id`?",
          "options": [
            "`*p.id`",
            "`(*p).id`",
            "`&p.id`",
            "`p.id`"
          ],
          "correctIndex": 1,
          "explanation": "Dot `.` has higher precedence than `*`, so parentheses `(*p).id` are required—and `p->id` is its clean shorthand."
        },
        "problemIds": [
          "c-adv-p05"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-5",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-6-6",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.6: `const`-Correctness with Pointers (`const int *` vs `int * const`) [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Read pointer `const` declarations right-to-left and enforce read-only API contracts.",
        "conceptOneSentence": "`const int *p` is a museum tour guide who can walk to different paintings (`p++`) but cannot touch or paint over any canvas (`*p` is read-only); `int * const p` is a painter chained to one single canvas.",
        "whyItMatters": "Standard library signatures like `size_t strlen(const char *s)` guarantee to callers that their string will never be modified.",
        "explanation": "Read C pointer declarations **right-to-left**:\n- `const int *p`: pointer to a `const int` (cannot change `*p`, CAN reassign `p`).\n- `int * const p`: `const` pointer to a mutable `int` (CAN change `*p`, CANNOT reassign `p`).\n- `const int * const p`: `const` pointer to a `const int` (neither can change).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint sum_readonly(const int *arr, int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++) s += arr[i];\n    return s;\n}\n\nint main(void) {\n    int nums[3] = {4, 5, 6};\n    printf(\"Sum = %d\\n\", sum_readonly(nums, 3));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 3: `const int *arr` lets the compiler block accidental writes like `arr[0] = 0;`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.6)",
          "caption": "const-matrix",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "const int *p = &a;",
              "middle": "Step 1",
              "right": "*p = 9 (ERROR) | p = &b (OK)"
            },
            {
              "left": "int * const q = &a;",
              "middle": "Step 2",
              "right": "*q = 9 (OK) | q = &b (ERROR)"
            },
            {
              "left": "const int * const r = &a;",
              "middle": "Step 3",
              "right": "*r = 9 (ERROR) | r = &b (ERROR)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "char *s = \"hello\";\ns[0] = 'H'; // Undefined Behavior (crashes in read-only memory!)",
          "fixedCode": "const char *s = \"hello\"; // Read-only literal\nchar buf[] = \"hello\"; buf[0] = 'H'; // Mutable stack copy",
          "explanation": "String literals live in read-only `.rodata` memory; always declare pointers to literals as `const char *`."
        },
        "quickCheck": {
          "prompt": "Given `const int *p = &x;`, which statement is LEGAL?",
          "options": [
            "`*p = 10;`",
            "`p = &y;`",
            "`(*p)++;`",
            "None of the above"
          ],
          "correctIndex": 1,
          "explanation": "The `int` is `const`, not the pointer `p`, so redirecting `p = &y` is legal."
        },
        "problemIds": [
          "c-adv-p06"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-6",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-6-7",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m6",
        "sectionId": "c-pointers-stage-10",
        "title": "C-6.7: Pointer-to-Pointer (`**`) & Function Pointers [NEW]",
        "durationMinutes": 20,
        "duration": "20 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Modify a caller's pointer via `T **` and pass behavior as data using function pointers (callbacks like `qsort`).",
        "conceptOneSentence": "A pointer-to-pointer (`int **pp`) is an address written inside a locker that tells you which locker holds the actual key; a function pointer is a remote-control button you can reprogram to invoke different functions.",
        "whyItMatters": "Updating a Linked List `head` pointer inside `push_front(&head, val)`, `argv` (`char **`), and passing custom comparators to C's `qsort()`.",
        "explanation": "To change *where* a caller's pointer points (e.g., setting `p = NULL` after `free` or updating a linked list `head`), pass `&p` into a `T **` parameter. A function pointer `int (*cmp)(int, int)` stores the entry address of a matching function, enabling reusable callbacks and `qsort`.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nint apply(int a, int b, int (*op)(int, int)) {\n    return op(a, b);\n}\n\nint main(void) {\n    printf(\"Add=%d Mul=%d\\n\", apply(4, 5, add), apply(4, 5, mul));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: `int (*op)(int, int)` declares a callback accepting two `int`s and returning `int`.",
          "Line 11: Passes `add` and `mul` directly as behavior arguments."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-6.7)",
          "caption": "double-pointer",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int x=5; int *p=&x; int **pp=&p;",
              "middle": "Step 1",
              "right": "pp -> p -> x(5)"
            },
            {
              "left": "**pp = 99;",
              "middle": "Step 2",
              "right": "Double dereference updates x from 5 -> 99"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "void clear_ptr(int *p) { p = NULL; } // Only clears local copy!",
          "fixedCode": "void clear_ptr(int **pp) { if (pp) *pp = NULL; }",
          "explanation": "Pointers themselves are passed by value in C; redirecting the caller's pointer requires passing its address (`&p`)."
        },
        "quickCheck": {
          "prompt": "If `int x = 7; int *p = &x; int **pp = &p;`, what is `**pp`?",
          "options": [
            "Address of `p`",
            "Address of `x`",
            "7",
            "Compile error"
          ],
          "correctIndex": 2,
          "explanation": "`*pp` yields `p` (`&x`), and `**pp` yields `*p` (`7`)."
        },
        "problemIds": [
          "c-adv-p07"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-6-7",
        "visualizerRoute": "/visualize/c-pointers"
      }
    ]
  },
  {
    "id": "c-adv-m7",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "problemIds": [
      "c-adv-p08",
      "c-adv-p09",
      "c-adv-p10",
      "c-adv-p11",
      "c-adv-p12",
      "c-adv-p13",
      "c-adv-p14"
    ],
    "title": "Section 7: Dynamic Memory & Undefined Behavior Defense",
    "objective": "Advanced Certification Tier (Level 4 — Advanced) — 7 guided systems lessons.",
    "lessons": [
      {
        "id": "c-adv-7-1",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.1: Stack vs. Heap Memory Architecture",
        "durationMinutes": 15,
        "duration": "15 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Contrast Stack and Heap lifetimes, sizes, allocation speeds, and ownership responsibilities.",
        "conceptOneSentence": "The Stack is a tiny desk next to your chair—super fast to grab and automatically cleared when you leave; the Heap is a giant warehouse across town where you rent custom-sized units and MUST return the keys (`free`) yourself.",
        "whyItMatters": "Choosing when to allocate a small fixed struct on the stack vs. a runtime-sized image buffer or linked list on the heap.",
        "explanation": "A C process divides RAM into 4 main regions: Text (code), Static/Global Data, **Stack** (automatic, fast LIFO, small ~1–8 MB limit), and **Heap** (manual `malloc`/`free`, large, survives across function returns until explicitly freed). Prefer the stack for small fixed-size data; use the heap when size is only known at runtime or lifetime must outlive the creating function.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int stack_val = 10;\n    int *heap_val = malloc(sizeof *heap_val);\n    if (!heap_val) return 1;\n    *heap_val = 20;\n    printf(\"Stack=%d Heap=%d\\n\", stack_val, *heap_val);\n    free(heap_val);\n    heap_val = NULL;\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: `sizeof *heap_val` automatically tracks the pointer's target type.",
          "Line 7: Always check `malloc` for `NULL` before dereferencing.",
          "Line 10: Frees heap memory and nulls the pointer."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.1)",
          "caption": "stack-heap",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int *p = malloc(sizeof(int));",
              "middle": "Step 1",
              "right": "Stack: [p] holds 0x55a0 -> Heap: [0x55a0: 4B uninit]"
            },
            {
              "left": "*p = 42;",
              "middle": "Step 2",
              "right": "Heap [0x55a0] = 42"
            },
            {
              "left": "free(p); p = NULL;",
              "middle": "Step 3",
              "right": "Heap [0x55a0] released; Stack [p] = NULL"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int huge[5000000]; // ~20 MB on stack -> instant Stack Overflow crash!",
          "fixedCode": "int *huge = calloc(5000000, sizeof *huge);\nif (!huge) return 1;\n/* ... */\nfree(huge);",
          "explanation": "Default OS stack limits are only a few megabytes; large buffers belong on the heap."
        },
        "quickCheck": {
          "prompt": "Which memory region survives after the function that allocated it returns?",
          "options": [
            "Automatic stack locals",
            "Heap allocations (until `free`d)",
            "Function parameters",
            "Register hints"
          ],
          "correctIndex": 1,
          "explanation": "Heap blocks persist until explicitly released with `free()` (or process termination)."
        },
        "problemIds": [
          "c-adv-p08"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-1",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-7-2",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.2: Dynamic Allocation with `malloc()` & `calloc()`",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Choose between `malloc` and zero-initializing `calloc` while guarding against multiplication overflow.",
        "conceptOneSentence": "`malloc` hands you an unfurnished storage unit with the previous tenant's junk still inside (indeterminate bytes); `calloc` sweeps the floor spotless to all zeros before handing you the key.",
        "whyItMatters": "Allocating runtime-sized frequency tables (`calloc`), dynamic buffers (`malloc`), and preventing uninitialized-read vulnerabilities.",
        "explanation": "`void *malloc(size_t bytes)` allocates raw uninitialized bytes. `void *calloc(size_t count, size_t elem_size)` allocates `count * elem_size` bytes AND zeroes every bit—plus checks `count * elem_size` for overflow internally. In C, do **not** cast the return value of `malloc`/`calloc` (`void *` converts implicitly to any object pointer).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t n = 5;\n    int *counts = calloc(n, sizeof *counts);\n    if (!counts) return 1;\n    counts[2] += 1;\n    for (size_t i = 0; i < n; i++) printf(\"%d \", counts[i]);\n    printf(\"\\n\");\n    free(counts);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: `calloc(n, sizeof *counts)` guarantees all 5 counters start at `0`.",
          "Line 11: Matches every `calloc` with a `free`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.2)",
          "caption": "heap-blocks",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int *a = malloc(4 * sizeof *a);",
              "middle": "Step 1",
              "right": "Heap [?, ?, ?, ?] (indeterminate bits)"
            },
            {
              "left": "int *b = calloc(4, sizeof *b);",
              "middle": "Step 2",
              "right": "Heap [0, 0, 0, 0] (guaranteed zeroed)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int *arr = malloc(10); // Allocates 10 BYTES (2.5 ints!), NOT 10 ints!",
          "fixedCode": "int *arr = malloc(10 * sizeof *arr); // 40 bytes = 10 ints",
          "explanation": "`malloc` takes a byte count, not an element count."
        },
        "quickCheck": {
          "prompt": "What is the key behavioral difference between `malloc(n * sizeof(int))` and `calloc(n, sizeof(int))`?",
          "options": [
            "`calloc` allocates on the stack",
            "`calloc` zero-initializes all bytes and checks `n * size` overflow",
            "`malloc` frees memory automatically",
            "They are identical"
          ],
          "correctIndex": 1,
          "explanation": "`calloc` zeroes allocated memory and protects against `count * size` overflow."
        },
        "problemIds": [
          "c-adv-p09"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-2",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-7-3",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.3: Safe Resizing: Failure-Atomic `realloc()` Pattern [NEW]",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Grow heap buffers dynamically using the temporary-pointer `realloc` pattern so allocation failure never leaks the original block.",
        "conceptOneSentence": "Writing `p = realloc(p, big_size)` is like canceling your current apartment lease *before* confirming your new lease was approved—if it's rejected, you're homeless (your old pointer is overwritten with `NULL` and leaked forever).",
        "whyItMatters": "Resizable dynamic arrays (`std::vector` in C), growing line buffers, and streaming network parsers.",
        "explanation": "`realloc(p, new_bytes)` tries to resize `p` in place or allocates a new block, copies existing bytes, and frees the old block. If it fails, it returns `NULL` and leaves the **original block `p` intact**. Therefore, ALWAYS capture the result in a temporary pointer (`void *tmp = realloc(p, new_bytes);`), check `if (!tmp)`, and assign `p = tmp;` only on success.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t cap = 2, len = 0;\n    int *a = malloc(cap * sizeof *a);\n    if (!a) return 1;\n    for (int v = 1; v <= 5; v++) {\n        if (len == cap) {\n            size_t new_cap = cap * 2;\n            int *tmp = realloc(a, new_cap * sizeof *a);\n            if (!tmp) { free(a); return 1; }\n            a = tmp;\n            cap = new_cap;\n        }\n        a[len++] = v * 10;\n    }\n    printf(\"len=%zu cap=%zu last=%d\\n\", len, cap, a[len - 1]);\n    free(a);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 11: Captures `realloc` into `tmp`, NOT directly into `a`.",
          "Line 12: On failure, cleanly frees original `a` before exiting.",
          "Line 13: Commits `a = tmp` and `cap = new_cap` atomically."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.3)",
          "caption": "heap-blocks",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "p @ 0x2000 (cap=2)",
              "middle": "Step 1",
              "right": "Full: [10, 20]"
            },
            {
              "left": "int *tmp = realloc(p, 4 * sizeof *p);",
              "middle": "Step 2",
              "right": "Allocates 0x3000 [10, 20, ?, ?]; frees 0x2000"
            },
            {
              "left": "if (tmp) p = tmp; cap = 4;",
              "middle": "Step 3",
              "right": "p safely updated to 0x3000 (on NULL, old p stays intact!)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "a = realloc(a, huge_size); // If NULL, original pointer to old block is LOST (memory leak)!",
          "fixedCode": "int *tmp = realloc(a, huge_size);\nif (!tmp) { free(a); return 1; }\na = tmp;",
          "explanation": "Assigning `NULL` over `a` erases the only reference to the still-allocated old block."
        },
        "quickCheck": {
          "prompt": "If `realloc(p, new_size)` fails and returns `NULL`, what happens to the original block pointed to by `p`?",
          "options": [
            "It is automatically freed",
            "It remains allocated and untouched",
            "It is zeroed out",
            "It moves to the stack"
          ],
          "correctIndex": 1,
          "explanation": "The original block stays valid and must still be freed by the caller."
        },
        "problemIds": [
          "c-adv-p10"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-3",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-7-4",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.4: `free()`, Dangling Pointers, Double-Free & Memory Leaks",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Prevent the 4 classic heap memory defects: Memory Leaks, Use-After-Free, Double-Free, and Invalid Free.",
        "conceptOneSentence": "A Memory Leak is renting hotel rooms and never checking out; Use-After-Free is sneaking back into a room after checkout when a new guest is inside; Double-Free is trying to return the same key twice.",
        "whyItMatters": "Use-After-Free and Double-Free are top-tier security exploits in browsers, OS kernels, and servers.",
        "explanation": "Every successful `malloc`/`calloc`/`realloc` must be paired with **exactly one** `free(p)` on every code path (including early error returns!). Immediately set `p = NULL;` after `free(p);` because `free(NULL)` is a guaranteed safe no-op. Never `free` a stack address or a pointer shifted past the start of a heap block (`free(p + 1)`).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\nint process(int n) {\n    int *buf = malloc((size_t)n * sizeof *buf);\n    if (!buf) return -1;\n    int rc = 0;\n    if (n <= 0) { rc = -1; goto cleanup; }\n    buf[0] = 42;\n    rc = buf[0];\ncleanup:\n    free(buf);\n    buf = NULL;\n    return rc;\n}\n\nint main(void) {\n    printf(\"%d\\n\", process(4));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 8: The single-exit `goto cleanup;` idiom guarantees zero leaks on early error paths.",
          "Line 12: Releases `buf` and neutralizes the pointer."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.4)",
          "caption": "heap-lifecycle",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int *p = malloc(4);",
              "middle": "Step 1",
              "right": "Heap 0x4000 = ALLOCATED; p = 0x4000"
            },
            {
              "left": "free(p);",
              "middle": "Step 2",
              "right": "Heap 0x4000 = FREED; p still holds 0x4000 (DANGLING!)"
            },
            {
              "left": "p = NULL;",
              "middle": "Step 3",
              "right": "p = NULL -> Safe! Subsequent free(p) is a harmless no-op"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int *a = malloc(100);\nint *b = malloc(100);\nif (!b) return 1; // LEAKS a!",
          "fixedCode": "int *a = malloc(100);\nint *b = malloc(100);\nif (!a || !b) { free(a); free(b); return 1; } // Safe even if one is NULL!",
          "explanation": "`free(NULL)` is safe, so freeing both on partial allocation failure is clean and leak-free."
        },
        "quickCheck": {
          "prompt": "What does `free(NULL);` do in standard C?",
          "options": [
            "Crashes with segfault",
            "Does nothing (guaranteed safe no-op)",
            "Frees all heap memory",
            "Undefined Behavior"
          ],
          "correctIndex": 1,
          "explanation": "The C standard explicitly guarantees `free(NULL)` performs no action."
        },
        "problemIds": [
          "c-adv-p11"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-4",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-7-5",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.5: Raw Memory Operations: `memcpy` vs. `memmove` vs. `memset` [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Use `memcpy`, `memmove`, and `memset` safely on raw byte ranges without overlapping-buffer Undefined Behavior.",
        "conceptOneSentence": "`memcpy` copies furniture between two separate rooms at top speed; `memmove` rearranges furniture inside the *same* overlapping room without crushing anything.",
        "whyItMatters": "Shifting array slices in-place, zeroing structs, and serializing binary network packets.",
        "explanation": "From `<string.h>`: `memcpy(dst, src, nbytes)` copies `nbytes` between **non-overlapping** regions (overlapping `memcpy` is Undefined Behavior!). `memmove(dst, src, nbytes)` handles overlapping regions safely (e.g., shifting an array right). `memset(dst, byte_val, nbytes)` fills every **byte** with `(unsigned char)byte_val`—great for `0` or `-1` (`0xFF`), NOT for filling `int` arrays with `1`!",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int a[5] = {10, 20, 30, 40, 0};\n    memmove(a + 1, a, 4 * sizeof *a); // Overlap-safe shift right\n    a[0] = 5;\n    for (int i = 0; i < 5; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: `a + 1` and `a` overlap, so `memmove` is mandatory instead of `memcpy`.",
          "Line 7: Inserts `5` at index 0 -> `5 10 20 30 40`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.5)",
          "caption": "array-memory",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "int a[5] = {1,2,3,4,0};",
              "middle": "Step 1",
              "right": "[1, 2, 3, 4, 0]"
            },
            {
              "left": "memmove(a + 1, a, 4 * sizeof *a);",
              "middle": "Step 2",
              "right": "Overlapping shift right -> [1, 1, 2, 3, 4] (SAFE)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int a[4];\nmemset(a, 1, sizeof(a)); // Sets each BYTE to 0x01 -> each int is 0x01010101 = 16843009!",
          "fixedCode": "int a[4];\nfor (int i = 0; i < 4; i++) a[i] = 1; // Use memset only for 0 or byte arrays",
          "explanation": "`memset` operates byte-by-byte, not `int`-by-`int`."
        },
        "quickCheck": {
          "prompt": "Which function MUST you use to shift `a[0..3]` right into `a[1..4]`?",
          "options": [
            "`memcpy`",
            "`memmove`",
            "`memset`",
            "`strcpy`"
          ],
          "correctIndex": 1,
          "explanation": "Source and destination overlap, making `memcpy` Undefined Behavior; `memmove` handles overlaps safely."
        },
        "problemIds": [
          "c-adv-p12"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-5",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-7-6",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.6: Undefined Behavior (UB) Catalog & Defensive C Patterns [NEW]",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Spot and eliminate the top 6 sources of Undefined Behavior in C before the optimizer exploits them.",
        "conceptOneSentence": "Undefined Behavior isn't just 'a weird output'—it's tearing up your contract with the compiler, allowing `-O2` to delete your safety checks entirely because it assumes UB never happens.",
        "whyItMatters": "Writing security-critical C that behaves identically across GCC, Clang, and MSVC at `-O0` and `-O3`.",
        "explanation": "The 6 most dangerous C UBs to defend against: (1) **Signed integer overflow** (`INT_MAX + 1`)—check `a > INT_MAX - b` BEFORE adding! (2) **Out-of-bounds access**, (3) **Null / Dangling dereference**, (4) **Uninitialized reads**, (5) **Shift by negative or `>= bitwidth`** (`1 << 32`), and (6) **Strict aliasing / unsequenced modifications** (`i++ + ++i`).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <limits.h>\n#include <stdbool.h>\n\nbool safe_add(int a, int b, int *out) {\n    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) return false;\n    *out = a + b;\n    return true;\n}\n\nint main(void) {\n    int res = 0;\n    printf(\"Overflow=%d\\n\", !safe_add(INT_MAX, 1, &res));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: Checks both positive and negative overflow BEFORE adding `a + b`.",
          "Line 13: Detects `INT_MAX + 1` cleanly without triggering UB."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.6)",
          "caption": "ub-audit",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "Broken check: if (a + b < a)",
              "middle": "Step 1",
              "right": "Compiler assumes signed overflow cannot happen -> deletes check!"
            },
            {
              "left": "Safe check: if (b > 0 && a > INT_MAX - b)",
              "middle": "Step 2",
              "right": "Subtraction never overflows -> check preserved at -O3!"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "if (a + b < a) { /* Optimizer may delete this dead branch! */ }",
          "fixedCode": "if (b > 0 && a > INT_MAX - b) { /* Checked BEFORE adding! */ }",
          "explanation": "Once `a + b` overflows, UB has already occurred; optimizing compilers are allowed to assume `a + b >= a` for `b > 0`."
        },
        "quickCheck": {
          "prompt": "Why is `1 << 32` Undefined Behavior on a 32-bit `int`?",
          "options": [
            "`1` is signed",
            "Shifting by `>=` the bit-width of the left operand is UB in C",
            "Left shift only works on `char`",
            "It wraps to 1"
          ],
          "correctIndex": 1,
          "explanation": "Shift counts must be strictly in `[0, width - 1]`."
        },
        "problemIds": [
          "c-adv-p13"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-6",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-7-7",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m7",
        "sectionId": "c-pointers-stage-11",
        "title": "C-7.7: Debugging Memory Bugs: Valgrind & AddressSanitizer Mindset [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Use AddressSanitizer (`-fsanitize=address,undefined`) and Valgrind diagnostics to locate leaks, OOB writes, and UAFs instantly.",
        "conceptOneSentence": "Running C without sanitizers is driving at night with headlights off; turning on AddressSanitizer (`ASan`) and UBSan lights up every pothole with the exact line number the instant your tire touches it.",
        "whyItMatters": "Every modern C/C++ CI pipeline runs unit tests under `-fsanitize=address,undefined` and Valgrind to ship zero-leak binaries.",
        "explanation": "Compile during development with `gcc -std=c11 -g -Wall -Wextra -fsanitize=address,undefined app.c -o app`. **ASan** wraps heap and stack buffers in 'redzones' to catch heap/stack buffer overflows, Use-After-Free, and leaks (LeakSanitizer). **UBSan** catches signed overflow, null deref, and bad shifts. **Valgrind** (`valgrind --leak-check=full ./app`) tracks every byte allocated vs. freed without recompiling.",
        "codeLanguage": "c",
        "codeExample": "// Build: gcc -std=c11 -g -Wall -Wextra -fsanitize=address,undefined clean.c -o clean\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *a = calloc(4, sizeof *a);\n    if (!a) return 1;\n    for (int i = 0; i < 4; i++) a[i] = i + 1;\n    printf(\"Clean sum = %d\\n\", a[0] + a[1] + a[2] + a[3]);\n    free(a);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 1: `-g` includes debug symbols so ASan/Valgrind print exact source line numbers.",
          "Line 10: Matching `free(a)` ensures 0 bytes definitely lost."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-7.7)",
          "caption": "sanitizer-report",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "Heap Layout under ASan",
              "middle": "Step 1",
              "right": "[REDZONE][a[0..3]: 16B][REDZONE]"
            },
            {
              "left": "Bug: a[4] = 99;",
              "middle": "Step 2",
              "right": "Touches REDZONE -> ASan aborts: heap-buffer-overflow at line 7!"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "// Silently reads 1 byte past heap buffer -> appears to work without ASan!",
          "fixedCode": "// Always test under: gcc -g -Wall -Wextra -fsanitize=address,undefined",
          "explanation": "Without sanitizers, small overflows silently corrupt neighboring memory and only crash unpredictably in production."
        },
        "quickCheck": {
          "prompt": "Which GCC flags enable both AddressSanitizer and UndefinedBehaviorSanitizer with line numbers?",
          "options": [
            "`-O3 -lm`",
            "`-g -fsanitize=address,undefined`",
            "`-Wall -c`",
            "`-static`"
          ],
          "correctIndex": 1,
          "explanation": "`-g` preserves line info while `-fsanitize=address,undefined` instruments memory and UB checks."
        },
        "problemIds": [
          "c-adv-p14"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-7-7",
        "visualizerRoute": "/visualize/c-pointers"
      }
    ]
  },
  {
    "id": "c-adv-m8",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "problemIds": [
      "c-adv-p15",
      "c-adv-p16",
      "c-adv-p17",
      "c-adv-p18",
      "c-adv-p19",
      "c-adv-p20"
    ],
    "title": "Section 8: Bitwise Operations & File I/O Systems",
    "objective": "Advanced Certification Tier (Level 4 — Advanced) — 6 guided systems lessons.",
    "lessons": [
      {
        "id": "c-adv-8-1",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m8",
        "sectionId": "c-pointers-stage-12",
        "title": "C-8.1: Bitwise Operators (`&`, `|`, `^`, `~`, `<<`, `>>`)",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Manipulate individual bits of unsigned integers using C's 6 bitwise operators.",
        "conceptOneSentence": "Bitwise operators are a bank of 32 tiny light switches inside a single `uint32_t`: you can flip, check, or combine all 32 switches simultaneously in a single CPU clock cycle.",
        "whyItMatters": "Hardware registers, UNIX file permissions (`chmod 755`), compression codecs, and fast graphics color channels (RGBA).",
        "explanation": "Always perform bitwise operations on **unsigned** types (`unsigned int`, `uint32_t`) to avoid sign-extension and signed-shift UB. Operators: `&` (AND), `|` (OR), `^` (XOR: 1 if bits differ), `~` (NOT: flips all bits), `<<` (left shift, multiplies by $2^k$), `>>` (logical right shift on unsigned, divides by $2^k$).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t a = 10u, b = 12u;\n    printf(\"AND=%u OR=%u XOR=%u SHL=%u SHR=%u\\n\",\n           a & b, a | b, a ^ b, a << 1, a >> 1);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 5: Uses fixed-width unsigned `uint32_t` from `<stdint.h>`.",
          "Line 7: Prints `AND=8 OR=14 XOR=6 SHL=20 SHR=5`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-8.1)",
          "caption": "bit-ops",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "a = 0b1010 (10), b = 0b1100 (12)",
              "middle": "Step 1",
              "right": "a & b = 0b1000 (8)"
            },
            {
              "left": "a | b",
              "middle": "Step 2",
              "right": "0b1110 (14)"
            },
            {
              "left": "a ^ b",
              "middle": "Step 3",
              "right": "0b0110 (6)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "if (flags & MASK == 0) { /* Parses as flags & (MASK == 0)! */ }",
          "fixedCode": "if ((flags & MASK) == 0) { /* Always parenthesize bitwise ops! */ }",
          "explanation": "Because `==` binds tighter than `&`, omitting parentheses breaks almost every bit-check condition."
        },
        "quickCheck": {
          "prompt": "What is `10u ^ 10u`?",
          "options": [
            "10",
            "20",
            "0",
            "1"
          ],
          "correctIndex": 2,
          "explanation": "Any value XORed with itself cancels every bit to `0`."
        },
        "problemIds": [
          "c-adv-p15"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-8-1",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-8-2",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m8",
        "sectionId": "c-pointers-stage-12",
        "title": "C-8.2: Bitmasks, Permission Flags & Bit Manipulation Tricks",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Set, clear, toggle, and test individual bit flags using standard bitmask idioms.",
        "conceptOneSentence": "A bitmask is a stencil laid over a row of switches: `|` turns chosen switches ON, `& ~mask` turns them OFF, `^` flips them, and `& mask` inspects whether they're lit.",
        "whyItMatters": "POSIX `open()` flags (`O_RDONLY | O_CREAT`), feature flags, and packed RGB/RGBA pixels.",
        "explanation": "Given bit position `k` (`0..31`) and `uint32_t mask = 1u << k;`:\n- **Set bit `k`:** `flags |= mask;`\n- **Clear bit `k`:** `flags &= ~mask;`\n- **Toggle bit `k`:** `flags ^= mask;`\n- **Test bit `k`:** `(flags & mask) != 0`",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdint.h>\n\n#define PERM_READ  (1u << 0)\n#define PERM_WRITE (1u << 1)\n#define PERM_EXEC  (1u << 2)\n\nint main(void) {\n    uint32_t p = PERM_READ | PERM_WRITE;\n    p ^= PERM_EXEC;       // toggle EXEC on\n    p &= ~PERM_WRITE;     // clear WRITE\n    printf(\"R=%d W=%d X=%d\\n\", (p & PERM_READ) != 0, (p & PERM_WRITE) != 0, (p & PERM_EXEC) != 0);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 9: Combines READ and WRITE flags with `|`.",
          "Line 11: Clears WRITE using `& ~PERM_WRITE`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-8.2)",
          "caption": "bit-ops",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "flags = 0; flags |= (1u << 2);",
              "middle": "Step 1",
              "right": "0b0100 (EXEC set)"
            },
            {
              "left": "flags |= (1u << 0);",
              "middle": "Step 2",
              "right": "0b0101 (READ + EXEC)"
            },
            {
              "left": "flags &= ~(1u << 2);",
              "middle": "Step 3",
              "right": "0b0001 (EXEC cleared)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "flags &= !PERM_WRITE; // !2 is 0 -> WIPES ALL FLAGS to 0!",
          "fixedCode": "flags &= ~PERM_WRITE; // Flips only bit 1 to 0, preserving all other bits",
          "explanation": "`!` is boolean NOT (produces `0` or `1`); `~` is bitwise complement."
        },
        "quickCheck": {
          "prompt": "Which operation clears bit `k` of `uint32_t f` without affecting any other bits?",
          "options": [
            "`f |= (1u << k)`",
            "`f &= ~(1u << k)`",
            "`f &= !(1u << k)`",
            "`f ^= (1u << k)`"
          ],
          "correctIndex": 1,
          "explanation": "`~(1u << k)` has 0 at bit `k` and 1s everywhere else, so `&=` clears only bit `k`."
        },
        "problemIds": [
          "c-adv-p16"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-8-2",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-8-3",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m8",
        "sectionId": "c-pointers-stage-12",
        "title": "C-8.3: Text File Handling (`fopen`, `fclose`, Modes & Streams)",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Open, verify, read/write, and close text files cleanly using `FILE *` streams.",
        "conceptOneSentence": "A `FILE *` handle is a library checkout pass: you request access (`fopen`), verify the pass was approved (`!= NULL`), read or write pages, and return the pass (`fclose`) so changes flush safely to disk.",
        "whyItMatters": "Config files, CSV reports, persistent logs, and saving user state between runs.",
        "explanation": "`FILE *fp = fopen(path, mode);` returns a stream handle or `NULL` on failure. Common text modes: `\"r\"` (read existing), `\"w\"` (create/truncate write), `\"a\"` (append to end), `\"r+\"` (read/write existing). Always check `if (!fp)` and always call `fclose(fp)` to flush buffered output and release OS file descriptors.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen(\"demo.txt\", \"w\");\n    if (!fp) { perror(\"fopen\"); return 1; }\n    fprintf(fp, \"CodeViz Log Ready\\n\");\n    fclose(fp);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 5: Checks `fp == NULL` and prints OS error reason with `perror`.",
          "Line 7: Flushes and closes the file cleanly."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-8.3)",
          "caption": "io-stream",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "FILE *fp = fopen(\"log.txt\", \"w\");",
              "middle": "Step 1",
              "right": "OS opens descriptor; stdio allocates write buffer"
            },
            {
              "left": "fputs(\"Ready\\n\", fp);",
              "middle": "Step 2",
              "right": "Writes into memory buffer"
            },
            {
              "left": "fclose(fp);",
              "middle": "Step 3",
              "right": "Flushes buffer to disk and releases descriptor"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "while (!feof(fp)) { fscanf(fp, \"%d\", &x); sum += x; } // Double-counts last item!",
          "fixedCode": "while (fscanf(fp, \"%d\", &x) == 1) { sum += x; }",
          "explanation": "`feof(fp)` only becomes true AFTER a read attempt fails past EOF, so `while (!feof(fp))` runs one extra bogus iteration."
        },
        "quickCheck": {
          "prompt": "Which `fopen` mode preserves existing file contents and writes new data at the end?",
          "options": [
            "`\"w\"`",
            "`\"r\"`",
            "`\"a\"`",
            "`\"wb\"`"
          ],
          "correctIndex": 2,
          "explanation": "`\"a\"` (append) keeps existing content and appends new writes to the end."
        },
        "problemIds": [
          "c-adv-p17"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-8-3",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-8-4",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m8",
        "sectionId": "c-pointers-stage-12",
        "title": "C-8.4: Formatted & Line-Based File I/O (`fprintf`, `fscanf`, `fgets`)",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Parse structured text/CSV lines safely using `fgets` + `sscanf` instead of brittle raw `fscanf`.",
        "conceptOneSentence": "Raw `fscanf` is like reading a messy form blindfolded—one typo derails the rest of the file; `fgets` + `sscanf` reads one full line at a time so a bad row can be skipped cleanly.",
        "whyItMatters": "Parsing CSV datasets, configuration files (`key=value`), and server logs.",
        "explanation": "Combine `fgets(line, sizeof line, fp)` to read a complete line with `sscanf(line, \"%d,%31[^,],%lf\", &id, name, &score) == 3` to validate and parse fields. If a line is malformed, `sscanf` returns `< 3` and you safely skip to the next line without desynchronizing the file stream.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint main(void) {\n    const char *row = \"101,Asha,92.5\";\n    int id = 0; char name[32]; double score = 0.0;\n    if (sscanf(row, \"%d,%31[^,],%lf\", &id, name, &score) == 3) {\n        printf(\"ID=%d Name=%s Score=%.1f\\n\", id, name, score);\n    }\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: `%31[^,]` safely reads up to 31 chars up to the comma.",
          "Line 6: Checks `== 3` to verify all three fields parsed."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-8.4)",
          "caption": "io-stream",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "fgets reads \"101,Asha,92.5\\n\"",
              "middle": "Step 1",
              "right": "Full line isolated in buffer"
            },
            {
              "left": "sscanf(line, \"%d,%31[^,],%lf\", ...)",
              "middle": "Step 2",
              "right": "Returns 3 -> id=101, name=\"Asha\", score=92.5"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "sscanf(\"101,Asha,92.5\", \"%d,%s,%lf\", &id, name, &score); // %s swallows \"Asha,92.5\"!",
          "fixedCode": "sscanf(\"101,Asha,92.5\", \"%d,%31[^,],%lf\", &id, name, &score);",
          "explanation": "`%s` only stops at whitespace, NOT at commas."
        },
        "quickCheck": {
          "prompt": "Why is `fgets` + `sscanf` safer than calling `fscanf` directly on a file?",
          "options": [
            "`fscanf` cannot read integers",
            "A malformed line fails `sscanf` cleanly without leaving junk in the file stream",
            "`sscanf` is always faster",
            "`fgets` parses floats automatically"
          ],
          "correctIndex": 1,
          "explanation": "Line-oriented reading isolates parsing errors to a single line."
        },
        "problemIds": [
          "c-adv-p18"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-8-4",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-8-5",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m8",
        "sectionId": "c-pointers-stage-12",
        "title": "C-8.5: Binary File I/O (`fread`, `fwrite`) & Struct Serialization",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Persist and reload fixed-size `struct` records directly to binary files using `fwrite` and `fread`.",
        "conceptOneSentence": "Text files translate every number into human-readable digits; binary files (`\"wb\"`/`\"rb\"`) photocopy raw struct bytes straight from RAM onto disk—fast, compact, and fixed-record-width.",
        "whyItMatters": "Flat-file databases, Bank/Employee Record Systems, game save files, and indexed binary logs.",
        "explanation": "Open binary streams with `\"wb\"`, `\"rb\"`, or `\"r+b\"` (critical on Windows to prevent `\\n` -> `\\r\\n` corruption). `fwrite(ptr, sizeof *ptr, count, fp)` and `fread(ptr, sizeof *ptr, count, fp)` return the number of **items** written/read—always verify `== count`. Never serialize structs containing raw pointers (`char *name`); store fixed `char name[32]` arrays inside the struct instead.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\ntypedef struct { int id; double salary; } Emp;\n\nint main(void) {\n    Emp out[2] = {{1, 50000.0}, {2, 65000.0}};\n    FILE *fp = fopen(\"emps.bin\", \"wb\");\n    if (!fp) return 1;\n    fwrite(out, sizeof out[0], 2, fp);\n    fclose(fp);\n\n    Emp in[2] = {0};\n    fp = fopen(\"emps.bin\", \"rb\");\n    if (!fp) return 1;\n    size_t got = fread(in, sizeof in[0], 2, fp);\n    fclose(fp);\n    if (got == 2) printf(\"Reloaded: %d %.0f\\n\", in[1].id, in[1].salary);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 7: Uses `\"wb\"` binary write mode.",
          "Line 15: Checks `fread` return value (`got == 2`) before trusting `in`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-8.5)",
          "caption": "binary-file",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "fwrite(emps, sizeof(Emp), 2, fp);",
              "middle": "Step 1",
              "right": "Disk: [Emp0: 40B][Emp1: 40B] (total 80 bytes)"
            },
            {
              "left": "fread(&e, sizeof(Emp), 1, fp);",
              "middle": "Step 2",
              "right": "Reads 40 bytes directly back into struct e"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "typedef struct { int id; char *name; } BadEmp;\nfwrite(&e, sizeof e, 1, fp); // Saves a meaningless RAM address, NOT the string!",
          "fixedCode": "typedef struct { int id; char name[32]; } GoodEmp;\nfwrite(&e, sizeof e, 1, fp); // Saves actual name characters!",
          "explanation": "`fwrite` copies raw struct bytes; a pointer field only contains a temporary memory address that is invalid on the next program run."
        },
        "quickCheck": {
          "prompt": "What does `fread(buf, sizeof(Emp), 3, fp)` return if all 3 records are read successfully?",
          "options": [
            "`3 * sizeof(Emp)`",
            "`3` (the item count)",
            "`1`",
            "`0`"
          ],
          "correctIndex": 1,
          "explanation": "`fread` and `fwrite` return the number of elements (not bytes) successfully transferred."
        },
        "problemIds": [
          "c-adv-p19"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-8-5",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-8-6",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m8",
        "sectionId": "c-pointers-stage-12",
        "title": "C-8.6: Random File Access (`fseek`, `ftell`, `rewind`) & Error Handling (`errno`)",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Jump directly to the $k$-th fixed-width record in $O(1)$ using `fseek` and diagnose I/O errors with `errno`/`perror`.",
        "conceptOneSentence": "Sequential file reading is a cassette tape you have to fast-forward through; `fseek` is a vinyl record needle that drops directly onto Track 4 in one move.",
        "whyItMatters": "Updating a single customer balance inside a 1-million-record binary bank file in $O(1)$ time without rewriting the whole file.",
        "explanation": "`fseek(fp, offset, origin)` repositions the file cursor relative to `SEEK_SET` (start), `SEEK_CUR` (current), or `SEEK_END` (end). For record index `k`, jump to `(long)(k * sizeof(Record))` from `SEEK_SET`. `ftell(fp)` returns the current byte offset (at `SEEK_END`, it gives total file size). `rewind(fp)` resets to byte 0 and clears error flags. Use `perror(\"context\")` or `strerror(errno)` to report OS failures.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\nint main(void) {\n    int vals[4] = {10, 20, 30, 40};\n    FILE *fp = fopen(\"seek.bin\", \"w+b\");\n    if (!fp) { perror(\"fopen\"); return 1; }\n    fwrite(vals, sizeof vals[0], 4, fp);\n    fseek(fp, 2L * (long)sizeof(int), SEEK_SET);\n    int third = 0;\n    if (fread(&third, sizeof third, 1, fp) == 1) printf(\"Index 2 = %d\\n\", third);\n    fclose(fp);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 5: `\"w+b\"` opens for binary read AND write.",
          "Line 8: Jumps directly to index 2 (`30`) without reading indices 0 and 1."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-8.6)",
          "caption": "binary-file",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "fseek(fp, 2L * sizeof(Rec), SEEK_SET);",
              "middle": "Step 1",
              "right": "Cursor jumps directly to Record #2"
            },
            {
              "left": "fwrite(&updated, sizeof(Rec), 1, fp);",
              "middle": "Step 2",
              "right": "Overwrites Record #2 in-place without touching #0 or #1"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "fread(&r, sizeof r, 1, fp);\nfwrite(&r, sizeof r, 1, fp); // Undefined Behavior without fseek between read & write!",
          "fixedCode": "fread(&r, sizeof r, 1, fp);\nfseek(fp, -(long)sizeof r, SEEK_CUR); // Reposition back to record start\nfwrite(&r, sizeof r, 1, fp);",
          "explanation": "The C standard requires a file-positioning call (`fseek`/`rewind`) between reading and writing on update streams."
        },
        "quickCheck": {
          "prompt": "How do you jump directly to 0-based record `k` of `struct Emp` from the start of a binary file?",
          "options": [
            "`fseek(fp, k, SEEK_SET)`",
            "`fseek(fp, (long)k * (long)sizeof(Emp), SEEK_SET)`",
            "`rewind(fp)`",
            "`ftell(fp)`"
          ],
          "correctIndex": 1,
          "explanation": "`fseek` takes a byte offset, which is `k * sizeof(Emp)`."
        },
        "problemIds": [
          "c-adv-p20"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-8-6",
        "visualizerRoute": "/visualize/c-pointers"
      }
    ]
  },
  {
    "id": "c-adv-m9",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "problemIds": [
      "c-adv-p21",
      "c-adv-p22",
      "c-adv-p23",
      "c-adv-p24",
      "c-adv-p25",
      "c-adv-p26"
    ],
    "title": "Section 9: Implementing Core Data Structures in C",
    "objective": "Advanced Certification Tier (Level 5 — Mastery) — 6 guided systems lessons.",
    "lessons": [
      {
        "id": "c-adv-9-1",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m9",
        "sectionId": "c-pointers-stage-13",
        "title": "C-9.1: Singly Linked List in C: Node Allocation & Traversal [NEW]",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Define a self-referential `Node` struct on the heap, prepend nodes via `Node **head`, and traverse until `NULL`.",
        "conceptOneSentence": "A Linked List is a treasure hunt: each clue card (heap `Node`) holds a value AND the exact address (`next`) of the next clue, ending when a card says `NULL`.",
        "whyItMatters": "Dynamic lists with $O(1)$ front insertion, OS scheduler run-queues, and hash-table collision chains.",
        "explanation": "A self-referential struct `typedef struct Node { int data; struct Node *next; } Node;` links heap-allocated nodes together. Notice `struct Node *next;` uses the struct tag because the typedef alias `Node` is not complete yet inside the body. Prepending a node takes $O(1)$ time by updating `*head` via `Node **head`.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\n\nint push_front(Node **head, int val) {\n    Node *n = malloc(sizeof *n);\n    if (!n) return 0;\n    n->data = val;\n    n->next = *head;\n    *head = n;\n    return 1;\n}\n\nint main(void) {\n    Node *head = NULL;\n    push_front(&head, 10);\n    push_front(&head, 20);\n    for (Node *cur = head; cur != NULL; cur = cur->next) printf(\"%d -> \", cur->data);\n    printf(\"NULL\\n\");\n    while (head) { Node *tmp = head->next; free(head); head = tmp; }\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 4: Uses `struct Node *next` inside the definition.",
          "Line 10: Links new node's `next` to old `*head`, then moves `*head = n`.",
          "Line 21: Saves `head->next` BEFORE calling `free(head)` to avoid Use-After-Free."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-9.1)",
          "caption": "linked-list",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "Node *head = NULL;",
              "middle": "Step 1",
              "right": "head -> NULL"
            },
            {
              "left": "push_front(&head, 10);",
              "middle": "Step 2",
              "right": "head -> [10 | NULL]"
            },
            {
              "left": "push_front(&head, 20);",
              "middle": "Step 3",
              "right": "head -> [20 | *] -> [10 | NULL]"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "for (Node *p = head; p; p = p->next) free(p); // UAF: reads p->next AFTER freeing p!",
          "fixedCode": "while (head) { Node *next = head->next; free(head); head = next; }",
          "explanation": "The `for` loop update `p = p->next` dereferences `p` immediately after `free(p)` destroyed it."
        },
        "quickCheck": {
          "prompt": "Why must `push_front` take `Node **head` instead of `Node *head`?",
          "options": [
            "So it can update the caller's `head` pointer to the new first node",
            "Because `Node` is too large",
            "To avoid `malloc`",
            "It is optional"
          ],
          "correctIndex": 0,
          "explanation": "C passes `head` by value, so modifying the caller's `head` requires its address (`Node **`)."
        },
        "problemIds": [
          "c-adv-p21"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-9-1",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-9-2",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m9",
        "sectionId": "c-pointers-stage-13",
        "title": "C-9.2: Linked List Insertion, Deletion & Leak-Free Teardown [NEW]",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Delete arbitrary nodes (including head) cleanly using the pointer-to-pointer (`Node **pp`) indirect-pointer idiom.",
        "conceptOneSentence": "Deleting a train car normally needs a special case if it's the front engine; Linus Torvalds's famous `Node **pp` trick treats the `head` pointer and every `node->next` pointer identically—zero special cases!",
        "whyItMatters": "Production kernel linked lists, cache eviction, and clean in-place list reversal.",
        "explanation": "Using `Node **pp = &head;`, `*pp` is the current node pointer. While `*pp != NULL`: if `(*pp)->data == target`, unlink via `Node *dead = *pp; *pp = dead->next; free(dead);`—which works identically whether `dead` is the head, middle, or tail node! To reverse a linked list in-place, track `prev = NULL, cur = head, next = NULL`.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\n\nint delete_first(Node **head, int target) {\n    Node **pp = head;\n    while (*pp != NULL) {\n        if ((*pp)->data == target) {\n            Node *dead = *pp;\n            *pp = dead->next;\n            free(dead);\n            return 1;\n        }\n        pp = &(*pp)->next;\n    }\n    return 0;\n}\n\nint main(void) {\n    Node *h = NULL;\n    for (int i = 3; i >= 1; i--) { Node *n = malloc(sizeof *n); n->data = i * 10; n->next = h; h = n; }\n    delete_first(&h, 20);\n    for (Node *c = h; c; c = c->next) printf(\"%d \", c->data);\n    printf(\"\\n\");\n    while (h) { Node *nx = h->next; free(h); h = nx; }\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 10: Saves the node to free in `dead`.",
          "Line 11: Rewires either `head` or `prev->next` through `*pp` in one line."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-9.2)",
          "caption": "linked-list",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "List: 10 -> 20 -> 30, delete 20",
              "middle": "Step 1",
              "right": "pp starts at &head (*pp = 10)"
            },
            {
              "left": "Advance pp = &(*pp)->next",
              "middle": "Step 2",
              "right": "*pp = 20 (MATCH!)"
            },
            {
              "left": "dead = *pp; *pp = dead->next; free(dead);",
              "middle": "Step 3",
              "right": "10->next now points directly to 30; 20 freed!"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "prev->next = cur->next; // Unlinked, but cur is LEAKED forever!",
          "fixedCode": "Node *dead = cur; prev->next = cur->next; free(dead);",
          "explanation": "Unlinking removes the pointer path to the node; without `free`, the heap block leaks."
        },
        "quickCheck": {
          "prompt": "In `delete_first(&head, target)`, what happens if `target` is in the very first node (`head`)?",
          "options": [
            "Special `if` is required",
            "`*pp = dead->next;` updates `head` directly without a special case",
            "Crashes",
            "Leaks the second node"
          ],
          "correctIndex": 1,
          "explanation": "Initially `pp == &head`, so assigning `*pp = dead->next` updates `head` directly."
        },
        "problemIds": [
          "c-adv-p22"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-9-2",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-9-3",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m9",
        "sectionId": "c-pointers-stage-13",
        "title": "C-9.3: Implementing a Dynamic Stack in C (Array & Linked List) [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Build a LIFO Stack in C with `stack_init`, `stack_push`, `stack_pop`, `stack_peek`, and `stack_free`.",
        "conceptOneSentence": "A Stack is a spring-loaded plate dispenser: you push plates onto the top and pop them from the top (LIFO—Last In, First Out) in $O(1)$ time.",
        "whyItMatters": "Undo/Redo history, balanced-bracket parsers, DFS traversal, and expression evaluators.",
        "explanation": "An array-backed dynamic stack (`typedef struct { int *data; size_t len, cap; } IntStack;`) gives $O(1)$ amortized `push` (using failure-atomic `realloc`), $O(1)$ `pop`, and top-tier CPU cache locality. Always check `s->len == 0` before popping to prevent underflow.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *data; size_t len, cap; } IntStack;\n\nint stack_push(IntStack *s, int v) {\n    if (s->len == s->cap) {\n        size_t nc = s->cap ? s->cap * 2 : 4;\n        int *tmp = realloc(s->data, nc * sizeof *s->data);\n        if (!tmp) return 0;\n        s->data = tmp; s->cap = nc;\n    }\n    s->data[s->len++] = v;\n    return 1;\n}\nint stack_pop(IntStack *s, int *out) {\n    if (s->len == 0) return 0;\n    *out = s->data[--s->len];\n    return 1;\n}\n\nint main(void) {\n    IntStack s = {NULL, 0, 0};\n    stack_push(&s, 10); stack_push(&s, 20);\n    int v = 0;\n    while (stack_pop(&s, &v)) printf(\"%d \", v);\n    printf(\"\\n\");\n    free(s.data);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 17: Guards `s->len == 0` so underflow returns `0` cleanly.",
          "Line 27: Frees `s.data` cleanly on exit."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-9.3)",
          "caption": "stack-ds",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "push(10), push(20)",
              "middle": "Step 1",
              "right": "data=[10, 20], len=2 (top=20)"
            },
            {
              "left": "pop(&out)",
              "middle": "Step 2",
              "right": "out=20, len=1 (top=10)"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int pop(IntStack *s) { return s->data[--s->len]; } // Underflows size_t -> crash!",
          "fixedCode": "int stack_pop(IntStack *s, int *out) { if (s->len == 0) return 0; *out = s->data[--s->len]; return 1; }",
          "explanation": "Decrementing `size_t len == 0` wraps to `SIZE_MAX`, causing an immediate out-of-bounds crash."
        },
        "quickCheck": {
          "prompt": "If you push `1`, `2`, `3` onto a stack and pop twice, which values come out in order?",
          "options": [
            "1 then 2",
            "3 then 2",
            "2 then 3",
            "3 then 1"
          ],
          "correctIndex": 1,
          "explanation": "Stacks are Last-In, First-Out (LIFO)."
        },
        "problemIds": [
          "c-adv-p23"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-9-3",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-9-4",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m9",
        "sectionId": "c-pointers-stage-13",
        "title": "C-9.4: Implementing a Circular Queue in C [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Implement an $O(1)$ FIFO Circular Queue (Ring Buffer) using modulo wrap-around arithmetic.",
        "conceptOneSentence": "A circular queue is a sushi conveyor belt with a fixed number of plates: as items leave the `head`, new items wrap around `% cap` to fill the freed slots—zero shifting!",
        "whyItMatters": "Audio/video streaming buffers, keyboard/UART hardware ring buffers, and BFS graph queues.",
        "explanation": "Store `int *buf; size_t head, count, cap;`. Enqueue writes at `(head + count) % cap` and increments `count`. Dequeue reads `buf[head]`, advances `head = (head + 1) % cap`, and decrements `count`. Tracking `count` explicitly eliminates all empty-vs-full ambiguity!",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *buf; size_t head, count, cap; } RingQ;\n\nint q_enqueue(RingQ *q, int v) {\n    if (q->count == q->cap) return 0;\n    q->buf[(q->head + q->count) % q->cap] = v;\n    q->count++;\n    return 1;\n}\nint q_dequeue(RingQ *q, int *out) {\n    if (q->count == 0) return 0;\n    *out = q->buf[q->head];\n    q->head = (q->head + 1) % q->cap;\n    q->count--;\n    return 1;\n}\n\nint main(void) {\n    RingQ q = {malloc(3 * sizeof(int)), 0, 0, 3};\n    if (!q.buf) return 1;\n    q_enqueue(&q, 10); q_enqueue(&q, 20);\n    int v = 0;\n    while (q_dequeue(&q, &v)) printf(\"%d \", v);\n    printf(\"\\n\");\n    free(q.buf);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 8: `(q->head + q->count) % q->cap` computes the exact wrap-around tail index.",
          "Line 15: Advances `head` circularly in $O(1)$."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-9.4)",
          "caption": "ring-buffer",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "cap=3: enqueue(10), enqueue(20), enqueue(30)",
              "middle": "Step 1",
              "right": "[10, 20, 30], head=0, count=3 (FULL)"
            },
            {
              "left": "dequeue() -> 10",
              "middle": "Step 2",
              "right": "[_, 20, 30], head=1, count=2"
            },
            {
              "left": "enqueue(40)",
              "middle": "Step 3",
              "right": "tail=(1+2)%3=0 -> [40, 20, 30], head=1, count=3"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "q->head++; // Walks straight off the end of buf!",
          "fixedCode": "q->head = (q->head + 1) % q->cap;",
          "explanation": "Without modulo wrap-around, the queue breaks as soon as `cap` dequeues occur."
        },
        "quickCheck": {
          "prompt": "Why is tracking `count` alongside `head` cleaner than tracking only `head` and `tail`?",
          "options": [
            "Saves 8 bytes",
            "Eliminates the ambiguity where `head == tail` could mean either empty OR full",
            "Makes `malloc` faster",
            "Allows negative indices"
          ],
          "correctIndex": 1,
          "explanation": "`count == 0` unambiguously means empty and `count == cap` unambiguously means full."
        },
        "problemIds": [
          "c-adv-p24"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-9-4",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-9-5",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m9",
        "sectionId": "c-pointers-stage-13",
        "title": "C-9.5: Generic Containers with `void *` & Function Callbacks [NEW]",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Write type-agnostic C functions using `void *`, `size_t elem_size`, and `memcpy`—just like C's standard `qsort` and `bsearch`.",
        "conceptOneSentence": "A shipping container doesn't care whether it holds books or laptops—it just knows the box size in bytes (`elem_size`) and uses a byte crane (`memcpy`) to move them.",
        "whyItMatters": "Building one reusable `Vec`, `List`, or `swap_generic` library that works for `int`, `double`, and `struct Employee` without copy-pasting.",
        "explanation": "`void *` can hold the address of ANY data type, but you cannot dereference `void *` or do standard pointer arithmetic directly on `void *`. Instead, cast to `unsigned char *` (1-byte step) and compute element `i` as `(unsigned char *)base + i * elem_size`, moving values with `memcpy`.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <string.h>\n\nvoid swap_any(void *a, void *b, size_t size) {\n    unsigned char tmp[64];\n    if (size > sizeof tmp) return;\n    memcpy(tmp, a, size);\n    memcpy(a, b, size);\n    memcpy(b, tmp, size);\n}\n\nint main(void) {\n    double x = 1.5, y = 9.25;\n    swap_any(&x, &y, sizeof x);\n    printf(\"%.2f %.2f\\n\", x, y);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 4: Accepts pointers to any type plus `sizeof` in bytes.",
          "Line 7: Uses `memcpy` to swap raw bytes cleanly."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-9.5)",
          "caption": "generic-bytes",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "void *base, size_t elem_size = 8",
              "middle": "Step 1",
              "right": "Cast to unsigned char *bytes = base"
            },
            {
              "left": "Locate element i=2",
              "middle": "Step 2",
              "right": "bytes + 2 * 8 = byte offset 16"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "void *elem = base + i * elem_size; // Non-standard GCC extension, fails -Wpedantic!",
          "fixedCode": "void *elem = (unsigned char *)base + i * elem_size; // 100% ISO C11 portable",
          "explanation": "`void` has no size in ISO C, so cast to `unsigned char *` before adding byte offsets."
        },
        "quickCheck": {
          "prompt": "Why must you cast `void *base` to `unsigned char *` before adding `i * elem_size`?",
          "options": [
            "`unsigned char` is guaranteed to be 1 byte, making byte-offset arithmetic ISO C11 portable",
            "To convert text to uppercase",
            "`void *` cannot be passed to functions",
            "It makes `memcpy` unnecessary"
          ],
          "correctIndex": 0,
          "explanation": "ISO C forbids pointer arithmetic on `void *`; `unsigned char *` steps by 1 byte."
        },
        "problemIds": [
          "c-adv-p25"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-9-5",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-9-6",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m9",
        "sectionId": "c-pointers-stage-13",
        "title": "C-9.6: Packaging a Reusable C Data Structures Library (`.h` / `.c`) [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Design opaque-pointer C library APIs (`typedef struct Stack Stack;`) that hide implementation details cleanly.",
        "conceptOneSentence": "An opaque pointer (`FILE *` in `<stdio.h>`) is a sealed smartphone: callers use the official buttons (`fopen`, `fread`, `fclose`) without ever prying open the case to touch internal fields.",
        "whyItMatters": "SQLite (`sqlite3 *`), OpenSSL (`SSL *`), and `<stdio.h>` (`FILE *`) all use opaque pointers for rock-solid encapsulation in C.",
        "explanation": "Put `typedef struct IntStack IntStack;` (forward declaration only!) and `create`/`push`/`pop`/`destroy` prototypes in `intstack.h`. Put the actual `struct IntStack { ... };` definition inside `intstack.c`. Callers cannot accidentally corrupt `s->len` or `s->cap`, and you can swap the internal array for a linked list without breaking callers!",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\n// Public header contract:\ntypedef struct Counter Counter;\nCounter *counter_create(void);\nint counter_inc(Counter *c);\nvoid counter_destroy(Counter **c);\n\n// Private implementation:\nstruct Counter { int value; };\nCounter *counter_create(void) { return calloc(1, sizeof(Counter)); }\nint counter_inc(Counter *c) { return c ? ++c->value : 0; }\nvoid counter_destroy(Counter **c) { if (c && *c) { free(*c); *c = NULL; } }\n\nint main(void) {\n    Counter *c = counter_create();\n    printf(\"%d %d\\n\", counter_inc(c), counter_inc(c));\n    counter_destroy(&c);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 5: Forward-declares `Counter` without exposing `value`.",
          "Line 14: `counter_destroy(&c)` frees and nulls the handle cleanly."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-9.6)",
          "caption": "pipeline-flow",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "intstack.h (Public API)",
              "middle": "Step 1",
              "right": "typedef struct IntStack IntStack; + create/push/pop/destroy"
            },
            {
              "left": "intstack.c (Private Impl)",
              "middle": "Step 2",
              "right": "Defines struct IntStack fields + static helpers"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "Counter c; // Compile error: incomplete type in caller!",
          "fixedCode": "Counter *c = counter_create();\n/* ... */\ncounter_destroy(&c);",
          "explanation": "Because the caller cannot see `sizeof(Counter)`, opaque types are always created and destroyed via heap handle functions."
        },
        "quickCheck": {
          "prompt": "What is the main advantage of an opaque pointer API (`typedef struct List List;`) in C?",
          "options": [
            "Eliminates `malloc`",
            "Enforces encapsulation so callers cannot corrupt internal fields or depend on internal layout",
            "Allows stack allocation",
            "Removes need for headers"
          ],
          "correctIndex": 1,
          "explanation": "Hiding struct fields inside the `.c` file gives true encapsulation and binary compatibility."
        },
        "problemIds": [
          "c-adv-p26"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-9-6",
        "visualizerRoute": "/visualize/c-pointers"
      }
    ]
  },
  {
    "id": "c-adv-m10",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "problemIds": [
      "c-adv-p27",
      "c-adv-p28",
      "c-adv-p29",
      "c-adv-p30",
      "c-adv-p31",
      "c-adv-p32"
    ],
    "title": "Section 10: Systems Architecture & Production C Patterns",
    "objective": "Advanced Certification Tier (Level 5 — Mastery) — 6 guided systems lessons.",
    "lessons": [
      {
        "id": "c-adv-10-1",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m10",
        "sectionId": "c-pointers-stage-14",
        "title": "C-10.1: Designing Persistent CLI Applications (Layered Architecture) [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Separate a C CLI application into distinct Domain, Storage, and UI layers so business logic stays testable.",
        "conceptOneSentence": "Mixing `printf` prompts directly inside file-write functions is like putting the restaurant cash register inside the kitchen oven—splitting UI (`main.c`), Domain (`bank.c`), and Storage (`store.c`) keeps every part clean and testable.",
        "whyItMatters": "Structuring Bank, Library, and Employee Record Systems so you can unit-test core rules without typing into `stdin`.",
        "explanation": "A clean 3-layer C architecture separates: (1) **Model/Domain** (`account.h/.c`: pure structs and rules like `withdraw` returning status codes—no `scanf`/`printf`), (2) **Storage** (`store.h/.c`: binary `fread`/`fwrite`/`fseek` persistence), and (3) **CLI Shell** (`main.c`: menus, input parsing, formatting). Dependencies point strictly downward: CLI -> Domain -> Storage.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\ntypedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus;\ntypedef struct { int id; double bal; } Acc;\n\nTxStatus acc_withdraw(Acc *a, double amt) {\n    if (!a || amt <= 0.0) return TX_BAD_AMT;\n    if (amt > a->bal) return TX_LOW_FUNDS;\n    a->bal -= amt;\n    return TX_OK;\n}\n\nint main(void) {\n    Acc a = {1, 500.0};\n    TxStatus st = acc_withdraw(&a, 200.0);\n    printf(\"Status=%d Balance=%.2f\\n\", st, a.bal);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 6: Domain function `acc_withdraw` never prints directly—it returns a testable `TxStatus`.",
          "Line 15: CLI layer (`main`) formats output based on the returned status."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-10.1)",
          "caption": "pipeline-flow",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "CLI Layer (main.c)",
              "middle": "Step 1",
              "right": "Parses user input -> calls domain API"
            },
            {
              "left": "Domain Layer (bank.c)",
              "middle": "Step 2",
              "right": "Validates balance & rules -> returns Status enum"
            },
            {
              "left": "Storage Layer (store.c)",
              "middle": "Step 3",
              "right": "Persists fixed-width struct to binary file"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "void withdraw(Acc *a) { double x; scanf(\"%lf\", &x); a->bal -= x; printf(\"Done\"); }",
          "fixedCode": "TxStatus acc_withdraw(Acc *a, double amt) { /* pure, testable logic */ }",
          "explanation": "Tightly coupling I/O to business rules makes automated testing and reuse impossible."
        },
        "quickCheck": {
          "prompt": "Why should domain functions like `acc_withdraw` return a `TxStatus` enum instead of calling `printf` directly?",
          "options": [
            "`printf` is slow",
            "So business logic can be unit-tested and reused across CLI, GUI, or batch runners",
            "Enums use less stack",
            "C forbids `printf` in helper files"
          ],
          "correctIndex": 1,
          "explanation": "Decoupling logic from I/O makes functions composable and cleanly testable."
        },
        "problemIds": [
          "c-adv-p27"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-10-1",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-10-2",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m10",
        "sectionId": "c-pointers-stage-14",
        "title": "C-10.2: Indexed Binary Record CRUD Engines [NEW]",
        "durationMinutes": 18,
        "duration": "18 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Implement Create, Read, Update, and Soft-Delete (tombstone) operations on a binary record file with an in-memory ID index.",
        "conceptOneSentence": "Instead of rewriting a whole 10,000-page ledger when one customer closes an account, you stamp `DELETED` (a tombstone flag) on their page in $O(1)$ and keep an index card mapping `ID -> page_number`.",
        "whyItMatters": "Core storage engine for Bank, Library, and Employee Record Systems.",
        "explanation": "Add `int active;` (`1` = live, `0` = soft-deleted tombstone) to every binary `Record`. On startup, scan the file once to build a compact in-memory index array `typedef struct { int id; long offset; } IdxEntry;`. Lookups use binary search on the index (`O(log n)`), then a single `fseek` + `fread` (`O(1)` disk seek) to fetch or update the record in-place.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n\ntypedef struct { int id; int active; double val; } Rec;\n\nint main(void) {\n    Rec r[2] = {{101, 1, 50.0}, {102, 1, 80.0}};\n    FILE *fp = fopen(\"crud.bin\", \"w+b\"); if (!fp) return 1;\n    fwrite(r, sizeof r[0], 2, fp);\n    // Soft-delete index 0:\n    fseek(fp, 0, SEEK_SET);\n    Rec cur = {0}; fread(&cur, sizeof cur, 1, fp);\n    cur.active = 0;\n    fseek(fp, -(long)sizeof cur, SEEK_CUR);\n    fwrite(&cur, sizeof cur, 1, fp);\n    rewind(fp);\n    int live = 0;\n    while (fread(&cur, sizeof cur, 1, fp) == 1) if (cur.active) live++;\n    fclose(fp);\n    printf(\"Live=%d\\n\", live);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 12: Flips `active = 0` (tombstone) without rewriting the rest of the file.",
          "Line 17: Queries filter `if (cur.active)` to skip deleted records."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-10.2)",
          "caption": "binary-file",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "In-Memory Index",
              "middle": "Step 1",
              "right": "[{id:101, off:0}, {id:105, off:48}, {id:112, off:96}]"
            },
            {
              "left": "Soft-delete id=105",
              "middle": "Step 2",
              "right": "fseek(fp, 48, SEEK_SET) -> set active=0 -> fwrite in-place!"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "while (fread(&r, sizeof r, 1, fp) == 1) count++; // Counts tombstones!",
          "fixedCode": "while (fread(&r, sizeof r, 1, fp) == 1) if (r.active) count++;",
          "explanation": "Tombstone records remain on disk until an explicit compaction pass removes them."
        },
        "quickCheck": {
          "prompt": "Why do binary CRUD engines use soft-delete tombstones (`active = 0`)?",
          "options": [
            "To make files larger",
            "So deletes run in $O(1)$ in-place instead of rewriting the entire file",
            "Because `fclose` requires it",
            "To avoid `fseek`"
          ],
          "correctIndex": 1,
          "explanation": "Marking a flag in-place avoids $O(N)$ file shifts on every delete."
        },
        "problemIds": [
          "c-adv-p28"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-10-2",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-10-3",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m10",
        "sectionId": "c-pointers-stage-14",
        "title": "C-10.3: Defensive Input Parsing & Graceful Error Recovery [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Replace fragile `scanf`/`atoi` calls with `fgets` + `strtol`/`strtod` validation that detects trailing junk and overflow.",
        "conceptOneSentence": "`atoi(\"12abc\")` blindly shrugs and hands you `12`, while `atoi(\"hello\")` silently returns `0`! `strtol` gives you an exact `endptr` and `errno` report so bad input never sneaks past.",
        "whyItMatters": "Hardening interactive CLI menus and financial/banking input fields against invalid user input.",
        "explanation": "To parse a strict integer from a line read by `fgets`: set `errno = 0; char *end = NULL; long v = strtol(buf, &end, 10);`. Valid ONLY when `end != buf` (at least 1 digit parsed), `*end == '\\0' || *end == '\\n'` (no trailing junk like `12abc`), and `errno != ERANGE` (no overflow).",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <string.h>\n\nint parse_long_strict(const char *s, long *out) {\n    errno = 0;\n    char *end = NULL;\n    long v = strtol(s, &end, 10);\n    if (end == s || (*end != '\\0' && *end != '\\n' && *end != '\\r') || errno == ERANGE) return 0;\n    *out = v;\n    return 1;\n}\n\nint main(void) {\n    long v = 0;\n    printf(\"42->%d 42abc->%d\\n\", parse_long_strict(\"42\", &v), parse_long_strict(\"42abc\", &v));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 7: Resets `errno = 0` before calling `strtol`.",
          "Line 10: Rejects empty strings, trailing non-digits, and out-of-range overflows."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-10.3)",
          "caption": "io-buffer",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "Input: \"42xyz\"",
              "middle": "Step 1",
              "right": "strtol parses 42, sets end -> \"xyz\" (*end != '\\0' -> REJECTED)"
            },
            {
              "left": "Input: \"42\"",
              "middle": "Step 2",
              "right": "strtol parses 42, sets end -> \"\\0\", errno==0 -> ACCEPTED"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "int age = atoi(buf); // \"abc\" silently becomes 0; overflow is UB!",
          "fixedCode": "long age = 0;\nif (!parse_long_strict(buf, &age)) { /* reject cleanly */ }",
          "explanation": "`atoi` provides zero error reporting and has Undefined Behavior on overflow."
        },
        "quickCheck": {
          "prompt": "In `strtol(\"123abc\", &end, 10)`, what does `*end` point to?",
          "options": [
            "`'\\0'`",
            "`'a'` (first unconverted character)",
            "`'1'`",
            "`NULL`"
          ],
          "correctIndex": 1,
          "explanation": "`end` stops at the first character that is not part of the base-10 integer."
        },
        "problemIds": [
          "c-adv-p29"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-10-3",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-10-4",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m10",
        "sectionId": "c-pointers-stage-14",
        "title": "C-10.4: Struct Versioning & Corrupt-File Safeguards [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Protect binary data files with a magic-number file header, schema version, and simple checksum verification.",
        "conceptOneSentence": "Every PNG image starts with magic bytes `89 50 4E 47` (`PNG`) so image viewers immediately reject corrupted or wrong-format files instead of displaying gibberish.",
        "whyItMatters": "SQLite database headers, ELF executables, and resilient binary save files.",
        "explanation": "Prefix every binary database file with a fixed `FileHeader { uint32_t magic; uint32_t version; uint32_t record_count; uint32_t checksum; };`. On load, verify `magic == 0x43564442u` (`\"CVDB\"`), `version == 1`, and recompute a checksum (e.g., XOR/sum of record bytes) to detect truncated or corrupted files before trusting data.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdint.h>\n\n#define CV_MAGIC 0x43564442u\ntypedef struct { uint32_t magic; uint32_t version; uint32_t count; } DbHeader;\n\nint validate_header(const DbHeader *h) {\n    return h && h->magic == CV_MAGIC && h->version == 1u;\n}\n\nint main(void) {\n    DbHeader h = {CV_MAGIC, 1u, 10u};\n    printf(\"Valid=%d\\n\", validate_header(&h));\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 4: 4-byte ASCII magic signature `'C','V','D','B'`.",
          "Line 8: Rejects wrong files or incompatible schema versions immediately."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-10.4)",
          "caption": "binary-file",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "File Byte 0..15",
              "middle": "Step 1",
              "right": "Header: magic=0x43564442 | ver=1 | count=2 | checksum=0x..."
            },
            {
              "left": "Load Verification",
              "middle": "Step 2",
              "right": "Check magic & version -> mismatch? Reject cleanly without reading garbage!"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "// Added a new field to struct Employee and read old v1 file directly -> misaligned garbage!",
          "fixedCode": "// Check header.version == 2; run migration if header.version == 1",
          "explanation": "Binary `fread` assumes exact byte-for-byte struct layout match."
        },
        "quickCheck": {
          "prompt": "What problem does a binary file header `magic` number solve?",
          "options": [
            "Compresses records",
            "Immediately identifies whether a file matches the expected binary format before parsing",
            "Speeds up `fseek`",
            "Replaces `fclose`"
          ],
          "correctIndex": 1,
          "explanation": "Magic signatures prevent accidentally parsing a text or wrong-format file as binary structs."
        },
        "problemIds": [
          "c-adv-p30"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-10-4",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-10-5",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m10",
        "sectionId": "c-pointers-stage-14",
        "title": "C-10.5: Memory & Performance Profiling Checklist [NEW]",
        "durationMinutes": 15,
        "duration": "15 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Apply a repeatable release checklist covering compiler warnings, sanitizers, cache locality, and time measurement.",
        "conceptOneSentence": "Pilots run a pre-flight checklist before every takeoff; systems C engineers run a 5-point compiler, sanitizer, and cache-locality checklist before shipping.",
        "whyItMatters": "Preparing C capstones and production binaries for code review and deployment.",
        "explanation": "Production C release checklist: (1) **Zero warnings** under `-std=c11 -Wall -Wextra -Wshadow -Wconversion`, (2) **Sanitizer clean** under `-fsanitize=address,undefined`, (3) **Leak-free** under Valgrind (`0 bytes in 0 blocks`), (4) **Cache-friendly access** (row-major traversal, contiguous arrays over pointer-chasing where hot), and (5) **Measured timing** with `<time.h>` `clock()` before optimizing.",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <time.h>\n\nint main(void) {\n    clock_t start = clock();\n    volatile long long sum = 0;\n    for (int i = 0; i < 1000000; i++) sum += i;\n    double ms = (double)(clock() - start) * 1000.0 / (double)CLOCKS_PER_SEC;\n    printf(\"Sum=%lld Elapsed=%.2fms\\n\", sum, ms);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 5: Captures CPU ticks before the measured loop.",
          "Line 8: Converts ticks to milliseconds using `CLOCKS_PER_SEC`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-10.5)",
          "caption": "perf-checklist",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "Compile Gate",
              "middle": "Step 1",
              "right": "gcc -std=c11 -Wall -Wextra -Werror"
            },
            {
              "left": "Sanitizer Gate",
              "middle": "Step 2",
              "right": "-g -fsanitize=address,undefined -> 0 errors"
            },
            {
              "left": "Release Build",
              "middle": "Step 3",
              "right": "-O2 -DNDEBUG after all tests pass"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "// Benchmarking unoptimized -O0 builds and making code unreadable!",
          "fixedCode": "// Write clear C first, verify under ASan, then benchmark with -O2",
          "explanation": "`-O2` transforms loops and inlines helpers dramatically; always profile realistic `-O2` builds."
        },
        "quickCheck": {
          "prompt": "In a 2D C array `int m[1000][1000]`, which loop nesting order is faster due to CPU cache locality?",
          "options": [
            "Column outer, Row inner (`m[r][c]`)",
            "Row outer, Column inner (`m[r][c]`)",
            "Identical speed",
            "Random order"
          ],
          "correctIndex": 1,
          "explanation": "Row-outer, column-inner walks sequential memory addresses (`+4` bytes per step), maximizing cache hits."
        },
        "problemIds": [
          "c-adv-p31"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-10-5",
        "visualizerRoute": "/visualize/c-pointers"
      },
      {
        "id": "c-adv-10-6",
        "courseSlug": "c-pointers",
        "moduleId": "c-adv-m10",
        "sectionId": "c-pointers-stage-14",
        "title": "C-10.6: End-to-End Integration & Code Review Walkthrough [NEW]",
        "durationMinutes": 16,
        "duration": "16 min",
        "type": "Guided Practice",
        "availability": "available",
        "objective": "Conduct a structured systems C code review verifying memory ownership, error paths, file persistence, and CLI usability.",
        "conceptOneSentence": "A great code review is a second pair of eyes checking the four things compilers miss: ownership clarity, error recovery, boundary invariants, and readable contracts.",
        "whyItMatters": "Final pre-submission audit for your Bank/Library Advanced Capstone and Employee/DS-Library Mastery Capstones.",
        "explanation": "Every production C module should answer 5 review questions unambiguously: (1) **Who owns each heap pointer and where is it freed?** (2) **Does every `malloc`/`realloc`/`fopen`/`fread` check for failure?** (3) **Are all array/string lengths bounded?** (4) **Are read-only pointers marked `const`?** (5) **Does it pass `-Wall -Wextra -fsanitize=address,undefined` cleanly?**",
        "codeLanguage": "c",
        "codeExample": "#include <stdio.h>\n#include <stdlib.h>\n\n// Ownership: caller must free() returned pointer\nint *make_range(int n) {\n    if (n <= 0) return NULL;\n    int *a = malloc((size_t)n * sizeof *a);\n    if (!a) return NULL;\n    for (int i = 0; i < n; i++) a[i] = i + 1;\n    return a;\n}\n\nint main(void) {\n    int *r = make_range(4);\n    if (!r) return 1;\n    for (int i = 0; i < 4; i++) printf(\"%d%s\", r[i], i == 3 ? \"\\n\" : \" \");\n    free(r);\n    return 0;\n}",
        "walkthroughSteps": [
          "Line 4: Documents pointer ownership right above the function.",
          "Line 17: Caller fulfills the contract with `free(r)`."
        ],
        "visualSpec": {
          "mode": "static",
          "title": "Memory & State Trace (C-10.6)",
          "caption": "perf-checklist",
          "headers": [
            "Operation",
            "Step",
            "Memory / State"
          ],
          "rows": [
            {
              "left": "Ownership Audit",
              "middle": "Step 1",
              "right": "Every malloc/calloc has 1 matching free on all paths"
            },
            {
              "left": "Bounds Audit",
              "middle": "Step 2",
              "right": "All buffers use sizeof/len; zero gets/strcpy/atoi"
            },
            {
              "left": "I/O Audit",
              "middle": "Step 3",
              "right": "All FILE* checked, flushed, closed; binary headers validated"
            }
          ]
        },
        "commonMistake": {
          "wrongCode": "char *format_name(const char *s); // Static buffer? Or caller must free? Ambiguous!",
          "fixedCode": "// Writes into caller-owned buffer `dst` (zero heap allocation needed!)\nvoid format_name(char *dst, size_t cap, const char *s);",
          "explanation": "Letting the caller supply the buffer eliminates heap ownership ambiguity altogether whenever size is bounded."
        },
        "quickCheck": {
          "prompt": "When a function formats a short bounded string, why is taking `(char *dst, size_t cap)` often better than returning `malloc`ed memory?",
          "options": [
            "Eliminates heap allocation overhead and caller-free leaks",
            "`malloc` cannot hold strings",
            "It skips null termination",
            "It only works for `int`"
          ],
          "correctIndex": 0,
          "explanation": "Caller-owned buffers keep memory management explicit and stack-friendly."
        },
        "problemIds": [
          "c-adv-p32"
        ],
        "route": "/workspace?course=c-pointers&lesson=c-adv-10-6",
        "visualizerRoute": "/visualize/c-pointers"
      }
    ]
  }
];

export const C_ADVANCED_PROBLEMS: CodingProblem[] = [
  {
    "id": "c-adv-p01",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "Pointer-Directed Max Selector",
    "difficulty": "Medium",
    "concepts": [
      "Pointer",
      "Dereferencing (`*p`)",
      "Indirection"
    ],
    "statement": "Read two integers `a` and `b`. Set `int *best` to point to the larger variable (`&a` or `&b`), multiply `*best` by `2`, and print `a b`.",
    "inputDescription": "Two integers `a b`.",
    "outputDescription": "Updated `a b`.",
    "constraints": [
      "-10^6 <= a, b <= 10^6."
    ],
    "samples": [
      {
        "input": "4 9",
        "output": "4 18",
        "explanation": "Sample 1 output for Pointer-Directed Max Selector"
      },
      {
        "input": "12 5",
        "output": "24 5",
        "explanation": "Sample 2 output for Pointer-Directed Max Selector"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 0;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    // TODO\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
    "hints": [
      "`int *best = (a >= b) ? &a : &b;`",
      "`*best *= 2;`"
    ],
    "expectedSteps": [
      "Select `&a` or `&b`.",
      "Double `*best`.",
      "Print both."
    ],
    "visualWalkthrough": [
      "int x = 10;: Stack [x @ 0x7ff0] = 10",
      "int *p = &x;: Stack [p @ 0x7ff8] = 0x7ff0 (arrow -> x)",
      "*p = 42;: Follows p -> writes 42 into [x @ 0x7ff0]; x is now 42"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 0;\n    if (scanf(\"%d %d\", &a, &b) != 2) return 1;\n    int *best = (a >= b) ? &a : &b;\n    *best *= 2;\n    printf(\"%d %d\\n\", a, b);\n    return 0;\n}",
    "edgeCases": [
      "Equal values double `a`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p02",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "Find Pointer to Target in Array",
    "difficulty": "Medium",
    "concepts": [
      "`NULL` Pointer",
      "Wild Pointer"
    ],
    "statement": "Write `int *find_elem(int a[], int n, int target)` returning a pointer to the first matching element, or `NULL` if not found. If found, set `*found = 0` and print the array.",
    "inputDescription": "`n`, `n` integers, then `target`.",
    "outputDescription": "Modified array (or unchanged if `NULL`).",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "4\n3 7 2 7\n7",
        "output": "3 0 2 7",
        "explanation": "Sample 1 output for Find Pointer to Target in Array"
      },
      {
        "input": "3\n1 2 3\n9",
        "output": "1 2 3",
        "explanation": "Sample 2 output for Find Pointer to Target in Array"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint *find_elem(int a[], int n, int target) {\n    // TODO\n    return NULL;\n}\n\nint main(void) {\n    int n, a[50], target;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Return `&a[i]` when `a[i] == target`.",
      "Check `if (res != NULL) *res = 0;`."
    ],
    "expectedSteps": [
      "Implement `find_elem`.",
      "Guard `res != NULL` in `main`."
    ],
    "visualWalkthrough": [
      "int *p = NULL;: Stack [p] = 0x0 (NULL sentinel)",
      "if (p != NULL) *p = 5;: Guard prevents crash (skips dereference)"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint *find_elem(int a[], int n, int target) {\n    for (int i = 0; i < n; i++) if (a[i] == target) return &a[i];\n    return NULL;\n}\n\nint main(void) {\n    int n, a[50], target;\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 50) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &target);\n    int *res = find_elem(a, n, target);\n    if (res != NULL) *res = 0;\n    for (int i = 0; i < n; i++) printf(\"%d%s\", a[i], i == n - 1 ? \"\\n\" : \" \");\n    return 0;\n}",
    "edgeCases": [
      "Target absent returns `NULL`, must guard before writing `*found = 0`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p03",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "Pointer-Based `my_strlen`",
    "difficulty": "Medium",
    "concepts": [
      "Pointer Scaling",
      "`ptrdiff_t`"
    ],
    "statement": "Read a single word (max 99 chars) and compute its length via pointer subtraction `end - s`.",
    "inputDescription": "One word.",
    "outputDescription": "Length as `ptrdiff_t`.",
    "constraints": [
      "1 <= len <= 99."
    ],
    "samples": [
      {
        "input": "pointers",
        "output": "8",
        "explanation": "Sample 1 output for Pointer-Based `my_strlen`"
      },
      {
        "input": "C",
        "output": "1",
        "explanation": "Sample 2 output for Pointer-Based `my_strlen`"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stddef.h>\n\nptrdiff_t my_strlen(const char *s) {\n    // TODO\n    return 0;\n}\n\nint main(void) {\n    char s[100];\n    if (scanf(\"%99s\", s) != 1) return 1;\n    printf(\"%td\\n\", my_strlen(s));\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Walk `p` to `'\\0'`.",
      "Return `p - s`."
    ],
    "visualWalkthrough": [
      "int a[3] = {10,20,30}; int *p = a;: p = 0x1000 (*p = 10)",
      "p = p + 2;: p = 0x1000 + 2*4 = 0x1008 (*p = 30)",
      "ptrdiff_t d = p - a;: d = (0x1008 - 0x1000) / 4 = 2 elements"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stddef.h>\n\nptrdiff_t my_strlen(const char *s) {\n    const char *p = s;\n    while (*p != '\\0') p++;\n    return p - s;\n}\n\nint main(void) {\n    char s[100];\n    if (scanf(\"%99s\", s) != 1) return 1;\n    printf(\"%td\\n\", my_strlen(s));\n    return 0;\n}",
    "edgeCases": [
      "Single-character string."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p04",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "2D Row Pointer Sum",
    "difficulty": "Medium",
    "concepts": [
      "Array Decay",
      "Pointer to Array (`int (*p)[3]`)"
    ],
    "statement": "Read a `2 x 3` matrix and write `int sum_matrix(const int (*m)[3], int rows)` to return the total of all 6 elements.",
    "inputDescription": "6 integers (2 rows of 3).",
    "outputDescription": "Total sum.",
    "constraints": [
      "-1000 <= values <= 1000."
    ],
    "samples": [
      {
        "input": "1 2 3\n4 5 6",
        "output": "21",
        "explanation": "Sample 1 output for 2D Row Pointer Sum"
      },
      {
        "input": "0 -1 1\n2 2 2",
        "output": "6",
        "explanation": "Sample 2 output for 2D Row Pointer Sum"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint sum_matrix(const int (*m)[3], int rows) {\n    // TODO\n    return 0;\n}\n\nint main(void) {\n    int m[2][3];\n    for (int r = 0; r < 2; r++) for (int c = 0; c < 3; c++) scanf(\"%d\", &m[r][c]);\n    printf(\"%d\\n\", sum_matrix(m, 2));\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Nested loop over `rows` and `3` columns."
    ],
    "visualWalkthrough": [
      "In main: int a[5];: sizeof(a) = 20B; a decays to &a[0] when passed to f(a)",
      "In f(int a[]): a is actually int *; sizeof(a) = 8B (pointer size!)"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint sum_matrix(const int (*m)[3], int rows) {\n    int s = 0;\n    for (int r = 0; r < rows; r++) for (int c = 0; c < 3; c++) s += m[r][c];\n    return s;\n}\n\nint main(void) {\n    int m[2][3];\n    for (int r = 0; r < 2; r++) for (int c = 0; c < 3; c++) scanf(\"%d\", &m[r][c]);\n    printf(\"%d\\n\", sum_matrix(m, 2));\n    return 0;\n}",
    "edgeCases": [
      "Negative entries."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p05",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "Min & Max via Out-Parameters",
    "difficulty": "Medium",
    "concepts": [
      "Arrow Operator (`->`)",
      "Out-Parameter"
    ],
    "statement": "Write `void minmax(const int a[], int n, int *mn, int *mx)` that writes both minimum and maximum via out-pointers.",
    "inputDescription": "`n`, then `n` integers.",
    "outputDescription": "`<min> <max>`",
    "constraints": [
      "1 <= n <= 100."
    ],
    "samples": [
      {
        "input": "5\n8 2 14 -3 6",
        "output": "-3 14",
        "explanation": "Sample 1 output for Min & Max via Out-Parameters"
      },
      {
        "input": "1\n7",
        "output": "7 7",
        "explanation": "Sample 2 output for Min & Max via Out-Parameters"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nvoid minmax(const int a[], int n, int *mn, int *mx) {\n    // TODO\n}\n\nint main(void) {\n    int n, a[100], mn = 0, mx = 0;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    minmax(a, n, &mn, &mx);\n    printf(\"%d %d\\n\", mn, mx);\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Guard `n <= 0`.",
      "Update `*mn` and `*mx`."
    ],
    "visualWalkthrough": [
      "main: a=3@0x10, b=8@0x14: Calls swap(&a, &b)",
      "swap: x=0x10, y=0x14: tmp=*x(3); *x=*y(8); *y=tmp(3)",
      "swap pops: main now has a=8, b=3!"
    ],
    "referenceSolution": "#include <stdio.h>\n\nvoid minmax(const int a[], int n, int *mn, int *mx) {\n    if (n <= 0) return;\n    *mn = *mx = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] < *mn) *mn = a[i];\n        if (a[i] > *mx) *mx = a[i];\n    }\n}\n\nint main(void) {\n    int n, a[100], mn = 0, mx = 0;\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 100) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    minmax(a, n, &mn, &mx);\n    printf(\"%d %d\\n\", mn, mx);\n    return 0;\n}",
    "edgeCases": [
      "Single element."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p06",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "Const-Correct Character Counter",
    "difficulty": "Medium",
    "concepts": [
      "Pointer to Const (`const T *p`)",
      "Const Pointer (`T * const p`)"
    ],
    "statement": "Write `int count_char(const char *s, char ch)` counting occurrences of `ch` in `s`.",
    "inputDescription": "Word `s` and single char `ch`.",
    "outputDescription": "Occurrence count.",
    "constraints": [
      "1 <= len(s) <= 99."
    ],
    "samples": [
      {
        "input": "banana a",
        "output": "3",
        "explanation": "Sample 1 output for Const-Correct Character Counter"
      },
      {
        "input": "codeviz z",
        "output": "1",
        "explanation": "Sample 2 output for Const-Correct Character Counter"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint count_char(const char *s, char ch) {\n    // TODO\n    return 0;\n}\n\nint main(void) {\n    char s[100], ch;\n    if (scanf(\"%99s %c\", s, &ch) != 2) return 1;\n    printf(\"%d\\n\", count_char(s, ch));\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Walk pointer `s` counting `*s == ch`."
    ],
    "visualWalkthrough": [
      "const int *p = &a;: *p = 9 (ERROR) | p = &b (OK)",
      "int * const q = &a;: *q = 9 (OK) | q = &b (ERROR)",
      "const int * const r = &a;: *r = 9 (ERROR) | r = &b (ERROR)"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint count_char(const char *s, char ch) {\n    int c = 0;\n    while (*s != '\\0') { if (*s == ch) c++; s++; }\n    return c;\n}\n\nint main(void) {\n    char s[100], ch;\n    if (scanf(\"%99s %c\", s, &ch) != 2) return 1;\n    printf(\"%d\\n\", count_char(s, ch));\n    return 0;\n}",
    "edgeCases": [
      "Zero occurrences outputs `0`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p07",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-10",
    "moduleId": "c-adv-m6",
    "title": "Callback Array Transformer",
    "difficulty": "Medium",
    "concepts": [
      "Pointer-to-Pointer (`T **`)",
      "Function Pointer (Callback)"
    ],
    "statement": "Write `void transform(int a[], int n, int (*fn)(int))` applying `fn` to each element. Read `mode` (`1=double`, `2=square`), `n`, and `n` integers, then print the transformed array.",
    "inputDescription": "`mode n`, then `n` integers.",
    "outputDescription": "Transformed integers.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "1 3\n2 4 6",
        "output": "4 8 12",
        "explanation": "Sample 1 output for Callback Array Transformer"
      },
      {
        "input": "2 3\n2 3 4",
        "output": "4 9 16",
        "explanation": "Sample 2 output for Callback Array Transformer"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint dbl(int x) { return x * 2; }\nint sqr(int x) { return x * x; }\nvoid transform(int a[], int n, int (*fn)(int)) {\n    // TODO\n}\n\nint main(void) {\n    int mode, n, a[50];\n    if (scanf(\"%d %d\", &mode, &n) != 2) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Apply `a[i] = fn(a[i])` in `transform`.",
      "Pass chosen callback."
    ],
    "visualWalkthrough": [
      "int x=5; int *p=&x; int **pp=&p;: pp -> p -> x(5)",
      "**pp = 99;: Double dereference updates x from 5 -> 99"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint dbl(int x) { return x * 2; }\nint sqr(int x) { return x * x; }\nvoid transform(int a[], int n, int (*fn)(int)) {\n    for (int i = 0; i < n; i++) a[i] = fn(a[i]);\n}\n\nint main(void) {\n    int mode, n, a[50];\n    if (scanf(\"%d %d\", &mode, &n) != 2 || n < 1 || n > 50) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    transform(a, n, mode == 1 ? dbl : sqr);\n    for (int i = 0; i < n; i++) printf(\"%d%s\", a[i], i == n - 1 ? \"\\n\" : \" \");\n    return 0;\n}",
    "edgeCases": [
      "Negative inputs squared become positive."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p08",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Heap Factory Function",
    "difficulty": "Medium",
    "concepts": [
      "Stack Memory",
      "Heap Memory"
    ],
    "statement": "Write `int *create_filled(int n, int val)` returning a heap array of `n` copies of `val` (or `NULL` on error). Read `n val`, print the array, and `free` it in `main`.",
    "inputDescription": "Two integers `n val`.",
    "outputDescription": "`n` copies of `val`.",
    "constraints": [
      "1 <= n <= 1000."
    ],
    "samples": [
      {
        "input": "4 7",
        "output": "7 7 7 7",
        "explanation": "Sample 1 output for Heap Factory Function"
      },
      {
        "input": "1 -3",
        "output": "-3",
        "explanation": "Sample 2 output for Heap Factory Function"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint *create_filled(int n, int val) {\n    // TODO\n    return NULL;\n}\n\nint main(void) {\n    int n, val;\n    if (scanf(\"%d %d\", &n, &val) != 2) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Allocate in helper, fill, return pointer, print and `free` in `main`."
    ],
    "visualWalkthrough": [
      "int *p = malloc(sizeof(int));: Stack: [p] holds 0x55a0 -> Heap: [0x55a0: 4B uninit]",
      "*p = 42;: Heap [0x55a0] = 42",
      "free(p); p = NULL;: Heap [0x55a0] released; Stack [p] = NULL"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\nint *create_filled(int n, int val) {\n    if (n <= 0) return NULL;\n    int *p = malloc((size_t)n * sizeof *p);\n    if (!p) return NULL;\n    for (int i = 0; i < n; i++) p[i] = val;\n    return p;\n}\n\nint main(void) {\n    int n, val;\n    if (scanf(\"%d %d\", &n, &val) != 2) return 1;\n    int *arr = create_filled(n, val);\n    if (!arr) return 1;\n    for (int i = 0; i < n; i++) printf(\"%d%s\", arr[i], i == n - 1 ? \"\\n\" : \" \");\n    free(arr);\n    return 0;\n}",
    "edgeCases": [
      "Caller owns and must `free` the returned pointer."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p09",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Dynamic Histogram with `calloc`",
    "difficulty": "Medium",
    "concepts": [
      "`malloc(bytes)`",
      "`calloc(n, size)`"
    ],
    "statement": "Read `max_val` (`1..1000`) and `n`, allocate a zeroed frequency array of size `max_val + 1` using `calloc`, count `n` values, and print the mode (most frequent value, smallest on tie).",
    "inputDescription": "`max_val n`, then `n` integers in `0..max_val`.",
    "outputDescription": "Mode integer.",
    "constraints": [
      "1 <= max_val <= 1000, 1 <= n <= 10000."
    ],
    "samples": [
      {
        "input": "5 6\n2 3 2 5 3 2",
        "output": "2",
        "explanation": "Sample 1 output for Dynamic Histogram with `calloc`"
      },
      {
        "input": "10 4\n4 1 4 1",
        "output": "1",
        "explanation": "Sample 2 output for Dynamic Histogram with `calloc`"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int max_val, n;\n    if (scanf(\"%d %d\", &max_val, &n) != 2) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Allocate with `calloc`, tally frequencies, find best index, `free(freq)`."
    ],
    "visualWalkthrough": [
      "int *a = malloc(4 * sizeof *a);: Heap [?, ?, ?, ?] (indeterminate bits)",
      "int *b = calloc(4, sizeof *b);: Heap [0, 0, 0, 0] (guaranteed zeroed)"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int max_val, n;\n    if (scanf(\"%d %d\", &max_val, &n) != 2 || max_val < 0) return 1;\n    int *freq = calloc((size_t)max_val + 1, sizeof *freq);\n    if (!freq) return 1;\n    for (int i = 0; i < n; i++) {\n        int x = 0;\n        if (scanf(\"%d\", &x) == 1 && x >= 0 && x <= max_val) freq[x]++;\n    }\n    int best = 0;\n    for (int v = 1; v <= max_val; v++) if (freq[v] > freq[best]) best = v;\n    printf(\"%d\\n\", best);\n    free(freq);\n    return 0;\n}",
    "edgeCases": [
      "Tie returns the smaller value."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p10",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Dynamic `IntVec` Struct with `vec_push`",
    "difficulty": "Medium",
    "concepts": [
      "Failure-Atomic `realloc`",
      "Geometric Growth (2x Doubling)"
    ],
    "statement": "Define `typedef struct { int *data; size_t len, cap; } IntVec;` and `int vec_push(IntVec *v, int x)` using failure-atomic `realloc`. Push `n` inputs and print them in reverse.",
    "inputDescription": "`n`, then `n` integers.",
    "outputDescription": "Reversed integers.",
    "constraints": [
      "1 <= n <= 1000."
    ],
    "samples": [
      {
        "input": "4\n1 2 3 4",
        "output": "4 3 2 1",
        "explanation": "Sample 1 output for Dynamic `IntVec` Struct with `vec_push`"
      },
      {
        "input": "2\n9 8",
        "output": "8 9",
        "explanation": "Sample 2 output for Dynamic `IntVec` Struct with `vec_push`"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *data; size_t len, cap; } IntVec;\nint vec_push(IntVec *v, int x) {\n    // TODO\n    return 0;\n}\n\nint main(void) {\n    IntVec v = {NULL, 0, 0};\n    int n, x;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    free(v.data);\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Grow `v->data` atomically.",
      "Push all `n` items.",
      "Print reverse with safe `size_t` loop."
    ],
    "visualWalkthrough": [
      "p @ 0x2000 (cap=2): Full: [10, 20]",
      "int *tmp = realloc(p, 4 * sizeof *p);: Allocates 0x3000 [10, 20, ?, ?]; frees 0x2000",
      "if (tmp) p = tmp; cap = 4;: p safely updated to 0x3000 (on NULL, old p stays intact!)"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *data; size_t len, cap; } IntVec;\nint vec_push(IntVec *v, int x) {\n    if (v->len == v->cap) {\n        size_t next = v->cap ? v->cap * 2 : 4;\n        int *tmp = realloc(v->data, next * sizeof *v->data);\n        if (!tmp) return 0;\n        v->data = tmp; v->cap = next;\n    }\n    v->data[v->len++] = x;\n    return 1;\n}\n\nint main(void) {\n    IntVec v = {NULL, 0, 0};\n    int n, x;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    for (int i = 0; i < n; i++) { if (scanf(\"%d\", &x) == 1 && !vec_push(&v, x)) { free(v.data); return 1; } }\n    for (size_t i = v.len; i-- > 0; ) printf(\"%d%s\", v.data[i], i == 0 ? \"\\n\" : \" \");\n    free(v.data);\n    return 0;\n}",
    "edgeCases": [
      "Starting `v = {NULL, 0, 0}` works because `realloc(NULL, bytes)` behaves like `malloc(bytes)`!"
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p11",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Single-Exit `goto cleanup` Validator",
    "difficulty": "Medium",
    "concepts": [
      "Memory Leak",
      "Use-After-Free (UAF)",
      "Double-Free"
    ],
    "statement": "Allocate `a` and `b` of size `n`. If any input is negative, jump to `cleanup:` to free both and print `REJECTED`; else print sum of `a[i] + b[i]` and free both.",
    "inputDescription": "`n`, `n` ints for `a`, `n` ints for `b`.",
    "outputDescription": "Total sum or `REJECTED`.",
    "constraints": [
      "1 <= n <= 100."
    ],
    "samples": [
      {
        "input": "2\n1 2\n3 4",
        "output": "10",
        "explanation": "Sample 1 output for Single-Exit `goto cleanup` Validator"
      },
      {
        "input": "2\n1 -2\n3 4",
        "output": "REJECTED",
        "explanation": "Sample 2 output for Single-Exit `goto cleanup` Validator"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n < 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Allocate `a, b`, validate non-negative, sum, free at `cleanup:`."
    ],
    "visualWalkthrough": [
      "int *p = malloc(4);: Heap 0x4000 = ALLOCATED; p = 0x4000",
      "free(p);: Heap 0x4000 = FREED; p still holds 0x4000 (DANGLING!)",
      "p = NULL;: p = NULL -> Safe! Subsequent free(p) is a harmless no-op"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n < 1) return 1;\n    int *a = calloc((size_t)n, sizeof *a);\n    int *b = calloc((size_t)n, sizeof *b);\n    int ok = 1;\n    long long sum = 0;\n    if (!a || !b) { ok = 0; goto cleanup; }\n    for (int i = 0; i < n; i++) { scanf(\"%d\", &a[i]); if (a[i] < 0) { ok = 0; goto cleanup; } }\n    for (int i = 0; i < n; i++) { scanf(\"%d\", &b[i]); if (b[i] < 0) { ok = 0; goto cleanup; } }\n    for (int i = 0; i < n; i++) sum += a[i] + b[i];\ncleanup:\n    free(a);\n    free(b);\n    if (ok) printf(\"%lld\\n\", sum);\n    else printf(\"REJECTED\\n\");\n    return 0;\n}",
    "edgeCases": [
      "Early rejection must still free both heap blocks."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p12",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Overlap-Safe Insert Using `memmove`",
    "difficulty": "Medium",
    "concepts": [
      "`memcpy`",
      "`memmove`"
    ],
    "statement": "Read `n` (`1..49`), `n` integers, `pos`, and `val`. Shift the tail right with `memmove` (no manual shift loop), insert `val`, and print the `n + 1` elements.",
    "inputDescription": "`n`, `n` ints, `pos val`.",
    "outputDescription": "`n + 1` integers.",
    "constraints": [
      "0 <= pos <= n <= 49."
    ],
    "samples": [
      {
        "input": "4\n10 20 30 40\n2 99",
        "output": "10 20 99 30 40",
        "explanation": "Sample 1 output for Overlap-Safe Insert Using `memmove`"
      },
      {
        "input": "2\n5 6\n0 1",
        "output": "1 5 6",
        "explanation": "Sample 2 output for Overlap-Safe Insert Using `memmove`"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int n, a[50], pos, val;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Call `memmove` if `pos < n`, set `a[pos] = val`, print."
    ],
    "visualWalkthrough": [
      "int a[5] = {1,2,3,4,0};: [1, 2, 3, 4, 0]",
      "memmove(a + 1, a, 4 * sizeof *a);: Overlapping shift right -> [1, 1, 2, 3, 4] (SAFE)"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int n, a[50], pos, val;\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 49) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    if (scanf(\"%d %d\", &pos, &val) != 2 || pos < 0 || pos > n) return 1;\n    if (pos < n) memmove(&a[pos + 1], &a[pos], (size_t)(n - pos) * sizeof *a);\n    a[pos] = val; n++;\n    for (int i = 0; i < n; i++) printf(\"%d%s\", a[i], i == n - 1 ? \"\\n\" : \" \");\n    return 0;\n}",
    "edgeCases": [
      "`pos == n` moves 0 elements cleanly."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p13",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Safe Unsigned Bit-Shift Guard",
    "difficulty": "Medium",
    "concepts": [
      "Undefined Behavior (UB)",
      "Pre-Condition Overflow Guard"
    ],
    "statement": "Read `unsigned int x` and `int shift`. If `shift < 0 || shift >= 32`, print `INVALID SHIFT`, else print `x << shift`.",
    "inputDescription": "`x shift`.",
    "outputDescription": "Shifted unsigned value or `INVALID SHIFT`.",
    "constraints": [
      "Standard 32-bit unsigned int."
    ],
    "samples": [
      {
        "input": "1 4",
        "output": "16",
        "explanation": "Sample 1 output for Safe Unsigned Bit-Shift Guard"
      },
      {
        "input": "1 32",
        "output": "INVALID SHIFT",
        "explanation": "Sample 2 output for Safe Unsigned Bit-Shift Guard"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    unsigned int x; int shift;\n    if (scanf(\"%u %d\", &x, &shift) != 2) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Validate `shift` range, then shift."
    ],
    "visualWalkthrough": [
      "Broken check: if (a + b < a): Compiler assumes signed overflow cannot happen -> deletes check!",
      "Safe check: if (b > 0 && a > INT_MAX - b): Subtraction never overflows -> check preserved at -O3!"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    unsigned int x; int shift;\n    if (scanf(\"%u %d\", &x, &shift) != 2) return 1;\n    if (shift < 0 || shift >= 32) printf(\"INVALID SHIFT\\n\");\n    else printf(\"%u\\n\", x << shift);\n    return 0;\n}",
    "edgeCases": [
      "Negative shift `-1` prints `INVALID SHIFT`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p14",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-11",
    "moduleId": "c-adv-m7",
    "title": "Leak-Free Array of Heap Strings",
    "difficulty": "Medium",
    "concepts": [
      "AddressSanitizer (ASan)",
      "Redzone"
    ],
    "statement": "Read `n` (`1..20`) words, duplicate each onto the heap in `char *words[20]`, print them in reverse order, and free every string cleanly.",
    "inputDescription": "`n`, then `n` words.",
    "outputDescription": "`n` words in reverse order, one per line.",
    "constraints": [
      "1 <= n <= 20."
    ],
    "samples": [
      {
        "input": "3\nalpha beta gamma",
        "output": "gamma\nbeta\nalpha",
        "explanation": "Sample 1 output for Leak-Free Array of Heap Strings"
      },
      {
        "input": "1\nsolo",
        "output": "solo",
        "explanation": "Sample 2 output for Leak-Free Array of Heap Strings"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    int n;\n    char *words[20] = {NULL};\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Allocate each word, print reverse, free all `n` pointers."
    ],
    "visualWalkthrough": [
      "Heap Layout under ASan: [REDZONE][a[0..3]: 16B][REDZONE]",
      "Bug: a[4] = 99;: Touches REDZONE -> ASan aborts: heap-buffer-overflow at line 7!"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    int n;\n    char *words[20] = {NULL};\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 20) return 1;\n    char buf[64];\n    for (int i = 0; i < n; i++) {\n        if (scanf(\"%63s\", buf) != 1) break;\n        size_t len = strlen(buf) + 1;\n        words[i] = malloc(len);\n        if (!words[i]) break;\n        memcpy(words[i], buf, len);\n    }\n    for (int i = n - 1; i >= 0; i--) if (words[i]) printf(\"%s\\n\", words[i]);\n    for (int i = 0; i < n; i++) free(words[i]);\n    return 0;\n}",
    "edgeCases": [
      "Free every `words[i]` in a loop (not just the outer array)."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p15",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "moduleId": "c-adv-m8",
    "title": "Single Unique Number via XOR",
    "difficulty": "Medium",
    "concepts": [
      "Bitwise XOR (`^`)",
      "Logical Right Shift"
    ],
    "statement": "Read `n` (`n` odd) integers where every element appears twice except one unique element. Find and print the unique element in $O(1)$ space using `^`.",
    "inputDescription": "`n`, then `n` integers.",
    "outputDescription": "The single unique integer.",
    "constraints": [
      "1 <= n <= 10000."
    ],
    "samples": [
      {
        "input": "5\n4 1 2 1 2",
        "output": "4",
        "explanation": "Sample 1 output for Single Unique Number via XOR"
      },
      {
        "input": "3\n9 7 9",
        "output": "7",
        "explanation": "Sample 2 output for Single Unique Number via XOR"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, x, ans = 0;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Loop `n` times: `ans ^= x;`.",
      "Print `ans`."
    ],
    "visualWalkthrough": [
      "a = 0b1010 (10), b = 0b1100 (12): a & b = 0b1000 (8)",
      "a | b: 0b1110 (14)",
      "a ^ b: 0b0110 (6)"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    int n, x, ans = 0;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    for (int i = 0; i < n; i++) { if (scanf(\"%d\", &x) == 1) ans ^= x; }\n    printf(\"%d\\n\", ans);\n    return 0;\n}",
    "edgeCases": [
      "`n == 1` returns that single number."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p16",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "moduleId": "c-adv-m8",
    "title": "RGB 24-Bit Color Packer",
    "difficulty": "Medium",
    "concepts": [
      "Bitmask"
    ],
    "statement": "Read three 8-bit channels `r g b` (`0..255`), pack them into one `uint32_t` as `(r << 16) | (g << 8) | b`, and print in uppercase hex `#%06X`.",
    "inputDescription": "Three integers `r g b`.",
    "outputDescription": "`#RRGGBB`.",
    "constraints": [
      "0 <= r, g, b <= 255."
    ],
    "samples": [
      {
        "input": "37 99 235",
        "output": "#2563EB",
        "explanation": "Sample 1 output for RGB 24-Bit Color Packer"
      },
      {
        "input": "0 255 16",
        "output": "#00FF10",
        "explanation": "Sample 2 output for RGB 24-Bit Color Packer"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int r, g, b;\n    if (scanf(\"%u %u %u\", &r, &g, &b) != 3) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Shift and OR channels, print `#%06X\\n`."
    ],
    "visualWalkthrough": [
      "flags = 0; flags |= (1u << 2);: 0b0100 (EXEC set)",
      "flags |= (1u << 0);: 0b0101 (READ + EXEC)",
      "flags &= ~(1u << 2);: 0b0001 (EXEC cleared)"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    unsigned int r, g, b;\n    if (scanf(\"%u %u %u\", &r, &g, &b) != 3) return 1;\n    uint32_t color = ((r & 0xFFu) << 16) | ((g & 0xFFu) << 8) | (b & 0xFFu);\n    printf(\"#%06X\\n\", color);\n    return 0;\n}",
    "edgeCases": [
      "Zero-pad with `%06X`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p17",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "moduleId": "c-adv-m8",
    "title": "Line Counter on `stdin` Stream",
    "difficulty": "Medium",
    "concepts": [
      "File Stream (`FILE *`)",
      "Truncation (`\"w\"`)"
    ],
    "statement": "Treat `stdin` as a `FILE *` stream: count total lines using `fgets` in a loop and print `Lines=<count>`.",
    "inputDescription": "Zero or more lines of text.",
    "outputDescription": "`Lines=<count>`",
    "constraints": [
      "Lines <= 255 chars."
    ],
    "samples": [
      {
        "input": "one\ntwo\nthree\n",
        "output": "Lines=3",
        "explanation": "Sample 1 output for Line Counter on `stdin` Stream"
      },
      {
        "input": "solo\n",
        "output": "Lines=1",
        "explanation": "Sample 2 output for Line Counter on `stdin` Stream"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char buf[256];\n    int lines = 0;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Loop on `fgets` returning non-NULL."
    ],
    "visualWalkthrough": [
      "FILE *fp = fopen(\"log.txt\", \"w\");: OS opens descriptor; stdio allocates write buffer",
      "fputs(\"Ready\\n\", fp);: Writes into memory buffer",
      "fclose(fp);: Flushes buffer to disk and releases descriptor"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    char buf[256];\n    int lines = 0;\n    while (fgets(buf, sizeof buf, stdin) != NULL) lines++;\n    printf(\"Lines=%d\\n\", lines);\n    return 0;\n}",
    "edgeCases": [
      "Empty input yields `Lines=0`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p18",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "moduleId": "c-adv-m8",
    "title": "Skip-Malformed CSV Sum",
    "difficulty": "Medium",
    "concepts": [
      "`sscanf`",
      "Scanset (`%31[^,]`)"
    ],
    "statement": "Read CSV lines `item,price` until EOF, ignoring malformed lines, and print `Valid=<cnt> Total=<sum:.2f>`.",
    "inputDescription": "Multiple lines.",
    "outputDescription": "`Valid=<cnt> Total=<sum:.2f>`",
    "constraints": [
      "Item <= 30 chars."
    ],
    "samples": [
      {
        "input": "Pen,1.50\n#comment\nBook,12.00\n",
        "output": "Valid=2 Total=13.50",
        "explanation": "Sample 1 output for Skip-Malformed CSV Sum"
      },
      {
        "input": "invalid\n",
        "output": "Valid=0 Total=0.00",
        "explanation": "Sample 2 output for Skip-Malformed CSV Sum"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char line[128], item[32]; double price = 0.0, total = 0.0; int cnt = 0;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Accumulate valid rows and print summary."
    ],
    "visualWalkthrough": [
      "fgets reads \"101,Asha,92.5\\n\": Full line isolated in buffer",
      "sscanf(line, \"%d,%31[^,],%lf\", ...): Returns 3 -> id=101, name=\"Asha\", score=92.5"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    char line[128], item[32]; double price = 0.0, total = 0.0; int cnt = 0;\n    while (fgets(line, sizeof line, stdin)) {\n        if (sscanf(line, \"%31[^,],%lf\", item, &price) == 2) { cnt++; total += price; }\n    }\n    printf(\"Valid=%d Total=%.2f\\n\", cnt, total);\n    return 0;\n}",
    "edgeCases": [
      "Comment lines starting with `#` fail `sscanf` cleanly."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p19",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "moduleId": "c-adv-m8",
    "title": "Binary Struct Record Persistence",
    "difficulty": "Medium",
    "concepts": [
      "Binary Serialization",
      "Fixed-Width Record"
    ],
    "statement": "Save `n` `Item { int id; char name[20]; double price; }` structs to `items.bin`, reload them, and print the most expensive item's `name`.",
    "inputDescription": "`n`, then `n` lines of `id name price`.",
    "outputDescription": "Most expensive item's name.",
    "constraints": [
      "1 <= n <= 20."
    ],
    "samples": [
      {
        "input": "2\n1 Pen 1.5\n2 Bag 45.0",
        "output": "Bag",
        "explanation": "Sample 1 output for Binary Struct Record Persistence"
      },
      {
        "input": "1\n9 Mug 8.0",
        "output": "Mug",
        "explanation": "Sample 2 output for Binary Struct Record Persistence"
      }
    ],
    "starterCode": "#include <stdio.h>\n\ntypedef struct { int id; char name[20]; double price; } Item;\n\nint main(void) {\n    int n; Item a[20] = {0}, b[20] = {0};\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Serialize `a`, deserialize `b`, print top name."
    ],
    "visualWalkthrough": [
      "fwrite(emps, sizeof(Emp), 2, fp);: Disk: [Emp0: 40B][Emp1: 40B] (total 80 bytes)",
      "fread(&e, sizeof(Emp), 1, fp);: Reads 40 bytes directly back into struct e"
    ],
    "referenceSolution": "#include <stdio.h>\n\ntypedef struct { int id; char name[20]; double price; } Item;\n\nint main(void) {\n    int n; Item a[20] = {0}, b[20] = {0};\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 20) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d %19s %lf\", &a[i].id, a[i].name, &a[i].price);\n    FILE *fp = fopen(\"items.bin\", \"wb\"); if (!fp) return 1;\n    fwrite(a, sizeof a[0], (size_t)n, fp); fclose(fp);\n    fp = fopen(\"items.bin\", \"rb\"); if (!fp) return 1;\n    size_t got = fread(b, sizeof b[0], (size_t)n, fp); fclose(fp);\n    size_t best = 0;\n    for (size_t i = 1; i < got; i++) if (b[i].price > b[best].price) best = i;\n    printf(\"%s\\n\", b[best].name);\n    return 0;\n}",
    "edgeCases": [
      "Zero-initialize structs with `{0}` before writing so padding bytes are deterministic."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p20",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-12",
    "moduleId": "c-adv-m8",
    "title": "In-Place Binary Record Update",
    "difficulty": "Medium",
    "concepts": [
      "Random Access (`fseek`)",
      "`errno` / `perror`"
    ],
    "statement": "Write `n` integers to `upd.bin`. Read `k` and `new_val`, seek directly to index `k` and overwrite it in-place, then rewind and print all `n` integers.",
    "inputDescription": "`n`, `n` ints, then `k new_val`.",
    "outputDescription": "Updated `n` integers.",
    "constraints": [
      "1 <= n <= 50, 0 <= k < n."
    ],
    "samples": [
      {
        "input": "4\n1 2 3 4\n1 99",
        "output": "1 99 3 4",
        "explanation": "Sample 1 output for In-Place Binary Record Update"
      },
      {
        "input": "2\n5 6\n0 10",
        "output": "10 6",
        "explanation": "Sample 2 output for In-Place Binary Record Update"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    int n, a[50], k, nv;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Write, seek, overwrite, rewind, read and print."
    ],
    "visualWalkthrough": [
      "fseek(fp, 2L * sizeof(Rec), SEEK_SET);: Cursor jumps directly to Record #2",
      "fwrite(&updated, sizeof(Rec), 1, fp);: Overwrites Record #2 in-place without touching #0 or #1"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    int n, a[50], k, nv;\n    if (scanf(\"%d\", &n) != 1 || n < 1 || n > 50) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    if (scanf(\"%d %d\", &k, &nv) != 2 || k < 0 || k >= n) return 1;\n    FILE *fp = fopen(\"upd.bin\", \"w+b\"); if (!fp) return 1;\n    fwrite(a, sizeof(int), (size_t)n, fp);\n    fseek(fp, (long)k * (long)sizeof(int), SEEK_SET);\n    fwrite(&nv, sizeof(int), 1, fp);\n    rewind(fp);\n    fread(a, sizeof(int), (size_t)n, fp); fclose(fp);\n    for (int i = 0; i < n; i++) printf(\"%d%s\", a[i], i == n - 1 ? \"\\n\" : \" \");\n    return 0;\n}",
    "edgeCases": [
      "Call `rewind(fp)` before reading back."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p21",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "moduleId": "c-adv-m9",
    "title": "Tail-Preserving Linked List Builder",
    "difficulty": "Medium",
    "concepts": [
      "Self-Referential Struct",
      "Head Pointer"
    ],
    "statement": "Maintain both `Node *head` and `Node *tail` to append `n` integers in $O(1)$ per item, preserving input order, then print and free all nodes.",
    "inputDescription": "`n`, then `n` integers.",
    "outputDescription": "`n` integers in original order.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "4\n1 2 3 4",
        "output": "1 2 3 4",
        "explanation": "Sample 1 output for Tail-Preserving Linked List Builder"
      },
      {
        "input": "2\n9 5",
        "output": "9 5",
        "explanation": "Sample 2 output for Tail-Preserving Linked List Builder"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Append each node at `tail`, traverse, free."
    ],
    "visualWalkthrough": [
      "Node *head = NULL;: head -> NULL",
      "push_front(&head, 10);: head -> [10 | NULL]",
      "push_front(&head, 20);: head -> [20 | *] -> [10 | NULL]"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\n\nint main(void) {\n    int n, x; Node *head = NULL, *tail = NULL;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node *nd = malloc(sizeof *nd); if (!nd) break;\n        nd->data = x; nd->next = NULL;\n        if (!head) head = tail = nd; else { tail->next = nd; tail = nd; }\n    }\n    for (Node *c = head; c; c = c->next) printf(\"%d%s\", c->data, c->next ? \" \" : \"\\n\");\n    while (head) { Node *nx = head->next; free(head); head = nx; }\n    return 0;\n}",
    "edgeCases": [
      "First node sets both `head` and `tail`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p22",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "moduleId": "c-adv-m9",
    "title": "Reverse Linked List In-Place",
    "difficulty": "Medium",
    "concepts": [
      "Indirect-Pointer Deletion (`Node **pp`)"
    ],
    "statement": "Build a tail-appended list of `n` ints, reverse its `next` pointers in-place via `Node *reverse_list(Node *head)`, print, and free.",
    "inputDescription": "`n`, then `n` ints.",
    "outputDescription": "Reversed list.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "4\n1 2 3 4",
        "output": "4 3 2 1",
        "explanation": "Sample 1 output for Reverse Linked List In-Place"
      },
      {
        "input": "1\n8",
        "output": "8",
        "explanation": "Sample 2 output for Reverse Linked List In-Place"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\nNode *reverse_list(Node *head) {\n    // TODO\n    return head;\n}\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1) return 1;\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Implement `reverse_list`, print, free."
    ],
    "visualWalkthrough": [
      "List: 10 -> 20 -> 30, delete 20: pp starts at &head (*pp = 10)",
      "Advance pp = &(*pp)->next: *pp = 20 (MATCH!)",
      "dead = *pp; *pp = dead->next; free(dead);: 10->next now points directly to 30; 20 freed!"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\nNode *reverse_list(Node *head) {\n    Node *prev = NULL, *cur = head;\n    while (cur) { Node *nx = cur->next; cur->next = prev; prev = cur; cur = nx; }\n    return prev;\n}\n\nint main(void) {\n    int n, x; Node *h = NULL, *tl = NULL;\n    if (scanf(\"%d\", &n) != 1) return 1;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x); Node *nd = malloc(sizeof *nd); if (!nd) break;\n        nd->data = x; nd->next = NULL;\n        if (!h) h = tl = nd; else { tl->next = nd; tl = nd; }\n    }\n    h = reverse_list(h);\n    for (Node *c = h; c; c = c->next) printf(\"%d%s\", c->data, c->next ? \" \" : \"\\n\");\n    while (h) { Node *nx = h->next; free(h); h = nx; }\n    return 0;\n}",
    "edgeCases": [
      "Single-node list."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p23",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "moduleId": "c-adv-m9",
    "title": "Balanced Parentheses Checker",
    "difficulty": "Medium",
    "concepts": [
      "Stack Underflow"
    ],
    "statement": "Read a string of `()[]{}` (max 100 chars). Print `VALID` if properly balanced using a `char` stack, else `INVALID`.",
    "inputDescription": "Bracket string.",
    "outputDescription": "`VALID` or `INVALID`.",
    "constraints": [
      "1 <= len <= 100."
    ],
    "samples": [
      {
        "input": "({[]})",
        "output": "VALID",
        "explanation": "Sample 1 output for Balanced Parentheses Checker"
      },
      {
        "input": "([)]",
        "output": "INVALID",
        "explanation": "Sample 2 output for Balanced Parentheses Checker"
      }
    ],
    "starterCode": "#include <stdio.h>\n\nint main(void) {\n    char s[105], st[105]; int top = 0;\n    if (scanf(\"%100s\", s) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Scan string, validate matches, verify `top == 0` at end."
    ],
    "visualWalkthrough": [
      "push(10), push(20): data=[10, 20], len=2 (top=20)",
      "pop(&out): out=20, len=1 (top=10)"
    ],
    "referenceSolution": "#include <stdio.h>\n\nint main(void) {\n    char s[105], st[105]; int top = 0, ok = 1;\n    if (scanf(\"%100s\", s) != 1) return 1;\n    for (int i = 0; s[i] && ok; i++) {\n        char c = s[i];\n        if (c == '(' || c == '[' || c == '{') st[top++] = c;\n        else {\n            if (top == 0) { ok = 0; break; }\n            char o = st[--top];\n            if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) ok = 0;\n        }\n    }\n    printf(\"%s\\n\", (ok && top == 0) ? \"VALID\" : \"INVALID\");\n    return 0;\n}",
    "edgeCases": [
      "Unclosed opening bracket like `((` is `INVALID`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p24",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "moduleId": "c-adv-m9",
    "title": "Rolling Last-K Buffer (Overwrite Oldest)",
    "difficulty": "Medium",
    "concepts": [
      "Ring Buffer (Circular Queue)"
    ],
    "statement": "Maintain a ring buffer of capacity `k` (`1..20`). Read `n` integers; if full, dequeue the oldest before enqueuing the newest. Print the final `<= k` items in FIFO order.",
    "inputDescription": "`k n`, then `n` integers.",
    "outputDescription": "Last `min(n, k)` integers in arrival order.",
    "constraints": [
      "1 <= k <= 20, 1 <= n <= 100."
    ],
    "samples": [
      {
        "input": "3 5\n1 2 3 4 5",
        "output": "3 4 5",
        "explanation": "Sample 1 output for Rolling Last-K Buffer (Overwrite Oldest)"
      },
      {
        "input": "4 2\n7 8",
        "output": "7 8",
        "explanation": "Sample 2 output for Rolling Last-K Buffer (Overwrite Oldest)"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t k; int n;\n    if (scanf(\"%zu %d\", &k, &n) != 2) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Stream inputs into ring buffer, drain and print, free."
    ],
    "visualWalkthrough": [
      "cap=3: enqueue(10), enqueue(20), enqueue(30): [10, 20, 30], head=0, count=3 (FULL)",
      "dequeue() -> 10: [_, 20, 30], head=1, count=2",
      "enqueue(40): tail=(1+2)%3=0 -> [40, 20, 30], head=1, count=3"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t k; int n, x;\n    if (scanf(\"%zu %d\", &k, &n) != 2 || k == 0) return 1;\n    int *buf = malloc(k * sizeof *buf); if (!buf) return 1;\n    size_t head = 0, count = 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (count == k) { head = (head + 1) % k; count--; }\n        buf[(head + count) % k] = x; count++;\n    }\n    for (size_t i = 0; i < count; i++) printf(\"%d%s\", buf[(head + i) % k], i == count - 1 ? \"\\n\" : \" \");\n    free(buf);\n    return 0;\n}",
    "edgeCases": [
      "`n < k` prints only `n` items."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p25",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "moduleId": "c-adv-m9",
    "title": "Generic Array Reverse (`reverse_any`)",
    "difficulty": "Medium",
    "concepts": [
      "Type-Erased Generic (`void *`)"
    ],
    "statement": "Write `void reverse_any(void *base, size_t n, size_t esz)` and use it to reverse an array of `n` `double`s.",
    "inputDescription": "`n`, then `n` doubles.",
    "outputDescription": "Reversed doubles to 1 decimal place.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "3\n1.5 2.5 3.5",
        "output": "3.5 2.5 1.5",
        "explanation": "Sample 1 output for Generic Array Reverse (`reverse_any`)"
      },
      {
        "input": "1\n9.0",
        "output": "9.0",
        "explanation": "Sample 2 output for Generic Array Reverse (`reverse_any`)"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nvoid reverse_any(void *base, size_t n, size_t esz) {\n    // TODO\n}\n\nint main(void) {\n    int n; double a[50]; if (scanf(\"%d\", &n) != 1) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%lf\", &a[i]);\n    reverse_any(a, (size_t)n, sizeof a[0]);\n    for (int i = 0; i < n; i++) printf(\"%.1f%s\", a[i], i == n - 1 ? \"\\n\" : \" \");\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Implement `reverse_any` with `unsigned char *`."
    ],
    "visualWalkthrough": [
      "void *base, size_t elem_size = 8: Cast to unsigned char *bytes = base",
      "Locate element i=2: bytes + 2 * 8 = byte offset 16"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nvoid reverse_any(void *base, size_t n, size_t esz) {\n    unsigned char *p = base, *tmp = malloc(esz);\n    if (!tmp) return;\n    for (size_t l = 0, r = n ? n - 1 : 0; l < r; l++, r--) {\n        memcpy(tmp, p + l * esz, esz);\n        memcpy(p + l * esz, p + r * esz, esz);\n        memcpy(p + r * esz, tmp, esz);\n    }\n    free(tmp);\n}\n\nint main(void) {\n    int n; double a[50]; if (scanf(\"%d\", &n) != 1 || n < 1 || n > 50) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%lf\", &a[i]);\n    reverse_any(a, (size_t)n, sizeof a[0]);\n    for (int i = 0; i < n; i++) printf(\"%.1f%s\", a[i], i == n - 1 ? \"\\n\" : \" \");\n    return 0;\n}",
    "edgeCases": [
      "Allocate a temp buffer of `esz` bytes (or small stack buffer) for swapping."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p26",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-13",
    "moduleId": "c-adv-m9",
    "title": "Namespaced Library Prefix Convention",
    "difficulty": "Medium",
    "concepts": [
      "Opaque Pointer (PIMPL in C)"
    ],
    "statement": "Implement `cv_stack_create`, `cv_stack_push`, `cv_stack_size`, and `cv_stack_destroy` (using `cv_` prefix to prevent symbol collisions). Push `n` items and print `Size=<n>`.",
    "inputDescription": "Integer `n` (`0..50`).",
    "outputDescription": "`Size=<n>`",
    "constraints": [
      "0 <= n <= 50."
    ],
    "samples": [
      {
        "input": "5",
        "output": "Size=5",
        "explanation": "Sample 1 output for Namespaced Library Prefix Convention"
      },
      {
        "input": "0",
        "output": "Size=0",
        "explanation": "Sample 2 output for Namespaced Library Prefix Convention"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct CvStack CvStack;\n// TODO\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1) return 1;\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Create, push `n` ints, print size, destroy."
    ],
    "visualWalkthrough": [
      "intstack.h (Public API): typedef struct IntStack IntStack; + create/push/pop/destroy",
      "intstack.c (Private Impl): Defines struct IntStack fields + static helpers"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct CvStack CvStack;\nstruct CvStack { int *data; size_t len, cap; };\nCvStack *cv_stack_create(void) { return calloc(1, sizeof(CvStack)); }\nint cv_stack_push(CvStack *s, int v) {\n    if (!s) return 0;\n    if (s->len == s->cap) { size_t nc = s->cap ? s->cap * 2 : 4; int *t = realloc(s->data, nc * sizeof *t); if (!t) return 0; s->data = t; s->cap = nc; }\n    s->data[s->len++] = v; return 1;\n}\nsize_t cv_stack_size(const CvStack *s) { return s ? s->len : 0; }\nvoid cv_stack_destroy(CvStack **s) { if (s && *s) { free((*s)->data); free(*s); *s = NULL; } }\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1) return 1;\n    CvStack *s = cv_stack_create();\n    for (int i = 0; i < n; i++) cv_stack_push(s, i);\n    printf(\"Size=%zu\\n\", cv_stack_size(s));\n    cv_stack_destroy(&s);\n    return 0;\n}",
    "edgeCases": [
      "`n == 0` still destroys cleanly."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p27",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "moduleId": "c-adv-m10",
    "title": "Status-to-Message UI Mapper",
    "difficulty": "Medium",
    "concepts": [
      "Layered Architecture"
    ],
    "statement": "Write `const char *tx_status_str(TxStatus s)` mapping `0->OK`, `1->INVALID_AMOUNT`, `2->INSUFFICIENT_FUNDS`, else `UNKNOWN`. Read `code` and print the string.",
    "inputDescription": "Integer `code`.",
    "outputDescription": "Human-readable status label.",
    "constraints": [
      "Any integer."
    ],
    "samples": [
      {
        "input": "0",
        "output": "OK",
        "explanation": "Sample 1 output for Status-to-Message UI Mapper"
      },
      {
        "input": "2",
        "output": "INSUFFICIENT_FUNDS",
        "explanation": "Sample 2 output for Status-to-Message UI Mapper"
      }
    ],
    "starterCode": "#include <stdio.h>\n\ntypedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus;\nconst char *tx_status_str(TxStatus s) {\n    // TODO\n    return \"UNKNOWN\";\n}\n\nint main(void) {\n    int c; if (scanf(\"%d\", &c) != 1) return 1;\n    printf(\"%s\\n\", tx_status_str((TxStatus)c));\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Implement `tx_status_str`."
    ],
    "visualWalkthrough": [
      "CLI Layer (main.c): Parses user input -> calls domain API",
      "Domain Layer (bank.c): Validates balance & rules -> returns Status enum",
      "Storage Layer (store.c): Persists fixed-width struct to binary file"
    ],
    "referenceSolution": "#include <stdio.h>\n\ntypedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus;\nconst char *tx_status_str(TxStatus s) {\n    switch (s) {\n        case TX_OK: return \"OK\";\n        case TX_BAD_AMT: return \"INVALID_AMOUNT\";\n        case TX_LOW_FUNDS: return \"INSUFFICIENT_FUNDS\";\n        default: return \"UNKNOWN\";\n    }\n}\n\nint main(void) {\n    int c; if (scanf(\"%d\", &c) != 1) return 1;\n    printf(\"%s\\n\", tx_status_str((TxStatus)c));\n    return 0;\n}",
    "edgeCases": [
      "Unknown status codes return `\"UNKNOWN\"`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p28",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "moduleId": "c-adv-m10",
    "title": "Compact Tombstones to New File",
    "difficulty": "Medium",
    "concepts": [
      "Tombstone (Soft Delete)"
    ],
    "statement": "Given `n` records where each input is `id active`, write all to `raw.bin`, then compact only `active == 1` into `clean.bin` and print the compacted IDs (or `EMPTY`).",
    "inputDescription": "`n`, then `n` pairs `id active`.",
    "outputDescription": "Live IDs space-separated or `EMPTY`.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "4\n10 1\n20 0\n30 1\n40 0",
        "output": "10 30",
        "explanation": "Sample 1 output for Compact Tombstones to New File"
      },
      {
        "input": "2\n1 0\n2 0",
        "output": "EMPTY",
        "explanation": "Sample 2 output for Compact Tombstones to New File"
      }
    ],
    "starterCode": "#include <stdio.h>\n\ntypedef struct { int id; int active; } Rec;\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Write `raw.bin`, copy live records to `clean.bin`, read `clean.bin` and print."
    ],
    "visualWalkthrough": [
      "In-Memory Index: [{id:101, off:0}, {id:105, off:48}, {id:112, off:96}]",
      "Soft-delete id=105: fseek(fp, 48, SEEK_SET) -> set active=0 -> fwrite in-place!"
    ],
    "referenceSolution": "#include <stdio.h>\n\ntypedef struct { int id; int active; } Rec;\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1 || n < 1) return 1;\n    FILE *fp = fopen(\"raw.bin\", \"wb\"); if (!fp) return 1;\n    for (int i = 0; i < n; i++) { Rec r = {0}; scanf(\"%d %d\", &r.id, &r.active); fwrite(&r, sizeof r, 1, fp); }\n    fclose(fp);\n    FILE *in = fopen(\"raw.bin\", \"rb\"), *out = fopen(\"clean.bin\", \"w+b\");\n    if (!in || !out) { if (in) fclose(in); if (out) fclose(out); return 1; }\n    Rec r = {0}; int cnt = 0;\n    while (fread(&r, sizeof r, 1, in) == 1) if (r.active) { fwrite(&r, sizeof r, 1, out); cnt++; }\n    fclose(in); rewind(out);\n    if (cnt == 0) printf(\"EMPTY\\n\");\n    else { int i = 0; while (fread(&r, sizeof r, 1, out) == 1) printf(\"%d%s\", r.id, ++i == cnt ? \"\\n\" : \" \"); }\n    fclose(out);\n    return 0;\n}",
    "edgeCases": [
      "All deleted outputs `EMPTY`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p29",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "moduleId": "c-adv-m10",
    "title": "Bounded Range Menu Parser",
    "difficulty": "Medium",
    "concepts": [
      "`strtol` Validation"
    ],
    "statement": "Read lines until EOF. Count how many lines are valid strict integers in `[1, 5]` and print `ValidMenu=<cnt>`.",
    "inputDescription": "Multiple lines.",
    "outputDescription": "`ValidMenu=<cnt>`",
    "constraints": [
      "Up to 100 lines."
    ],
    "samples": [
      {
        "input": "1\nabc\n6\n3\n",
        "output": "ValidMenu=2",
        "explanation": "Sample 1 output for Bounded Range Menu Parser"
      },
      {
        "input": "0\n9\n",
        "output": "ValidMenu=0",
        "explanation": "Sample 2 output for Bounded Range Menu Parser"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n\nint main(void) {\n    char buf[128]; int cnt = 0;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Loop `fgets`, tally valid choices."
    ],
    "visualWalkthrough": [
      "Input: \"42xyz\": strtol parses 42, sets end -> \"xyz\" (*end != '\\0' -> REJECTED)",
      "Input: \"42\": strtol parses 42, sets end -> \"\\0\", errno==0 -> ACCEPTED"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n\nint main(void) {\n    char buf[128]; int cnt = 0;\n    while (fgets(buf, sizeof buf, stdin)) {\n        errno = 0; char *end = NULL;\n        long v = strtol(buf, &end, 10);\n        if (end != buf && (*end == '\\0' || *end == '\\n' || *end == '\\r') && errno != ERANGE && v >= 1 && v <= 5) cnt++;\n    }\n    printf(\"ValidMenu=%d\\n\", cnt);\n    return 0;\n}",
    "edgeCases": [
      "`1a` must be rejected."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p30",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "moduleId": "c-adv-m10",
    "title": "Byte-Stream Checksum Calculator",
    "difficulty": "Medium",
    "concepts": [
      "Magic Number",
      "Checksum"
    ],
    "statement": "Write `uint32_t checksum_bytes(const void *data, size_t n)` computing `(sum of all bytes) % 65521u`. Read a word and print its checksum.",
    "inputDescription": "One word (max 60 chars).",
    "outputDescription": "Unsigned checksum.",
    "constraints": [
      "1 <= len <= 60."
    ],
    "samples": [
      {
        "input": "ABC",
        "output": "198",
        "explanation": "Sample 1 output for Byte-Stream Checksum Calculator"
      },
      {
        "input": "A",
        "output": "65",
        "explanation": "Sample 2 output for Byte-Stream Checksum Calculator"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n\nuint32_t checksum_bytes(const void *data, size_t n) {\n    // TODO\n    return 0;\n}\n\nint main(void) {\n    char s[64]; if (scanf(\"%60s\", s) != 1) return 1;\n    printf(\"%u\\n\", checksum_bytes(s, strlen(s)));\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Sum bytes modulo `65521u`."
    ],
    "visualWalkthrough": [
      "File Byte 0..15: Header: magic=0x43564442 | ver=1 | count=2 | checksum=0x...",
      "Load Verification: Check magic & version -> mismatch? Reject cleanly without reading garbage!"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n\nuint32_t checksum_bytes(const void *data, size_t n) {\n    const unsigned char *p = data;\n    uint32_t sum = 0;\n    for (size_t i = 0; i < n; i++) sum = (sum + p[i]) % 65521u;\n    return sum;\n}\n\nint main(void) {\n    char s[64]; if (scanf(\"%60s\", s) != 1) return 1;\n    printf(\"%u\\n\", checksum_bytes(s, strlen(s)));\n    return 0;\n}",
    "edgeCases": [
      "Cast to `const unsigned char *` so bytes are `0..255`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p31",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "moduleId": "c-adv-m10",
    "title": "Zero-Warning Clean Rewrite",
    "difficulty": "Medium",
    "concepts": [
      "Row-Major Cache Hit"
    ],
    "statement": "Read `size_t n` (`1..50`) and `n` ints, compute sum with matching `size_t` loop index (no signed/unsigned comparison warnings under `-Wall -Wextra`), and print the sum.",
    "inputDescription": "`n`, then `n` ints.",
    "outputDescription": "Sum.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "3\n4 5 6",
        "output": "15",
        "explanation": "Sample 1 output for Zero-Warning Clean Rewrite"
      },
      {
        "input": "2\n-3 3",
        "output": "0",
        "explanation": "Sample 2 output for Zero-Warning Clean Rewrite"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stddef.h>\n\nint main(void) {\n    size_t n = 0;\n    if (scanf(\"%zu\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Match `i` and `n` types cleanly."
    ],
    "visualWalkthrough": [
      "Compile Gate: gcc -std=c11 -Wall -Wextra -Werror",
      "Sanitizer Gate: -g -fsanitize=address,undefined -> 0 errors",
      "Release Build: -O2 -DNDEBUG after all tests pass"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stddef.h>\n\nint main(void) {\n    size_t n = 0;\n    if (scanf(\"%zu\", &n) != 1 || n > 50) return 1;\n    long long sum = 0;\n    for (size_t i = 0; i < n; i++) { int x = 0; if (scanf(\"%d\", &x) == 1) sum += x; }\n    printf(\"%lld\\n\", sum);\n    return 0;\n}",
    "edgeCases": [
      "Zero compiler warnings under `-Wall -Wextra -Wconversion`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  },
  {
    "id": "c-adv-p32",
    "courseSlug": "c-pointers",
    "sectionId": "c-pointers-stage-14",
    "moduleId": "c-adv-m10",
    "title": "Audit & Fix 3-Bug Mini-Program",
    "difficulty": "Medium",
    "concepts": [
      "Ownership Contract"
    ],
    "statement": "Write a clean, leak-free, bounds-checked program that reads `n` (`1..50`) ints into a heap array, sorts them ascending with `qsort`, prints the median (`a[n/2]`), and frees the array.",
    "inputDescription": "`n`, then `n` ints.",
    "outputDescription": "`a[n/2]` after sorting.",
    "constraints": [
      "1 <= n <= 50."
    ],
    "samples": [
      {
        "input": "5\n9 1 5 3 7",
        "output": "5",
        "explanation": "Sample 1 output for Audit & Fix 3-Bug Mini-Program"
      },
      {
        "input": "3\n10 2 8",
        "output": "8",
        "explanation": "Sample 2 output for Audit & Fix 3-Bug Mini-Program"
      }
    ],
    "starterCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1) return 1;\n    // TODO\n    return 0;\n}",
    "hints": [
      "Check boundary conditions.",
      "Compile with -Wall -Wextra -Werror."
    ],
    "expectedSteps": [
      "Allocate, read, `qsort`, print `a[n/2]`, `free(a)`."
    ],
    "visualWalkthrough": [
      "Ownership Audit: Every malloc/calloc has 1 matching free on all paths",
      "Bounds Audit: All buffers use sizeof/len; zero gets/strcpy/atoi",
      "I/O Audit: All FILE* checked, flushed, closed; binary headers validated"
    ],
    "referenceSolution": "#include <stdio.h>\n#include <stdlib.h>\n\nint cmp(const void *a, const void *b) { int x = *(const int *)a, y = *(const int *)b; return (x > y) - (x < y); }\n\nint main(void) {\n    int n; if (scanf(\"%d\", &n) != 1 || n < 1 || n > 50) return 1;\n    int *a = malloc((size_t)n * sizeof *a); if (!a) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    qsort(a, (size_t)n, sizeof *a, cmp);\n    printf(\"%d\\n\", a[n / 2]);\n    free(a);\n    return 0;\n}",
    "edgeCases": [
      "Overflow-safe comparator + `free(a)`."
    ],
    "completionCriteria": "Self-reported after tracing memory/pointer invariants in C11."
  }
];

export const C_ADVANCED_QUIZZES: QuizQuestion[] = [
  {
    "id": "c-adv-q01",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "In the example code above, what is the value of `x` after `*p = 42;`?",
    "codeSnippet": "#include <stdio.h>\n\nint main(void) {\n    int x = 10;\n    int *p = &x;\n    *p = 42;\n    printf(\"x=%d *p=%d addr=%p\\n\", x, *p, (void *)p);\n    return 0;\n}",
    "options": [
      "10",
      "42",
      "The address of p",
      "Undefined"
    ],
    "correctIndex": 1,
    "explanation": "`p` points to `x`, so writing through `*p` updates `x` directly to `42`."
  },
  {
    "id": "c-adv-q02",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "In `int* x, y;`, what is the type of `y`?",
    "codeSnippet": "#include <stdio.h>\n\nvoid print_if_present(const int *p) {\n    if (p == NULL) {\n        printf(\"No value\\n\");\n        return;\n    }\n    printf(\"Value = %d\\n\", *p);\n}\n\nint main(void) {\n    int x = 77;\n    int *p = NULL;\n    print_if_present(p);\n    p = &x;\n    print_if_present(p);\n    return 0;\n}",
    "options": [
      "`int *`",
      "`int`",
      "`void *`",
      "`int **`"
    ],
    "correctIndex": 1,
    "explanation": "Only `x` has the `*` declarator; `y` is a plain `int`."
  },
  {
    "id": "c-adv-q03",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "If `double *p` holds address `0x4000` and `sizeof(double) == 8`, what address does `p + 3` hold?",
    "codeSnippet": "#include <stdio.h>\n#include <stddef.h>\n\nint main(void) {\n    int a[4] = {10, 20, 30, 40};\n    int *end = a + 4; // One-past-the-end sentinel\n    int sum = 0;\n    for (int *p = a; p < end; p++) sum += *p;\n    printf(\"Sum=%d Elements=%td\\n\", sum, end - a);\n    return 0;\n}",
    "options": [
      "0x4003",
      "0x4018",
      "0x400C",
      "0x4024"
    ],
    "correctIndex": 1,
    "explanation": "`3 * 8 = 24 = 0x18`, so `0x4000 + 0x18 = 0x4018`."
  },
  {
    "id": "c-adv-q04",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "Inside `void foo(int a[100])`, what does `sizeof(a)` return on a 64-bit system?",
    "codeSnippet": "#include <stdio.h>\n\nint row_sum(const int (*row)[3]) {\n    return (*row)[0] + (*row)[1] + (*row)[2];\n}\n\nint main(void) {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf(\"Row 0=%d Row 1=%d\\n\", row_sum(&m[0]), row_sum(&m[1]));\n    return 0;\n}",
    "options": [
      "400",
      "100",
      "8 (the size of an `int *` pointer)",
      "4"
    ],
    "correctIndex": 2,
    "explanation": "Function parameter `int a[100]` is adjusted by the compiler to `int *a`, whose size is 8 bytes on 64-bit."
  },
  {
    "id": "c-adv-q05",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "If `Student *p = &s;`, which expression is equivalent to `p->id`?",
    "codeSnippet": "#include <stdio.h>\n\nvoid swap(int *x, int *y) {\n    int tmp = *x;\n    *x = *y;\n    *y = tmp;\n}\n\nint main(void) {\n    int a = 3, b = 8;\n    swap(&a, &b);\n    printf(\"a=%d b=%d\\n\", a, b);\n    return 0;\n}",
    "options": [
      "`*p.id`",
      "`(*p).id`",
      "`&p.id`",
      "`p.id`"
    ],
    "correctIndex": 1,
    "explanation": "Dot `.` has higher precedence than `*`, so parentheses `(*p).id` are required—and `p->id` is its clean shorthand."
  },
  {
    "id": "c-adv-q06",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "Given `const int *p = &x;`, which statement is LEGAL?",
    "codeSnippet": "#include <stdio.h>\n\nint sum_readonly(const int *arr, int n) {\n    int s = 0;\n    for (int i = 0; i < n; i++) s += arr[i];\n    return s;\n}\n\nint main(void) {\n    int nums[3] = {4, 5, 6};\n    printf(\"Sum = %d\\n\", sum_readonly(nums, 3));\n    return 0;\n}",
    "options": [
      "`*p = 10;`",
      "`p = &y;`",
      "`(*p)++;`",
      "None of the above"
    ],
    "correctIndex": 1,
    "explanation": "The `int` is `const`, not the pointer `p`, so redirecting `p = &y` is legal."
  },
  {
    "id": "c-adv-q07",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m6",
    "topic": "Pointers & Indirection Mastery",
    "prompt": "If `int x = 7; int *p = &x; int **pp = &p;`, what is `**pp`?",
    "codeSnippet": "#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nint apply(int a, int b, int (*op)(int, int)) {\n    return op(a, b);\n}\n\nint main(void) {\n    printf(\"Add=%d Mul=%d\\n\", apply(4, 5, add), apply(4, 5, mul));\n    return 0;\n}",
    "options": [
      "Address of `p`",
      "Address of `x`",
      "7",
      "Compile error"
    ],
    "correctIndex": 2,
    "explanation": "`*pp` yields `p` (`&x`), and `**pp` yields `*p` (`7`)."
  },
  {
    "id": "c-adv-q08",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "Which memory region survives after the function that allocated it returns?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int stack_val = 10;\n    int *heap_val = malloc(sizeof *heap_val);\n    if (!heap_val) return 1;\n    *heap_val = 20;\n    printf(\"Stack=%d Heap=%d\\n\", stack_val, *heap_val);\n    free(heap_val);\n    heap_val = NULL;\n    return 0;\n}",
    "options": [
      "Automatic stack locals",
      "Heap allocations (until `free`d)",
      "Function parameters",
      "Register hints"
    ],
    "correctIndex": 1,
    "explanation": "Heap blocks persist until explicitly released with `free()` (or process termination)."
  },
  {
    "id": "c-adv-q09",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "What is the key behavioral difference between `malloc(n * sizeof(int))` and `calloc(n, sizeof(int))`?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t n = 5;\n    int *counts = calloc(n, sizeof *counts);\n    if (!counts) return 1;\n    counts[2] += 1;\n    for (size_t i = 0; i < n; i++) printf(\"%d \", counts[i]);\n    printf(\"\\n\");\n    free(counts);\n    return 0;\n}",
    "options": [
      "`calloc` allocates on the stack",
      "`calloc` zero-initializes all bytes and checks `n * size` overflow",
      "`malloc` frees memory automatically",
      "They are identical"
    ],
    "correctIndex": 1,
    "explanation": "`calloc` zeroes allocated memory and protects against `count * size` overflow."
  },
  {
    "id": "c-adv-q10",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "If `realloc(p, new_size)` fails and returns `NULL`, what happens to the original block pointed to by `p`?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t cap = 2, len = 0;\n    int *a = malloc(cap * sizeof *a);\n    if (!a) return 1;\n    for (int v = 1; v <= 5; v++) {\n        if (len == cap) {\n            size_t new_cap = cap * 2;\n            int *tmp = realloc(a, new_cap * sizeof *a);\n            if (!tmp) { free(a); return 1; }\n            a = tmp;\n            cap = new_cap;\n        }\n        a[len++] = v * 10;\n    }\n    printf(\"len=%zu cap=%zu last=%d\\n\", len, cap, a[len - 1]);\n    free(a);\n    return 0;\n}",
    "options": [
      "It is automatically freed",
      "It remains allocated and untouched",
      "It is zeroed out",
      "It moves to the stack"
    ],
    "correctIndex": 1,
    "explanation": "The original block stays valid and must still be freed by the caller."
  },
  {
    "id": "c-adv-q11",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "What does `free(NULL);` do in standard C?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\nint process(int n) {\n    int *buf = malloc((size_t)n * sizeof *buf);\n    if (!buf) return -1;\n    int rc = 0;\n    if (n <= 0) { rc = -1; goto cleanup; }\n    buf[0] = 42;\n    rc = buf[0];\ncleanup:\n    free(buf);\n    buf = NULL;\n    return rc;\n}\n\nint main(void) {\n    printf(\"%d\\n\", process(4));\n    return 0;\n}",
    "options": [
      "Crashes with segfault",
      "Does nothing (guaranteed safe no-op)",
      "Frees all heap memory",
      "Undefined Behavior"
    ],
    "correctIndex": 1,
    "explanation": "The C standard explicitly guarantees `free(NULL)` performs no action."
  },
  {
    "id": "c-adv-q12",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "Which function MUST you use to shift `a[0..3]` right into `a[1..4]`?",
    "codeSnippet": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int a[5] = {10, 20, 30, 40, 0};\n    memmove(a + 1, a, 4 * sizeof *a); // Overlap-safe shift right\n    a[0] = 5;\n    for (int i = 0; i < 5; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}",
    "options": [
      "`memcpy`",
      "`memmove`",
      "`memset`",
      "`strcpy`"
    ],
    "correctIndex": 1,
    "explanation": "Source and destination overlap, making `memcpy` Undefined Behavior; `memmove` handles overlaps safely."
  },
  {
    "id": "c-adv-q13",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "Why is `1 << 32` Undefined Behavior on a 32-bit `int`?",
    "codeSnippet": "#include <stdio.h>\n#include <limits.h>\n#include <stdbool.h>\n\nbool safe_add(int a, int b, int *out) {\n    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) return false;\n    *out = a + b;\n    return true;\n}\n\nint main(void) {\n    int res = 0;\n    printf(\"Overflow=%d\\n\", !safe_add(INT_MAX, 1, &res));\n    return 0;\n}",
    "options": [
      "`1` is signed",
      "Shifting by `>=` the bit-width of the left operand is UB in C",
      "Left shift only works on `char`",
      "It wraps to 1"
    ],
    "correctIndex": 1,
    "explanation": "Shift counts must be strictly in `[0, width - 1]`."
  },
  {
    "id": "c-adv-q14",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m7",
    "topic": "Dynamic Memory & Undefined Behavior Defense",
    "prompt": "Which GCC flags enable both AddressSanitizer and UndefinedBehaviorSanitizer with line numbers?",
    "codeSnippet": "// Build: gcc -std=c11 -g -Wall -Wextra -fsanitize=address,undefined clean.c -o clean\n#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *a = calloc(4, sizeof *a);\n    if (!a) return 1;\n    for (int i = 0; i < 4; i++) a[i] = i + 1;\n    printf(\"Clean sum = %d\\n\", a[0] + a[1] + a[2] + a[3]);\n    free(a);\n    return 0;\n}",
    "options": [
      "`-O3 -lm`",
      "`-g -fsanitize=address,undefined`",
      "`-Wall -c`",
      "`-static`"
    ],
    "correctIndex": 1,
    "explanation": "`-g` preserves line info while `-fsanitize=address,undefined` instruments memory and UB checks."
  },
  {
    "id": "c-adv-q15",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m8",
    "topic": "Bitwise Operations & File I/O Systems",
    "prompt": "What is `10u ^ 10u`?",
    "codeSnippet": "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t a = 10u, b = 12u;\n    printf(\"AND=%u OR=%u XOR=%u SHL=%u SHR=%u\\n\",\n           a & b, a | b, a ^ b, a << 1, a >> 1);\n    return 0;\n}",
    "options": [
      "10",
      "20",
      "0",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "Any value XORed with itself cancels every bit to `0`."
  },
  {
    "id": "c-adv-q16",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m8",
    "topic": "Bitwise Operations & File I/O Systems",
    "prompt": "Which operation clears bit `k` of `uint32_t f` without affecting any other bits?",
    "codeSnippet": "#include <stdio.h>\n#include <stdint.h>\n\n#define PERM_READ  (1u << 0)\n#define PERM_WRITE (1u << 1)\n#define PERM_EXEC  (1u << 2)\n\nint main(void) {\n    uint32_t p = PERM_READ | PERM_WRITE;\n    p ^= PERM_EXEC;       // toggle EXEC on\n    p &= ~PERM_WRITE;     // clear WRITE\n    printf(\"R=%d W=%d X=%d\\n\", (p & PERM_READ) != 0, (p & PERM_WRITE) != 0, (p & PERM_EXEC) != 0);\n    return 0;\n}",
    "options": [
      "`f |= (1u << k)`",
      "`f &= ~(1u << k)`",
      "`f &= !(1u << k)`",
      "`f ^= (1u << k)`"
    ],
    "correctIndex": 1,
    "explanation": "`~(1u << k)` has 0 at bit `k` and 1s everywhere else, so `&=` clears only bit `k`."
  },
  {
    "id": "c-adv-q17",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m8",
    "topic": "Bitwise Operations & File I/O Systems",
    "prompt": "Which `fopen` mode preserves existing file contents and writes new data at the end?",
    "codeSnippet": "#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen(\"demo.txt\", \"w\");\n    if (!fp) { perror(\"fopen\"); return 1; }\n    fprintf(fp, \"CodeViz Log Ready\\n\");\n    fclose(fp);\n    return 0;\n}",
    "options": [
      "`\"w\"`",
      "`\"r\"`",
      "`\"a\"`",
      "`\"wb\"`"
    ],
    "correctIndex": 2,
    "explanation": "`\"a\"` (append) keeps existing content and appends new writes to the end."
  },
  {
    "id": "c-adv-q18",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m8",
    "topic": "Bitwise Operations & File I/O Systems",
    "prompt": "Why is `fgets` + `sscanf` safer than calling `fscanf` directly on a file?",
    "codeSnippet": "#include <stdio.h>\n\nint main(void) {\n    const char *row = \"101,Asha,92.5\";\n    int id = 0; char name[32]; double score = 0.0;\n    if (sscanf(row, \"%d,%31[^,],%lf\", &id, name, &score) == 3) {\n        printf(\"ID=%d Name=%s Score=%.1f\\n\", id, name, score);\n    }\n    return 0;\n}",
    "options": [
      "`fscanf` cannot read integers",
      "A malformed line fails `sscanf` cleanly without leaving junk in the file stream",
      "`sscanf` is always faster",
      "`fgets` parses floats automatically"
    ],
    "correctIndex": 1,
    "explanation": "Line-oriented reading isolates parsing errors to a single line."
  },
  {
    "id": "c-adv-q19",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m8",
    "topic": "Bitwise Operations & File I/O Systems",
    "prompt": "What does `fread(buf, sizeof(Emp), 3, fp)` return if all 3 records are read successfully?",
    "codeSnippet": "#include <stdio.h>\n\ntypedef struct { int id; double salary; } Emp;\n\nint main(void) {\n    Emp out[2] = {{1, 50000.0}, {2, 65000.0}};\n    FILE *fp = fopen(\"emps.bin\", \"wb\");\n    if (!fp) return 1;\n    fwrite(out, sizeof out[0], 2, fp);\n    fclose(fp);\n\n    Emp in[2] = {0};\n    fp = fopen(\"emps.bin\", \"rb\");\n    if (!fp) return 1;\n    size_t got = fread(in, sizeof in[0], 2, fp);\n    fclose(fp);\n    if (got == 2) printf(\"Reloaded: %d %.0f\\n\", in[1].id, in[1].salary);\n    return 0;\n}",
    "options": [
      "`3 * sizeof(Emp)`",
      "`3` (the item count)",
      "`1`",
      "`0`"
    ],
    "correctIndex": 1,
    "explanation": "`fread` and `fwrite` return the number of elements (not bytes) successfully transferred."
  },
  {
    "id": "c-adv-q20",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m8",
    "topic": "Bitwise Operations & File I/O Systems",
    "prompt": "How do you jump directly to 0-based record `k` of `struct Emp` from the start of a binary file?",
    "codeSnippet": "#include <stdio.h>\n\nint main(void) {\n    int vals[4] = {10, 20, 30, 40};\n    FILE *fp = fopen(\"seek.bin\", \"w+b\");\n    if (!fp) { perror(\"fopen\"); return 1; }\n    fwrite(vals, sizeof vals[0], 4, fp);\n    fseek(fp, 2L * (long)sizeof(int), SEEK_SET);\n    int third = 0;\n    if (fread(&third, sizeof third, 1, fp) == 1) printf(\"Index 2 = %d\\n\", third);\n    fclose(fp);\n    return 0;\n}",
    "options": [
      "`fseek(fp, k, SEEK_SET)`",
      "`fseek(fp, (long)k * (long)sizeof(Emp), SEEK_SET)`",
      "`rewind(fp)`",
      "`ftell(fp)`"
    ],
    "correctIndex": 1,
    "explanation": "`fseek` takes a byte offset, which is `k * sizeof(Emp)`."
  },
  {
    "id": "c-adv-q21",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m9",
    "topic": "Implementing Core Data Structures in C",
    "prompt": "Why must `push_front` take `Node **head` instead of `Node *head`?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\n\nint push_front(Node **head, int val) {\n    Node *n = malloc(sizeof *n);\n    if (!n) return 0;\n    n->data = val;\n    n->next = *head;\n    *head = n;\n    return 1;\n}\n\nint main(void) {\n    Node *head = NULL;\n    push_front(&head, 10);\n    push_front(&head, 20);\n    for (Node *cur = head; cur != NULL; cur = cur->next) printf(\"%d -> \", cur->data);\n    printf(\"NULL\\n\");\n    while (head) { Node *tmp = head->next; free(head); head = tmp; }\n    return 0;\n}",
    "options": [
      "So it can update the caller's `head` pointer to the new first node",
      "Because `Node` is too large",
      "To avoid `malloc`",
      "It is optional"
    ],
    "correctIndex": 0,
    "explanation": "C passes `head` by value, so modifying the caller's `head` requires its address (`Node **`)."
  },
  {
    "id": "c-adv-q22",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m9",
    "topic": "Implementing Core Data Structures in C",
    "prompt": "In `delete_first(&head, target)`, what happens if `target` is in the very first node (`head`)?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node { int data; struct Node *next; } Node;\n\nint delete_first(Node **head, int target) {\n    Node **pp = head;\n    while (*pp != NULL) {\n        if ((*pp)->data == target) {\n            Node *dead = *pp;\n            *pp = dead->next;\n            free(dead);\n            return 1;\n        }\n        pp = &(*pp)->next;\n    }\n    return 0;\n}\n\nint main(void) {\n    Node *h = NULL;\n    for (int i = 3; i >= 1; i--) { Node *n = malloc(sizeof *n); n->data = i * 10; n->next = h; h = n; }\n    delete_first(&h, 20);\n    for (Node *c = h; c; c = c->next) printf(\"%d \", c->data);\n    printf(\"\\n\");\n    while (h) { Node *nx = h->next; free(h); h = nx; }\n    return 0;\n}",
    "options": [
      "Special `if` is required",
      "`*pp = dead->next;` updates `head` directly without a special case",
      "Crashes",
      "Leaks the second node"
    ],
    "correctIndex": 1,
    "explanation": "Initially `pp == &head`, so assigning `*pp = dead->next` updates `head` directly."
  },
  {
    "id": "c-adv-q23",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m9",
    "topic": "Implementing Core Data Structures in C",
    "prompt": "If you push `1`, `2`, `3` onto a stack and pop twice, which values come out in order?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *data; size_t len, cap; } IntStack;\n\nint stack_push(IntStack *s, int v) {\n    if (s->len == s->cap) {\n        size_t nc = s->cap ? s->cap * 2 : 4;\n        int *tmp = realloc(s->data, nc * sizeof *s->data);\n        if (!tmp) return 0;\n        s->data = tmp; s->cap = nc;\n    }\n    s->data[s->len++] = v;\n    return 1;\n}\nint stack_pop(IntStack *s, int *out) {\n    if (s->len == 0) return 0;\n    *out = s->data[--s->len];\n    return 1;\n}\n\nint main(void) {\n    IntStack s = {NULL, 0, 0};\n    stack_push(&s, 10); stack_push(&s, 20);\n    int v = 0;\n    while (stack_pop(&s, &v)) printf(\"%d \", v);\n    printf(\"\\n\");\n    free(s.data);\n    return 0;\n}",
    "options": [
      "1 then 2",
      "3 then 2",
      "2 then 3",
      "3 then 1"
    ],
    "correctIndex": 1,
    "explanation": "Stacks are Last-In, First-Out (LIFO)."
  },
  {
    "id": "c-adv-q24",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m9",
    "topic": "Implementing Core Data Structures in C",
    "prompt": "Why is tracking `count` alongside `head` cleaner than tracking only `head` and `tail`?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct { int *buf; size_t head, count, cap; } RingQ;\n\nint q_enqueue(RingQ *q, int v) {\n    if (q->count == q->cap) return 0;\n    q->buf[(q->head + q->count) % q->cap] = v;\n    q->count++;\n    return 1;\n}\nint q_dequeue(RingQ *q, int *out) {\n    if (q->count == 0) return 0;\n    *out = q->buf[q->head];\n    q->head = (q->head + 1) % q->cap;\n    q->count--;\n    return 1;\n}\n\nint main(void) {\n    RingQ q = {malloc(3 * sizeof(int)), 0, 0, 3};\n    if (!q.buf) return 1;\n    q_enqueue(&q, 10); q_enqueue(&q, 20);\n    int v = 0;\n    while (q_dequeue(&q, &v)) printf(\"%d \", v);\n    printf(\"\\n\");\n    free(q.buf);\n    return 0;\n}",
    "options": [
      "Saves 8 bytes",
      "Eliminates the ambiguity where `head == tail` could mean either empty OR full",
      "Makes `malloc` faster",
      "Allows negative indices"
    ],
    "correctIndex": 1,
    "explanation": "`count == 0` unambiguously means empty and `count == cap` unambiguously means full."
  },
  {
    "id": "c-adv-q25",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m9",
    "topic": "Implementing Core Data Structures in C",
    "prompt": "Why must you cast `void *base` to `unsigned char *` before adding `i * elem_size`?",
    "codeSnippet": "#include <stdio.h>\n#include <string.h>\n\nvoid swap_any(void *a, void *b, size_t size) {\n    unsigned char tmp[64];\n    if (size > sizeof tmp) return;\n    memcpy(tmp, a, size);\n    memcpy(a, b, size);\n    memcpy(b, tmp, size);\n}\n\nint main(void) {\n    double x = 1.5, y = 9.25;\n    swap_any(&x, &y, sizeof x);\n    printf(\"%.2f %.2f\\n\", x, y);\n    return 0;\n}",
    "options": [
      "`unsigned char` is guaranteed to be 1 byte, making byte-offset arithmetic ISO C11 portable",
      "To convert text to uppercase",
      "`void *` cannot be passed to functions",
      "It makes `memcpy` unnecessary"
    ],
    "correctIndex": 0,
    "explanation": "ISO C forbids pointer arithmetic on `void *`; `unsigned char *` steps by 1 byte."
  },
  {
    "id": "c-adv-q26",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m9",
    "topic": "Implementing Core Data Structures in C",
    "prompt": "What is the main advantage of an opaque pointer API (`typedef struct List List;`) in C?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\n// Public header contract:\ntypedef struct Counter Counter;\nCounter *counter_create(void);\nint counter_inc(Counter *c);\nvoid counter_destroy(Counter **c);\n\n// Private implementation:\nstruct Counter { int value; };\nCounter *counter_create(void) { return calloc(1, sizeof(Counter)); }\nint counter_inc(Counter *c) { return c ? ++c->value : 0; }\nvoid counter_destroy(Counter **c) { if (c && *c) { free(*c); *c = NULL; } }\n\nint main(void) {\n    Counter *c = counter_create();\n    printf(\"%d %d\\n\", counter_inc(c), counter_inc(c));\n    counter_destroy(&c);\n    return 0;\n}",
    "options": [
      "Eliminates `malloc`",
      "Enforces encapsulation so callers cannot corrupt internal fields or depend on internal layout",
      "Allows stack allocation",
      "Removes need for headers"
    ],
    "correctIndex": 1,
    "explanation": "Hiding struct fields inside the `.c` file gives true encapsulation and binary compatibility."
  },
  {
    "id": "c-adv-q27",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m10",
    "topic": "Systems Architecture & Production C Patterns",
    "prompt": "Why should domain functions like `acc_withdraw` return a `TxStatus` enum instead of calling `printf` directly?",
    "codeSnippet": "#include <stdio.h>\n\ntypedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus;\ntypedef struct { int id; double bal; } Acc;\n\nTxStatus acc_withdraw(Acc *a, double amt) {\n    if (!a || amt <= 0.0) return TX_BAD_AMT;\n    if (amt > a->bal) return TX_LOW_FUNDS;\n    a->bal -= amt;\n    return TX_OK;\n}\n\nint main(void) {\n    Acc a = {1, 500.0};\n    TxStatus st = acc_withdraw(&a, 200.0);\n    printf(\"Status=%d Balance=%.2f\\n\", st, a.bal);\n    return 0;\n}",
    "options": [
      "`printf` is slow",
      "So business logic can be unit-tested and reused across CLI, GUI, or batch runners",
      "Enums use less stack",
      "C forbids `printf` in helper files"
    ],
    "correctIndex": 1,
    "explanation": "Decoupling logic from I/O makes functions composable and cleanly testable."
  },
  {
    "id": "c-adv-q28",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m10",
    "topic": "Systems Architecture & Production C Patterns",
    "prompt": "Why do binary CRUD engines use soft-delete tombstones (`active = 0`)?",
    "codeSnippet": "#include <stdio.h>\n\ntypedef struct { int id; int active; double val; } Rec;\n\nint main(void) {\n    Rec r[2] = {{101, 1, 50.0}, {102, 1, 80.0}};\n    FILE *fp = fopen(\"crud.bin\", \"w+b\"); if (!fp) return 1;\n    fwrite(r, sizeof r[0], 2, fp);\n    // Soft-delete index 0:\n    fseek(fp, 0, SEEK_SET);\n    Rec cur = {0}; fread(&cur, sizeof cur, 1, fp);\n    cur.active = 0;\n    fseek(fp, -(long)sizeof cur, SEEK_CUR);\n    fwrite(&cur, sizeof cur, 1, fp);\n    rewind(fp);\n    int live = 0;\n    while (fread(&cur, sizeof cur, 1, fp) == 1) if (cur.active) live++;\n    fclose(fp);\n    printf(\"Live=%d\\n\", live);\n    return 0;\n}",
    "options": [
      "To make files larger",
      "So deletes run in $O(1)$ in-place instead of rewriting the entire file",
      "Because `fclose` requires it",
      "To avoid `fseek`"
    ],
    "correctIndex": 1,
    "explanation": "Marking a flag in-place avoids $O(N)$ file shifts on every delete."
  },
  {
    "id": "c-adv-q29",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m10",
    "topic": "Systems Architecture & Production C Patterns",
    "prompt": "In `strtol(\"123abc\", &end, 10)`, what does `*end` point to?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n#include <string.h>\n\nint parse_long_strict(const char *s, long *out) {\n    errno = 0;\n    char *end = NULL;\n    long v = strtol(s, &end, 10);\n    if (end == s || (*end != '\\0' && *end != '\\n' && *end != '\\r') || errno == ERANGE) return 0;\n    *out = v;\n    return 1;\n}\n\nint main(void) {\n    long v = 0;\n    printf(\"42->%d 42abc->%d\\n\", parse_long_strict(\"42\", &v), parse_long_strict(\"42abc\", &v));\n    return 0;\n}",
    "options": [
      "`'\\0'`",
      "`'a'` (first unconverted character)",
      "`'1'`",
      "`NULL`"
    ],
    "correctIndex": 1,
    "explanation": "`end` stops at the first character that is not part of the base-10 integer."
  },
  {
    "id": "c-adv-q30",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m10",
    "topic": "Systems Architecture & Production C Patterns",
    "prompt": "What problem does a binary file header `magic` number solve?",
    "codeSnippet": "#include <stdio.h>\n#include <stdint.h>\n\n#define CV_MAGIC 0x43564442u\ntypedef struct { uint32_t magic; uint32_t version; uint32_t count; } DbHeader;\n\nint validate_header(const DbHeader *h) {\n    return h && h->magic == CV_MAGIC && h->version == 1u;\n}\n\nint main(void) {\n    DbHeader h = {CV_MAGIC, 1u, 10u};\n    printf(\"Valid=%d\\n\", validate_header(&h));\n    return 0;\n}",
    "options": [
      "Compresses records",
      "Immediately identifies whether a file matches the expected binary format before parsing",
      "Speeds up `fseek`",
      "Replaces `fclose`"
    ],
    "correctIndex": 1,
    "explanation": "Magic signatures prevent accidentally parsing a text or wrong-format file as binary structs."
  },
  {
    "id": "c-adv-q31",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m10",
    "topic": "Systems Architecture & Production C Patterns",
    "prompt": "In a 2D C array `int m[1000][1000]`, which loop nesting order is faster due to CPU cache locality?",
    "codeSnippet": "#include <stdio.h>\n#include <time.h>\n\nint main(void) {\n    clock_t start = clock();\n    volatile long long sum = 0;\n    for (int i = 0; i < 1000000; i++) sum += i;\n    double ms = (double)(clock() - start) * 1000.0 / (double)CLOCKS_PER_SEC;\n    printf(\"Sum=%lld Elapsed=%.2fms\\n\", sum, ms);\n    return 0;\n}",
    "options": [
      "Column outer, Row inner (`m[r][c]`)",
      "Row outer, Column inner (`m[r][c]`)",
      "Identical speed",
      "Random order"
    ],
    "correctIndex": 1,
    "explanation": "Row-outer, column-inner walks sequential memory addresses (`+4` bytes per step), maximizing cache hits."
  },
  {
    "id": "c-adv-q32",
    "courseSlug": "c-pointers",
    "moduleId": "c-adv-m10",
    "topic": "Systems Architecture & Production C Patterns",
    "prompt": "When a function formats a short bounded string, why is taking `(char *dst, size_t cap)` often better than returning `malloc`ed memory?",
    "codeSnippet": "#include <stdio.h>\n#include <stdlib.h>\n\n// Ownership: caller must free() returned pointer\nint *make_range(int n) {\n    if (n <= 0) return NULL;\n    int *a = malloc((size_t)n * sizeof *a);\n    if (!a) return NULL;\n    for (int i = 0; i < n; i++) a[i] = i + 1;\n    return a;\n}\n\nint main(void) {\n    int *r = make_range(4);\n    if (!r) return 1;\n    for (int i = 0; i < 4; i++) printf(\"%d%s\", r[i], i == 3 ? \"\\n\" : \" \");\n    free(r);\n    return 0;\n}",
    "options": [
      "Eliminates heap allocation overhead and caller-free leaks",
      "`malloc` cannot hold strings",
      "It skips null termination",
      "It only works for `int`"
    ],
    "correctIndex": 0,
    "explanation": "Caller-owned buffers keep memory management explicit and stack-friendly."
  }
];
