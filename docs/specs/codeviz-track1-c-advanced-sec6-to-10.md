# Track 1: C Programming (Foundations to Memory-Safe Systems) — Advanced Certification Tier (Sections 6–10)

**Track ID:** `c-pointers` | **Sections Covered:** 6–10 (Advanced Certification Tier) | **Total Lessons:** 32 | **Estimated Time:** 14–16 hours

| Section | Title | Level & Difficulty | Lessons | Mini-Project |
| :---: | :--- | :--- | :---: | :--- |
| 6 | Pointers & Indirection Mastery | Level 3 — Intermediate (Medium–Hard) | 7 | Generic Callback-Driven Array Sorter & Filter |
| 7 | Dynamic Memory & Undefined Behavior Defense | Level 4 — Advanced (Hard) | 7 | Leak-Free Resizable Dynamic String Buffer (`DynStr`) |
| 8 | Bitwise Operations & File I/O Systems | Level 4 — Advanced (Hard) | 6 | Binary Log Inspector & Permission Bitmask Utility |
| 9 | Implementing Core Data Structures in C | Level 5 — Mastery (Hard–Expert) | 6 | Undo/Redo Command Stack Built on Your Custom C Library |
| 10 | Systems Architecture & Production C Patterns | Level 5 — Mastery (Expert) | 6 | Mini Key-Value Disk Store |

## Section 6: Pointers & Indirection Mastery

*Advanced Certification Tier · Level 3 — Intermediate · Medium–Hard · \~135 mins*

### C-6.1: Introduction to Pointers, Memory Addresses (`&`) & Dereferencing (`*`)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Trace how a pointer stores a variable's RAM address (`&`) and reads or mutates that variable via dereferencing (`*`).

**Why It Matters:** A variable is a house holding a value; a pointer is a slip of paper with that house's street address written on it. Dereferencing (`*p`) means walking to that address and opening the front door. *Real-world use:* Mutating caller variables, sharing large structs without copying, dynamic heap memory, and building linked data structures.

**Core Concept:** Every variable lives at a numeric byte address in RAM obtained via the address-of operator `&x`. A pointer variable `int *p = &x;` stores that address. Applying the dereference operator `*p` accesses the `int` stored at address `p`, so `*p = 99;` updates `x` directly. Print raw addresses with `%p` cast to `(void *)`.

**Visual Trace Spec (`stack-pointers`):**

* Step 1 — **int x = 10;**: Stack \[x @ 0x7ff0\] = 10
* Step 2 — **int \*p = &x;**: Stack \[p @ 0x7ff8\] = 0x7ff0 (arrow -> x)
* Step 3 — \***p = 42;**: Follows p -> writes 42 into \[x @ 0x7ff0\]; x is now 42

**Syntax & Code Example:**

```c
#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;
    *p = 42;
    printf("x=%d *p=%d addr=%p\n", x, *p, (void *)p);
    return 0;
}
```

* Line 5: `&x` yields `x`'s address and stores it in pointer `p`.
* Line 6: `*p = 42` modifies `x` indirectly through `p`.
* Line 7: `%p` with `(void *)p` prints the pointer address portably.

**Common Mistake — Confusing `p` (the address) with `*p` (the value pointed to):** Without `*`, assigning to `p` tries to overwrite the stored address instead of the target integer.

```c
// Avoid:
int x = 5, *p = &x;
p = 20; // Compile error/warning: assigns integer 20 as a raw memory address!
// Use:
int x = 5, *p = &x;
*p = 20; // Updates x to 20
```

**Quick Check (Active Recall):**

1. In the example code above, what is the value of `x` after `*p = 42;`? — (A) 10 | (B) 42 | (C) The address of p | (D) Undefined\
   *Answer:* **B** — `p` points to `x`, so writing through `*p` updates `x` directly to `42`.
2. What does `&x` evaluate to for `int x = 10;`? — (A) 10 | (B) The memory address of `x` (type `int *`) | (C) The size of `x` | (D) A copy of `x`\
   *Answer:* **B** — The unary `&` operator returns the memory address of its operand.

**Graduated Coding Practice:**

* **\[Easy\] Indirect Increment via Pointer:** Read an integer `x`, create `int *p = &x;`, add `10` to `x` exclusively through `*p`, and print `x`. *(Input: Single integer `x`. Output: `x + 10`. Constraints: -10^6 <= x <= 10^6.)*
  * Sample 1: Input `15` -> Output `25`
  * Sample 2: Input `-10` -> Output `0`
  * *Hints:* Write `*p += 10;`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int x = 0; if (scanf("%d", &x) != 1) return 1; int \*p = &x; \*p += 10; printf("%d\\n", x); return 0; }

````
- **[Medium] Pointer-Directed Max Selector:** Read two integers `a` and `b`. Set `int *best` to point to the larger variable (`&a` or `&b`), multiply `*best` by `2`, and print `a b`. *(Input: Two integers `a b`. Output: Updated `a b`. Constraints: -10^6 <= a, b <= 10^6.)*
- Sample 1: Input `4 9` -> Output `4 18`
- Sample 2: Input `12 5` -> Output `24 5`
- *Hints:* `int *best = (a >= b) ? &a : &b;` | `*best *= 2;`
```c
#include <stdio.h>

int main(void) {
  int a = 0, b = 0;
  if (scanf("%d %d", &a, &b) != 2) return 1;
  int *best = (a >= b) ? &a : &b;
  *best *= 2;
  printf("%d %d\n", a, b);
  return 0;
}
````

* **\[Hard\] Aliasing Trace Verifier:** Read `x`. Point both `int *p1 = &x;` and `int *p2 = &x;`. Execute `*p1 += 5; *p2 *= 3;`, then print `x *p1 *p2`. *(Input: Single integer `x`. Output: Three identical updated integers. Constraints: -10000 <= x <= 10000.)*
  * Sample 1: Input `2` -> Output `21 21 21`
  * Sample 2: Input `-5` -> Output `0 0 0`
  * *Hints:* Mutations through `p1` are immediately visible through `p2`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int x = 0; if (scanf("%d", &x) != 1) return 1; int \*p1 = &x, \*p2 = &x; \*p1 += 5; \*p2 \*= 3; printf("%d %d %d\\n", x, \*p1, \*p2); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the operator precedence bug in `(*p)++` vs `*p++`.
```c
#include <stdio.h>
int main(void) {
  int x = 10, *p = &x;
  *p++; // Advances p instead of incrementing x!
  printf("%d\n", x);
  return 0;
}
````

*Fix & Explanation:* Postfix `++` binds tighter than unary `*`, so `*p++` increments the pointer `p`; parentheses `(*p)++` increment the target integer `x`.

### C-6.2: Pointer Declaration, Initialization & `NULL` Safety

**Difficulty:** Medium | **Duration:** 15 min | **Objective:** Initialize every pointer cleanly to a valid address or `NULL` and guard against wild and null dereferences.

**Why It Matters:** An uninitialized (wild) pointer is a blindfolded dart throw into RAM; initializing it to `NULL` is putting a clear 'Empty' label on the envelope so you know not to open it. *Real-world use:* Safe linked-list traversal, optional output parameters, and guarding failed `malloc()` allocations.

**Core Concept:** Always initialize pointers on declaration (`int *p = NULL;`). Watch the classic multi-declaration trap: `int *a, b;` declares `a` as `int *` and `b` as plain `int`—the `*` binds to the variable name, not the base type! Always check `if (p != NULL)` before dereferencing `*p`.

**Visual Trace Spec (`stack-pointers`):**

* Step 1 — **int \*p = NULL;**: Stack \[p\] = 0x0 (NULL sentinel)
* Step 2 — **if (p != NULL) \*p = 5;**: Guard prevents crash (skips dereference)

**Syntax & Code Example:**

```c
#include <stdio.h>

void print_if_present(const int *p) {
    if (p == NULL) {
        printf("No value\n");
        return;
    }
    printf("Value = %d\n", *p);
}

int main(void) {
    int x = 77;
    int *p = NULL;
    print_if_present(p);
    p = &x;
    print_if_present(p);
    return 0;
}
```

* Line 4: Explicit `p == NULL` check prevents a segmentation fault.
* Line 13: Initializes `p` to `NULL` until a valid target is assigned.

**Common Mistake — Assuming `int* a, b;` declares two pointers:** In C grammar, `*` attaches to each declarator individually; putting one declaration per line eliminates the trap.

```c
// Avoid:
int* a, b = NULL; // Warning/Error: b is an int, NOT an int*!
// Use:
int *a = NULL;
int *b = NULL;
```

**Quick Check (Active Recall):**

1. In `int* x, y;`, what is the type of `y`? — (A) `int *` | (B) `int` | (C) `void *` | (D) `int **`\
   *Answer:* **B** — Only `x` has the `*` declarator; `y` is a plain `int`.
2. What happens if you dereference a `NULL` pointer (`*p`)? — (A) Returns 0 | (B) Undefined Behavior (typically a Segmentation Fault crash) | (C) Allocates memory automatically | (D) Compile error\
   *Answer:* **B** — Dereferencing `NULL` is Undefined Behavior and normally crashes immediately with SIGSEGV.

**Graduated Coding Practice:**

* **\[Easy\] Null-Safe Read Helper:** Write `int read_or_default(const int *p, int def)` returning `*p` if `p != NULL` else `def`. Read `flag` (`0` or `1`) and `val`; pass `NULL` if `flag == 0` else `&val`, with default `-1`. *(Input: Two integers `flag val`. Output: `val` if `flag == 1`, else `-1`. Constraints: flag in {0, 1}.)*
  * Sample 1: Input `1 55` -> Output `55`
  * Sample 2: Input `0 55` -> Output `-1`
  * *Hints:* Return `(p != NULL) ? *p : def;`.

  ```c
  
  ```

#include <stdio.h>

int read_or_default(const int \*p, int def) { return (p != NULL) ? \*p : def; }

int main(void) { int flag, val; if (scanf("%d %d", &flag, &val) != 2) return 1; const int \*p = flag ? &val : NULL; printf("%d\\n", read_or_default(p, -1)); return 0; }

````
- **[Medium] Find Pointer to Target in Array:** Write `int *find_elem(int a[], int n, int target)` returning a pointer to the first matching element, or `NULL` if not found. If found, set `*found = 0` and print the array. *(Input: `n`, `n` integers, then `target`. Output: Modified array (or unchanged if `NULL`). Constraints: 1 <= n <= 50.)*
- Sample 1: Input `4 / 3 7 2 7 / 7` -> Output `3 0 2 7`
- Sample 2: Input `3 / 1 2 3 / 9` -> Output `1 2 3`
- *Hints:* Return `&a[i]` when `a[i] == target`. | Check `if (res != NULL) *res = 0;`.
```c
#include <stdio.h>

int *find_elem(int a[], int n, int target) {
  for (int i = 0; i < n; i++) if (a[i] == target) return &a[i];
  return NULL;
}

int main(void) {
  int n, a[50], target;
  if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1;
  for (int i = 0; i < n; i++) scanf("%d", &a[i]);
  scanf("%d", &target);
  int *res = find_elem(a, n, target);
  if (res != NULL) *res = 0;
  for (int i = 0; i < n; i++) printf("%d%s", a[i], i == n - 1 ? "\n" : " ");
  return 0;
}
````

* **\[Hard\] Optional Out-Parameter Safe Division:** Write `int safe_div(int a, int b, int *q_out, int *r_out)` returning `0` on `b == 0` else `1`, writing quotient/remainder only into non-NULL out-pointers. *(Input: Two integers `a b`. Output: `Q=<q> R=<r>` or `DIV ZERO`. Constraints: -10^6 <= a, b <= 10^6.)*
  * Sample 1: Input `17 5` -> Output `Q=3 R=2`
  * Sample 2: Input `17 0` -> Output `DIV ZERO`
  * *Hints:* Check `if (b == 0) return 0;`. | Check `if (q_out) *q_out = a / b;` and `if (r_out) *r_out = a % b;`.

  ```c
  
  ```

#include <stdio.h>

int safe_div(int a, int b, int \*q_out, int \*r_out) { if (b == 0) return 0; if (q_out != NULL) \*q_out = a / b; if (r_out != NULL) \*r_out = a % b; return 1; }

int main(void) { int a, b, q = 0, r = 0; if (scanf("%d %d", &a, &b) != 2) return 1; if (safe_div(a, b, &q, &r)) printf("Q=%d R=%d\\n", q, r); else printf("DIV ZERO\\n"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the wild pointer crash before dereferencing `p`.
```c
#include <stdio.h>
int main(void) {
  int *p;
  *p = 10;
  printf("%d\n", *p);
  return 0;
}
````

*Fix & Explanation:* `p` was uninitialized (wild), so `*p = 10` wrote to a random memory address.

### C-6.3: Pointer Arithmetic & Type-Size Scaling

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Calculate scaled pointer offsets (`p + k`, `p2 - p1`) and traverse memory safely within `[arr, arr + n]`.

**Why It Matters:** Adding `1` to a pointer doesn't move 1 byte—it moves 1 *apartment* forward: for `char *` that's 1 byte, for `int *` it's 4 bytes, and for `double *` it's 8 bytes. *Real-world use:* Fast string scanners, custom allocators, and C++ STL-style `[begin, end)` iterator ranges.

**Core Concept:** If `T *p` points into an array, `p + k` advances by `k * sizeof(T)` bytes. Subtracting two pointers into the same array (`p2 - p1`) returns the element distance as `ptrdiff_t` (printed with `%td`). Forming a pointer one-past-the-end (`arr + n`) is legal for loop bounds, but dereferencing `*(arr + n)` is Undefined Behavior.

**Visual Trace Spec (`array-pointers`):**

* Step 1 — **int a\[3\] = {10,20,30}; int \*p = a;**: p = 0x1000 (\*p = 10)
* Step 2 — **p = p + 2;**: p = 0x1000 + 2\*4 = 0x1008 (\*p = 30)
* Step 3 — **ptrdiff_t d = p - a;**: d = (0x1008 - 0x1000) / 4 = 2 elements

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stddef.h>

int main(void) {
    int a[4] = {10, 20, 30, 40};
    int *end = a + 4; // One-past-the-end sentinel
    int sum = 0;
    for (int *p = a; p < end; p++) sum += *p;
    printf("Sum=%d Elements=%td\n", sum, end - a);
    return 0;
}
```

* Line 6: `a + 4` points right after `a[3]`; valid for comparison, never dereferenced.
* Line 8: `p++` steps by `sizeof(int)` bytes each iteration.

**Common Mistake — Adding `sizeof(int)` manually to an `int *` pointer:** C scales pointer arithmetic automatically by `sizeof(*p)`.

```c
// Avoid:
int *p = a;
p = p + sizeof(int); // Jumps 4 ints (16 bytes), NOT 1 int!
// Use:
int *p = a;
p = p + 1; // Compiler automatically scales by sizeof(int)
```

**Quick Check (Active Recall):**

1. If `double *p` holds address `0x4000` and `sizeof(double) == 8`, what address does `p + 3` hold? — (A) 0x4003 | (B) 0x4018 | (C) 0x400C | (D) 0x4024\
   *Answer:* **B** — `3 * 8 = 24 = 0x18`, so `0x4000 + 0x18 = 0x4018`.
2. What does `(a + 5) - (a + 1)` evaluate to for `int a[6]`? — (A) 16 | (B) 4 | (C) 5 | (D) Undefined\
   *Answer:* **B** — Pointer subtraction returns the element count difference (`5 - 1 = 4`).

**Graduated Coding Practice:**

* **\[Easy\] Pointer-Range Array Sum:** Read `n` (`1 <= n <= 100`) integers and sum them using a `[p, end)` pointer loop (no `[]` indexing inside the sum loop). *(Input: `n`, then `n` integers. Output: Total sum. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `4 / 5 10 15 20` -> Output `50`
  * Sample 2: Input `1 / -7` -> Output `-7`
  * *Hints:* `for (int *p = a, *end = a + n; p < end; p++) sum += *p;`

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n, a\[100\]; if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1; for (int i = 0; i < n; i++) scanf("%d", a + i); long long sum = 0; for (int \*p = a, \*end = a + n; p < end; p++) sum += \*p; printf("%lld\\n", sum); return 0; }

````
- **[Medium] Pointer-Based `my_strlen`:** Read a single word (max 99 chars) and compute its length via pointer subtraction `end - s`. *(Input: One word. Output: Length as `ptrdiff_t`. Constraints: 1 <= len <= 99.)*
- Sample 1: Input `pointers` -> Output `8`
- Sample 2: Input `C` -> Output `1`
- *Hints:* Advance `const char *p = s; while (*p != '\0') p++; return p - s;`.
```c
#include <stdio.h>
#include <stddef.h>

ptrdiff_t my_strlen(const char *s) {
  const char *p = s;
  while (*p != '\0') p++;
  return p - s;
}

int main(void) {
  char s[100];
  if (scanf("%99s", s) != 1) return 1;
  printf("%td\n", my_strlen(s));
  return 0;
}
````

* **\[Hard\] Two-Pointer Reverse with Pure Pointers:** Reverse an array of `n` integers in-place using only `int *lo = a` and `int *hi = a + n - 1` (no integer indices). *(Input: `n`, then `n` integers. Output: Reversed array. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `5 / 1 2 3 4 5` -> Output `5 4 3 2 1`
  * Sample 2: Input `1 / 9` -> Output `9`
  * *Hints:* Loop `while (lo < hi) { int t = *lo; *lo++ = *hi; *hi-- = t; }`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n, a\[100\]; if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1; for (int i = 0; i < n; i++) scanf("%d", a + i); for (int \*lo = a, \*hi = a + n - 1; lo < hi; lo++, hi--) { int t = \*lo; \*lo = \*hi; \*hi = t; } for (int i = 0; i < n; i++) printf("%d%s", a\[i\], i == n - 1 ? "\\n" : " "); return 0; }

````
**Debugging Drill (Predict the Output):** What does `printf("%d\n", *(a + 2));` print?
```c
#include <stdio.h>
int main(void) {
  int a[4] = {10, 20, 30, 40};
  printf("%d\n", *(a + 2));
  return 0;
}
````

*Fix & Explanation:* In C, `a[i]` is syntactic sugar for `*(a + i)`.

### C-6.4: Pointers & Arrays (Array Decay & Pointer-to-Array Syntax)

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Explain array-to-pointer decay, its 2 exceptions (`sizeof`, `&`), and how `int (*p)[C]` traverses 2D arrays.

**Why It Matters:** An array name is like a full freight train; the moment you pass it to a function, it decays into just the address of the front locomotive (`&arr[0]`), losing the car count unless you pass `n` separately. *Real-world use:* Avoiding the classic `sizeof(arr)` bug inside helper functions and writing clean 2D matrix functions.

**Core Concept:** In almost every expression, an array `int a[5]` decays into `int *` pointing to `a[0]`. The two key exceptions are `sizeof(a)` (full byte size of the array, `20`) and `&a` (pointer to the entire 5-element array, type `int (*)[5]`). Inside a function parameter `void f(int a[])`, the compiler silently rewrites `a` as `int *a`, so `sizeof(a)` is 8 bytes (pointer size)!

**Visual Trace Spec (`array-pointers`):**

* Step 1 — **In main: int a\[5\];**: sizeof(a) = 20B; a decays to &a\[0\] when passed to f(a)
* Step 2 — **In f(int a\[\])**: a is actually int \*; sizeof(a) = 8B (pointer size!)

**Syntax & Code Example:**

```c
#include <stdio.h>

int row_sum(const int (*row)[3]) {
    return (*row)[0] + (*row)[1] + (*row)[2];
}

int main(void) {
    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("Row 0=%d Row 1=%d\n", row_sum(&m[0]), row_sum(&m[1]));
    return 0;
}
```

* Line 3: `const int (*row)[3]` accepts the address of a 3-int row.
* Line 9: `&m[1]` advances cleanly to row 1.

**Common Mistake — Computing `sizeof(arr) / sizeof(arr[0])` inside a function receiving `int arr[]`:** Array parameters decay to pointers, so `sizeof(arr)` returns `sizeof(int *)` (8 bytes on 64-bit), not the array's size.

```c
// Avoid:
void print_all(int arr[]) {
    size_t n = sizeof(arr) / sizeof(arr[0]); // BUG: 8 / 4 = 2 regardless of real size!
}
// Use:
void print_all(const int arr[], size_t n) {
    for (size_t i = 0; i < n; i++) printf("%d ", arr[i]);
}
```

**Quick Check (Active Recall):**

1. Inside `void foo(int a[100])`, what does `sizeof(a)` return on a 64-bit system? — (A) 400 | (B) 100 | (C) 8 (the size of an `int *` pointer) | (D) 4\
   *Answer:* **C** — Function parameter `int a[100]` is adjusted by the compiler to `int *a`, whose size is 8 bytes on 64-bit.
2. What is the difference between `int *p[3]` and `int (*p)[3]`? — (A) Identical | (B) `int *p[3]` is an array of 3 `int *` pointers; `int (*p)[3]` is a pointer to an array of 3 `int`s | (C) Both are syntax errors | (D) `int (*p)[3]` is a function pointer\
   *Answer:* **B** — `[]` binds tighter than `*`, so parentheses are needed to declare a pointer to an array.

**Graduated Coding Practice:**

* **\[Easy\] Array vs Pointer Size Comparator:** Declare `int a[10] = {0};` and `int *p = a;`. Print `Array=<sizeof(a)> Ptr=<sizeof(p)>` using `%zu`. *(Input: No input. Output: Platform byte sizes of `a` and `p`. Constraints: Use `%zu`.)*
  * Sample 1: Input `(none)` -> Output `Array=40 Ptr=8`
  * Sample 2: Input `(none)` -> Output `Array=40 Ptr=8`
  * *Hints:* `printf("Array=%zu Ptr=%zu\n", sizeof(a), sizeof(p));`

  ```c
  
  ```

#include <stdio.h>

int main(void) { int a\[10\] = {0}; int \*p = a; printf("Array=%zu Ptr=%zu\\n", sizeof(a), sizeof(p)); return 0; }

````
- **[Medium] 2D Row Pointer Sum:** Read a `2 x 3` matrix and write `int sum_matrix(const int (*m)[3], int rows)` to return the total of all 6 elements. *(Input: 6 integers (2 rows of 3). Output: Total sum. Constraints: -1000 <= values <= 1000.)*
- Sample 1: Input `1 2 3 / 4 5 6` -> Output `21`
- Sample 2: Input `0 -1 1 / 2 2 2` -> Output `6`
- *Hints:* Access `m[r][c]` cleanly inside `sum_matrix`.
```c
#include <stdio.h>

int sum_matrix(const int (*m)[3], int rows) {
  int s = 0;
  for (int r = 0; r < rows; r++) for (int c = 0; c < 3; c++) s += m[r][c];
  return s;
}

int main(void) {
  int m[2][3];
  for (int r = 0; r < 2; r++) for (int c = 0; c < 3; c++) scanf("%d", &m[r][c]);
  printf("%d\n", sum_matrix(m, 2));
  return 0;
}
````

* **\[Hard\] Array of String Pointers Lookup:** Store 4 month abbreviations `const char *q1[4] = {"Jan", "Feb", "Mar", "Apr"};`. Read index `i` (`1..4`) and print `q1[i-1]` or `INVALID`. *(Input: Integer `i`. Output: Month string or `INVALID`. Constraints: -100 <= i <= 100.)*
  * Sample 1: Input `3` -> Output `Mar`
  * Sample 2: Input `5` -> Output `INVALID`
  * *Hints:* Check `i >= 1 && i <= 4` before indexing `q1[i - 1]`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { const char \*q1\[4\] = {"Jan", "Feb", "Mar", "Apr"}; int i; if (scanf("%d", &i) != 1) return 1; if (i >= 1 && i <= 4) printf("%s\\n", q1\[i - 1\]); else printf("INVALID\\n"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the broken `sizeof` array-length calculation inside `sum_arr`.
```c
#include <stdio.h>
int sum_arr(int a[]) {
  int n = (int)(sizeof(a) / sizeof(a[0]));
  int s = 0; for (int i = 0; i < n; i++) s += a[i]; return s;
}
````

*Fix & Explanation:* Pass `n` explicitly because `a` decays to `int *` in a function parameter list.

### C-6.5: Pointers & Functions (Pass-by-Reference & Out-Parameters)

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Mutate caller variables and return multiple values cleanly by passing addresses into functions.

**Why It Matters:** Instead of handing a mechanic a photocopy of your car registration (pass-by-value), you hand them the garage address (`&car`) so they can repair the actual car. *Real-world use:* `swap(&a, &b)`, returning `(min, max)` simultaneously, and passing large `struct`s by pointer (`const Student *s`) to avoid copying.

**Core Concept:** Passing `&a` and `&b` to `void swap(int *x, int *y)` lets the function dereference `*x` and `*y` to mutate the caller's stack frame directly. For structs accessed through a pointer `Student *p`, use the arrow operator `p->gpa` (shorthand for `(*p).gpa`).

**Visual Trace Spec (`stack-frames`):**

* Step 1 — **main: a=3@0x10, b=8@0x14**: Calls swap(&a, &b)
* Step 2 — **swap: x=0x10, y=0x14**: tmp=\*x(3); \*x=\*y(8); \*y=tmp(3)
* Step 3 — **swap pops**: main now has a=8, b=3!

**Syntax & Code Example:**

```c
#include <stdio.h>

void swap(int *x, int *y) {
    int tmp = *x;
    *x = *y;
    *y = tmp;
}

int main(void) {
    int a = 3, b = 8;
    swap(&a, &b);
    printf("a=%d b=%d\n", a, b);
    return 0;
}
```

* Line 4: Reads `a` via `*x` into `tmp`.
* Line 5: Writes `b` (`*y`) into `a`'s address (`*x`).
* Line 11: Caller passes addresses `&a, &b`.

**Common Mistake — Returning a pointer to a local stack variable (Dangling Pointer / UB):** Once `bad_make` pops off the Call Stack, `&local` points to reclaimed stack memory.

```c
// Avoid:
int *bad_make(void) {
    int local = 42;
    return &local; // local is destroyed when bad_make returns!
}
// Use:
void good_make(int *out) { if (out) *out = 42; }
```

**Quick Check (Active Recall):**

1. If `Student *p = &s;`, which expression is equivalent to `p->id`? — (A) `*p.id` | (B) `(*p).id` | (C) `&p.id` | (D) `p.id`\
   *Answer:* **B** — Dot `.` has higher precedence than `*`, so parentheses `(*p).id` are required—and `p->id` is its clean shorthand.
2. Why is returning `&local_var` from a function Undefined Behavior? — (A) Local variables have no address | (B) The local variable's stack frame is destroyed upon return | (C) Pointers cannot be returned | (D) Compile error always prevents it\
   *Answer:* **B** — Dereferencing a dangling pointer to a popped stack frame is Undefined Behavior.

**Graduated Coding Practice:**

* **\[Easy\] Real In-Place `swap(&a, &b)`:** Implement `void swap(int *x, int *y)` and use it to sort two input integers in ascending order. *(Input: Two integers `a b`. Output: `min max`. Constraints: -10^9 <= a, b <= 10^9.)*
  * Sample 1: Input `15 4` -> Output `4 15`
  * Sample 2: Input `2 9` -> Output `2 9`
  * *Hints:* `int t = *x; *x = *y; *y = t;`

  ```c
  
  ```

#include <stdio.h>

void swap(int \*x, int \*y) { int t = \*x; \*x = \*y; \*y = t; }

int main(void) { int a, b; if (scanf("%d %d", &a, &b) != 2) return 1; if (a > b) swap(&a, &b); printf("%d %d\\n", a, b); return 0; }

````
- **[Medium] Min & Max via Out-Parameters:** Write `void minmax(const int a[], int n, int *mn, int *mx)` that writes both minimum and maximum via out-pointers. *(Input: `n`, then `n` integers. Output: `<min> <max>` Constraints: 1 <= n <= 100.)*
- Sample 1: Input `5 / 8 2 14 -3 6` -> Output `-3 14`
- Sample 2: Input `1 / 7` -> Output `7 7`
- *Hints:* Initialize `*mn = *mx = a[0];` then scan `1..n-1`.
```c
#include <stdio.h>

void minmax(const int a[], int n, int *mn, int *mx) {
  if (n <= 0) return;
  *mn = *mx = a[0];
  for (int i = 1; i < n; i++) {
      if (a[i] < *mn) *mn = a[i];
      if (a[i] > *mx) *mx = a[i];
  }
}

int main(void) {
  int n, a[100], mn = 0, mx = 0;
  if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1;
  for (int i = 0; i < n; i++) scanf("%d", &a[i]);
  minmax(a, n, &mn, &mx);
  printf("%d %d\n", mn, mx);
  return 0;
}
````

* **\[Hard\] Struct Pointer Update with `->`:** Define `typedef struct { int id; double balance; } Account;`. Write `int deposit(Account *acc, double amt)` adding `amt` via `acc->balance` if `acc != NULL && amt > 0` (return 1 else 0). *(Input: `balance amt`. Output: New balance to 2 decimal places or `INVALID`. Constraints: Standard doubles.)*
  * Sample 1: Input `100.0 50.5` -> Output `150.50`
  * Sample 2: Input `100.0 -20.0` -> Output `INVALID`
  * *Hints:* Check `if (!acc || amt <= 0.0) return 0;` then `acc->balance += amt;`.

  ```c
  
  ```

#include <stdio.h>

typedef struct { int id; double balance; } Account;

int deposit(Account \*acc, double amt) { if (acc == NULL || amt <= 0.0) return 0; acc->balance += amt; return 1; }

int main(void) { Account a = {1, 0.0}; double amt = 0.0; if (scanf("%lf %lf", &a.balance, &amt) != 2) return 1; if (deposit(&a, amt)) printf("%.2f\\n", a.balance); else printf("INVALID\\n"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the dangling pointer returned from `make_val`.
```c
int *make_val(int v) {
  int local = v * 2;
  return &local;
}
````

*Fix & Explanation:* Never return the address of a local stack variable; return by value (or write to a caller-supplied out-pointer).

### C-6.6: `const`-Correctness with Pointers (`const int *` vs `int * const`) \[NEW\]

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Read pointer `const` declarations right-to-left and enforce read-only API contracts.

**Why It Matters:** `const int *p` is a museum tour guide who can walk to different paintings (`p++`) but cannot touch or paint over any canvas (`*p` is read-only); `int * const p` is a painter chained to one single canvas. *Real-world use:* Standard library signatures like `size_t strlen(const char *s)` guarantee to callers that their string will never be modified.

**Core Concept:** Read C pointer declarations **right-to-left**:

* `const int *p`: pointer to a `const int` (cannot change `*p`, CAN reassign `p`).
* `int * const p`: `const` pointer to a mutable `int` (CAN change `*p`, CANNOT reassign `p`).
* `const int * const p`: `const` pointer to a `const int` (neither can change).

**Visual Trace Spec (`const-matrix`):**

* Step 1 — **const int \*p = &a;**: \*p = 9 (ERROR) | p = &b (OK)
* Step 2 — **int \* const q = &a;**: \*q = 9 (OK) | q = &b (ERROR)
* Step 3 — **const int \* const r = &a;**: \*r = 9 (ERROR) | r = &b (ERROR)

**Syntax & Code Example:**

```c
#include <stdio.h>

int sum_readonly(const int *arr, int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += arr[i];
    return s;
}

int main(void) {
    int nums[3] = {4, 5, 6};
    printf("Sum = %d\n", sum_readonly(nums, 3));
    return 0;
}
```

* Line 3: `const int *arr` lets the compiler block accidental writes like `arr[0] = 0;`.

**Common Mistake — Pointing a non-`const` `char *` at a string literal and trying to modify it:** String literals live in read-only `.rodata` memory; always declare pointers to literals as `const char *`.

```c
// Avoid:
char *s = "hello";
s[0] = 'H'; // Undefined Behavior (crashes in read-only memory!)
// Use:
const char *s = "hello"; // Read-only literal
char buf[] = "hello"; buf[0] = 'H'; // Mutable stack copy
```

**Quick Check (Active Recall):**

1. Given `const int *p = &x;`, which statement is LEGAL? — (A) `*p = 10;` | (B) `p = &y;` | (C) `(*p)++;` | (D) None of the above\
   *Answer:* **B** — The `int` is `const`, not the pointer `p`, so redirecting `p = &y` is legal.
2. Why should string literal pointers always be declared `const char *s = "hi";`? — (A) So the compiler catches accidental writes to read-only literal memory | (B) To make `strlen` faster | (C) To add `'\0'` | (D) To allocate on the heap\
   *Answer:* **A** — Modifying a string literal is Undefined Behavior; `const char *` turns it into a compile-time error.

**Graduated Coding Practice:**

* **\[Easy\] Const-Correct Dot Product:** Write `long long dot(const int *a, const int *b, int n)` computing `sum(a[i] * b[i])` without mutating either array. *(Input: `n`, then `n` ints for `a`, then `n` ints for `b`. Output: Dot product. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 1 2 3 / 4 5 6` -> Output `32`
  * Sample 2: Input `2 / -1 2 / 3 4` -> Output `5`
  * *Hints:* Accumulate `(long long)a[i] * b[i]`.

  ```c
  
  ```

#include <stdio.h>

long long dot(const int \*a, const int \*b, int n) { long long res = 0; for (int i = 0; i < n; i++) res += (long long)a\[i\] \* b\[i\]; return res; }

int main(void) { int n, a\[50\], b\[50\]; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); for (int i = 0; i < n; i++) scanf("%d", &b\[i\]); printf("%lld\\n", dot(a, b, n)); return 0; }

````
- **[Medium] Const-Correct Character Counter:** Write `int count_char(const char *s, char ch)` counting occurrences of `ch` in `s`. *(Input: Word `s` and single char `ch`. Output: Occurrence count. Constraints: 1 <= len(s) <= 99.)*
- Sample 1: Input `banana a` -> Output `3`
- Sample 2: Input `codeviz z` -> Output `1`
- *Hints:* Advance `s++` while `*s != '\0'` (legal because `s` itself is not `const`).
```c
#include <stdio.h>

int count_char(const char *s, char ch) {
  int c = 0;
  while (*s != '\0') { if (*s == ch) c++; s++; }
  return c;
}

int main(void) {
  char s[100], ch;
  if (scanf("%99s %c", s, &ch) != 2) return 1;
  printf("%d\n", count_char(s, ch));
  return 0;
}
````

* **\[Hard\] Read-Only Source, Mutable Destination Copy:** Write `void copy_upper(char *dst, size_t dst_cap, const char *src)` that copies `src` into `dst` converting lowercase ASCII letters to uppercase while guaranteeing null termination. *(Input: One word `src`. Output: Uppercased string in `char out[16]`. Constraints: `dst_cap == 16`.)*
  * Sample 1: Input `hello` -> Output `HELLO`
  * Sample 2: Input `abcdefghijklmnopqrst` -> Output `ABCDEFGHIJKLMNO`
  * *Hints:* Guard `dst_cap == 0`, copy while `i + 1 < dst_cap && src[i] != '\0'`, terminate `dst[i] = '\0'`.

  ```c
  
  ```

#include <stdio.h> #include <stddef.h>

void copy_upper(char \*dst, size_t dst_cap, const char \*src) { if (dst_cap == 0) return; size_t i = 0; while (i + 1 < dst_cap && src\[i\] != '\\0') { char c = src\[i\]; if (c >= 'a' && c <= 'z') c = (char)(c - 'a' + 'A'); dst\[i++\] = c; } dst\[i\] = '\\0'; }

int main(void) { char src\[64\], out\[16\]; if (scanf("%63s", src) != 1) return 1; copy_upper(out, sizeof(out), src); printf("%s\\n", out); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `const`-correctness violation.
```c
void inspect(const int *p) {
  *p = 0;
}
````

*Fix & Explanation:* Writing to `*p` violates the `const int *` contract.

### C-6.7: Pointer-to-Pointer (`**`) & Function Pointers \[NEW\]

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Modify a caller's pointer via `T **` and pass behavior as data using function pointers (callbacks like `qsort`).

**Why It Matters:** A pointer-to-pointer (`int **pp`) is an address written inside a locker that tells you which locker holds the actual key; a function pointer is a remote-control button you can reprogram to invoke different functions. *Real-world use:* Updating a Linked List `head` pointer inside `push_front(&head, val)`, `argv` (`char **`), and passing custom comparators to C's `qsort()`.

**Core Concept:** To change *where* a caller's pointer points (e.g., setting `p = NULL` after `free` or updating a linked list `head`), pass `&p` into a `T **` parameter. A function pointer `int (*cmp)(int, int)` stores the entry address of a matching function, enabling reusable callbacks and `qsort`.

**Visual Trace Spec (`double-pointer`):**

* Step 1 — \*\*int x=5; int \*p=&x; int **pp=&p;**: pp -> p -> x(5)
* Step 2 — \*\*\*\*pp = 99;\*\*: Double dereference updates x from 5 -> 99

**Syntax & Code Example:**

```c
#include <stdio.h>

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int apply(int a, int b, int (*op)(int, int)) {
    return op(a, b);
}

int main(void) {
    printf("Add=%d Mul=%d\n", apply(4, 5, add), apply(4, 5, mul));
    return 0;
}
```

* Line 6: `int (*op)(int, int)` declares a callback accepting two `int`s and returning `int`.
* Line 11: Passes `add` and `mul` directly as behavior arguments.

**Common Mistake — Passing `int *head` instead of `int **head` when trying to redirect the caller's pointer:** Pointers themselves are passed by value in C; redirecting the caller's pointer requires passing its address (`&p`).

```c
// Avoid:
void clear_ptr(int *p) { p = NULL; } // Only clears local copy!
// Use:
void clear_ptr(int **pp) { if (pp) *pp = NULL; }
```

**Quick Check (Active Recall):**

1. If `int x = 7; int *p = &x; int **pp = &p;`, what is `**pp`? — (A) Address of `p` | (B) Address of `x` | (C) 7 | (D) Compile error\
   *Answer:* **C** — `*pp` yields `p` (`&x`), and `**pp` yields `*p` (`7`).
2. Which declaration defines `fn` as a pointer to a function taking `(int, int)` and returning `int`? — (A) `int *fn(int, int);` | (B) `int (*fn)(int, int);` | (C) `int fn*(int, int);` | (D) `void *fn(int, int);`\
   *Answer:* **B** — Parentheses around `(*fn)` distinguish a function pointer from a function returning `int *`.

**Graduated Coding Practice:**

* **\[Easy\] Redirect Pointer via `int **`:** Read `a` and `b`. Point `int *p = &a;`, then call `void redirect(int **pp, int *target)` to point `p` at `&b`, and print `*p`. *(Input: Two integers `a b`. Output: `b`. Constraints: -10^6 <= a, b <= 10^6.)*
  * Sample 1: Input `10 25` -> Output `25`
  * Sample 2: Input `3 -8` -> Output `-8`
  * *Hints:* Set `*pp = target;`.

  ```c
  
  ```

#include <stdio.h>

void redirect(int \*\*pp, int \*target) { if (pp) \*pp = target; }

int main(void) { int a, b; if (scanf("%d %d", &a, &b) != 2) return 1; int \*p = &a; redirect(&p, &b); printf("%d\\n", \*p); return 0; }

````
- **[Medium] Callback Array Transformer:** Write `void transform(int a[], int n, int (*fn)(int))` applying `fn` to each element. Read `mode` (`1=double`, `2=square`), `n`, and `n` integers, then print the transformed array. *(Input: `mode n`, then `n` integers. Output: Transformed integers. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `1 3 / 2 4 6` -> Output `4 8 12`
- Sample 2: Input `2 3 / 2 3 4` -> Output `4 9 16`
- *Hints:* Select `int (*fn)(int) = (mode == 1) ? dbl : sqr;`.
```c
#include <stdio.h>

int dbl(int x) { return x * 2; }
int sqr(int x) { return x * x; }
void transform(int a[], int n, int (*fn)(int)) {
  for (int i = 0; i < n; i++) a[i] = fn(a[i]);
}

int main(void) {
  int mode, n, a[50];
  if (scanf("%d %d", &mode, &n) != 2 || n < 1 || n > 50) return 1;
  for (int i = 0; i < n; i++) scanf("%d", &a[i]);
  transform(a, n, mode == 1 ? dbl : sqr);
  for (int i = 0; i < n; i++) printf("%d%s", a[i], i == n - 1 ? "\n" : " ");
  return 0;
}
````

* **\[Hard\] Sorting with Standard `qsort` Comparator:** Read `n` (`1 <= n <= 100`) integers and sort them descending using `<stdlib.h>` `qsort` with an overflow-safe comparator. *(Input: `n`, then `n` integers. Output: Sorted descending. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `5 / 3 1 9 2 7` -> Output `9 7 3 2 1`
  * Sample 2: Input `3 / -10 5 0` -> Output `5 0 -10`
  * *Hints:* Cast `int va = *(const int *)a, vb = *(const int *)b;`. | Return `(va < vb) - (va > vb)` for descending order.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int cmp_desc(const void \*a, const void \*b) { int va = \*(const int \*)a; int vb = \*(const int \*)b; return (va < vb) - (va > vb); }

int main(void) { int n, a\[100\]; if (scanf("%d", &n) != 1 || n < 1 || n > 100) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); qsort(a, (size_t)n, sizeof(a\[0\]), cmp_desc); for (int i = 0; i < n; i++) printf("%d%s", a\[i\], i == n - 1 ? "\\n" : " "); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Why can `return *(const int *)a - *(const int *)b;` overflow in a `qsort` comparator?
```c
int cmp_asc(const void *a, const void *b) {
  return *(const int *)a - *(const int *)b;
}
````

*Fix & Explanation:* If `x = INT_MIN` and `y = 1`, `x - y` causes signed integer overflow (UB); relational comparisons `(x > y) - (x < y)` never overflow.

### Section 6 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. If `int a[4] = {10,20,30,40}; int *p = a + 1;`, what is `p[2]`? — (A) 20 | (B) 30 | (C) 40 | (D) Out of bounds *(Ans: **C** — `p` points to `a[1]`, so `p[2]` is `*(p + 2) = a[3] = 40`.)*
2. Which declaration prevents modifying `*p` while allowing `p` to be reassigned? — (A) `int * const p` | (B) `const int *p` | (C) `const int * const p` | (D) `int *p` *(Ans: **B** — `const int *p` makes the target `int` read-only while `p` remains mutable.)*
3. Why does `void f(int arr[50])` report `sizeof(arr) == 8` on 64-bit systems? — (A) Compiler bug | (B) Array parameters decay to `int *` pointers | (C) `int` is 8 bytes | (D) Only first 2 elements are passed *(Ans: **B** — Function array parameters always adjust to pointers.)*
4. What does `p->age` mean for a `Student *p`? — (A) `&p.age` | (B) `(*p).age` | (C) `p.age` | (D) `*p->age` *(Ans: **B** — `->` dereferences the pointer and accesses the named struct member.)*
5. Why does a `qsort` comparator take `const void *a, const void *b`? — (A) Because `qsort` only sorts integers | (B) So `qsort` can sort arrays of ANY element type generically | (C) To allow mutating elements inside the comparator | (D) To skip bounds checking *(Ans: **B** — `const void *` lets `qsort` pass pointers to arbitrary read-only elements.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `const int *p` -> Pointer to read-only `int`; `int * const p` -> Fixed pointer to mutable `int`; `int **pp` -> Pointer storing the address of another pointer; `int (*cmp)(const void *, const void *)` -> Function pointer comparator for `qsort`
* *Lego Code-Block Puzzle:* Assemble a null-safe pointer `swap` function: (Correct block order: `[1, 3, 2, 0]`)

**Mini-Project — Generic Callback-Driven Array Sorter & Filter:** Use function pointers, `const`-correctness, and `qsort` to build a reusable sorting and filtering toolkit.

* Implement `filter_array(const int *src, int n, int *dst, int (*pred)(int))` returning the count of kept items.
* Provide predicates `is_even`, `is_positive`, and `is_prime`.
* Sort the filtered output ascending or descending via `qsort` callbacks.

## Section 7: Dynamic Memory & Undefined Behavior Defense

*Advanced Certification Tier · Level 4 — Advanced · Hard · \~140 mins*

### C-7.1: Stack vs. Heap Memory Architecture

**Difficulty:** Medium–Hard | **Duration:** 15 min | **Objective:** Contrast Stack and Heap lifetimes, sizes, allocation speeds, and ownership responsibilities.

**Why It Matters:** The Stack is a tiny desk next to your chair—super fast to grab and automatically cleared when you leave; the Heap is a giant warehouse across town where you rent custom-sized units and MUST return the keys (`free`) yourself. *Real-world use:* Choosing when to allocate a small fixed struct on the stack vs. a runtime-sized image buffer or linked list on the heap.

**Core Concept:** A C process divides RAM into 4 main regions: Text (code), Static/Global Data, **Stack** (automatic, fast LIFO, small \~1–8 MB limit), and **Heap** (manual `malloc`/`free`, large, survives across function returns until explicitly freed). Prefer the stack for small fixed-size data; use the heap when size is only known at runtime or lifetime must outlive the creating function.

**Visual Trace Spec (`stack-heap`):**

* Step 1 — **int \*p = malloc(sizeof(int));**: Stack: \[p\] holds 0x55a0 -> Heap: \[0x55a0: 4B uninit\]
* Step 2 — \***p = 42;**: Heap \[0x55a0\] = 42
* Step 3 — **free(p); p = NULL;**: Heap \[0x55a0\] released; Stack \[p\] = NULL

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int stack_val = 10;
    int *heap_val = malloc(sizeof *heap_val);
    if (!heap_val) return 1;
    *heap_val = 20;
    printf("Stack=%d Heap=%d\n", stack_val, *heap_val);
    free(heap_val);
    heap_val = NULL;
    return 0;
}
```

* Line 6: `sizeof *heap_val` automatically tracks the pointer's target type.
* Line 7: Always check `malloc` for `NULL` before dereferencing.
* Line 10: Frees heap memory and nulls the pointer.

**Common Mistake — Allocating huge arrays (`int big[5000000]`) on the Stack:** Default OS stack limits are only a few megabytes; large buffers belong on the heap.

```c
// Avoid:
int huge[5000000]; // ~20 MB on stack -> instant Stack Overflow crash!
// Use:
int *huge = calloc(5000000, sizeof *huge);
if (!huge) return 1;
/* ... */
free(huge);
```

**Quick Check (Active Recall):**

1. Which memory region survives after the function that allocated it returns? — (A) Automatic stack locals | (B) Heap allocations (until `free`d) | (C) Function parameters | (D) Register hints\
   *Answer:* **B** — Heap blocks persist until explicitly released with `free()` (or process termination).
2. In `int *p = malloc(sizeof(int));`, where does the pointer variable `p` itself live? — (A) On the Heap | (B) On the Stack (pointing to an `int` on the Heap) | (C) In Text/Code segment | (D) In ROM\
   *Answer:* **B** — The local variable `p` lives in `main`'s stack frame; its value is an address inside the heap.

**Graduated Coding Practice:**

* **\[Easy\] Heap-Allocated Pair Sum:** Allocate two `int`s on the heap with `malloc`, read values into them, print their sum, and `free` both cleanly. *(Input: Two integers `a b`. Output: `a + b`. Constraints: -10^6 <= a, b <= 10^6.)*
  * Sample 1: Input `12 30` -> Output `42`
  * Sample 2: Input `-5 5` -> Output `0`
  * *Hints:* `int *a = malloc(sizeof *a), *b = malloc(sizeof *b);`

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int main(void) { int \*a = malloc(sizeof \*a); int \*b = malloc(sizeof \*b); if (!a || !b) { free(a); free(b); return 1; } if (scanf("%d %d", a, b) == 2) printf("%d\\n", \*a + \*b); free(a); free(b); return 0; }

````
- **[Medium] Heap Factory Function:** Write `int *create_filled(int n, int val)` returning a heap array of `n` copies of `val` (or `NULL` on error). Read `n val`, print the array, and `free` it in `main`. *(Input: Two integers `n val`. Output: `n` copies of `val`. Constraints: 1 <= n <= 1000.)*
- Sample 1: Input `4 7` -> Output `7 7 7 7`
- Sample 2: Input `1 -3` -> Output `-3`
- *Hints:* `int *p = malloc((size_t)n * sizeof *p);`
```c
#include <stdio.h>
#include <stdlib.h>

int *create_filled(int n, int val) {
  if (n <= 0) return NULL;
  int *p = malloc((size_t)n * sizeof *p);
  if (!p) return NULL;
  for (int i = 0; i < n; i++) p[i] = val;
  return p;
}

int main(void) {
  int n, val;
  if (scanf("%d %d", &n, &val) != 2) return 1;
  int *arr = create_filled(n, val);
  if (!arr) return 1;
  for (int i = 0; i < n; i++) printf("%d%s", arr[i], i == n - 1 ? "\n" : " ");
  free(arr);
  return 0;
}
````

* **\[Hard\] Heap Struct Constructor & Destructor:** Define `typedef struct { int id; double score; } Record;`. Write `Record *record_new(int id, double score)` and `void record_free(Record **r)` that frees and sets `*r = NULL`. *(Input: `id score`. Output: `ID=<id> Score=<score:.2f> NullAfterFree=1` Constraints: Valid id and score.)*
  * Sample 1: Input `101 94.5` -> Output `ID=101 Score=94.50 NullAfterFree=1`
  * Sample 2: Input `7 0.0` -> Output `ID=7 Score=0.00 NullAfterFree=1`
  * *Hints:* In `record_free(Record **r)`: `if (r && *r) { free(*r); *r = NULL; }`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct { int id; double score; } Record; Record \*record_new(int id, double score) { Record \*r = malloc(sizeof \*r); if (r) { r->id = id; r->score = score; } return r; } void record_free(Record \*\*r) { if (r && \*r) { free(\*r); \*r = NULL; } }

int main(void) { int id; double sc; if (scanf("%d %lf", &id, &sc) != 2) return 1; Record \*rec = record_new(id, sc); if (!rec) return 1; printf("ID=%d Score=%.2f ", rec->id, rec->score); record_free(&rec); printf("NullAfterFree=%d\\n", rec == NULL); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the missing `NULL` check and memory leak.
```c
#include <stdlib.h>
int *make_ten(void) {
  int *p = malloc(sizeof(int));
  *p = 10;
  return p;
}
````

*Fix & Explanation:* Always check `if (!p) return NULL;` before dereferencing `malloc`'s return value.

### C-7.2: Dynamic Allocation with `malloc()` & `calloc()`

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Choose between `malloc` and zero-initializing `calloc` while guarding against multiplication overflow.

**Why It Matters:** `malloc` hands you an unfurnished storage unit with the previous tenant's junk still inside (indeterminate bytes); `calloc` sweeps the floor spotless to all zeros before handing you the key. *Real-world use:* Allocating runtime-sized frequency tables (`calloc`), dynamic buffers (`malloc`), and preventing uninitialized-read vulnerabilities.

**Core Concept:** `void *malloc(size_t bytes)` allocates raw uninitialized bytes. `void *calloc(size_t count, size_t elem_size)` allocates `count * elem_size` bytes AND zeroes every bit—plus checks `count * elem_size` for overflow internally. In C, do **not** cast the return value of `malloc`/`calloc` (`void *` converts implicitly to any object pointer).

**Visual Trace Spec (`heap-blocks`):**

* Step 1 — **int \*a = malloc(4 \* sizeof \*a);**: Heap \[?, ?, ?, ?\] (indeterminate bits)
* Step 2 — **int \*b = calloc(4, sizeof \*b);**: Heap \[0, 0, 0, 0\] (guaranteed zeroed)

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 5;
    int *counts = calloc(n, sizeof *counts);
    if (!counts) return 1;
    counts[2] += 1;
    for (size_t i = 0; i < n; i++) printf("%d ", counts[i]);
    printf("\n");
    free(counts);
    return 0;
}
```

* Line 6: `calloc(n, sizeof *counts)` guarantees all 5 counters start at `0`.
* Line 11: Matches every `calloc` with a `free`.

**Common Mistake — Forgetting `* sizeof *p` in `malloc(n)`:** `malloc` takes a byte count, not an element count.

```c
// Avoid:
int *arr = malloc(10); // Allocates 10 BYTES (2.5 ints!), NOT 10 ints!
// Use:
int *arr = malloc(10 * sizeof *arr); // 40 bytes = 10 ints
```

**Quick Check (Active Recall):**

1. What is the key behavioral difference between `malloc(n * sizeof(int))` and `calloc(n, sizeof(int))`? — (A) `calloc` allocates on the stack | (B) `calloc` zero-initializes all bytes and checks `n * size` overflow | (C) `malloc` frees memory automatically | (D) They are identical\
   *Answer:* **B** — `calloc` zeroes allocated memory and protects against `count * size` overflow.
2. How many bytes does `malloc(10)` allocate? — (A) 10 `int`s (40 bytes) | (B) 10 bytes | (C) 10 kilobytes | (D) Depends on pointer type\
   *Answer:* **B** — `malloc` always measures its argument in bytes.

**Graduated Coding Practice:**

* **\[Easy\] Dynamic Array Average:** Read `n` (`1 <= n <= 100000`), allocate an `int` array with `malloc`, read `n` integers, print their average to 2 decimal places, and `free` the array. *(Input: `n`, then `n` integers. Output: Average to 2 decimal places. Constraints: 1 <= n <= 100000.)*
  * Sample 1: Input `4 / 10 20 30 40` -> Output `25.00`
  * Sample 2: Input `3 / 1 2 2` -> Output `1.67`
  * *Hints:* `int *a = malloc(n * sizeof *a);`

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int main(void) { size_t n = 0; if (scanf("%zu", &n) != 1 || n == 0) return 1; int \*a = malloc(n \* sizeof \*a); if (!a) return 1; long long sum = 0; for (size_t i = 0; i < n; i++) { scanf("%d", &a\[i\]); sum += a\[i\]; } printf("%.2f\\n", (double)sum / (double)n); free(a); return 0; }

````
- **[Medium] Dynamic Histogram with `calloc`:** Read `max_val` (`1..1000`) and `n`, allocate a zeroed frequency array of size `max_val + 1` using `calloc`, count `n` values, and print the mode (most frequent value, smallest on tie). *(Input: `max_val n`, then `n` integers in `0..max_val`. Output: Mode integer. Constraints: 1 <= max_val <= 1000, 1 <= n <= 10000.)*
- Sample 1: Input `5 6 / 2 3 2 5 3 2` -> Output `2`
- Sample 2: Input `10 4 / 4 1 4 1` -> Output `1`
- *Hints:* `int *freq = calloc((size_t)max_val + 1, sizeof *freq);`
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int max_val, n;
  if (scanf("%d %d", &max_val, &n) != 2 || max_val < 0) return 1;
  int *freq = calloc((size_t)max_val + 1, sizeof *freq);
  if (!freq) return 1;
  for (int i = 0; i < n; i++) {
      int x = 0;
      if (scanf("%d", &x) == 1 && x >= 0 && x <= max_val) freq[x]++;
  }
  int best = 0;
  for (int v = 1; v <= max_val; v++) if (freq[v] > freq[best]) best = v;
  printf("%d\n", best);
  free(freq);
  return 0;
}
````

* **\[Hard\] Dynamic Contiguous 2D Matrix:** Read `R C` (`1..50`) and an `R x C` matrix stored in ONE flat `malloc(R * C * sizeof(int))` allocation (`m[r * C + c]`). Print row sums and `free` the single block. *(Input: `R C`, then `R * C` integers. Output: `R` row sums space-separated. Constraints: 1 <= R, C <= 50.)*
  * Sample 1: Input `2 3 / 1 2 3 / 4 5 6` -> Output `6 15`
  * Sample 2: Input `3 1 / 5 / -2 / 7` -> Output `5 -2 7`
  * *Hints:* Index `(r, c)` as `m[r * C + c]`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int main(void) { int R, C; if (scanf("%d %d", &R, &C) != 2 || R < 1 || C < 1) return 1; int \*m = malloc((size_t)R \* (size_t)C \* sizeof \*m); if (!m) return 1; for (int i = 0; i < R \* C; i++) scanf("%d", &m\[i\]); for (int r = 0; r < R; r++) { int rs = 0; for (int c = 0; c < C; c++) rs += m\[r \* C + c\]; printf("%d%s", rs, r == R - 1 ? "\\n" : " "); } free(m); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the under-allocation bug in `malloc`.
```c
int *nums = malloc(5);
for (int i = 0; i < 5; i++) nums[i] = i;
````

*Fix & Explanation:* `malloc(5)` allocated 5 bytes instead of `5 * sizeof(int)` (20 bytes), causing a heap buffer overflow.

### C-7.3: Safe Resizing: Failure-Atomic `realloc()` Pattern \[NEW\]

**Difficulty:** Hard | **Duration:** 18 min | **Objective:** Grow heap buffers dynamically using the temporary-pointer `realloc` pattern so allocation failure never leaks the original block.

**Why It Matters:** Writing `p = realloc(p, big_size)` is like canceling your current apartment lease *before* confirming your new lease was approved—if it's rejected, you're homeless (your old pointer is overwritten with `NULL` and leaked forever). *Real-world use:* Resizable dynamic arrays (`std::vector` in C), growing line buffers, and streaming network parsers.

**Core Concept:** `realloc(p, new_bytes)` tries to resize `p` in place or allocates a new block, copies existing bytes, and frees the old block. If it fails, it returns `NULL` and leaves the **original block `p` intact**. Therefore, ALWAYS capture the result in a temporary pointer (`void *tmp = realloc(p, new_bytes);`), check `if (!tmp)`, and assign `p = tmp;` only on success.

**Visual Trace Spec (`heap-blocks`):**

* Step 1 — **p @ 0x2000 (cap=2)**: Full: \[10, 20\]
* Step 2 — **int \*tmp = realloc(p, 4 \* sizeof \*p);**: Allocates 0x3000 \[10, 20, ?, ?\]; frees 0x2000
* Step 3 — **if (tmp) p = tmp; cap = 4;**: p safely updated to 0x3000 (on NULL, old p stays intact!)

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t cap = 2, len = 0;
    int *a = malloc(cap * sizeof *a);
    if (!a) return 1;
    for (int v = 1; v <= 5; v++) {
        if (len == cap) {
            size_t new_cap = cap * 2;
            int *tmp = realloc(a, new_cap * sizeof *a);
            if (!tmp) { free(a); return 1; }
            a = tmp;
            cap = new_cap;
        }
        a[len++] = v * 10;
    }
    printf("len=%zu cap=%zu last=%d\n", len, cap, a[len - 1]);
    free(a);
    return 0;
}
```

* Line 11: Captures `realloc` into `tmp`, NOT directly into `a`.
* Line 12: On failure, cleanly frees original `a` before exiting.
* Line 13: Commits `a = tmp` and `cap = new_cap` atomically.

**Common Mistake — Overwriting the sole pointer directly: `a = realloc(a, new_size);`:** Assigning `NULL` over `a` erases the only reference to the still-allocated old block.

```c
// Avoid:
a = realloc(a, huge_size); // If NULL, original pointer to old block is LOST (memory leak)!
// Use:
int *tmp = realloc(a, huge_size);
if (!tmp) { free(a); return 1; }
a = tmp;
```

**Quick Check (Active Recall):**

1. If `realloc(p, new_size)` fails and returns `NULL`, what happens to the original block pointed to by `p`? — (A) It is automatically freed | (B) It remains allocated and untouched | (C) It is zeroed out | (D) It moves to the stack\
   *Answer:* **B** — The original block stays valid and must still be freed by the caller.
2. Why do dynamic arrays double capacity (`cap *= 2`) instead of growing by `+1` on every append? — (A) `realloc` requires powers of 2 | (B) Doubling reduces $O(N^2)$ repeated copying to $O(1)$ amortized per append | (C) It prevents integer overflow | (D) It avoids `free`\
   *Answer:* **B** — Growing by `+1` copies $1+2+...+N = O(N^2)$ elements; doubling copies $< 2N = O(N)$ total.

**Graduated Coding Practice:**

* **\[Easy\] Grow Array Until Sentinel `-1`:** Read unknown count of positive integers until `-1` using failure-atomic `realloc` (starting `cap = 2`, doubling). Print `Count=<len> Sum=<s>`. *(Input: Integers ending in `-1`. Output: `Count=<len> Sum=<s>` Constraints: Up to 10000 items.)*
  * Sample 1: Input `10 20 30 40 50 -1` -> Output `Count=5 Sum=150`
  * Sample 2: Input `-1` -> Output `Count=0 Sum=0`
  * *Hints:* Double `cap` via `int *tmp = realloc(a, cap * 2 * sizeof *a);` when `len == cap`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int main(void) { size_t cap = 2, len = 0; int \*a = malloc(cap \* sizeof \*a); if (!a) return 1; int x = 0; while (scanf("%d", &x) == 1 && x != -1) { if (len == cap) { int \*tmp = realloc(a, cap \* 2 \* sizeof \*a); if (!tmp) { free(a); return 1; } a = tmp; cap \*= 2; } a\[len++\] = x; } long long sum = 0; for (size_t i = 0; i < len; i++) sum += a\[i\]; printf("Count=%zu Sum=%lld\\n", len, sum); free(a); return 0; }

````
- **[Medium] Dynamic `IntVec` Struct with `vec_push`:** Define `typedef struct { int *data; size_t len, cap; } IntVec;` and `int vec_push(IntVec *v, int x)` using failure-atomic `realloc`. Push `n` inputs and print them in reverse. *(Input: `n`, then `n` integers. Output: Reversed integers. Constraints: 1 <= n <= 1000.)*
- Sample 1: Input `4 / 1 2 3 4` -> Output `4 3 2 1`
- Sample 2: Input `2 / 9 8` -> Output `8 9`
- *Hints:* `size_t next = v->cap ? v->cap * 2 : 4;`
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int *data; size_t len, cap; } IntVec;
int vec_push(IntVec *v, int x) {
  if (v->len == v->cap) {
      size_t next = v->cap ? v->cap * 2 : 4;
      int *tmp = realloc(v->data, next * sizeof *v->data);
      if (!tmp) return 0;
      v->data = tmp; v->cap = next;
  }
  v->data[v->len++] = x;
  return 1;
}

int main(void) {
  IntVec v = {NULL, 0, 0};
  int n, x;
  if (scanf("%d", &n) != 1) return 1;
  for (int i = 0; i < n; i++) { if (scanf("%d", &x) == 1 && !vec_push(&v, x)) { free(v.data); return 1; } }
  for (size_t i = v.len; i-- > 0; ) printf("%d%s", v.data[i], i == 0 ? "\n" : " ");
  free(v.data);
  return 0;
}
````

* **\[Hard\] Shrink-to-Fit Vector Trimmer:** Push `n` numbers into `IntVec`, keep only even numbers in-place, then shrink `v.data` to exact `v.len` via failure-atomic `realloc` (or `free` if `v.len == 0`). Print `EvenCount=<len>`. *(Input: `n`, then `n` integers. Output: `EvenCount=<len>` Constraints: 1 <= n <= 1000.)*
  * Sample 1: Input `5 / 1 2 3 4 6` -> Output `EvenCount=3`
  * Sample 2: Input `3 / 1 3 5` -> Output `EvenCount=0`
  * *Hints:* Filter evens with a write index `w`, then handle `w == 0` with `free`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int main(void) { int n; if (scanf("%d", &n) != 1 || n < 1) return 1; int \*a = malloc((size_t)n \* sizeof \*a); if (!a) return 1; size_t w = 0; for (int i = 0; i < n; i++) { int x = 0; if (scanf("%d", &x) == 1 && x % 2 == 0) a\[w++\] = x; } if (w == 0) { free(a); a = NULL; } else { int \*tmp = realloc(a, w \* sizeof \*a); if (tmp) a = tmp; } printf("EvenCount=%zu\\n", w); free(a); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the non-failure-atomic `realloc` leak.
```c
p = realloc(p, new_cap * sizeof *p);
if (!p) return 1;
````

*Fix & Explanation:* Assigning `realloc` directly to `p` leaks the old block when `realloc` returns `NULL`.

### C-7.4: `free()`, Dangling Pointers, Double-Free & Memory Leaks

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Prevent the 4 classic heap memory defects: Memory Leaks, Use-After-Free, Double-Free, and Invalid Free.

**Why It Matters:** A Memory Leak is renting hotel rooms and never checking out; Use-After-Free is sneaking back into a room after checkout when a new guest is inside; Double-Free is trying to return the same key twice. *Real-world use:* Use-After-Free and Double-Free are top-tier security exploits in browsers, OS kernels, and servers.

**Core Concept:** Every successful `malloc`/`calloc`/`realloc` must be paired with **exactly one** `free(p)` on every code path (including early error returns!). Immediately set `p = NULL;` after `free(p);` because `free(NULL)` is a guaranteed safe no-op. Never `free` a stack address or a pointer shifted past the start of a heap block (`free(p + 1)`).

**Visual Trace Spec (`heap-lifecycle`):**

* Step 1 — **int \*p = malloc(4);**: Heap 0x4000 = ALLOCATED; p = 0x4000
* Step 2 — **free(p);**: Heap 0x4000 = FREED; p still holds 0x4000 (DANGLING!)
* Step 3 — **p = NULL;**: p = NULL -> Safe! Subsequent free(p) is a harmless no-op

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

int process(int n) {
    int *buf = malloc((size_t)n * sizeof *buf);
    if (!buf) return -1;
    int rc = 0;
    if (n <= 0) { rc = -1; goto cleanup; }
    buf[0] = 42;
    rc = buf[0];
cleanup:
    free(buf);
    buf = NULL;
    return rc;
}

int main(void) {
    printf("%d\n", process(4));
    return 0;
}
```

* Line 8: The single-exit `goto cleanup;` idiom guarantees zero leaks on early error paths.
* Line 12: Releases `buf` and neutralizes the pointer.

**Common Mistake — Returning early on an error without freeing previously allocated buffers:** `free(NULL)` is safe, so freeing both on partial allocation failure is clean and leak-free.

```c
// Avoid:
int *a = malloc(100);
int *b = malloc(100);
if (!b) return 1; // LEAKS a!
// Use:
int *a = malloc(100);
int *b = malloc(100);
if (!a || !b) { free(a); free(b); return 1; } // Safe even if one is NULL!
```

**Quick Check (Active Recall):**

1. What does `free(NULL);` do in standard C? — (A) Crashes with segfault | (B) Does nothing (guaranteed safe no-op) | (C) Frees all heap memory | (D) Undefined Behavior\
   *Answer:* **B** — The C standard explicitly guarantees `free(NULL)` performs no action.
2. Why is `int *p = malloc(20); p++; free(p);` Undefined Behavior? — (A) `p` is too small | (B) `free` must receive the EXACT base address returned by `malloc` | (C) `p++` is illegal on heap pointers | (D) It only leaks 4 bytes\
   *Answer:* **B** — The allocator stores block metadata right before the base address; passing a shifted pointer corrupts the heap.

**Graduated Coding Practice:**

* **\[Easy\] Safe Free Macro/Helper:** Write `void safe_free_int(int **pp)` that frees `*pp` and sets `*pp = NULL`. Allocate an `int`, call `safe_free_int(&p)` TWICE, and print `Safe=1` if `p == NULL`. *(Input: No input. Output: `Safe=1` Constraints: No double-free.)*
  * Sample 1: Input `(none)` -> Output `Safe=1`
  * Sample 2: Input `(none)` -> Output `Safe=1`
  * *Hints:* `if (pp && *pp) { free(*pp); *pp = NULL; }`

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

void safe_free_int(int \*\*pp) { if (pp && \*pp) { free(\*pp); \*pp = NULL; } }

int main(void) { int \*p = malloc(sizeof \*p); safe_free_int(&p); safe_free_int(&p); printf("Safe=%d\\n", p == NULL); return 0; }

````
- **[Medium] Single-Exit `goto cleanup` Validator:** Allocate `a` and `b` of size `n`. If any input is negative, jump to `cleanup:` to free both and print `REJECTED`; else print sum of `a[i] + b[i]` and free both. *(Input: `n`, `n` ints for `a`, `n` ints for `b`. Output: Total sum or `REJECTED`. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `2 / 1 2 / 3 4` -> Output `10`
- Sample 2: Input `2 / 1 -2 / 3 4` -> Output `REJECTED`
- *Hints:* Initialize `int *a = NULL, *b = NULL;` before any `goto cleanup;`.
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int n;
  if (scanf("%d", &n) != 1 || n < 1) return 1;
  int *a = calloc((size_t)n, sizeof *a);
  int *b = calloc((size_t)n, sizeof *b);
  int ok = 1;
  long long sum = 0;
  if (!a || !b) { ok = 0; goto cleanup; }
  for (int i = 0; i < n; i++) { scanf("%d", &a[i]); if (a[i] < 0) { ok = 0; goto cleanup; } }
  for (int i = 0; i < n; i++) { scanf("%d", &b[i]); if (b[i] < 0) { ok = 0; goto cleanup; } }
  for (int i = 0; i < n; i++) sum += a[i] + b[i];
cleanup:
  free(a);
  free(b);
  if (ok) printf("%lld\n", sum);
  else printf("REJECTED\n");
  return 0;
}
````

* **\[Hard\] Deep-Copy String Duplicator (`my_strdup`):** Write `char *my_strdup(const char *s)` allocating `strlen(s) + 1` bytes and copying `s`. Duplicate an input word, uppercase the copy without altering the original, print `<orig> <copy>`, and `free(copy)`. *(Input: One word. Output: `<orig> <UPPER>` Constraints: 1 <= len <= 50.)*
  * Sample 1: Input `codeviz` -> Output `codeviz CODEVIZ`
  * Sample 2: Input `C11` -> Output `C11 C11`
  * *Hints:* `size_t n = strlen(s) + 1; char *dup = malloc(n); if (dup) memcpy(dup, s, n);`

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h> #include <string.h>

char \*my_strdup(const char \*s) { size_t n = strlen(s) + 1; char \*dup = malloc(n); if (dup) memcpy(dup, s, n); return dup; }

int main(void) { char orig\[64\]; if (scanf("%63s", orig) != 1) return 1; char \*copy = my_strdup(orig); if (!copy) return 1; for (size_t i = 0; copy\[i\]; i++) if (copy\[i\] >= 'a' && copy\[i\] <= 'z') copy\[i\] = (char)(copy\[i\] - 'a' + 'A'); printf("%s %s\\n", orig, copy); free(copy); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the Use-After-Free bug in this snippet.
```c
int *p = malloc(sizeof *p);
*p = 5;
free(p);
printf("%d\n", *p);
````

*Fix & Explanation:* Read `*p` BEFORE calling `free(p)`, and set `p = NULL` immediately after.

### C-7.5: Raw Memory Operations: `memcpy` vs. `memmove` vs. `memset` \[NEW\]

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Use `memcpy`, `memmove`, and `memset` safely on raw byte ranges without overlapping-buffer Undefined Behavior.

**Why It Matters:** `memcpy` copies furniture between two separate rooms at top speed; `memmove` rearranges furniture inside the *same* overlapping room without crushing anything. *Real-world use:* Shifting array slices in-place, zeroing structs, and serializing binary network packets.

**Core Concept:** From `<string.h>`: `memcpy(dst, src, nbytes)` copies `nbytes` between **non-overlapping** regions (overlapping `memcpy` is Undefined Behavior!). `memmove(dst, src, nbytes)` handles overlapping regions safely (e.g., shifting an array right). `memset(dst, byte_val, nbytes)` fills every **byte** with `(unsigned char)byte_val`—great for `0` or `-1` (`0xFF`), NOT for filling `int` arrays with `1`!

**Visual Trace Spec (`array-memory`):**

* Step 1 — **int a\[5\] = {1,2,3,4,0};**: \[1, 2, 3, 4, 0\]
* Step 2 — **memmove(a + 1, a, 4 \* sizeof \*a);**: Overlapping shift right -> \[1, 1, 2, 3, 4\] (SAFE)

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    int a[5] = {10, 20, 30, 40, 0};
    memmove(a + 1, a, 4 * sizeof *a); // Overlap-safe shift right
    a[0] = 5;
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```

* Line 6: `a + 1` and `a` overlap, so `memmove` is mandatory instead of `memcpy`.
* Line 7: Inserts `5` at index 0 -> `5 10 20 30 40`.

**Common Mistake — Using `memset(arr, 1, sizeof(arr))` expecting `int` elements to become `1`:** `memset` operates byte-by-byte, not `int`-by-`int`.

```c
// Avoid:
int a[4];
memset(a, 1, sizeof(a)); // Sets each BYTE to 0x01 -> each int is 0x01010101 = 16843009!
// Use:
int a[4];
for (int i = 0; i < 4; i++) a[i] = 1; // Use memset only for 0 or byte arrays
```

**Quick Check (Active Recall):**

1. Which function MUST you use to shift `a[0..3]` right into `a[1..4]`? — (A) `memcpy` | (B) `memmove` | (C) `memset` | (D) `strcpy`\
   *Answer:* **B** — Source and destination overlap, making `memcpy` Undefined Behavior; `memmove` handles overlaps safely.
2. What value does `int x; memset(&x, 0, sizeof(x));` store in `x`? — (A) Garbage | (B) 0 | (C) 4 | (D) 1\
   *Answer:* **B** — All-zero bytes represent `0` for integer types.

**Graduated Coding Practice:**

* **\[Easy\] Fast Array Clone with `memcpy`:** Read `n` (`1..50`) integers into `a`, copy them into `b` using `memcpy`, double `b[0]`, and print `a[0] b[0]`. *(Input: `n`, then `n` integers. Output: `a[0] b[0]`. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 7 8 9` -> Output `7 14`
  * Sample 2: Input `1 / -4` -> Output `-4 -8`
  * *Hints:* `memcpy(b, a, (size_t)n * sizeof *a);`

  ```c
  
  ```

#include <stdio.h> #include <string.h>

int main(void) { int n, a\[50\], b\[50\]; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); memcpy(b, a, (size_t)n \* sizeof \*a); b\[0\] \*= 2; printf("%d %d\\n", a\[0\], b\[0\]); return 0; }

````
- **[Medium] Overlap-Safe Insert Using `memmove`:** Read `n` (`1..49`), `n` integers, `pos`, and `val`. Shift the tail right with `memmove` (no manual shift loop), insert `val`, and print the `n + 1` elements. *(Input: `n`, `n` ints, `pos val`. Output: `n + 1` integers. Constraints: 0 <= pos <= n <= 49.)*
- Sample 1: Input `4 / 10 20 30 40 / 2 99` -> Output `10 20 99 30 40`
- Sample 2: Input `2 / 5 6 / 0 1` -> Output `1 5 6`
- *Hints:* `memmove(&a[pos + 1], &a[pos], (size_t)(n - pos) * sizeof *a);`
```c
#include <stdio.h>
#include <string.h>

int main(void) {
  int n, a[50], pos, val;
  if (scanf("%d", &n) != 1 || n < 1 || n > 49) return 1;
  for (int i = 0; i < n; i++) scanf("%d", &a[i]);
  if (scanf("%d %d", &pos, &val) != 2 || pos < 0 || pos > n) return 1;
  if (pos < n) memmove(&a[pos + 1], &a[pos], (size_t)(n - pos) * sizeof *a);
  a[pos] = val; n++;
  for (int i = 0; i < n; i++) printf("%d%s", a[i], i == n - 1 ? "\n" : " ");
  return 0;
}
````

* **\[Hard\] Left-Shift Delete with `memmove` + `memset`:** Read `n` (`2..50`), `n` integers, and `pos` (`0..n-1`). Delete `a[pos]` using `memmove`, zero the vacated last slot `a[n-1]` using `memset`, and print all `n` slots. *(Input: `n`, `n` ints, `pos`. Output: `n` integers with trailing `0`. Constraints: 2 <= n <= 50.)*
  * Sample 1: Input `4 / 10 20 30 40 / 1` -> Output `10 30 40 0`
  * Sample 2: Input `3 / 5 6 7 / 2` -> Output `5 6 0`
  * *Hints:* `memmove(&a[pos], &a[pos + 1], (size_t)(n - 1 - pos) * sizeof *a);` | `memset(&a[n - 1], 0, sizeof a[n - 1]);`

  ```c
  
  ```

#include <stdio.h> #include <string.h>

int main(void) { int n, a\[50\], pos; if (scanf("%d", &n) != 1 || n < 2 || n > 50) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); if (scanf("%d", &pos) != 1 || pos < 0 || pos >= n) return 1; if (pos < n - 1) memmove(&a\[pos\], &a\[pos + 1\], (size_t)(n - 1 - pos) \* sizeof \*a); memset(&a\[n - 1\], 0, sizeof a\[n - 1\]); for (int i = 0; i < n; i++) printf("%d%s", a\[i\], i == n - 1 ? "\\n" : " "); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the overlapping `memcpy` UB.
```c
char s[16] = "abcdef";
memcpy(s + 2, s, 4);
````

*Fix & Explanation:* `s + 2` overlaps with `s..s+3`; use `memmove` whenever source and destination might overlap.

### C-7.6: Undefined Behavior (UB) Catalog & Defensive C Patterns \[NEW\]

**Difficulty:** Hard | **Duration:** 18 min | **Objective:** Spot and eliminate the top 6 sources of Undefined Behavior in C before the optimizer exploits them.

**Why It Matters:** Undefined Behavior isn't just 'a weird output'—it's tearing up your contract with the compiler, allowing `-O2` to delete your safety checks entirely because it assumes UB never happens. *Real-world use:* Writing security-critical C that behaves identically across GCC, Clang, and MSVC at `-O0` and `-O3`.

**Core Concept:** The 6 most dangerous C UBs to defend against: (1) **Signed integer overflow** (`INT_MAX + 1`)—check `a > INT_MAX - b` BEFORE adding! (2) **Out-of-bounds access**, (3) **Null / Dangling dereference**, (4) **Uninitialized reads**, (5) **Shift by negative or `>= bitwidth`** (`1 << 32`), and (6) **Strict aliasing / unsequenced modifications** (`i++ + ++i`).

**Visual Trace Spec (`ub-audit`):**

* Step 1 — **Broken check: if (a + b < a)**: Compiler assumes signed overflow cannot happen -> deletes check!
* Step 2 — **Safe check: if (b > 0 && a > INT_MAX - b)**: Subtraction never overflows -> check preserved at -O3!

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <limits.h>
#include <stdbool.h>

bool safe_add(int a, int b, int *out) {
    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) return false;
    *out = a + b;
    return true;
}

int main(void) {
    int res = 0;
    printf("Overflow=%d\n", !safe_add(INT_MAX, 1, &res));
    return 0;
}
```

* Line 6: Checks both positive and negative overflow BEFORE adding `a + b`.
* Line 13: Detects `INT_MAX + 1` cleanly without triggering UB.

**Common Mistake — Checking for signed overflow AFTER the addition (`if (a + b < 0)`):** Once `a + b` overflows, UB has already occurred; optimizing compilers are allowed to assume `a + b >= a` for `b > 0`.

```c
// Avoid:
if (a + b < a) { /* Optimizer may delete this dead branch! */ }
// Use:
if (b > 0 && a > INT_MAX - b) { /* Checked BEFORE adding! */ }
```

**Quick Check (Active Recall):**

1. Why is `1 << 32` Undefined Behavior on a 32-bit `int`? — (A) `1` is signed | (B) Shifting by `>=` the bit-width of the left operand is UB in C | (C) Left shift only works on `char` | (D) It wraps to 1\
   *Answer:* **B** — Shift counts must be strictly in `[0, width - 1]`.
2. Which guard safely detects positive signed `int` addition overflow without causing UB? — (A) `a + b < 0` | (B) `b > 0 && a > INT_MAX - b` | (C) `(a + b) > INT_MAX` | (D) `abs(a + b) < a`\
   *Answer:* **B** — `INT_MAX - b` cannot overflow when `b > 0`.

**Graduated Coding Practice:**

* **\[Easy\] Overflow-Safe `int` Adder:** Read two `int`s `a` and `b`. Print `OVERFLOW` if `a + b` would overflow 32-bit `int`, else print `a + b`. *(Input: Two integers `a b`. Output: Sum or `OVERFLOW`. Constraints: `INT_MIN <= a, b <= INT_MAX`.)*
  * Sample 1: Input `2147483647 1` -> Output `OVERFLOW`
  * Sample 2: Input `100 250` -> Output `350`
  * *Hints:* Check `(b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)`.

  ```c
  
  ```

#include <stdio.h> #include <limits.h>

int main(void) { int a, b; if (scanf("%d %d", &a, &b) != 2) return 1; if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) printf("OVERFLOW\\n"); else printf("%d\\n", a + b); return 0; }

````
- **[Medium] Safe Unsigned Bit-Shift Guard:** Read `unsigned int x` and `int shift`. If `shift < 0 || shift >= 32`, print `INVALID SHIFT`, else print `x << shift`. *(Input: `x shift`. Output: Shifted unsigned value or `INVALID SHIFT`. Constraints: Standard 32-bit unsigned int.)*
- Sample 1: Input `1 4` -> Output `16`
- Sample 2: Input `1 32` -> Output `INVALID SHIFT`
- *Hints:* Guard `shift < 0 || shift >= 32` before evaluating `x << shift`.
```c
#include <stdio.h>

int main(void) {
  unsigned int x; int shift;
  if (scanf("%u %d", &x, &shift) != 2) return 1;
  if (shift < 0 || shift >= 32) printf("INVALID SHIFT\n");
  else printf("%u\n", x << shift);
  return 0;
}
````

* **\[Hard\] Safe `INT_MIN / -1` Division Guard:** Read `int a, b`. Print `ERROR` if `b == 0` OR `(a == INT_MIN && b == -1)` (signed division overflow UB!), else print `a / b`. *(Input: Two integers `a b`. Output: `a / b` or `ERROR`. Constraints: 32-bit `int`.)*
  * Sample 1: Input `-2147483648 -1` -> Output `ERROR`
  * Sample 2: Input `-20 4` -> Output `-5`
  * *Hints:* Check `b == 0 || (a == INT_MIN && b == -1)`.

  ```c
  
  ```

#include <stdio.h> #include <limits.h>

int main(void) { int a, b; if (scanf("%d %d", &a, &b) != 2) return 1; if (b == 0 || (a == INT_MIN && b == -1)) printf("ERROR\\n"); else printf("%d\\n", a / b); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the unsequenced modification UB (`i++ + i`).
```c
int i = 5;
int y = i++ + i;
````

*Fix & Explanation:* Reading and modifying `i` in the same unsequenced expression is Undefined Behavior.

### C-7.7: Debugging Memory Bugs: Valgrind & AddressSanitizer Mindset \[NEW\]

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Use AddressSanitizer (`-fsanitize=address,undefined`) and Valgrind diagnostics to locate leaks, OOB writes, and UAFs instantly.

**Why It Matters:** Running C without sanitizers is driving at night with headlights off; turning on AddressSanitizer (`ASan`) and UBSan lights up every pothole with the exact line number the instant your tire touches it. *Real-world use:* Every modern C/C++ CI pipeline runs unit tests under `-fsanitize=address,undefined` and Valgrind to ship zero-leak binaries.

**Core Concept:** Compile during development with `gcc -std=c11 -g -Wall -Wextra -fsanitize=address,undefined app.c -o app`. **ASan** wraps heap and stack buffers in 'redzones' to catch heap/stack buffer overflows, Use-After-Free, and leaks (LeakSanitizer). **UBSan** catches signed overflow, null deref, and bad shifts. **Valgrind** (`valgrind --leak-check=full ./app`) tracks every byte allocated vs. freed without recompiling.

**Visual Trace Spec (`sanitizer-report`):**

* Step 1 — **Heap Layout under ASan**: \[REDZONE\]\[a\[0..3\]: 16B\]\[REDZONE\]
* Step 2 — **Bug: a\[4\] = 99;**: Touches REDZONE -> ASan aborts: heap-buffer-overflow at line 7!

**Syntax & Code Example:**

```c
// Build: gcc -std=c11 -g -Wall -Wextra -fsanitize=address,undefined clean.c -o clean
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = calloc(4, sizeof *a);
    if (!a) return 1;
    for (int i = 0; i < 4; i++) a[i] = i + 1;
    printf("Clean sum = %d\n", a[0] + a[1] + a[2] + a[3]);
    free(a);
    return 0;
}
```

* Line 1: `-g` includes debug symbols so ASan/Valgrind print exact source line numbers.
* Line 10: Matching `free(a)` ensures 0 bytes definitely lost.

**Common Mistake — Assuming 'it ran without crashing' means a C program has no memory bugs:** Without sanitizers, small overflows silently corrupt neighboring memory and only crash unpredictably in production.

```c
// Avoid:
// Silently reads 1 byte past heap buffer -> appears to work without ASan!
// Use:
// Always test under: gcc -g -Wall -Wextra -fsanitize=address,undefined
```

**Quick Check (Active Recall):**

1. Which GCC flags enable both AddressSanitizer and UndefinedBehaviorSanitizer with line numbers? — (A) `-O3 -lm` | (B) `-g -fsanitize=address,undefined` | (C) `-Wall -c` | (D) `-static`\
   *Answer:* **B** — `-g` preserves line info while `-fsanitize=address,undefined` instruments memory and UB checks.
2. What does Valgrind's `definitely lost: 40 bytes in 1 blocks` mean? — (A) Stack overflow | (B) A 40-byte heap allocation was never freed and no pointer to it remains | (C) Normal exit | (D) Syntax error\
   *Answer:* **B** — 'Definitely lost' indicates a confirmed memory leak.

**Graduated Coding Practice:**

* **\[Easy\] Audit & Fix 1-Byte String Overflow:** Read a word `s` (up to 30 chars), allocate exact `strlen(s) + 1` bytes on the heap, copy `s`, print it, and `free` it with zero ASan errors. *(Input: One word. Output: Same word. Constraints: 1 <= len <= 30.)*
  * Sample 1: Input `sanitizer` -> Output `sanitizer`
  * Sample 2: Input `ok` -> Output `ok`
  * *Hints:* `size_t n = strlen(s) + 1; char *p = malloc(n); memcpy(p, s, n);`

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h> #include <string.h>

int main(void) { char s\[32\]; if (scanf("%30s", s) != 1) return 1; size_t n = strlen(s) + 1; char \*p = malloc(n); if (!p) return 1; memcpy(p, s, n); printf("%s\\n", p); free(p); return 0; }

````
- **[Medium] Leak-Free Array of Heap Strings:** Read `n` (`1..20`) words, duplicate each onto the heap in `char *words[20]`, print them in reverse order, and free every string cleanly. *(Input: `n`, then `n` words. Output: `n` words in reverse order, one per line. Constraints: 1 <= n <= 20.)*
- Sample 1: Input `3 / alpha beta gamma` -> Output `gamma / beta / alpha`
- Sample 2: Input `1 / solo` -> Output `solo`
- *Hints:* Loop `i = 0..n-1` freeing `words[i]` at the end.
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
  int n;
  char *words[20] = {NULL};
  if (scanf("%d", &n) != 1 || n < 1 || n > 20) return 1;
  char buf[64];
  for (int i = 0; i < n; i++) {
      if (scanf("%63s", buf) != 1) break;
      size_t len = strlen(buf) + 1;
      words[i] = malloc(len);
      if (!words[i]) break;
      memcpy(words[i], buf, len);
  }
  for (int i = n - 1; i >= 0; i--) if (words[i]) printf("%s\n", words[i]);
  for (int i = 0; i < n; i++) free(words[i]);
  return 0;
}
````

* **\[Hard\] Sanitizer-Clean Dynamic String Concatenator:** Read two words `a` and `b`, allocate exact `strlen(a) + strlen(b) + 2` bytes for `"a-b"`, format with `snprintf`, print, and `free`. *(Input: Two words `a b`. Output: `a-b` Constraints: Each word <= 50 chars.)*
  * Sample 1: Input `code viz` -> Output `code-viz`
  * Sample 2: Input `asan clean` -> Output `asan-clean`
  * *Hints:* `size_t sz = strlen(a) + strlen(b) + 2; char *out = malloc(sz);`

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h> #include <string.h>

int main(void) { char a\[51\], b\[51\]; if (scanf("%50s %50s", a, b) != 2) return 1; size_t sz = strlen(a) + strlen(b) + 2; char \*out = malloc(sz); if (!out) return 1; snprintf(out, sz, "%s-%s", a, b); printf("%s\\n", out); free(out); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the Valgrind-flagged leak in this 2D row-pointer teardown.
```c
int **rows = malloc(2 * sizeof *rows);
rows[0] = malloc(10); rows[1] = malloc(10);
free(rows); // Leaks rows[0] and rows[1]!
````

*Fix & Explanation:* Always free inner heap allocations BEFORE freeing the outer array of pointers.

### Section 7 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which allocation function zeroes every allocated byte automatically? — (A) `malloc` | (B) `calloc` | (C) `realloc` | (D) `free` *(Ans: **B** — `calloc(count, size)` initializes all allocated bytes to 0.)*
2. Why must `realloc` always be assigned to a temporary pointer first? — (A) `realloc` returns `int` | (B) If `realloc` fails (`NULL`), assigning directly to `p` loses the original pointer and leaks memory | (C) It runs twice as fast | (D) To avoid compiler warnings only *(Ans: **B** — Preserving `p` on `NULL` lets you clean up or recover without leaking the old block.)*
3. Which function is safe when source and destination memory ranges overlap? — (A) `memcpy` | (B) `memmove` | (C) `strcpy` | (D) `strcat` *(Ans: **B** — `memmove` is specifically designed for overlapping byte ranges.)*
4. What happens when you call `free(NULL);`? — (A) Segmentation fault | (B) Safe no-op | (C) Double-free error | (D) Memory leak *(Ans: **B** — Standard C guarantees `free(NULL)` safely does nothing.)*
5. Which compiler flag turns on AddressSanitizer and UndefinedBehaviorSanitizer? — (A) `-O2` | (B) `-fsanitize=address,undefined` | (C) `-Wall` | (D) `-lm` *(Ans: **B** — `-fsanitize=address,undefined` instruments memory and UB checks at runtime.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `calloc(n, sizeof *p)` -> Allocates zero-initialized heap memory; `void *tmp = realloc(p, sz)` -> Failure-atomic heap resize pattern; `memmove` -> Overlap-safe raw byte copy; `-fsanitize=address,undefined` -> Runtime trap for OOB, UAF, leaks, and UB
* *Lego Code-Block Puzzle:* Order the lines for a failure-atomic `realloc`: (Correct block order: `[1, 3, 0, 2]`)

**Mini-Project — Leak-Free Resizable Dynamic String Buffer (`DynStr`):** Implement a heap-backed growable string struct (`char *data; size_t len, cap;`) verified clean under AddressSanitizer.

* Implement `dynstr_init`, `dynstr_append(DynStr *ds, const char *text)`, and `dynstr_free(DynStr *ds)`.
* Use failure-atomic `realloc` with 2x growth and `memcpy` for appending.
* Verify zero leaks and zero OOB accesses under `-fsanitize=address,undefined`.

## Section 8: Bitwise Operations & File I/O Systems

*Advanced Certification Tier · Level 4 — Advanced · Hard · \~115 mins*

### C-8.1: Bitwise Operators (`&`, `|`, `^`, `~`, `<<`, `>>`)

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Manipulate individual bits of unsigned integers using C's 6 bitwise operators.

**Why It Matters:** Bitwise operators are a bank of 32 tiny light switches inside a single `uint32_t`: you can flip, check, or combine all 32 switches simultaneously in a single CPU clock cycle. *Real-world use:* Hardware registers, UNIX file permissions (`chmod 755`), compression codecs, and fast graphics color channels (RGBA).

**Core Concept:** Always perform bitwise operations on **unsigned** types (`unsigned int`, `uint32_t`) to avoid sign-extension and signed-shift UB. Operators: `&` (AND), `|` (OR), `^` (XOR: 1 if bits differ), `~` (NOT: flips all bits), `<<` (left shift, multiplies by $2^k$), `>>` (logical right shift on unsigned, divides by $2^k$).

**Visual Trace Spec (`bit-ops`):**

* Step 1 — **a = 0b1010 (10), b = 0b1100 (12)**: a & b = 0b1000 (8)
* Step 2 — **a | b**: 0b1110 (14)
* Step 3 — **a ^ b**: 0b0110 (6)

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
    uint32_t a = 10u, b = 12u;
    printf("AND=%u OR=%u XOR=%u SHL=%u SHR=%u\n",
           a & b, a | b, a ^ b, a << 1, a >> 1);
    return 0;
}
```

* Line 5: Uses fixed-width unsigned `uint32_t` from `<stdint.h>`.
* Line 7: Prints `AND=8 OR=14 XOR=6 SHL=20 SHR=5`.

**Common Mistake — Forgetting that `&` and `|` have LOWER precedence than `==`:** Because `==` binds tighter than `&`, omitting parentheses breaks almost every bit-check condition.

```c
// Avoid:
if (flags & MASK == 0) { /* Parses as flags & (MASK == 0)! */ }
// Use:
if ((flags & MASK) == 0) { /* Always parenthesize bitwise ops! */ }
```

**Quick Check (Active Recall):**

1. What is `10u ^ 10u`? — (A) 10 | (B) 20 | (C) 0 | (D) 1\
   *Answer:* **C** — Any value XORed with itself cancels every bit to `0`.
2. How does C parse `x & 1 == 0` without parentheses? — (A) `(x & 1) == 0` | (B) `x & (1 == 0)` (which is always `0`!) | (C) Compile error | (D) `(x == 0) & 1`\
   *Answer:* **B** — `==` has higher precedence than `&`, so always write `(x & 1) == 0`.

**Graduated Coding Practice:**

* **\[Easy\] Bitwise Even/Odd & Power-of-2:** Read `unsigned int n`. Print `EVEN` if `(n & 1u) == 0` else `ODD`, and `POW2` if `n > 0 && (n & (n - 1u)) == 0` else `NOT_POW2`. *(Input: Unsigned integer `n`. Output: `<EVEN|ODD> <POW2|NOT_POW2>` Constraints: 0 <= n <= 10^9.)*
  * Sample 1: Input `16` -> Output `EVEN POW2`
  * Sample 2: Input `0` -> Output `EVEN NOT_POW2`
  * *Hints:* `n & (n - 1u)` clears the lowest set bit.

  ```c
  
  ```

#include <stdio.h>

int main(void) { unsigned int n; if (scanf("%u", &n) != 1) return 1; int even = ((n & 1u) == 0); int pow2 = (n > 0u) && ((n & (n - 1u)) == 0u); printf("%s %s\\n", even ? "EVEN" : "ODD", pow2 ? "POW2" : "NOT_POW2"); return 0; }

````
- **[Medium] Single Unique Number via XOR:** Read `n` (`n` odd) integers where every element appears twice except one unique element. Find and print the unique element in $O(1)$ space using `^`. *(Input: `n`, then `n` integers. Output: The single unique integer. Constraints: 1 <= n <= 10000.)*
- Sample 1: Input `5 / 4 1 2 1 2` -> Output `4`
- Sample 2: Input `3 / 9 7 9` -> Output `7`
- *Hints:* XOR all `n` numbers into `ans`: duplicate pairs cancel out to 0.
```c
#include <stdio.h>

int main(void) {
  int n, x, ans = 0;
  if (scanf("%d", &n) != 1) return 1;
  for (int i = 0; i < n; i++) { if (scanf("%d", &x) == 1) ans ^= x; }
  printf("%d\n", ans);
  return 0;
}
````

* **\[Hard\] Count Set Bits (Brian Kernighan's Algorithm):** Read `unsigned int n` and count how many `1` bits are set using `n &= (n - 1u)`. *(Input: Unsigned integer `n`. Output: Popcount (number of 1-bits). Constraints: 0 <= n <= 4294967295.)*
  * Sample 1: Input `13` -> Output `3`
  * Sample 2: Input `0` -> Output `0`
  * *Hints:* `while (n) { n &= (n - 1u); count++; }`

  ```c
  
  ```

#include <stdio.h>

int main(void) { unsigned int n; if (scanf("%u", &n) != 1) return 1; int count = 0; while (n) { n &= (n - 1u); count++; } printf("%d\\n", count); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the operator precedence bug so odd numbers are detected properly.
```c
if (n & 1 == 1) printf("ODD\n");
````

*Fix & Explanation:* Parenthesize `(n & 1u)` so `&` executes before `==`.

### C-8.2: Bitmasks, Permission Flags & Bit Manipulation Tricks

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Set, clear, toggle, and test individual bit flags using standard bitmask idioms.

**Why It Matters:** A bitmask is a stencil laid over a row of switches: `|` turns chosen switches ON, `& ~mask` turns them OFF, `^` flips them, and `& mask` inspects whether they're lit. *Real-world use:* POSIX `open()` flags (`O_RDONLY | O_CREAT`), feature flags, and packed RGB/RGBA pixels.

**Core Concept:** Given bit position `k` (`0..31`) and `uint32_t mask = 1u << k;`:

* **Set bit `k`:** `flags |= mask;`
* **Clear bit `k`:** `flags &= ~mask;`
* **Toggle bit `k`:** `flags ^= mask;`
* **Test bit `k`:** `(flags & mask) != 0`

**Visual Trace Spec (`bit-ops`):**

* Step 1 — **flags = 0; flags |= (1u << 2);**: 0b0100 (EXEC set)
* Step 2 — **flags |= (1u << 0);**: 0b0101 (READ + EXEC)
* Step 3 — **flags &= \~(1u << 2);**: 0b0001 (EXEC cleared)

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdint.h>

#define PERM_READ  (1u << 0)
#define PERM_WRITE (1u << 1)
#define PERM_EXEC  (1u << 2)

int main(void) {
    uint32_t p = PERM_READ | PERM_WRITE;
    p ^= PERM_EXEC;       // toggle EXEC on
    p &= ~PERM_WRITE;     // clear WRITE
    printf("R=%d W=%d X=%d\n", (p & PERM_READ) != 0, (p & PERM_WRITE) != 0, (p & PERM_EXEC) != 0);
    return 0;
}
```

* Line 9: Combines READ and WRITE flags with `|`.
* Line 11: Clears WRITE using `& ~PERM_WRITE`.

**Common Mistake — Using logical `!` instead of bitwise `~` when clearing a bit:** `!` is boolean NOT (produces `0` or `1`); `~` is bitwise complement.

```c
// Avoid:
flags &= !PERM_WRITE; // !2 is 0 -> WIPES ALL FLAGS to 0!
// Use:
flags &= ~PERM_WRITE; // Flips only bit 1 to 0, preserving all other bits
```

**Quick Check (Active Recall):**

1. Which operation clears bit `k` of `uint32_t f` without affecting any other bits? — (A) `f |= (1u << k)` | (B) `f &= ~(1u << k)` | (C) `f &= !(1u << k)` | (D) `f ^= (1u << k)`\
   *Answer:* **B** — `~(1u << k)` has 0 at bit `k` and 1s everywhere else, so `&=` clears only bit `k`.
2. Which operation flips bit `k` (0->1 and 1->0)? — (A) `f |= (1u << k)` | (B) `f &= (1u << k)` | (C) `f ^= (1u << k)` | (D) `f >>= k`\
   *Answer:* **C** — XOR with `1` inverts that bit while XOR with `0` preserves all others.

**Graduated Coding Practice:**

* **\[Easy\] Set, Clear & Toggle Bit:** Read `unsigned int x` and bit index `k` (`0..30`). Print `<set> <clear> <toggle>`. *(Input: `x k`. Output: Three unsigned integers. Constraints: 0 <= k <= 30.)*
  * Sample 1: Input `5 1` -> Output `7 5 7`
  * Sample 2: Input `7 2` -> Output `7 3 3`
  * *Hints:* `unsigned int m = 1u << k;`

  ```c
  
  ```

#include <stdio.h>

int main(void) { unsigned int x; int k; if (scanf("%u %d", &x, &k) != 2 || k < 0 || k > 30) return 1; unsigned int m = 1u << k; printf("%u %u %u\\n", x | m, x & \~m, x ^ m); return 0; }

````
- **[Medium] RGB 24-Bit Color Packer:** Read three 8-bit channels `r g b` (`0..255`), pack them into one `uint32_t` as `(r << 16) | (g << 8) | b`, and print in uppercase hex `#%06X`. *(Input: Three integers `r g b`. Output: `#RRGGBB`. Constraints: 0 <= r, g, b <= 255.)*
- Sample 1: Input `37 99 235` -> Output `#2563EB`
- Sample 2: Input `0 255 16` -> Output `#00FF10`
- *Hints:* `uint32_t color = ((r & 0xFFu) << 16) | ((g & 0xFFu) << 8) | (b & 0xFFu);`
```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
  unsigned int r, g, b;
  if (scanf("%u %u %u", &r, &g, &b) != 3) return 1;
  uint32_t color = ((r & 0xFFu) << 16) | ((g & 0xFFu) << 8) | (b & 0xFFu);
  printf("#%06X\n", color);
  return 0;
}
````

* **\[Hard\] Unpack 24-Bit RGB Hex:** Read a 24-bit hex integer (e.g., `2563EB`) and unpack `R G B` using right shifts and `& 0xFFu`. *(Input: Hex integer. Output: `R=<r> G=<g> B=<b>` Constraints: 0 <= val <= 0xFFFFFF.)*
  * Sample 1: Input `2563EB` -> Output `R=37 G=99 B=235`
  * Sample 2: Input `00FF10` -> Output `R=0 G=255 B=16`
  * *Hints:* `r = (hex >> 16) & 0xFFu; g = (hex >> 8) & 0xFFu; b = hex & 0xFFu;`

  ```c
  
  ```

#include <stdio.h>

int main(void) { unsigned int hex; if (scanf("%x", &hex) != 1) return 1; printf("R=%u G=%u B=%u\\n", (hex >> 16) & 0xFFu, (hex >> 8) & 0xFFu, hex & 0xFFu); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the bug that wipes all permission flags instead of clearing only bit 1.
```c
unsigned int p = 7u;
p &= !(1u << 1);
````

*Fix & Explanation:* Use bitwise complement `~`, not logical NOT `!`.

### C-8.3: Text File Handling (`fopen`, `fclose`, Modes & Streams)

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Open, verify, read/write, and close text files cleanly using `FILE *` streams.

**Why It Matters:** A `FILE *` handle is a library checkout pass: you request access (`fopen`), verify the pass was approved (`!= NULL`), read or write pages, and return the pass (`fclose`) so changes flush safely to disk. *Real-world use:* Config files, CSV reports, persistent logs, and saving user state between runs.

**Core Concept:** `FILE *fp = fopen(path, mode);` returns a stream handle or `NULL` on failure. Common text modes: `"r"` (read existing), `"w"` (create/truncate write), `"a"` (append to end), `"r+"` (read/write existing). Always check `if (!fp)` and always call `fclose(fp)` to flush buffered output and release OS file descriptors.

**Visual Trace Spec (`io-stream`):**

* Step 1 — **FILE \*fp = fopen("log.txt", "w");**: OS opens descriptor; stdio allocates write buffer
* Step 2 — **fputs("Ready\\n", fp);**: Writes into memory buffer
* Step 3 — **fclose(fp);**: Flushes buffer to disk and releases descriptor

**Syntax & Code Example:**

```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("demo.txt", "w");
    if (!fp) { perror("fopen"); return 1; }
    fprintf(fp, "CodeViz Log Ready\n");
    fclose(fp);
    return 0;
}
```

* Line 5: Checks `fp == NULL` and prints OS error reason with `perror`.
* Line 7: Flushes and closes the file cleanly.

**Common Mistake — Writing `while (!feof(fp))` to loop over a file:** `feof(fp)` only becomes true AFTER a read attempt fails past EOF, so `while (!feof(fp))` runs one extra bogus iteration.

```c
// Avoid:
while (!feof(fp)) { fscanf(fp, "%d", &x); sum += x; } // Double-counts last item!
// Use:
while (fscanf(fp, "%d", &x) == 1) { sum += x; }
```

**Quick Check (Active Recall):**

1. Which `fopen` mode preserves existing file contents and writes new data at the end? — (A) `"w"` | (B) `"r"` | (C) `"a"` | (D) `"wb"`\
   *Answer:* **C** — `"a"` (append) keeps existing content and appends new writes to the end.
2. Why is `while (fgets(line, sizeof line, fp) != NULL)` preferred over `while (!feof(fp))`? — (A) `feof` doesn't exist in C11 | (B) Testing the read function directly stops cleanly on both EOF and read errors without an extra iteration | (C) It is shorter only | (D) `fgets` ignores EOF\
   *Answer:* **B** — `feof` only triggers *after* a failed read.

**Graduated Coding Practice:**

* **\[Easy\] Write & Read Back Text File:** Write `"Hello File\n"` to `out.txt`, close it, reopen in `"r"` mode, read the line with `fgets`, and print it to `stdout`. *(Input: No stdin. Output: `Hello File` Constraints: Always check `fopen` and call `fclose`.)*
  * Sample 1: Input `(none)` -> Output `Hello File`
  * Sample 2: Input `(none)` -> Output `Hello File`
  * *Hints:* Open `"w"`, `fputs`, `fclose`, then open `"r"`, `fgets`, `fclose`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { FILE \*fp = fopen("out.txt", "w"); if (!fp) return 1; fputs("Hello File\\n", fp); fclose(fp); fp = fopen("out.txt", "r"); if (!fp) return 1; char buf\[64\]; if (fgets(buf, sizeof buf, fp)) printf("%s", buf); fclose(fp); return 0; }

````
- **[Medium] Line Counter on `stdin` Stream:** Treat `stdin` as a `FILE *` stream: count total lines using `fgets` in a loop and print `Lines=<count>`. *(Input: Zero or more lines of text. Output: `Lines=<count>` Constraints: Lines <= 255 chars.)*
- Sample 1: Input `one / two / three / ` -> Output `Lines=3`
- Sample 2: Input `solo / ` -> Output `Lines=1`
- *Hints:* `while (fgets(buf, sizeof buf, stdin) != NULL) lines++;`
```c
#include <stdio.h>

int main(void) {
  char buf[256];
  int lines = 0;
  while (fgets(buf, sizeof buf, stdin) != NULL) lines++;
  printf("Lines=%d\n", lines);
  return 0;
}
````

* **\[Hard\] Append-Only Audit Log Simulator:** Read `n` log messages, append each to `audit.log` using `"a"` mode (creating fresh first with `"w"`), then read back and count total lines. *(Input: `n`, then `n` single-word messages. Output: `Logged=<n>` Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `2 / LOGIN LOGOUT` -> Output `Logged=2`
  * Sample 2: Input `1 / START` -> Output `Logged=1`
  * *Hints:* Truncate `audit.log` once, then append each word.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n; if (scanf("%d", &n) != 1 || n < 1) return 1; FILE \*fp = fopen("audit.log", "w"); if (!fp) return 1; fclose(fp); char msg\[64\]; for (int i = 0; i < n; i++) { if (scanf("%63s", msg) != 1) break; fp = fopen("audit.log", "a"); if (!fp) return 1; fprintf(fp, "%s\\n", msg); fclose(fp); } fp = fopen("audit.log", "r"); if (!fp) return 1; int cnt = 0; while (fgets(msg, sizeof msg, fp)) cnt++; fclose(fp); printf("Logged=%d\\n", cnt); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `while (!feof(fp))` double-count bug.
```c
while (!feof(fp)) {
  fscanf(fp, "%d", &x);
  sum += x;
}
````

*Fix & Explanation:* Always test the return value of `fscanf` directly.

### C-8.4: Formatted & Line-Based File I/O (`fprintf`, `fscanf`, `fgets`)

**Difficulty:** Medium–Hard | **Duration:** 16 min | **Objective:** Parse structured text/CSV lines safely using `fgets` + `sscanf` instead of brittle raw `fscanf`.

**Why It Matters:** Raw `fscanf` is like reading a messy form blindfolded—one typo derails the rest of the file; `fgets` + `sscanf` reads one full line at a time so a bad row can be skipped cleanly. *Real-world use:* Parsing CSV datasets, configuration files (`key=value`), and server logs.

**Core Concept:** Combine `fgets(line, sizeof line, fp)` to read a complete line with `sscanf(line, "%d,%31[^,],%lf", &id, name, &score) == 3` to validate and parse fields. If a line is malformed, `sscanf` returns `< 3` and you safely skip to the next line without desynchronizing the file stream.

**Visual Trace Spec (`io-stream`):**

* Step 1 — **fgets reads "101,Asha,92.5\\n"**: Full line isolated in buffer
* Step 2 — **sscanf(line, "%d,%31\[^,\],%lf", ...)**: Returns 3 -> id=101, name="Asha", score=92.5

**Syntax & Code Example:**

```c
#include <stdio.h>

int main(void) {
    const char *row = "101,Asha,92.5";
    int id = 0; char name[32]; double score = 0.0;
    if (sscanf(row, "%d,%31[^,],%lf", &id, name, &score) == 3) {
        printf("ID=%d Name=%s Score=%.1f\n", id, name, score);
    }
    return 0;
}
```

* Line 6: `%31[^,]` safely reads up to 31 chars up to the comma.
* Line 6: Checks `== 3` to verify all three fields parsed.

**Common Mistake — Using `%s` for comma-separated CSV fields (`"%d,%s,%lf"`):** `%s` only stops at whitespace, NOT at commas.

```c
// Avoid:
sscanf("101,Asha,92.5", "%d,%s,%lf", &id, name, &score); // %s swallows "Asha,92.5"!
// Use:
sscanf("101,Asha,92.5", "%d,%31[^,],%lf", &id, name, &score);
```

**Quick Check (Active Recall):**

1. Why is `fgets` + `sscanf` safer than calling `fscanf` directly on a file? — (A) `fscanf` cannot read integers | (B) A malformed line fails `sscanf` cleanly without leaving junk in the file stream | (C) `sscanf` is always faster | (D) `fgets` parses floats automatically\
   *Answer:* **B** — Line-oriented reading isolates parsing errors to a single line.
2. What does `%15[^,]` match in `sscanf`? — (A) Up to 15 commas | (B) Up to 15 characters that are NOT commas | (C) Exactly 15 digits | (D) Whitespace only\
   *Answer:* **B** — `[^,]` is a negated scanset matching everything except `,`.

**Graduated Coding Practice:**

* **\[Easy\] CSV Record Parser:** Read one CSV line `id,name,score` from `stdin` via `fgets` + `sscanf` and print `<name>: <score:.1f>` (or `MALFORMED`). *(Input: One CSV line. Output: `<name>: <score:.1f>` or `MALFORMED`. Constraints: Name <= 30 chars.)*
  * Sample 1: Input `10,Ravi,88.5` -> Output `Ravi: 88.5`
  * Sample 2: Input `bad_line` -> Output `MALFORMED`
  * *Hints:* Check `sscanf(line, "%d,%31[^,],%lf", &id, name, &sc) == 3`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { char line\[128\], name\[32\]; int id = 0; double sc = 0.0; if (!fgets(line, sizeof line, stdin)) return 1; if (sscanf(line, "%d,%31\[^,\],%lf", &id, name, &sc) == 3) printf("%s: %.1f\\n", name, sc); else printf("MALFORMED\\n"); return 0; }

````
- **[Medium] Skip-Malformed CSV Sum:** Read CSV lines `item,price` until EOF, ignoring malformed lines, and print `Valid=<cnt> Total=<sum:.2f>`. *(Input: Multiple lines. Output: `Valid=<cnt> Total=<sum:.2f>` Constraints: Item <= 30 chars.)*
- Sample 1: Input `Pen,1.50 / #comment / Book,12.00 / ` -> Output `Valid=2 Total=13.50`
- Sample 2: Input `invalid / ` -> Output `Valid=0 Total=0.00`
- *Hints:* `while (fgets(line, sizeof line, stdin))` with `if (sscanf(...) == 2)`.
```c
#include <stdio.h>

int main(void) {
  char line[128], item[32]; double price = 0.0, total = 0.0; int cnt = 0;
  while (fgets(line, sizeof line, stdin)) {
      if (sscanf(line, "%31[^,],%lf", item, &price) == 2) { cnt++; total += price; }
  }
  printf("Valid=%d Total=%.2f\n", cnt, total);
  return 0;
}
````

* **\[Hard\] Key=Value Config Extractor:** Read `key=value` lines until EOF. Print the value for key `port`, or `DEFAULT=8080` if not present. *(Input: `key=value` lines. Output: Port value or `DEFAULT=8080`. Constraints: Keys/values <= 30 chars.)*
  * Sample 1: Input `host=localhost / port=9000 / ` -> Output `9000`
  * Sample 2: Input `host=localhost / ` -> Output `DEFAULT=8080`
  * *Hints:* `sscanf(line, "%31[^=]=%31[^\r\n]", k, v) == 2`.

  ```c
  
  ```

#include <stdio.h> #include <string.h>

int main(void) { char line\[128\], k\[32\], v\[32\], port\[32\] = ""; while (fgets(line, sizeof line, stdin)) { if (sscanf(line, "%31\[^=\]=%31\[^\\r\\n\]", k, v) == 2 && strcmp(k, "port") == 0) { snprintf(port, sizeof port, "%s", v); } } if (port\[0\] != '\\0') printf("%s\\n", port); else printf("DEFAULT=8080\\n"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the CSV `sscanf` format string so `name` stops at the comma.
```c
sscanf(line, "%d,%s,%d", &id, name, &age);
````

*Fix & Explanation:* `%s` consumes commas too; `%31[^,]` stops at the comma and bounds buffer length.

### C-8.5: Binary File I/O (`fread`, `fwrite`) & Struct Serialization

**Difficulty:** Hard | **Duration:** 18 min | **Objective:** Persist and reload fixed-size `struct` records directly to binary files using `fwrite` and `fread`.

**Why It Matters:** Text files translate every number into human-readable digits; binary files (`"wb"`/`"rb"`) photocopy raw struct bytes straight from RAM onto disk—fast, compact, and fixed-record-width. *Real-world use:* Flat-file databases, Bank/Employee Record Systems, game save files, and indexed binary logs.

**Core Concept:** Open binary streams with `"wb"`, `"rb"`, or `"r+b"` (critical on Windows to prevent `\n` -> `\r\n` corruption). `fwrite(ptr, sizeof *ptr, count, fp)` and `fread(ptr, sizeof *ptr, count, fp)` return the number of **items** written/read—always verify `== count`. Never serialize structs containing raw pointers (`char *name`); store fixed `char name[32]` arrays inside the struct instead.

**Visual Trace Spec (`binary-file`):**

* Step 1 — **fwrite(emps, sizeof(Emp), 2, fp);**: Disk: \[Emp0: 40B\]\[Emp1: 40B\] (total 80 bytes)
* Step 2 — **fread(&e, sizeof(Emp), 1, fp);**: Reads 40 bytes directly back into struct e

**Syntax & Code Example:**

```c
#include <stdio.h>

typedef struct { int id; double salary; } Emp;

int main(void) {
    Emp out[2] = {{1, 50000.0}, {2, 65000.0}};
    FILE *fp = fopen("emps.bin", "wb");
    if (!fp) return 1;
    fwrite(out, sizeof out[0], 2, fp);
    fclose(fp);

    Emp in[2] = {0};
    fp = fopen("emps.bin", "rb");
    if (!fp) return 1;
    size_t got = fread(in, sizeof in[0], 2, fp);
    fclose(fp);
    if (got == 2) printf("Reloaded: %d %.0f\n", in[1].id, in[1].salary);
    return 0;
}
```

* Line 7: Uses `"wb"` binary write mode.
* Line 15: Checks `fread` return value (`got == 2`) before trusting `in`.

**Common Mistake — Writing a `struct` containing a `char *` pointer with `fwrite`:** `fwrite` copies raw struct bytes; a pointer field only contains a temporary memory address that is invalid on the next program run.

```c
// Avoid:
typedef struct { int id; char *name; } BadEmp;
fwrite(&e, sizeof e, 1, fp); // Saves a meaningless RAM address, NOT the string!
// Use:
typedef struct { int id; char name[32]; } GoodEmp;
fwrite(&e, sizeof e, 1, fp); // Saves actual name characters!
```

**Quick Check (Active Recall):**

1. What does `fread(buf, sizeof(Emp), 3, fp)` return if all 3 records are read successfully? — (A) `3 * sizeof(Emp)` | (B) `3` (the item count) | (C) `1` | (D) `0`\
   *Answer:* **B** — `fread` and `fwrite` return the number of elements (not bytes) successfully transferred.
2. Why should you always pass `"rb"`/`"wb"` instead of `"r"`/`"w"` for binary structs? — (A) It compresses data | (B) It prevents OS newline translation (`\n` <-> `\r\n`) from corrupting binary bytes | (C) It is required for `fclose` | (D) It encrypts the file\
   *Answer:* **B** — On Windows, text mode translates byte `0x0A` to `0x0D 0x0A`, corrupting binary data.

**Graduated Coding Practice:**

* **\[Easy\] Binary Integer Array Round-Trip:** Read `n` (`1..20`) integers, write them to `nums.bin` with `fwrite`, read them back into a second array with `fread`, and print their sum. *(Input: `n`, then `n` integers. Output: Sum of reloaded integers. Constraints: 1 <= n <= 20.)*
  * Sample 1: Input `4 / 10 20 30 40` -> Output `100`
  * Sample 2: Input `2 / -5 15` -> Output `10`
  * *Hints:* `fwrite(a, sizeof a[0], (size_t)n, fp)` then `fread(b, sizeof b[0], (size_t)n, fp)`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n, a\[20\], b\[20\] = {0}; if (scanf("%d", &n) != 1 || n < 1 || n > 20) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); FILE \*fp = fopen("nums.bin", "wb"); if (!fp) return 1; fwrite(a, sizeof a\[0\], (size_t)n, fp); fclose(fp); fp = fopen("nums.bin", "rb"); if (!fp) return 1; size_t got = fread(b, sizeof b\[0\], (size_t)n, fp); fclose(fp); int sum = 0; for (size_t i = 0; i < got; i++) sum += b\[i\]; printf("%d\\n", sum); return 0; }

````
- **[Medium] Binary Struct Record Persistence:** Save `n` `Item { int id; char name[20]; double price; }` structs to `items.bin`, reload them, and print the most expensive item's `name`. *(Input: `n`, then `n` lines of `id name price`. Output: Most expensive item's name. Constraints: 1 <= n <= 20.)*
- Sample 1: Input `2 / 1 Pen 1.5 / 2 Bag 45.0` -> Output `Bag`
- Sample 2: Input `1 / 9 Mug 8.0` -> Output `Mug`
- *Hints:* Write `a`, read into `b`, scan `b` for highest `price`.
```c
#include <stdio.h>

typedef struct { int id; char name[20]; double price; } Item;

int main(void) {
  int n; Item a[20] = {0}, b[20] = {0};
  if (scanf("%d", &n) != 1 || n < 1 || n > 20) return 1;
  for (int i = 0; i < n; i++) scanf("%d %19s %lf", &a[i].id, a[i].name, &a[i].price);
  FILE *fp = fopen("items.bin", "wb"); if (!fp) return 1;
  fwrite(a, sizeof a[0], (size_t)n, fp); fclose(fp);
  fp = fopen("items.bin", "rb"); if (!fp) return 1;
  size_t got = fread(b, sizeof b[0], (size_t)n, fp); fclose(fp);
  size_t best = 0;
  for (size_t i = 1; i < got; i++) if (b[i].price > b[best].price) best = i;
  printf("%s\n", b[best].name);
  return 0;
}
````

* **\[Hard\] Binary Record Counter via `fread` Loop:** Write `n` `struct { int id; }` records to `ids.bin`, then reopen and count records using `while (fread(&r, sizeof r, 1, fp) == 1)` without knowing `n` ahead of time. *(Input: `n`, then `n` IDs. Output: `Records=<n> LastID=<last>` Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 10 20 30` -> Output `Records=3 LastID=30`
  * Sample 2: Input `1 / 99` -> Output `Records=1 LastID=99`
  * *Hints:* Loop `while (fread(&r, sizeof r, 1, fp) == 1)`.

  ```c
  
  ```

#include <stdio.h>

typedef struct { int id; } Rec;

int main(void) { int n; if (scanf("%d", &n) != 1 || n < 1) return 1; FILE \*fp = fopen("ids.bin", "wb"); if (!fp) return 1; for (int i = 0; i < n; i++) { Rec r = {0}; scanf("%d", &r.id); fwrite(&r, sizeof r, 1, fp); } fclose(fp); fp = fopen("ids.bin", "rb"); if (!fp) return 1; Rec r = {0}; int cnt = 0, last = 0; while (fread(&r, sizeof r, 1, fp) == 1) { cnt++; last = r.id; } fclose(fp); printf("Records=%d LastID=%d\\n", cnt, last); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the struct definition so it can be safely serialized with `fwrite`.
```c
typedef struct { int id; char *name; } Emp;
````

*Fix & Explanation:* Replace pointer `char *name` with fixed array `char name[32]` so actual characters (not a RAM address) are saved.

### C-8.6: Random File Access (`fseek`, `ftell`, `rewind`) & Error Handling (`errno`)

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Jump directly to the $k$-th fixed-width record in $O(1)$ using `fseek` and diagnose I/O errors with `errno`/`perror`.

**Why It Matters:** Sequential file reading is a cassette tape you have to fast-forward through; `fseek` is a vinyl record needle that drops directly onto Track 4 in one move. *Real-world use:* Updating a single customer balance inside a 1-million-record binary bank file in $O(1)$ time without rewriting the whole file.

**Core Concept:** `fseek(fp, offset, origin)` repositions the file cursor relative to `SEEK_SET` (start), `SEEK_CUR` (current), or `SEEK_END` (end). For record index `k`, jump to `(long)(k * sizeof(Record))` from `SEEK_SET`. `ftell(fp)` returns the current byte offset (at `SEEK_END`, it gives total file size). `rewind(fp)` resets to byte 0 and clears error flags. Use `perror("context")` or `strerror(errno)` to report OS failures.

**Visual Trace Spec (`binary-file`):**

* Step 1 — **fseek(fp, 2L \* sizeof(Rec), SEEK_SET);**: Cursor jumps directly to Record #2
* Step 2 — **fwrite(&updated, sizeof(Rec), 1, fp);**: Overwrites Record #2 in-place without touching #0 or #1

**Syntax & Code Example:**

```c
#include <stdio.h>

int main(void) {
    int vals[4] = {10, 20, 30, 40};
    FILE *fp = fopen("seek.bin", "w+b");
    if (!fp) { perror("fopen"); return 1; }
    fwrite(vals, sizeof vals[0], 4, fp);
    fseek(fp, 2L * (long)sizeof(int), SEEK_SET);
    int third = 0;
    if (fread(&third, sizeof third, 1, fp) == 1) printf("Index 2 = %d\n", third);
    fclose(fp);
    return 0;
}
```

* Line 5: `"w+b"` opens for binary read AND write.
* Line 8: Jumps directly to index 2 (`30`) without reading indices 0 and 1.

**Common Mistake — Switching between `fread` and `fwrite` on a `"r+b"` stream without an intervening `fseek`/`fflush`:** The C standard requires a file-positioning call (`fseek`/`rewind`) between reading and writing on update streams.

```c
// Avoid:
fread(&r, sizeof r, 1, fp);
fwrite(&r, sizeof r, 1, fp); // Undefined Behavior without fseek between read & write!
// Use:
fread(&r, sizeof r, 1, fp);
fseek(fp, -(long)sizeof r, SEEK_CUR); // Reposition back to record start
fwrite(&r, sizeof r, 1, fp);
```

**Quick Check (Active Recall):**

1. How do you jump directly to 0-based record `k` of `struct Emp` from the start of a binary file? — (A) `fseek(fp, k, SEEK_SET)` | (B) `fseek(fp, (long)k * (long)sizeof(Emp), SEEK_SET)` | (C) `rewind(fp)` | (D) `ftell(fp)`\
   *Answer:* **B** — `fseek` takes a byte offset, which is `k * sizeof(Emp)`.
2. What does `fseek(fp, 0, SEEK_END); long sz = ftell(fp);` compute? — (A) Number of lines | (B) Total file size in bytes | (C) Last integer value | (D) Error code\
   *Answer:* **B** — Seeking to `SEEK_END` puts the cursor at the end, so `ftell` returns the file's byte length.

**Graduated Coding Practice:**

* **\[Easy\] O(1) Binary Index Lookup:** Write `n` integers to `arr.bin`, read an index `k` (`0..n-1`), use `fseek` to jump directly to `k`, and print that integer. *(Input: `n`, `n` ints, then `k`. Output: Value at index `k`. Constraints: 1 <= n <= 50, 0 <= k < n.)*
  * Sample 1: Input `4 / 10 20 30 40 / 2` -> Output `30`
  * Sample 2: Input `3 / 7 8 9 / 0` -> Output `7`
  * *Hints:* `fseek(fp, (long)k * (long)sizeof(int), SEEK_SET);`

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n, a\[50\], k; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); if (scanf("%d", &k) != 1 || k < 0 || k >= n) return 1; FILE \*fp = fopen("arr.bin", "w+b"); if (!fp) return 1; fwrite(a, sizeof(int), (size_t)n, fp); fseek(fp, (long)k \* (long)sizeof(int), SEEK_SET); int v = 0; fread(&v, sizeof v, 1, fp); fclose(fp); printf("%d\\n", v); return 0; }

````
- **[Medium] In-Place Binary Record Update:** Write `n` integers to `upd.bin`. Read `k` and `new_val`, seek directly to index `k` and overwrite it in-place, then rewind and print all `n` integers. *(Input: `n`, `n` ints, then `k new_val`. Output: Updated `n` integers. Constraints: 1 <= n <= 50, 0 <= k < n.)*
- Sample 1: Input `4 / 1 2 3 4 / 1 99` -> Output `1 99 3 4`
- Sample 2: Input `2 / 5 6 / 0 10` -> Output `10 6`
- *Hints:* Use `"w+b"`, `fseek`, `fwrite(&nv, ...)`, `rewind(fp)`, `fread`.
```c
#include <stdio.h>

int main(void) {
  int n, a[50], k, nv;
  if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1;
  for (int i = 0; i < n; i++) scanf("%d", &a[i]);
  if (scanf("%d %d", &k, &nv) != 2 || k < 0 || k >= n) return 1;
  FILE *fp = fopen("upd.bin", "w+b"); if (!fp) return 1;
  fwrite(a, sizeof(int), (size_t)n, fp);
  fseek(fp, (long)k * (long)sizeof(int), SEEK_SET);
  fwrite(&nv, sizeof(int), 1, fp);
  rewind(fp);
  fread(a, sizeof(int), (size_t)n, fp); fclose(fp);
  for (int i = 0; i < n; i++) printf("%d%s", a[i], i == n - 1 ? "\n" : " ");
  return 0;
}
````

* **\[Hard\] File Size & Record Count via `ftell`:** Write `n` `double` values to `dbl.bin`, seek to `SEEK_END`, compute `bytes = ftell(fp)` and `count = bytes / sizeof(double)`, and print `Bytes=<bytes> Count=<count>`. *(Input: Integer `n` (`1..50`). Output: `Bytes=<8*n> Count=<n>` Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `5` -> Output `Bytes=40 Count=5`
  * Sample 2: Input `1` -> Output `Bytes=8 Count=1`
  * *Hints:* `fseek(fp, 0, SEEK_END); long bytes = ftell(fp);`

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; FILE \*fp = fopen("dbl.bin", "w+b"); if (!fp) return 1; for (int i = 0; i < n; i++) { double v = (double)i; fwrite(&v, sizeof v, 1, fp); } fseek(fp, 0, SEEK_END); long bytes = ftell(fp); fclose(fp); printf("Bytes=%ld Count=%ld\\n", bytes, bytes / (long)sizeof(double)); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the missing `fseek` between reading and writing on an update stream.
```c
fread(&rec, sizeof rec, 1, fp);
rec.balance += 100;
fwrite(&rec, sizeof rec, 1, fp); // Overwrites the NEXT record + UB!
````

*Fix & Explanation:* After `fread`, the cursor sits at the *next* record; seek backward by `-sizeof(rec)` before calling `fwrite`.

### Section 8 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which bitwise expression clears bit 3 of `unsigned int x`? — (A) `x |= (1u << 3)` | (B) `x &= ~(1u << 3)` | (C) `x ^= (1u << 3)` | (D) `x &= !(1u << 3)` *(Ans: **B** — `~(1u << 3)` masks bit 3 to 0 while keeping all other bits 1.)*
2. Why is `while (!feof(fp))` an anti-pattern in C file I/O? — (A) It skips the first line | (B) It runs one extra iteration after EOF is reached | (C) It fails to compile | (D) It only works on binary files *(Ans: **B** — `feof` only returns true after* a read has already failed.)
3. Why should you NOT `fwrite` a struct that holds a `char *name` pointer? — (A) `fwrite` only works on `int` | (B) It writes the pointer's RAM address rather than the string text | (C) Compile error | (D) It is too slow *(Ans: **B** — Raw memory addresses are meaningless across program runs.)*
4. What does `fseek(fp, 0, SEEK_END); ftell(fp);` return? — (A) 0 | (B) Total byte length of the file | (C) Line count | (D) First byte *(Ans: **B** — The end-of-file cursor offset equals the file size in bytes.)*
5. What does `n > 0 && (n & (n - 1u)) == 0` test? — (A) Whether `n` is odd | (B) Whether `n` is a power of 2 | (C) Whether `n` is prime | (D) Whether `n` is divisible by 4 *(Ans: **B** — Powers of 2 have exactly one `1`-bit, so `n & (n - 1)` clears it to 0.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `flags |= (1u << k)` -> Sets bit `k` to 1; `flags &= ~(1u << k)` -> Clears bit `k` to 0; `fgets` + `sscanf` -> Resilient line-by-line text/CSV parsing; `fseek(fp, k * sizeof(Rec), SEEK_SET)` -> $O(1)$ random access to binary record `k`
* *Lego Code-Block Puzzle:* Assemble a safe binary file write + read-back sequence: (Correct block order: `[1, 3, 0, 2]`)

**Mini-Project — Binary Log Inspector & Permission Bitmask Utility:** Combine bitmask permission flags with random-access binary file I/O.

* Define `typedef struct { int id; char user[20]; uint32_t perms; } UserEntry;`.
* Support saving entries to `users.bin`, jumping to record `k` via `fseek`, toggling READ/WRITE/EXEC bits, and writing back in-place.
* Display permissions in `rwx` format (e.g., `r-x`).

## Section 9: Implementing Core Data Structures in C

*Advanced Certification Tier · Level 5 — Mastery · Hard–Expert · \~120 mins*

### C-9.1: Singly Linked List in C: Node Allocation & Traversal \[NEW\]

**Difficulty:** Hard | **Duration:** 18 min | **Objective:** Define a self-referential `Node` struct on the heap, prepend nodes via `Node **head`, and traverse until `NULL`.

**Why It Matters:** A Linked List is a treasure hunt: each clue card (heap `Node`) holds a value AND the exact address (`next`) of the next clue, ending when a card says `NULL`. *Real-world use:* Dynamic lists with $O(1)$ front insertion, OS scheduler run-queues, and hash-table collision chains.

**Core Concept:** A self-referential struct `typedef struct Node { int data; struct Node *next; } Node;` links heap-allocated nodes together. Notice `struct Node *next;` uses the struct tag because the typedef alias `Node` is not complete yet inside the body. Prepending a node takes $O(1)$ time by updating `*head` via `Node **head`.

**Visual Trace Spec (`linked-list`):**

* Step 1 — **Node \*head = NULL;**: head -> NULL
* Step 2 — **push_front(&head, 10);**: head -> \[10 | NULL\]
* Step 3 — **push_front(&head, 20);**: head -> \[20 | \*\] -> \[10 | NULL\]

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int push_front(Node **head, int val) {
    Node *n = malloc(sizeof *n);
    if (!n) return 0;
    n->data = val;
    n->next = *head;
    *head = n;
    return 1;
}

int main(void) {
    Node *head = NULL;
    push_front(&head, 10);
    push_front(&head, 20);
    for (Node *cur = head; cur != NULL; cur = cur->next) printf("%d -> ", cur->data);
    printf("NULL\n");
    while (head) { Node *tmp = head->next; free(head); head = tmp; }
    return 0;
}
```

* Line 4: Uses `struct Node *next` inside the definition.
* Line 10: Links new node's `next` to old `*head`, then moves `*head = n`.
* Line 21: Saves `head->next` BEFORE calling `free(head)` to avoid Use-After-Free.

**Common Mistake — Freeing a linked list with `for (Node *p = head; p; p = p->next) free(p);`:** The `for` loop update `p = p->next` dereferences `p` immediately after `free(p)` destroyed it.

```c
// Avoid:
for (Node *p = head; p; p = p->next) free(p); // UAF: reads p->next AFTER freeing p!
// Use:
while (head) { Node *next = head->next; free(head); head = next; }
```

**Quick Check (Active Recall):**

1. Why must `push_front` take `Node **head` instead of `Node *head`? — (A) So it can update the caller's `head` pointer to the new first node | (B) Because `Node` is too large | (C) To avoid `malloc` | (D) It is optional\
   *Answer:* **A** — C passes `head` by value, so modifying the caller's `head` requires its address (`Node **`).
2. What is the time complexity of `push_front` on a singly linked list? — (A) $O(n)$ | (B) $O(\log n)$ | (C) $O(1)$ | (D) $O(n^2)$\
   *Answer:* **C** — Allocating one node and updating two pointers takes constant $O(1)$ time.

**Graduated Coding Practice:**

* **\[Easy\] Build & Traverse Front-Inserted List:** Read `n` (`1..50`) integers, prepend each with `push_front`, print the list space-separated, and free all nodes cleanly. *(Input: `n`, then `n` integers. Output: `n` integers in reverse input order. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 10 20 30` -> Output `30 20 10`
  * Sample 2: Input `1 / 7` -> Output `7`
  * *Hints:* Save `next = head->next` before `free(head)`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct Node { int data; struct Node \*next; } Node; int push_front(Node \*\*h, int v) { Node \*n = malloc(sizeof \*n); if (!n) return 0; n->data = v; n->next = \*h; \*h = n; return 1; }

int main(void) { int n, x; Node \*head = NULL; if (scanf("%d", &n) != 1) return 1; for (int i = 0; i < n; i++) { scanf("%d", &x); push_front(&head, x); } for (Node \*c = head; c; c = c->next) printf("%d%s", c->data, c->next ? " " : "\\n"); while (head) { Node \*nx = head->next; free(head); head = nx; } return 0; }

````
- **[Medium] Tail-Preserving Linked List Builder:** Maintain both `Node *head` and `Node *tail` to append `n` integers in $O(1)$ per item, preserving input order, then print and free all nodes. *(Input: `n`, then `n` integers. Output: `n` integers in original order. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `4 / 1 2 3 4` -> Output `1 2 3 4`
- Sample 2: Input `2 / 9 5` -> Output `9 5`
- *Hints:* If `!head`, `head = tail = node;`, else `tail->next = node; tail = node;`.
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
  int n, x; Node *head = NULL, *tail = NULL;
  if (scanf("%d", &n) != 1) return 1;
  for (int i = 0; i < n; i++) {
      scanf("%d", &x);
      Node *nd = malloc(sizeof *nd); if (!nd) break;
      nd->data = x; nd->next = NULL;
      if (!head) head = tail = nd; else { tail->next = nd; tail = nd; }
  }
  for (Node *c = head; c; c = c->next) printf("%d%s", c->data, c->next ? " " : "\n");
  while (head) { Node *nx = head->next; free(head); head = nx; }
  return 0;
}
````

* **\[Hard\] Linked List Search & Length:** Build a tail-appended list of `n` ints and read `target`. Print `Len=<n> Found=<0|1>` and free all nodes. *(Input: `n`, `n` ints, `target`. Output: `Len=<n> Found=<0|1>` Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `3 / 5 10 15 / 10` -> Output `Len=3 Found=1`
  * Sample 2: Input `2 / 1 2 / 9` -> Output `Len=2 Found=0`
  * *Hints:* Walk `cur` counting length and checking `cur->data == target`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct Node { int data; struct Node \*next; } Node;

int main(void) { int n, x, target; Node \*head = NULL, \*tail = NULL; if (scanf("%d", &n) != 1) return 1; for (int i = 0; i < n; i++) { scanf("%d", &x); Node \*nd = malloc(sizeof \*nd); if (!nd) break; nd->data = x; nd->next = NULL; if (!head) head = tail = nd; else { tail->next = nd; tail = nd; } } scanf("%d", &target); int len = 0, found = 0; for (Node \*c = head; c; c = c->next) { len++; if (c->data == target) found = 1; } printf("Len=%d Found=%d\\n", len, found); while (head) { Node \*nx = head->next; free(head); head = nx; } return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the Use-After-Free in this linked list destructor.
```c
void free_list(Node *h) {
  for (Node *p = h; p; p = p->next) free(p);
}
````

*Fix & Explanation:* Save `h->next` into a local pointer before calling `free(h)`.

### C-9.2: Linked List Insertion, Deletion & Leak-Free Teardown \[NEW\]

**Difficulty:** Hard | **Duration:** 18 min | **Objective:** Delete arbitrary nodes (including head) cleanly using the pointer-to-pointer (`Node **pp`) indirect-pointer idiom.

**Why It Matters:** Deleting a train car normally needs a special case if it's the front engine; Linus Torvalds's famous `Node **pp` trick treats the `head` pointer and every `node->next` pointer identically—zero special cases! *Real-world use:* Production kernel linked lists, cache eviction, and clean in-place list reversal.

**Core Concept:** Using `Node **pp = &head;`, `*pp` is the current node pointer. While `*pp != NULL`: if `(*pp)->data == target`, unlink via `Node *dead = *pp; *pp = dead->next; free(dead);`—which works identically whether `dead` is the head, middle, or tail node! To reverse a linked list in-place, track `prev = NULL, cur = head, next = NULL`.

**Visual Trace Spec (`linked-list`):**

* Step 1 — **List: 10 -> 20 -> 30, delete 20**: pp starts at &head (\*pp = 10)
* Step 2 — \**Advance pp = &(pp)->next*: \*pp = 20 (MATCH!)
* Step 3 — **dead = \*pp; \*pp = dead->next; free(dead);**: 10->next now points directly to 30; 20 freed!

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int delete_first(Node **head, int target) {
    Node **pp = head;
    while (*pp != NULL) {
        if ((*pp)->data == target) {
            Node *dead = *pp;
            *pp = dead->next;
            free(dead);
            return 1;
        }
        pp = &(*pp)->next;
    }
    return 0;
}

int main(void) {
    Node *h = NULL;
    for (int i = 3; i >= 1; i--) { Node *n = malloc(sizeof *n); n->data = i * 10; n->next = h; h = n; }
    delete_first(&h, 20);
    for (Node *c = h; c; c = c->next) printf("%d ", c->data);
    printf("\n");
    while (h) { Node *nx = h->next; free(h); h = nx; }
    return 0;
}
```

* Line 10: Saves the node to free in `dead`.
* Line 11: Rewires either `head` or `prev->next` through `*pp` in one line.

**Common Mistake — Unlinking a node (`prev->next = cur->next;`) without calling `free(cur)`:** Unlinking removes the pointer path to the node; without `free`, the heap block leaks.

```c
// Avoid:
prev->next = cur->next; // Unlinked, but cur is LEAKED forever!
// Use:
Node *dead = cur; prev->next = cur->next; free(dead);
```

**Quick Check (Active Recall):**

1. In `delete_first(&head, target)`, what happens if `target` is in the very first node (`head`)? — (A) Special `if` is required | (B) `*pp = dead->next;` updates `head` directly without a special case | (C) Crashes | (D) Leaks the second node\
   *Answer:* **B** — Initially `pp == &head`, so assigning `*pp = dead->next` updates `head` directly.
2. How many pointers are needed to reverse a singly linked list iteratively in $O(1)$ extra space? — (A) 1 | (B) 3 (`prev`, `cur`, `next`) | (C) N | (D) 5\
   *Answer:* **B** — `next` saves `cur->next` before `cur->next = prev` overwrites it.

**Graduated Coding Practice:**

* **\[Easy\] Delete First Matching Node:** Build a tail-appended list of `n` ints, delete the first occurrence of `target` using `delete_first(&head, target)`, print remaining items (or `EMPTY`), and free all nodes. *(Input: `n`, `n` ints, `target`. Output: Remaining list or `EMPTY`. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `4 / 10 20 30 40 / 10` -> Output `20 30 40`
  * Sample 2: Input `1 / 5 / 5` -> Output `EMPTY`
  * *Hints:* Use the `Node **pp` loop from the example.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct Node { int data; struct Node \*next; } Node; void delete_first(Node \*\*h, int t) { for (Node \*\*pp = h; \*pp; pp = &(\*pp)->next) { if ((\*pp)->data == t) { Node \*d = \*pp; \*pp = d->next; free(d); return; } } }

int main(void) { int n, x, t; Node \*h = NULL, \*tl = NULL; if (scanf("%d", &n) != 1) return 1; for (int i = 0; i < n; i++) { scanf("%d", &x); Node \*nd = malloc(sizeof \*nd); if (!nd) break; nd->data = x; nd->next = NULL; if (!h) h = tl = nd; else { tl->next = nd; tl = nd; } } scanf("%d", &t); delete_first(&h, t); if (!h) printf("EMPTY\\n"); else for (Node \*c = h; c; c = c->next) printf("%d%s", c->data, c->next ? " " : "\\n"); while (h) { Node \*nx = h->next; free(h); h = nx; } return 0; }

````
- **[Medium] Reverse Linked List In-Place:** Build a tail-appended list of `n` ints, reverse its `next` pointers in-place via `Node *reverse_list(Node *head)`, print, and free. *(Input: `n`, then `n` ints. Output: Reversed list. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `4 / 1 2 3 4` -> Output `4 3 2 1`
- Sample 2: Input `1 / 8` -> Output `8`
- *Hints:* `Node *prev = NULL, *cur = head; while (cur) { Node *nx = cur->next; cur->next = prev; prev = cur; cur = nx; } return prev;`
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;
Node *reverse_list(Node *head) {
  Node *prev = NULL, *cur = head;
  while (cur) { Node *nx = cur->next; cur->next = prev; prev = cur; cur = nx; }
  return prev;
}

int main(void) {
  int n, x; Node *h = NULL, *tl = NULL;
  if (scanf("%d", &n) != 1) return 1;
  for (int i = 0; i < n; i++) {
      scanf("%d", &x); Node *nd = malloc(sizeof *nd); if (!nd) break;
      nd->data = x; nd->next = NULL;
      if (!h) h = tl = nd; else { tl->next = nd; tl = nd; }
  }
  h = reverse_list(h);
  for (Node *c = h; c; c = c->next) printf("%d%s", c->data, c->next ? " " : "\n");
  while (h) { Node *nx = h->next; free(h); h = nx; }
  return 0;
}
````

* **\[Hard\] Sorted Insert into Linked List:** Read `n` unsorted ints and insert each into a sorted ascending linked list using `Node **pp`, then print and free. *(Input: `n`, then `n` ints. Output: Sorted ascending ints. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `5 / 40 10 30 20 50` -> Output `10 20 30 40 50`
  * Sample 2: Input `3 / 5 5 1` -> Output `1 5 5`
  * *Hints:* Advance `while (*pp && (*pp)->data < val) pp = &(*pp)->next;`, then splice `nd->next = *pp; *pp = nd;`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct Node { int data; struct Node \*next; } Node; void insert_sorted(Node \*\*h, int val) { Node \*\*pp = h; while (\*pp && (\*pp)->data < val) pp = &(\*pp)->next; Node \*nd = malloc(sizeof \*nd); if (!nd) return; nd->data = val; nd->next = \*pp; \*pp = nd; }

int main(void) { int n, x; Node \*h = NULL; if (scanf("%d", &n) != 1) return 1; for (int i = 0; i < n; i++) { scanf("%d", &x); insert_sorted(&h, x); } for (Node \*c = h; c; c = c->next) printf("%d%s", c->data, c->next ? " " : "\\n"); while (h) { Node \*nx = h->next; free(h); h = nx; } return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the memory leak when deleting all occurrences of `target`.
```c
while (*pp) {
  if ((*pp)->data == target) { *pp = (*pp)->next; }
  else pp = &(*pp)->next;
}
````

*Fix & Explanation:* Save `Node *dead = *pp` before rewiring `*pp`, then `free(dead)`.

### C-9.3: Implementing a Dynamic Stack in C (Array & Linked List) \[NEW\]

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Build a LIFO Stack in C with `stack_init`, `stack_push`, `stack_pop`, `stack_peek`, and `stack_free`.

**Why It Matters:** A Stack is a spring-loaded plate dispenser: you push plates onto the top and pop them from the top (LIFO—Last In, First Out) in $O(1)$ time. *Real-world use:* Undo/Redo history, balanced-bracket parsers, DFS traversal, and expression evaluators.

**Core Concept:** An array-backed dynamic stack (`typedef struct { int *data; size_t len, cap; } IntStack;`) gives $O(1)$ amortized `push` (using failure-atomic `realloc`), $O(1)$ `pop`, and top-tier CPU cache locality. Always check `s->len == 0` before popping to prevent underflow.

**Visual Trace Spec (`stack-ds`):**

* Step 1 — **push(10), push(20)**: data=\[10, 20\], len=2 (top=20)
* Step 2 — **pop(&out)**: out=20, len=1 (top=10)

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int *data; size_t len, cap; } IntStack;

int stack_push(IntStack *s, int v) {
    if (s->len == s->cap) {
        size_t nc = s->cap ? s->cap * 2 : 4;
        int *tmp = realloc(s->data, nc * sizeof *s->data);
        if (!tmp) return 0;
        s->data = tmp; s->cap = nc;
    }
    s->data[s->len++] = v;
    return 1;
}
int stack_pop(IntStack *s, int *out) {
    if (s->len == 0) return 0;
    *out = s->data[--s->len];
    return 1;
}

int main(void) {
    IntStack s = {NULL, 0, 0};
    stack_push(&s, 10); stack_push(&s, 20);
    int v = 0;
    while (stack_pop(&s, &v)) printf("%d ", v);
    printf("\n");
    free(s.data);
    return 0;
}
```

* Line 17: Guards `s->len == 0` so underflow returns `0` cleanly.
* Line 27: Frees `s.data` cleanly on exit.

**Common Mistake — Popping without checking `len == 0` (underflowing `size_t`):** Decrementing `size_t len == 0` wraps to `SIZE_MAX`, causing an immediate out-of-bounds crash.

```c
// Avoid:
int pop(IntStack *s) { return s->data[--s->len]; } // Underflows size_t -> crash!
// Use:
int stack_pop(IntStack *s, int *out) { if (s->len == 0) return 0; *out = s->data[--s->len]; return 1; }
```

**Quick Check (Active Recall):**

1. If you push `1`, `2`, `3` onto a stack and pop twice, which values come out in order? — (A) 1 then 2 | (B) 3 then 2 | (C) 2 then 3 | (D) 3 then 1\
   *Answer:* **B** — Stacks are Last-In, First-Out (LIFO).
2. Why does `stack_pop(IntStack *s, int *out)` return an `int` status flag instead of returning the popped value directly? — (A) To distinguish an empty-stack failure (`0`) from legitimately popping the value `0` or `-1` | (B) Because C cannot return `int` | (C) To save stack space | (D) No reason\
   *Answer:* **A** — Separating status code from out-parameter avoids sentinel-value collisions.

**Graduated Coding Practice:**

* **\[Easy\] Stack Push/Pop Command Runner:** Process `q` commands: `1 x` (push `x`), `2` (pop and print value, or `EMPTY`). Free stack on exit. *(Input: `q`, then `q` commands. Output: Popped values or `EMPTY`. Constraints: 1 <= q <= 100.)*
  * Sample 1: Input `4 / 1 10 / 1 20 / 2 / 2` -> Output `20 / 10`
  * Sample 2: Input `2 / 2 / 1 5` -> Output `EMPTY`
  * *Hints:* Reuse `stack_push` and `stack_pop` from the example.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct { int \*data; size_t len, cap; } IntStack; int push(IntStack \*s, int v) { if (s->len == s->cap) { size_t nc = s->cap ? s->cap \* 2 : 4; int \*t = realloc(s->data, nc \* sizeof \*t); if (!t) return 0; s->data = t; s->cap = nc; } s->data\[s->len++\] = v; return 1; } int pop(IntStack \*s, int \*out) { if (!s->len) return 0; \*out = s->data\[--s->len\]; return 1; }

int main(void) { int q, cmd, x, out; IntStack s = {NULL, 0, 0}; if (scanf("%d", &q) != 1) return 1; for (int i = 0; i < q; i++) { scanf("%d", &cmd); if (cmd == 1) { scanf("%d", &x); push(&s, x); } else if (pop(&s, &out)) printf("%d\\n", out); else printf("EMPTY\\n"); } free(s.data); return 0; }

````
- **[Medium] Balanced Parentheses Checker:** Read a string of `()[]{}` (max 100 chars). Print `VALID` if properly balanced using a `char` stack, else `INVALID`. *(Input: Bracket string. Output: `VALID` or `INVALID`. Constraints: 1 <= len <= 100.)*
- Sample 1: Input `({[]})` -> Output `VALID`
- Sample 2: Input `([)]` -> Output `INVALID`
- *Hints:* Push openers; on closer, check `top > 0` and matching opener.
```c
#include <stdio.h>

int main(void) {
  char s[105], st[105]; int top = 0, ok = 1;
  if (scanf("%100s", s) != 1) return 1;
  for (int i = 0; s[i] && ok; i++) {
      char c = s[i];
      if (c == '(' || c == '[' || c == '{') st[top++] = c;
      else {
          if (top == 0) { ok = 0; break; }
          char o = st[--top];
          if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) ok = 0;
      }
  }
  printf("%s\n", (ok && top == 0) ? "VALID" : "INVALID");
  return 0;
}
````

* **\[Hard\] Postfix (RPN) Expression Evaluator:** Read `n` space-separated tokens (integers or `+ - *`) representing a valid Reverse Polish Notation expression, evaluate it with a stack, and print the integer result. *(Input: `n`, then `n` tokens. Output: Evaluated integer. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `5 / 3 4 + 2 *` -> Output `14`
  * Sample 2: Input `3 / 10 4 -` -> Output `6`
  * *Hints:* Check `tok[1] == '\0' && (tok[0]=='+' || tok[0]=='-' || tok[0]=='*')` so negative numbers like `-5` are parsed as numbers!

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

int main(void) { int n; long st\[64\]; int top = 0; char tok\[32\]; if (scanf("%d", &n) != 1) return 1; for (int i = 0; i < n; i++) { scanf("%31s", tok); if (tok\[1\] == '\\0' && (tok\[0\] == '+' || tok\[0\] == '-' || tok\[0\] == '\*')) { long b = st\[--top\], a = st\[--top\]; st\[top++\] = (tok\[0\] == '+') ? (a + b) : (tok\[0\] == '-' ? (a - b) : (a \* b)); } else st\[top++\] = strtol(tok, NULL, 10); } printf("%ld\\n", st\[0\]); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the operand order bug in RPN subtraction.
```c
int a = pop(&s), b = pop(&s);
push(&s, a - b); // Wrong order: a was pushed AFTER b!
````

*Fix & Explanation:* In `10 4 -`, `4` is on top of the stack (popped first as `b`), and `10` is popped second as `a`.

### C-9.4: Implementing a Circular Queue in C \[NEW\]

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Implement an $O(1)$ FIFO Circular Queue (Ring Buffer) using modulo wrap-around arithmetic.

**Why It Matters:** A circular queue is a sushi conveyor belt with a fixed number of plates: as items leave the `head`, new items wrap around `% cap` to fill the freed slots—zero shifting! *Real-world use:* Audio/video streaming buffers, keyboard/UART hardware ring buffers, and BFS graph queues.

**Core Concept:** Store `int *buf; size_t head, count, cap;`. Enqueue writes at `(head + count) % cap` and increments `count`. Dequeue reads `buf[head]`, advances `head = (head + 1) % cap`, and decrements `count`. Tracking `count` explicitly eliminates all empty-vs-full ambiguity!

**Visual Trace Spec (`ring-buffer`):**

* Step 1 — **cap=3: enqueue(10), enqueue(20), enqueue(30)**: \[10, 20, 30\], head=0, count=3 (FULL)
* Step 2 — **dequeue() -> 10**: \[\_, 20, 30\], head=1, count=2
* Step 3 — **enqueue(40)**: tail=(1+2)%3=0 -> \[40, 20, 30\], head=1, count=3

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int *buf; size_t head, count, cap; } RingQ;

int q_enqueue(RingQ *q, int v) {
    if (q->count == q->cap) return 0;
    q->buf[(q->head + q->count) % q->cap] = v;
    q->count++;
    return 1;
}
int q_dequeue(RingQ *q, int *out) {
    if (q->count == 0) return 0;
    *out = q->buf[q->head];
    q->head = (q->head + 1) % q->cap;
    q->count--;
    return 1;
}

int main(void) {
    RingQ q = {malloc(3 * sizeof(int)), 0, 0, 3};
    if (!q.buf) return 1;
    q_enqueue(&q, 10); q_enqueue(&q, 20);
    int v = 0;
    while (q_dequeue(&q, &v)) printf("%d ", v);
    printf("\n");
    free(q.buf);
    return 0;
}
```

* Line 8: `(q->head + q->count) % q->cap` computes the exact wrap-around tail index.
* Line 15: Advances `head` circularly in $O(1)$.

**Common Mistake — Forgetting `% q->cap` when advancing `head` or `tail`:** Without modulo wrap-around, the queue breaks as soon as `cap` dequeues occur.

```c
// Avoid:
q->head++; // Walks straight off the end of buf!
// Use:
q->head = (q->head + 1) % q->cap;
```

**Quick Check (Active Recall):**

1. Why is tracking `count` alongside `head` cleaner than tracking only `head` and `tail`? — (A) Saves 8 bytes | (B) Eliminates the ambiguity where `head == tail` could mean either empty OR full | (C) Makes `malloc` faster | (D) Allows negative indices\
   *Answer:* **B** — `count == 0` unambiguously means empty and `count == cap` unambiguously means full.
2. If `cap == 4`, `head == 3`, and `count == 2`, at which index does the next `enqueue` write? — (A) 5 | (B) 1 | (C) 0 | (D) 3\
   *Answer:* **B** — `(3 + 2) % 4 = 5 % 4 = 1`.

**Graduated Coding Practice:**

* **\[Easy\] Circular Queue Command Simulator:** Create a `RingQ` of capacity `cap` (`1..20`). Process `q` ops: `1 x` (enqueue, print `FULL` if full), `2` (dequeue and print value, or `EMPTY`). *(Input: `cap q`, then `q` operations. Output: Outputs from failed enqueues and dequeues. Constraints: 1 <= cap <= 20, 1 <= q <= 100.)*
  * Sample 1: Input `2 5 / 1 10 / 1 20 / 1 30 / 2 / 2` -> Output `FULL / 10 / 20`
  * Sample 2: Input `2 2 / 2 / 1 5` -> Output `EMPTY`
  * *Hints:* Use `q_enqueue` and `q_dequeue` from the example.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct { int \*buf; size_t head, count, cap; } RingQ; int enq(RingQ \*q, int v) { if (q->count == q->cap) return 0; q->buf\[(q->head + q->count) % q->cap\] = v; q->count++; return 1; } int deq(RingQ \*q, int \*o) { if (!q->count) return 0; \*o = q->buf\[q->head\]; q->head = (q->head + 1) % q->cap; q->count--; return 1; }

int main(void) { size_t cap; int nq, cmd, x, out; if (scanf("%zu %d", &cap, &nq) != 2 || cap == 0) return 1; RingQ rq = {malloc(cap \* sizeof(int)), 0, 0, cap}; if (!rq.buf) return 1; for (int i = 0; i < nq; i++) { scanf("%d", &cmd); if (cmd == 1) { scanf("%d", &x); if (!enq(&rq, x)) printf("FULL\\n"); } else if (deq(&rq, &out)) printf("%d\\n", out); else printf("EMPTY\\n"); } free(rq.buf); return 0; }

````
- **[Medium] Rolling Last-K Buffer (Overwrite Oldest):** Maintain a ring buffer of capacity `k` (`1..20`). Read `n` integers; if full, dequeue the oldest before enqueuing the newest. Print the final `<= k` items in FIFO order. *(Input: `k n`, then `n` integers. Output: Last `min(n, k)` integers in arrival order. Constraints: 1 <= k <= 20, 1 <= n <= 100.)*
- Sample 1: Input `3 5 / 1 2 3 4 5` -> Output `3 4 5`
- Sample 2: Input `4 2 / 7 8` -> Output `7 8`
- *Hints:* If `count == k`, drop oldest with `deq` before `enq`.
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
  size_t k; int n, x;
  if (scanf("%zu %d", &k, &n) != 2 || k == 0) return 1;
  int *buf = malloc(k * sizeof *buf); if (!buf) return 1;
  size_t head = 0, count = 0;
  for (int i = 0; i < n; i++) {
      scanf("%d", &x);
      if (count == k) { head = (head + 1) % k; count--; }
      buf[(head + count) % k] = x; count++;
  }
  for (size_t i = 0; i < count; i++) printf("%d%s", buf[(head + i) % k], i == count - 1 ? "\n" : " ");
  free(buf);
  return 0;
}
````

* **\[Hard\] Round-Robin Task Scheduler Simulation:** Read `n` (`1..10`) tasks with remaining work units and quantum `q`. Enqueue indices `0..n-1`; each turn dequeue a task, subtract `q`, and re-enqueue if `> 0`. Print completion order of 1-based task IDs. *(Input: `n q`, then `n` work units. Output: 1-based task IDs in completion order. Constraints: 1 <= n <= 10, 1 <= q <= 100.)*
  * Sample 1: Input `3 2 / 3 1 4` -> Output `2 1 3`
  * Sample 2: Input `2 5 / 4 3` -> Output `1 2`
  * *Hints:* Queue stores task indices `0..n-1` in a circular buffer of size `n`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n, q, work\[10\], qb\[16\]; if (scanf("%d %d", &n, &q) != 2 || n < 1 || n > 10) return 1; int head = 0, cnt = 0, done = 0; for (int i = 0; i < n; i++) { scanf("%d", &work\[i\]); qb\[cnt++\] = i; } while (cnt > 0) { int id = qb\[head\]; head = (head + 1) % n; cnt--; work\[id\] -= q; if (work\[id\] <= 0) { printf("%d%s", id + 1, ++done == n ? "\\n" : " "); } else { qb\[(head + cnt) % n\] = id; cnt++; } } return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the missing modulo wrap-around in `q_dequeue`.
```c
*out = q->buf[q->head++];
q->count--;
````

*Fix & Explanation:* Wrap `head` modulo `q->cap` so it loops back to index 0.

### C-9.5: Generic Containers with `void *` & Function Callbacks \[NEW\]

**Difficulty:** Hard–Expert | **Duration:** 18 min | **Objective:** Write type-agnostic C functions using `void *`, `size_t elem_size`, and `memcpy`—just like C's standard `qsort` and `bsearch`.

**Why It Matters:** A shipping container doesn't care whether it holds books or laptops—it just knows the box size in bytes (`elem_size`) and uses a byte crane (`memcpy`) to move them. *Real-world use:* Building one reusable `Vec`, `List`, or `swap_generic` library that works for `int`, `double`, and `struct Employee` without copy-pasting.

**Core Concept:** `void *` can hold the address of ANY data type, but you cannot dereference `void *` or do standard pointer arithmetic directly on `void *`. Instead, cast to `unsigned char *` (1-byte step) and compute element `i` as `(unsigned char *)base + i * elem_size`, moving values with `memcpy`.

**Visual Trace Spec (`generic-bytes`):**

* Step 1 — \**void base, size_t elem_size = 8*: Cast to unsigned char \*bytes = base
* Step 2 — **Locate element i=2**: bytes + 2 \* 8 = byte offset 16

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <string.h>

void swap_any(void *a, void *b, size_t size) {
    unsigned char tmp[64];
    if (size > sizeof tmp) return;
    memcpy(tmp, a, size);
    memcpy(a, b, size);
    memcpy(b, tmp, size);
}

int main(void) {
    double x = 1.5, y = 9.25;
    swap_any(&x, &y, sizeof x);
    printf("%.2f %.2f\n", x, y);
    return 0;
}
```

* Line 4: Accepts pointers to any type plus `sizeof` in bytes.
* Line 7: Uses `memcpy` to swap raw bytes cleanly.

**Common Mistake — Doing pointer arithmetic directly on `void *` (`base + i * size`) in strict ISO C11:** `void` has no size in ISO C, so cast to `unsigned char *` before adding byte offsets.

```c
// Avoid:
void *elem = base + i * elem_size; // Non-standard GCC extension, fails -Wpedantic!
// Use:
void *elem = (unsigned char *)base + i * elem_size; // 100% ISO C11 portable
```

**Quick Check (Active Recall):**

1. Why must you cast `void *base` to `unsigned char *` before adding `i * elem_size`? — (A) `unsigned char` is guaranteed to be 1 byte, making byte-offset arithmetic ISO C11 portable | (B) To convert text to uppercase | (C) `void *` cannot be passed to functions | (D) It makes `memcpy` unnecessary\
   *Answer:* **A** — ISO C forbids pointer arithmetic on `void *`; `unsigned char *` steps by 1 byte.
2. How does a generic C function know how many bytes to copy for each element? — (A) It inspects the type at runtime | (B) The caller passes `size_t elem_size` (e.g., `sizeof(Employee)`) | (C) It assumes 4 bytes | (D) It scans for `'\0'`\
   *Answer:* **B** — C erases type info behind `void *`, so `elem_size` must be passed explicitly.

**Graduated Coding Practice:**

* **\[Easy\] Generic Linear Search (`find_any`):** Write `int find_any(const void *base, size_t n, size_t esz, const void *key, int (*eq)(const void *, const void *))` returning the first matching index or `-1`. Test it on `n` integers. *(Input: `n`, `n` ints, `key`. Output: Index or `-1`. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `4 / 10 20 30 40 / 30` -> Output `2`
  * Sample 2: Input `3 / 1 2 3 / 9` -> Output `-1`
  * *Hints:* `const unsigned char *p = base; if (eq(p + i * esz, key)) return (int)i;`

  ```c
  
  ```

#include <stdio.h> #include <stddef.h>

int int_eq(const void \*a, const void \*b) { return \*(const int \*)a == \*(const int \*)b; } int find_any(const void \*base, size_t n, size_t esz, const void \*key, int (\*eq)(const void \*, const void \*)) { const unsigned char \*p = base; for (size_t i = 0; i < n; i++) if (eq(p + i \* esz, key)) return (int)i; return -1; }

int main(void) { int n, a\[50\], k; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); scanf("%d", &k); printf("%d\\n", find_any(a, (size_t)n, sizeof a\[0\], &k, int_eq)); return 0; }

````
- **[Medium] Generic Array Reverse (`reverse_any`):** Write `void reverse_any(void *base, size_t n, size_t esz)` and use it to reverse an array of `n` `double`s. *(Input: `n`, then `n` doubles. Output: Reversed doubles to 1 decimal place. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `3 / 1.5 2.5 3.5` -> Output `3.5 2.5 1.5`
- Sample 2: Input `1 / 9.0` -> Output `9.0`
- *Hints:* Swap `p + l * esz` and `p + r * esz` using `malloc(esz)` + `memcpy`, then `free(tmp)`.
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void reverse_any(void *base, size_t n, size_t esz) {
  unsigned char *p = base, *tmp = malloc(esz);
  if (!tmp) return;
  for (size_t l = 0, r = n ? n - 1 : 0; l < r; l++, r--) {
      memcpy(tmp, p + l * esz, esz);
      memcpy(p + l * esz, p + r * esz, esz);
      memcpy(p + r * esz, tmp, esz);
  }
  free(tmp);
}

int main(void) {
  int n; double a[50]; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1;
  for (int i = 0; i < n; i++) scanf("%lf", &a[i]);
  reverse_any(a, (size_t)n, sizeof a[0]);
  for (int i = 0; i < n; i++) printf("%.1f%s", a[i], i == n - 1 ? "\n" : " ");
  return 0;
}
````

* **\[Hard\] Generic `for_each` Callback:** Write `void for_each(void *base, size_t n, size_t esz, void (*fn)(void *))` and pass a callback that triples each `int` in an array. *(Input: `n`, then `n` ints. Output: Tripled ints. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 2 4 6` -> Output `6 12 18`
  * Sample 2: Input `2 / -1 5` -> Output `-3 15`
  * *Hints:* Call `fn((unsigned char *)base + i * esz);`.

  ```c
  
  ```

#include <stdio.h> #include <stddef.h>

void triple_int(void \*elem) { \*(int \*)elem \*= 3; } void for_each(void \*base, size_t n, size_t esz, void (\*fn)(void \*)) { unsigned char \*p = base; for (size_t i = 0; i < n; i++) fn(p + i \* esz); }

int main(void) { int n, a\[50\]; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); for_each(a, (size_t)n, sizeof a\[0\], triple_int); for (int i = 0; i < n; i++) printf("%d%s", a\[i\], i == n - 1 ? "\\n" : " "); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the non-portable `void *` dereference.
```c
void print_int(const void *p) { printf("%d\n", *p); }
````

*Fix & Explanation:* Cast `const void *` to `const int *` before dereferencing.

### C-9.6: Packaging a Reusable C Data Structures Library (`.h` / `.c`) \[NEW\]

**Difficulty:** Expert | **Duration:** 16 min | **Objective:** Design opaque-pointer C library APIs (`typedef struct Stack Stack;`) that hide implementation details cleanly.

**Why It Matters:** An opaque pointer (`FILE *` in `<stdio.h>`) is a sealed smartphone: callers use the official buttons (`fopen`, `fread`, `fclose`) without ever prying open the case to touch internal fields. *Real-world use:* SQLite (`sqlite3 *`), OpenSSL (`SSL *`), and `<stdio.h>` (`FILE *`) all use opaque pointers for rock-solid encapsulation in C.

**Core Concept:** Put `typedef struct IntStack IntStack;` (forward declaration only!) and `create`/`push`/`pop`/`destroy` prototypes in `intstack.h`. Put the actual `struct IntStack { ... };` definition inside `intstack.c`. Callers cannot accidentally corrupt `s->len` or `s->cap`, and you can swap the internal array for a linked list without breaking callers!

**Visual Trace Spec (`pipeline-flow`):**

* Step 1 — **intstack.h (Public API)**: typedef struct IntStack IntStack; + create/push/pop/destroy
* Step 2 — **intstack.c (Private Impl)**: Defines struct IntStack fields + static helpers

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

// Public header contract:
typedef struct Counter Counter;
Counter *counter_create(void);
int counter_inc(Counter *c);
void counter_destroy(Counter **c);

// Private implementation:
struct Counter { int value; };
Counter *counter_create(void) { return calloc(1, sizeof(Counter)); }
int counter_inc(Counter *c) { return c ? ++c->value : 0; }
void counter_destroy(Counter **c) { if (c && *c) { free(*c); *c = NULL; } }

int main(void) {
    Counter *c = counter_create();
    printf("%d %d\n", counter_inc(c), counter_inc(c));
    counter_destroy(&c);
    return 0;
}
```

* Line 5: Forward-declares `Counter` without exposing `value`.
* Line 14: `counter_destroy(&c)` frees and nulls the handle cleanly.

**Common Mistake — Trying to allocate an opaque struct on the stack (`Counter c;`) in a caller file:** Because the caller cannot see `sizeof(Counter)`, opaque types are always created and destroyed via heap handle functions.

```c
// Avoid:
Counter c; // Compile error: incomplete type in caller!
// Use:
Counter *c = counter_create();
/* ... */
counter_destroy(&c);
```

**Quick Check (Active Recall):**

1. What is the main advantage of an opaque pointer API (`typedef struct List List;`) in C? — (A) Eliminates `malloc` | (B) Enforces encapsulation so callers cannot corrupt internal fields or depend on internal layout | (C) Allows stack allocation | (D) Removes need for headers\
   *Answer:* **B** — Hiding struct fields inside the `.c` file gives true encapsulation and binary compatibility.
2. Which standard C library type is the most famous opaque pointer? — (A) `int` | (B) `FILE *` | (C) `size_t` | (D) `char *`\
   *Answer:* **B** — Callers pass `FILE *` to `<stdio.h>` functions without ever touching its internal fields.

**Graduated Coding Practice:**

* **\[Easy\] Opaque Accumulator Handle:** Implement opaque `Acc` with `acc_new`, `acc_add(Acc *a, int v)`, `acc_get(const Acc *a)`, and `acc_free(Acc **a)`. Read `n` ints, add all, print total, and free. *(Input: `n`, then `n` ints. Output: Total sum. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 5 10 15` -> Output `30`
  * Sample 2: Input `1 / -4` -> Output `-4`
  * *Hints:* Define `struct Acc { long long total; };` below the prototypes.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef struct Acc Acc; Acc \*acc_new(void); void acc_add(Acc \*a, int v); long long acc_get(const Acc \*a); void acc_free(Acc \*\*a); struct Acc { long long total; }; Acc \*acc_new(void) { return calloc(1, sizeof(Acc)); } void acc_add(Acc \*a, int v) { if (a) a->total += v; } long long acc_get(const Acc \*a) { return a ? a->total : 0; } void acc_free(Acc \*\*a) { if (a && \*a) { free(\*a); \*a = NULL; } }

int main(void) { int n, x; if (scanf("%d", &n) != 1) return 1; Acc \*a = acc_new(); if (!a) return 1; for (int i = 0; i < n; i++) { scanf("%d", &x); acc_add(a, x); } printf("%lld\\n", acc_get(a)); acc_free(&a); return 0; }

````
- **[Medium] Namespaced Library Prefix Convention:** Implement `cv_stack_create`, `cv_stack_push`, `cv_stack_size`, and `cv_stack_destroy` (using `cv_` prefix to prevent symbol collisions). Push `n` items and print `Size=<n>`. *(Input: Integer `n` (`0..50`). Output: `Size=<n>` Constraints: 0 <= n <= 50.)*
- Sample 1: Input `5` -> Output `Size=5`
- Sample 2: Input `0` -> Output `Size=0`
- *Hints:* Store `int *data; size_t len, cap;` inside `struct CvStack`.
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct CvStack CvStack;
struct CvStack { int *data; size_t len, cap; };
CvStack *cv_stack_create(void) { return calloc(1, sizeof(CvStack)); }
int cv_stack_push(CvStack *s, int v) {
  if (!s) return 0;
  if (s->len == s->cap) { size_t nc = s->cap ? s->cap * 2 : 4; int *t = realloc(s->data, nc * sizeof *t); if (!t) return 0; s->data = t; s->cap = nc; }
  s->data[s->len++] = v; return 1;
}
size_t cv_stack_size(const CvStack *s) { return s ? s->len : 0; }
void cv_stack_destroy(CvStack **s) { if (s && *s) { free((*s)->data); free(*s); *s = NULL; } }

int main(void) {
  int n; if (scanf("%d", &n) != 1) return 1;
  CvStack *s = cv_stack_create();
  for (int i = 0; i < n; i++) cv_stack_push(s, i);
  printf("Size=%zu\n", cv_stack_size(s));
  cv_stack_destroy(&s);
  return 0;
}
````

* **\[Hard\] Error-Code Enum Library Return Contract:** Define `typedef enum { CV_OK = 0, CV_ERR_NULL, CV_ERR_EMPTY } CvStatus;`. Return `CV_ERR_EMPTY` when popping an empty stack, `CV_OK` on success. Print status code for a pop on empty then pop after pushing `42`. *(Input: No input. Output: `EmptyStatus=2 PopVal=42 OkStatus=0` Constraints: Zero leaks.)*
  * Sample 1: Input `(none)` -> Output `EmptyStatus=2 PopVal=42 OkStatus=0`
  * Sample 2: Input `(none)` -> Output `EmptyStatus=2 PopVal=42 OkStatus=0`
  * *Hints:* Return `CV_ERR_NULL` if `!s || !out`, `CV_ERR_EMPTY` if `!s->len`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h>

typedef enum { CV_OK = 0, CV_ERR_NULL, CV_ERR_EMPTY } CvStatus; typedef struct { int data\[8\]; int len; } MiniSt; CvStatus cv_pop(MiniSt \*s, int \*out) { if (!s || !out) return CV_ERR_NULL; if (s->len == 0) return CV_ERR_EMPTY; \*out = s->data\[--s->len\]; return CV_OK; }

int main(void) { MiniSt s = {{0}, 0}; int v = 0; CvStatus s1 = cv_pop(&s, &v); s.data\[s.len++\] = 42; CvStatus s2 = cv_pop(&s, &v); printf("EmptyStatus=%d PopVal=%d OkStatus=%d\\n", s1, v, s2); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the memory leak in `cv_stack_destroy` (inner buffer leaked!).
```c
void cv_stack_destroy(CvStack *s) { free(s); }
````

*Fix & Explanation:* Always free owned inner heap buffers (`(*s)->data`) BEFORE freeing the struct itself (`*s`).

### Section 9 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why does `typedef struct Node { int data; struct Node *next; } Node;` write `struct Node *next;` instead of `Node *next;`? — (A) Style preference only | (B) The typedef alias `Node` is not yet in scope inside the struct body | (C) `Node *` is slower | (D) Pointers cannot use typedefs *(Ans: **B** — Inside the struct definition, only the struct tag `struct Node` is declared so far.)*
2. What bug occurs in `for (Node *p = head; p; p = p->next) free(p);`? — (A) Memory leak | (B) Use-After-Free (reading `p->next` after `free(p)`) | (C) Infinite loop | (D) Syntax error *(Ans: **B** — `p->next` accesses freed memory.)*
3. What is the time complexity of `enqueue` and `dequeue` in a Circular Queue? — (A) $O(n)$ | (B) $O(\log n)$ | (C) $O(1)$ | (D) $O(n^2)$ *(Ans: **C** — Modulo wrap-around avoids shifting elements, keeping both operations $O(1)$.)*
4. How do you compute the address of element `i` in a `void *base` array with element size `esz` in ISO C11? — (A) `base + i * esz` | (B) `(unsigned char *)base + i * esz` | (C) `&base[i]` | (D) `(int *)base + i` *(Ans: **B** — Casting to `unsigned char *` gives portable 1-byte pointer arithmetic.)*
5. In an opaque struct library (`CvStack *`), what must `destroy` free first? — (A) The outer `CvStack` struct first | (B) Owned inner heap buffers (`s->data`) first, then `s` itself | (C) Neither | (D) Only `s->len` *(Ans: **B** — Freeing `s` first makes reading `s->data` a Use-After-Free.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `Node **pp` deletion -> Deletes head or middle node with zero special cases; `(head + count) % cap` -> Circular queue wrap-around tail slot; `(unsigned char *)base + i * esz` -> ISO C11 generic element address; Opaque Pointer (`typedef struct S S;`) -> Hides internal struct fields inside `.c`
* *Lego Code-Block Puzzle:* Order the lines to safely free an entire singly linked list: (Correct block order: `[1, 3, 2, 0]`)

**Mini-Project — Undo/Redo Command Stack Built on Your Custom C Library:** Package `cv_stack.h`/`cv_stack.c` as an opaque library and build a two-stack Undo/Redo engine.

* Maintain `undo_stack` and `redo_stack` using your custom opaque `CvStack`.
* Support `DO <val>` (pushes to undo, clears redo), `UNDO` (moves top undo -> redo), and `REDO` (moves top redo -> undo).
* Destroy both stacks cleanly with zero leaks under AddressSanitizer.

## Section 10: Systems Architecture & Production C Patterns

*Advanced Certification Tier · Level 5 — Mastery · Expert · \~115 mins*

### C-10.1: Designing Persistent CLI Applications (Layered Architecture) \[NEW\]

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Separate a C CLI application into distinct Domain, Storage, and UI layers so business logic stays testable.

**Why It Matters:** Mixing `printf` prompts directly inside file-write functions is like putting the restaurant cash register inside the kitchen oven—splitting UI (`main.c`), Domain (`bank.c`), and Storage (`store.c`) keeps every part clean and testable. *Real-world use:* Structuring Bank, Library, and Employee Record Systems so you can unit-test core rules without typing into `stdin`.

**Core Concept:** A clean 3-layer C architecture separates: (1) **Model/Domain** (`account.h/.c`: pure structs and rules like `withdraw` returning status codes—no `scanf`/`printf`), (2) **Storage** (`store.h/.c`: binary `fread`/`fwrite`/`fseek` persistence), and (3) **CLI Shell** (`main.c`: menus, input parsing, formatting). Dependencies point strictly downward: CLI -> Domain -> Storage.

**Visual Trace Spec (`pipeline-flow`):**

* Step 1 — **CLI Layer (main.c)**: Parses user input -> calls domain API
* Step 2 — **Domain Layer (bank.c)**: Validates balance & rules -> returns Status enum
* Step 3 — **Storage Layer (store.c)**: Persists fixed-width struct to binary file

**Syntax & Code Example:**

```c
#include <stdio.h>

typedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus;
typedef struct { int id; double bal; } Acc;

TxStatus acc_withdraw(Acc *a, double amt) {
    if (!a || amt <= 0.0) return TX_BAD_AMT;
    if (amt > a->bal) return TX_LOW_FUNDS;
    a->bal -= amt;
    return TX_OK;
}

int main(void) {
    Acc a = {1, 500.0};
    TxStatus st = acc_withdraw(&a, 200.0);
    printf("Status=%d Balance=%.2f\n", st, a.bal);
    return 0;
}
```

* Line 6: Domain function `acc_withdraw` never prints directly—it returns a testable `TxStatus`.
* Line 15: CLI layer (`main`) formats output based on the returned status.

**Common Mistake — Embedding `scanf` and `printf` inside core domain/storage functions:** Tightly coupling I/O to business rules makes automated testing and reuse impossible.

```c
// Avoid:
void withdraw(Acc *a) { double x; scanf("%lf", &x); a->bal -= x; printf("Done"); }
// Use:
TxStatus acc_withdraw(Acc *a, double amt) { /* pure, testable logic */ }
```

**Quick Check (Active Recall):**

1. Why should domain functions like `acc_withdraw` return a `TxStatus` enum instead of calling `printf` directly? — (A) `printf` is slow | (B) So business logic can be unit-tested and reused across CLI, GUI, or batch runners | (C) Enums use less stack | (D) C forbids `printf` in helper files\
   *Answer:* **B** — Decoupling logic from I/O makes functions composable and cleanly testable.
2. In a 3-layer C app, which module should own `fopen`/`fread`/`fwrite`? — (A) Storage layer | (B) Domain layer | (C) UI menu loop | (D) Header file\
   *Answer:* **A** — Centralizing disk I/O in the storage layer keeps file format details isolated.

**Graduated Coding Practice:**

* **\[Easy\] Pure Domain Transfer Function:** Write `TxStatus acc_transfer(Acc *from, Acc *to, double amt)` transferring `amt` atomically only if `from != to`, `amt > 0`, and `from->bal >= amt`. Read `b1 b2 amt` and print `<status> <b1:.2f> <b2:.2f>`. *(Input: Three doubles `b1 b2 amt`. Output: `<status> <b1:.2f> <b2:.2f>` Constraints: Standard doubles.)*
  * Sample 1: Input `500 100 150` -> Output `0 350.00 250.00`
  * Sample 2: Input `100 100 250` -> Output `2 100.00 100.00`
  * *Hints:* Validate everything before mutating `from->bal` and `to->bal`.

  ```c
  
  ```

#include <stdio.h>

typedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus; typedef struct { int id; double bal; } Acc; TxStatus acc_transfer(Acc \*from, Acc \*to, double amt) { if (!from || !to || from == to || amt <= 0.0) return TX_BAD_AMT; if (amt > from->bal) return TX_LOW_FUNDS; from->bal -= amt; to->bal += amt; return TX_OK; }

int main(void) { Acc a = {1, 0}, b = {2, 0}; double amt = 0; if (scanf("%lf %lf %lf", &a.bal, &b.bal, &amt) != 3) return 1; TxStatus st = acc_transfer(&a, &b, amt); printf("%d %.2f %.2f\\n", st, a.bal, b.bal); return 0; }

````
- **[Medium] Status-to-Message UI Mapper:** Write `const char *tx_status_str(TxStatus s)` mapping `0->OK`, `1->INVALID_AMOUNT`, `2->INSUFFICIENT_FUNDS`, else `UNKNOWN`. Read `code` and print the string. *(Input: Integer `code`. Output: Human-readable status label. Constraints: Any integer.)*
- Sample 1: Input `0` -> Output `OK`
- Sample 2: Input `2` -> Output `INSUFFICIENT_FUNDS`
- *Hints:* Use a `switch (s)` returning string literals.
```c
#include <stdio.h>

typedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus;
const char *tx_status_str(TxStatus s) {
  switch (s) {
      case TX_OK: return "OK";
      case TX_BAD_AMT: return "INVALID_AMOUNT";
      case TX_LOW_FUNDS: return "INSUFFICIENT_FUNDS";
      default: return "UNKNOWN";
  }
}

int main(void) {
  int c; if (scanf("%d", &c) != 1) return 1;
  printf("%s\n", tx_status_str((TxStatus)c));
  return 0;
}
````

* **\[Hard\] Assertion-Based Unit Test Harness:** Write a self-contained test runner using `<assert.h>` that verifies 3 cases of `acc_withdraw` (valid, overdraft, negative) and prints `ALL 3 TESTS PASSED`. *(Input: No input. Output: `ALL 3 TESTS PASSED` Constraints: Use `assert(...)`.)*
  * Sample 1: Input `(none)` -> Output `ALL 3 TESTS PASSED`
  * Sample 2: Input `(none)` -> Output `ALL 3 TESTS PASSED`
  * *Hints:* Assert return codes AND resulting `a.bal`.

  ```c
  
  ```

#include <stdio.h> #include <assert.h>

typedef enum { TX_OK = 0, TX_BAD_AMT, TX_LOW_FUNDS } TxStatus; typedef struct { int id; double bal; } Acc; TxStatus acc_withdraw(Acc \*a, double amt) { if (!a || amt <= 0.0) return TX_BAD_AMT; if (amt > a->bal) return TX_LOW_FUNDS; a->bal -= amt; return TX_OK; }

int main(void) { Acc a = {1, 100.0}; assert(acc_withdraw(&a, 40.0) == TX_OK && a.bal == 60.0); assert(acc_withdraw(&a, 90.0) == TX_LOW_FUNDS && a.bal == 60.0); assert(acc_withdraw(&a, -5.0) == TX_BAD_AMT && a.bal == 60.0); printf("ALL 3 TESTS PASSED\\n"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the non-atomic transfer that deducts funds even if `to` is `NULL`.
```c
int transfer(Acc *from, Acc *to, double amt) {
  from->bal -= amt;
  if (!to) return 0;
  to->bal += amt;
  return 1;
}
````

*Fix & Explanation:* Validate ALL preconditions before mutating any state.

### C-10.2: Indexed Binary Record CRUD Engines \[NEW\]

**Difficulty:** Hard–Expert | **Duration:** 18 min | **Objective:** Implement Create, Read, Update, and Soft-Delete (tombstone) operations on a binary record file with an in-memory ID index.

**Why It Matters:** Instead of rewriting a whole 10,000-page ledger when one customer closes an account, you stamp `DELETED` (a tombstone flag) on their page in $O(1)$ and keep an index card mapping `ID -> page_number`. *Real-world use:* Core storage engine for Bank, Library, and Employee Record Systems.

**Core Concept:** Add `int active;` (`1` = live, `0` = soft-deleted tombstone) to every binary `Record`. On startup, scan the file once to build a compact in-memory index array `typedef struct { int id; long offset; } IdxEntry;`. Lookups use binary search on the index (`O(log n)`), then a single `fseek` + `fread` (`O(1)` disk seek) to fetch or update the record in-place.

**Visual Trace Spec (`binary-file`):**

* Step 1 — **In-Memory Index**: \[{id:101, off:0}, {id:105, off:48}, {id:112, off:96}\]
* Step 2 — **Soft-delete id=105**: fseek(fp, 48, SEEK_SET) -> set active=0 -> fwrite in-place!

**Syntax & Code Example:**

```c
#include <stdio.h>

typedef struct { int id; int active; double val; } Rec;

int main(void) {
    Rec r[2] = {{101, 1, 50.0}, {102, 1, 80.0}};
    FILE *fp = fopen("crud.bin", "w+b"); if (!fp) return 1;
    fwrite(r, sizeof r[0], 2, fp);
    // Soft-delete index 0:
    fseek(fp, 0, SEEK_SET);
    Rec cur = {0}; fread(&cur, sizeof cur, 1, fp);
    cur.active = 0;
    fseek(fp, -(long)sizeof cur, SEEK_CUR);
    fwrite(&cur, sizeof cur, 1, fp);
    rewind(fp);
    int live = 0;
    while (fread(&cur, sizeof cur, 1, fp) == 1) if (cur.active) live++;
    fclose(fp);
    printf("Live=%d\n", live);
    return 0;
}
```

* Line 12: Flips `active = 0` (tombstone) without rewriting the rest of the file.
* Line 17: Queries filter `if (cur.active)` to skip deleted records.

**Common Mistake — Forgetting to filter `rec.active == 1` when counting or listing records:** Tombstone records remain on disk until an explicit compaction pass removes them.

```c
// Avoid:
while (fread(&r, sizeof r, 1, fp) == 1) count++; // Counts tombstones!
// Use:
while (fread(&r, sizeof r, 1, fp) == 1) if (r.active) count++;
```

**Quick Check (Active Recall):**

1. Why do binary CRUD engines use soft-delete tombstones (`active = 0`)? — (A) To make files larger | (B) So deletes run in $O(1)$ in-place instead of rewriting the entire file | (C) Because `fclose` requires it | (D) To avoid `fseek`\
   *Answer:* **B** — Marking a flag in-place avoids $O(N)$ file shifts on every delete.
2. What does an explicit file **compaction** pass do? — (A) Deletes all live records | (B) Copies only `active == 1` records into a new file to reclaim tombstone disk space | (C) Sorts pointers | (D) Disables `fread`\
   *Answer:* **B** — Compaction rewrites only live records, reclaiming space left by tombstones.

**Graduated Coding Practice:**

* **\[Easy\] Soft-Delete Counter:** Write `n` active records (`id = 1..n`) to `db.bin`, soft-delete record index `del_idx`, then count and print `Live=<count>`. *(Input: `n del_idx` (`0 <= del_idx < n <= 50`). Output: `Live=<n-1>` Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `5 2` -> Output `Live=4`
  * Sample 2: Input `1 0` -> Output `Live=0`
  * *Hints:* Seek to `d * sizeof(Rec)`, set `active = 0`, write back, rewind and count.

  ```c
  
  ```

#include <stdio.h>

typedef struct { int id; int active; } Rec;

int main(void) { int n, d; if (scanf("%d %d", &n, &d) != 2 || n < 1 || d < 0 || d >= n) return 1; FILE \*fp = fopen("db.bin", "w+b"); if (!fp) return 1; for (int i = 0; i < n; i++) { Rec r = {i + 1, 1}; fwrite(&r, sizeof r, 1, fp); } fseek(fp, (long)d \* (long)sizeof(Rec), SEEK_SET); Rec r = {0}; fread(&r, sizeof r, 1, fp); r.active = 0; fseek(fp, -(long)sizeof(Rec), SEEK_CUR); fwrite(&r, sizeof r, 1, fp); rewind(fp); int live = 0; while (fread(&r, sizeof r, 1, fp) == 1) if (r.active) live++; fclose(fp); printf("Live=%d\\n", live); return 0; }

````
- **[Medium] Compact Tombstones to New File:** Given `n` records where each input is `id active`, write all to `raw.bin`, then compact only `active == 1` into `clean.bin` and print the compacted IDs (or `EMPTY`). *(Input: `n`, then `n` pairs `id active`. Output: Live IDs space-separated or `EMPTY`. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `4 / 10 1 / 20 0 / 30 1 / 40 0` -> Output `10 30`
- Sample 2: Input `2 / 1 0 / 2 0` -> Output `EMPTY`
- *Hints:* Stream from `raw.bin` to `clean.bin` writing only `if (r.active)`.
```c
#include <stdio.h>

typedef struct { int id; int active; } Rec;

int main(void) {
  int n; if (scanf("%d", &n) != 1 || n < 1) return 1;
  FILE *fp = fopen("raw.bin", "wb"); if (!fp) return 1;
  for (int i = 0; i < n; i++) { Rec r = {0}; scanf("%d %d", &r.id, &r.active); fwrite(&r, sizeof r, 1, fp); }
  fclose(fp);
  FILE *in = fopen("raw.bin", "rb"), *out = fopen("clean.bin", "w+b");
  if (!in || !out) { if (in) fclose(in); if (out) fclose(out); return 1; }
  Rec r = {0}; int cnt = 0;
  while (fread(&r, sizeof r, 1, in) == 1) if (r.active) { fwrite(&r, sizeof r, 1, out); cnt++; }
  fclose(in); rewind(out);
  if (cnt == 0) printf("EMPTY\n");
  else { int i = 0; while (fread(&r, sizeof r, 1, out) == 1) printf("%d%s", r.id, ++i == cnt ? "\n" : " "); }
  fclose(out);
  return 0;
}
````

* **\[Hard\] In-Memory Offset Index Lookup:** Write `n` `{id, val}` records to `idx.bin` while recording `{id, offset}` in an array. Read `target_id`, find its byte offset in the index, `fseek` directly to it, and print `val` (or `NOT FOUND`). *(Input: `n`, `n` pairs `id val`, then `target_id`. Output: `val` or `NOT FOUND`. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 101 500 / 205 750 / 309 900 / 205` -> Output `750`
  * Sample 2: Input `2 / 1 10 / 2 20 / 99` -> Output `NOT FOUND`
  * *Hints:* Save `idx[i].off = ftell(fp);` right before `fwrite`.

  ```c
  
  ```

#include <stdio.h>

typedef struct { int id; int val; } Rec; typedef struct { int id; long off; } Idx;

int main(void) { int n, target; Idx idx\[50\]; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; FILE \*fp = fopen("idx.bin", "w+b"); if (!fp) return 1; for (int i = 0; i < n; i++) { Rec r = {0}; scanf("%d %d", &r.id, &r.val); idx\[i\].id = r.id; idx\[i\].off = ftell(fp); fwrite(&r, sizeof r, 1, fp); } scanf("%d", &target); long found_off = -1; for (int i = 0; i < n; i++) if (idx\[i\].id == target) { found_off = idx\[i\].off; break; } if (found_off < 0) printf("NOT FOUND\\n"); else { Rec r = {0}; fseek(fp, found_off, SEEK_SET); fread(&r, sizeof r, 1, fp); printf("%d\\n", r.val); } fclose(fp); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the bug where `ftell(fp)` was recorded AFTER `fwrite` instead of BEFORE.
```c
fwrite(&r, sizeof r, 1, fp);
idx[i].off = ftell(fp); // Points to the NEXT record!
````

*Fix & Explanation:* Record `ftell(fp)` immediately BEFORE writing the record so it captures the record's starting byte offset.

### C-10.3: Defensive Input Parsing & Graceful Error Recovery \[NEW\]

**Difficulty:** Hard | **Duration:** 16 min | **Objective:** Replace fragile `scanf`/`atoi` calls with `fgets` + `strtol`/`strtod` validation that detects trailing junk and overflow.

**Why It Matters:** `atoi("12abc")` blindly shrugs and hands you `12`, while `atoi("hello")` silently returns `0`! `strtol` gives you an exact `endptr` and `errno` report so bad input never sneaks past. *Real-world use:* Hardening interactive CLI menus and financial/banking input fields against invalid user input.

**Core Concept:** To parse a strict integer from a line read by `fgets`: set `errno = 0; char *end = NULL; long v = strtol(buf, &end, 10);`. Valid ONLY when `end != buf` (at least 1 digit parsed), `*end == '\0' || *end == '\n'` (no trailing junk like `12abc`), and `errno != ERANGE` (no overflow).

**Visual Trace Spec (`io-buffer`):**

* Step 1 — **Input: "42xyz"**: strtol parses 42, sets end -> "xyz" (\*end != '\\0' -> REJECTED)
* Step 2 — **Input: "42"**: strtol parses 42, sets end -> "\\0", errno==0 -> ACCEPTED

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>

int parse_long_strict(const char *s, long *out) {
    errno = 0;
    char *end = NULL;
    long v = strtol(s, &end, 10);
    if (end == s || (*end != '\0' && *end != '\n' && *end != '\r') || errno == ERANGE) return 0;
    *out = v;
    return 1;
}

int main(void) {
    long v = 0;
    printf("42->%d 42abc->%d\n", parse_long_strict("42", &v), parse_long_strict("42abc", &v));
    return 0;
}
```

* Line 7: Resets `errno = 0` before calling `strtol`.
* Line 10: Rejects empty strings, trailing non-digits, and out-of-range overflows.

**Common Mistake — Using `atoi(str)` for user input validation:** `atoi` provides zero error reporting and has Undefined Behavior on overflow.

```c
// Avoid:
int age = atoi(buf); // "abc" silently becomes 0; overflow is UB!
// Use:
long age = 0;
if (!parse_long_strict(buf, &age)) { /* reject cleanly */ }
```

**Quick Check (Active Recall):**

1. In `strtol("123abc", &end, 10)`, what does `*end` point to? — (A) `'\0'` | (B) `'a'` (first unconverted character) | (C) `'1'` | (D) `NULL`\
   *Answer:* **B** — `end` stops at the first character that is not part of the base-10 integer.
2. Why must you set `errno = 0;` BEFORE calling `strtol`? — (A) Standard library functions never reset `errno` to 0 on success | (B) To make `strtol` faster | (C) To avoid compiler warnings | (D) `errno` starts at `-1`\
   *Answer:* **A** — A stale `ERANGE` from an earlier call would linger unless cleared first.

**Graduated Coding Practice:**

* **\[Easy\] Strict Integer Line Validator:** Read one line via `fgets` and print `VALID=<num>` if it is a strict base-10 integer, else `INVALID`. *(Input: One line of text. Output: `VALID=<num>` or `INVALID`. Constraints: Fits in `long`.)*
  * Sample 1: Input `-405` -> Output `VALID=-405`
  * Sample 2: Input `12px` -> Output `INVALID`
  * *Hints:* Use `parse_long_strict` from the example.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h> #include <errno.h>

int main(void) { char buf\[128\]; if (!fgets(buf, sizeof buf, stdin)) return 1; errno = 0; char \*end = NULL; long v = strtol(buf, &end, 10); if (end == buf || (\*end != '\\0' && \*end != '\\n' && \*end != '\\r') || errno == ERANGE) printf("INVALID\\n"); else printf("VALID=%ld\\n", v); return 0; }

````
- **[Medium] Bounded Range Menu Parser:** Read lines until EOF. Count how many lines are valid strict integers in `[1, 5]` and print `ValidMenu=<cnt>`. *(Input: Multiple lines. Output: `ValidMenu=<cnt>` Constraints: Up to 100 lines.)*
- Sample 1: Input `1 / abc / 6 / 3 / ` -> Output `ValidMenu=2`
- Sample 2: Input `0 / 9 / ` -> Output `ValidMenu=0`
- *Hints:* Check `parse_long_strict(buf, &v) && v >= 1 && v <= 5`.
```c
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>

int main(void) {
  char buf[128]; int cnt = 0;
  while (fgets(buf, sizeof buf, stdin)) {
      errno = 0; char *end = NULL;
      long v = strtol(buf, &end, 10);
      if (end != buf && (*end == '\0' || *end == '\n' || *end == '\r') && errno != ERANGE && v >= 1 && v <= 5) cnt++;
  }
  printf("ValidMenu=%d\n", cnt);
  return 0;
}
````

* **\[Hard\] Strict Currency Amount Parser (`strtod`):** Read a line and parse a positive finite currency amount with `strtod`. Print `OK=<val:.2f>` if strictly valid and `> 0`, else `REJECTED`. *(Input: One line. Output: `OK=<val:.2f>` or `REJECTED`. Constraints: Reject trailing letters and non-positive values.)*
  * Sample 1: Input `49.95` -> Output `OK=49.95`
  * Sample 2: Input `10.5USD` -> Output `REJECTED`
  * *Hints:* Check `end != buf && (*end == '\0' || *end == '\n' || *end == '\r') && errno != ERANGE && v > 0.0`.

  ```c
  
  ```

#include <stdio.h> #include <stdlib.h> #include <errno.h>

int main(void) { char buf\[128\]; if (!fgets(buf, sizeof buf, stdin)) return 1; errno = 0; char \*end = NULL; double v = strtod(buf, &end); if (end == buf || (\*end != '\\0' && \*end != '\\n' && \*end != '\\r') || errno == ERANGE || v <= 0.0) printf("REJECTED\\n"); else printf("OK=%.2f\\n", v); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the missing `errno = 0;` reset before `strtol`.
```c
char *end = NULL;
long v = strtol(s, &end, 10);
if (errno == ERANGE) return 0;
````

*Fix & Explanation:* Always reset `errno = 0` before calling `strtol` and verify `end != s`.

### C-10.4: Struct Versioning & Corrupt-File Safeguards \[NEW\]

**Difficulty:** Expert | **Duration:** 16 min | **Objective:** Protect binary data files with a magic-number file header, schema version, and simple checksum verification.

**Why It Matters:** Every PNG image starts with magic bytes `89 50 4E 47` (`PNG`) so image viewers immediately reject corrupted or wrong-format files instead of displaying gibberish. *Real-world use:* SQLite database headers, ELF executables, and resilient binary save files.

**Core Concept:** Prefix every binary database file with a fixed `FileHeader { uint32_t magic; uint32_t version; uint32_t record_count; uint32_t checksum; };`. On load, verify `magic == 0x43564442u` (`"CVDB"`), `version == 1`, and recompute a checksum (e.g., XOR/sum of record bytes) to detect truncated or corrupted files before trusting data.

**Visual Trace Spec (`binary-file`):**

* Step 1 — **File Byte 0..15**: Header: magic=0x43564442 | ver=1 | count=2 | checksum=0x...
* Step 2 — **Load Verification**: Check magic & version -> mismatch? Reject cleanly without reading garbage!

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdint.h>

#define CV_MAGIC 0x43564442u
typedef struct { uint32_t magic; uint32_t version; uint32_t count; } DbHeader;

int validate_header(const DbHeader *h) {
    return h && h->magic == CV_MAGIC && h->version == 1u;
}

int main(void) {
    DbHeader h = {CV_MAGIC, 1u, 10u};
    printf("Valid=%d\n", validate_header(&h));
    return 0;
}
```

* Line 4: 4-byte ASCII magic signature `'C','V','D','B'`.
* Line 8: Rejects wrong files or incompatible schema versions immediately.

**Common Mistake — Changing a `struct` layout in v2 without bumping a file-header `version`:** Binary `fread` assumes exact byte-for-byte struct layout match.

```c
// Avoid:
// Added a new field to struct Employee and read old v1 file directly -> misaligned garbage!
// Use:
// Check header.version == 2; run migration if header.version == 1
```

**Quick Check (Active Recall):**

1. What problem does a binary file header `magic` number solve? — (A) Compresses records | (B) Immediately identifies whether a file matches the expected binary format before parsing | (C) Speeds up `fseek` | (D) Replaces `fclose`\
   *Answer:* **B** — Magic signatures prevent accidentally parsing a text or wrong-format file as binary structs.
2. What should a reader do if `header.version` is newer than the program supports? — (A) Ignore it and read anyway | (B) Abort cleanly with an unsupported-version error | (C) Overwrite the file | (D) Truncate to 0 bytes\
   *Answer:* **B** — Reading an incompatible layout would silently corrupt or misinterpret every record.

**Graduated Coding Practice:**

* **\[Easy\] Header Magic & Version Validator:** Read hex `magic` and integer `ver`. Print `ACCEPTED` if `magic == 0x43564442u && ver == 1`, else `REJECTED`. *(Input: `magic_hex ver`. Output: `ACCEPTED` or `REJECTED`. Constraints: 32-bit unsigned hex.)*
  * Sample 1: Input `43564442 1` -> Output `ACCEPTED`
  * Sample 2: Input `43564442 2` -> Output `REJECTED`
  * *Hints:* Compare `m == 0x43564442u && v == 1u`.

  ```c
  
  ```

#include <stdio.h> #include <stdint.h>

int main(void) { uint32_t m = 0, v = 0; if (scanf("%x %u", &m, &v) != 2) return 1; printf("%s\\n", (m == 0x43564442u && v == 1u) ? "ACCEPTED" : "REJECTED"); return 0; }

````
- **[Medium] Byte-Stream Checksum Calculator:** Write `uint32_t checksum_bytes(const void *data, size_t n)` computing `(sum of all bytes) % 65521u`. Read a word and print its checksum. *(Input: One word (max 60 chars). Output: Unsigned checksum. Constraints: 1 <= len <= 60.)*
- Sample 1: Input `ABC` -> Output `198`
- Sample 2: Input `A` -> Output `65`
- *Hints:* Loop `i = 0..n-1`: `sum = (sum + p[i]) % 65521u;`.
```c
#include <stdio.h>
#include <stdint.h>
#include <string.h>

uint32_t checksum_bytes(const void *data, size_t n) {
  const unsigned char *p = data;
  uint32_t sum = 0;
  for (size_t i = 0; i < n; i++) sum = (sum + p[i]) % 65521u;
  return sum;
}

int main(void) {
  char s[64]; if (scanf("%60s", s) != 1) return 1;
  printf("%u\n", checksum_bytes(s, strlen(s)));
  return 0;
}
````

* **\[Hard\] Header + Payload Round-Trip Verification:** Write a `DbHeader` (magic, version=1, count=`n`, checksum) followed by `n` ints to `safe.bin`, reopen, verify magic/version/checksum, and print `VERIFIED` or `CORRUPT`. *(Input: `n`, then `n` ints. Output: `VERIFIED` Constraints: 1 <= n <= 20.)*
  * Sample 1: Input `3 / 10 20 30` -> Output `VERIFIED`
  * Sample 2: Input `1 / 99` -> Output `VERIFIED`
  * *Hints:* Compute `csum` over `a` before writing header, recompute on reload.

  ```c
  
  ```

#include <stdio.h> #include <stdint.h>

typedef struct { uint32_t magic, ver, cnt, csum; } Hdr; uint32_t csum(const void \*d, size_t n) { const unsigned char \*p = d; uint32_t s = 0; for (size_t i = 0; i < n; i++) s = (s + p\[i\]) % 65521u; return s; }

int main(void) { int n, a\[20\], b\[20\]; if (scanf("%d", &n) != 1 || n < 1 || n > 20) return 1; for (int i = 0; i < n; i++) scanf("%d", &a\[i\]); Hdr h = {0x43564442u, 1u, (uint32_t)n, csum(a, (size_t)n \* sizeof(int))}; FILE \*fp = fopen("safe.bin", "w+b"); if (!fp) return 1; fwrite(&h, sizeof h, 1, fp); fwrite(a, sizeof(int), (size_t)n, fp); rewind(fp); Hdr h2 = {0}; fread(&h2, sizeof h2, 1, fp); fread(b, sizeof(int), h2.cnt, fp); fclose(fp); int ok = (h2.magic == 0x43564442u && h2.ver == 1u && h2.csum == csum(b, h2.cnt \* sizeof(int))); printf("%s\\n", ok ? "VERIFIED" : "CORRUPT"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the signed-char sign-extension bug in this checksum loop.
```c
const char *p = data;
for (size_t i = 0; i < n; i++) sum += p[i]; // Negative char bytes!
````

*Fix & Explanation:* Always treat raw binary bytes as `unsigned char` (`0..255`), never plain signed `char`.

### C-10.5: Memory & Performance Profiling Checklist \[NEW\]

**Difficulty:** Expert | **Duration:** 15 min | **Objective:** Apply a repeatable release checklist covering compiler warnings, sanitizers, cache locality, and time measurement.

**Why It Matters:** Pilots run a pre-flight checklist before every takeoff; systems C engineers run a 5-point compiler, sanitizer, and cache-locality checklist before shipping. *Real-world use:* Preparing C capstones and production binaries for code review and deployment.

**Core Concept:** Production C release checklist: (1) **Zero warnings** under `-std=c11 -Wall -Wextra -Wshadow -Wconversion`, (2) **Sanitizer clean** under `-fsanitize=address,undefined`, (3) **Leak-free** under Valgrind (`0 bytes in 0 blocks`), (4) **Cache-friendly access** (row-major traversal, contiguous arrays over pointer-chasing where hot), and (5) **Measured timing** with `<time.h>` `clock()` before optimizing.

**Visual Trace Spec (`perf-checklist`):**

* Step 1 — **Compile Gate**: gcc -std=c11 -Wall -Wextra -Werror
* Step 2 — **Sanitizer Gate**: -g -fsanitize=address,undefined -> 0 errors
* Step 3 — **Release Build**: -O2 -DNDEBUG after all tests pass

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <time.h>

int main(void) {
    clock_t start = clock();
    volatile long long sum = 0;
    for (int i = 0; i < 1000000; i++) sum += i;
    double ms = (double)(clock() - start) * 1000.0 / (double)CLOCKS_PER_SEC;
    printf("Sum=%lld Elapsed=%.2fms\n", sum, ms);
    return 0;
}
```

* Line 5: Captures CPU ticks before the measured loop.
* Line 8: Converts ticks to milliseconds using `CLOCKS_PER_SEC`.

**Common Mistake — Micro-optimizing code before measuring or compiling with `-O0` during benchmarks:** `-O2` transforms loops and inlines helpers dramatically; always profile realistic `-O2` builds.

```c
// Avoid:
// Benchmarking unoptimized -O0 builds and making code unreadable!
// Use:
// Write clear C first, verify under ASan, then benchmark with -O2
```

**Quick Check (Active Recall):**

1. In a 2D C array `int m[1000][1000]`, which loop nesting order is faster due to CPU cache locality? — (A) Column outer, Row inner (`m[r][c]`) | (B) Row outer, Column inner (`m[r][c]`) | (C) Identical speed | (D) Random order\
   *Answer:* **B** — Row-outer, column-inner walks sequential memory addresses (`+4` bytes per step), maximizing cache hits.
2. What does `-Werror` do during CI builds? — (A) Hides all warnings | (B) Treats every compiler warning as a hard build error | (C) Enables AddressSanitizer | (D) Disables optimization\
   *Answer:* **B** — `-Werror` enforces a zero-warning codebase.

**Graduated Coding Practice:**

* **\[Easy\] Row-Major Matrix Sum:** Read `N` (`1..20`) and an `N x N` matrix, sum it in cache-friendly row-major order (`r` outer, `c` inner), and print the sum. *(Input: `N`, then `N * N` ints. Output: Total sum. Constraints: 1 <= N <= 20.)*
  * Sample 1: Input `2 / 1 2 / 3 4` -> Output `10`
  * Sample 2: Input `1 / 7` -> Output `7`
  * *Hints:* Outer loop `r = 0..n-1`, inner loop `c = 0..n-1`.

  ```c
  
  ```

#include <stdio.h>

int main(void) { int n, m\[20\]\[20\]; if (scanf("%d", &n) != 1 || n < 1 || n > 20) return 1; long long sum = 0; for (int r = 0; r < n; r++) for (int c = 0; c < n; c++) { scanf("%d", &m\[r\]\[c\]); sum += m\[r\]\[c\]; } printf("%lld\\n", sum); return 0; }

````
- **[Medium] Zero-Warning Clean Rewrite:** Read `size_t n` (`1..50`) and `n` ints, compute sum with matching `size_t` loop index (no signed/unsigned comparison warnings under `-Wall -Wextra`), and print the sum. *(Input: `n`, then `n` ints. Output: Sum. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `3 / 4 5 6` -> Output `15`
- Sample 2: Input `2 / -3 3` -> Output `0`
- *Hints:* Use `for (size_t i = 0; i < n; i++)`.
```c
#include <stdio.h>
#include <stddef.h>

int main(void) {
  size_t n = 0;
  if (scanf("%zu", &n) != 1 || n > 50) return 1;
  long long sum = 0;
  for (size_t i = 0; i < n; i++) { int x = 0; if (scanf("%d", &x) == 1) sum += x; }
  printf("%lld\n", sum);
  return 0;
}
````

* **\[Hard\] Compile-Time `static_assert` Struct Size Gate:** Use C11 `_Static_assert(sizeof(Packet) == 8, "Packet must be 8 bytes");` on `typedef struct { uint32_t id; uint16_t flags; uint16_t len; } Packet;` and print `PacketSize=8`. *(Input: No input. Output: `PacketSize=8` Constraints: C11 `_Static_assert`.)*
  * Sample 1: Input `(none)` -> Output `PacketSize=8`
  * Sample 2: Input `(none)` -> Output `PacketSize=8`
  * *Hints:* `_Static_assert(sizeof(Packet) == 8, "Packet must be 8 bytes");`

  ```c
  
  ```

#include <stdio.h> #include <stdint.h>

typedef struct { uint32_t id; uint16_t flags; uint16_t len; } Packet; \_Static_assert(sizeof(Packet) == 8, "Packet must be 8 bytes");

int main(void) { printf("PacketSize=%zu\\n", sizeof(Packet)); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `-Wsign-compare` warning cleanly.
```c
size_t n = 10;
for (int i = 0; i < n; i++) { /* signed/unsigned mismatch */ }
````

*Fix & Explanation:* Match the loop counter type (`size_t`) to the bound type (`size_t`).

### C-10.6: End-to-End Integration & Code Review Walkthrough \[NEW\]

**Difficulty:** Expert | **Duration:** 16 min | **Objective:** Conduct a structured systems C code review verifying memory ownership, error paths, file persistence, and CLI usability.

**Why It Matters:** A great code review is a second pair of eyes checking the four things compilers miss: ownership clarity, error recovery, boundary invariants, and readable contracts. *Real-world use:* Final pre-submission audit for your Bank/Library Advanced Capstone and Employee/DS-Library Mastery Capstones.

**Core Concept:** Every production C module should answer 5 review questions unambiguously: (1) **Who owns each heap pointer and where is it freed?** (2) **Does every `malloc`/`realloc`/`fopen`/`fread` check for failure?** (3) **Are all array/string lengths bounded?** (4) **Are read-only pointers marked `const`?** (5) **Does it pass `-Wall -Wextra -fsanitize=address,undefined` cleanly?**

**Visual Trace Spec (`perf-checklist`):**

* Step 1 — **Ownership Audit**: Every malloc/calloc has 1 matching free on all paths
* Step 2 — **Bounds Audit**: All buffers use sizeof/len; zero gets/strcpy/atoi
* Step 3 — **I/O Audit**: All FILE\* checked, flushed, closed; binary headers validated

**Syntax & Code Example:**

```c
#include <stdio.h>
#include <stdlib.h>

// Ownership: caller must free() returned pointer
int *make_range(int n) {
    if (n <= 0) return NULL;
    int *a = malloc((size_t)n * sizeof *a);
    if (!a) return NULL;
    for (int i = 0; i < n; i++) a[i] = i + 1;
    return a;
}

int main(void) {
    int *r = make_range(4);
    if (!r) return 1;
    for (int i = 0; i < 4; i++) printf("%d%s", r[i], i == 3 ? "\n" : " ");
    free(r);
    return 0;
}
```

* Line 4: Documents pointer ownership right above the function.
* Line 17: Caller fulfills the contract with `free(r)`.

**Common Mistake — Returning a heap pointer without documenting who frees it (causing leaks or double-frees):** Letting the caller supply the buffer eliminates heap ownership ambiguity altogether whenever size is bounded.

```c
// Avoid:
char *format_name(const char *s); // Static buffer? Or caller must free? Ambiguous!
// Use:
// Writes into caller-owned buffer `dst` (zero heap allocation needed!)
void format_name(char *dst, size_t cap, const char *s);
```

**Quick Check (Active Recall):**

1. When a function formats a short bounded string, why is taking `(char *dst, size_t cap)` often better than returning `malloc`ed memory? — (A) Eliminates heap allocation overhead and caller-free leaks | (B) `malloc` cannot hold strings | (C) It skips null termination | (D) It only works for `int`\
   *Answer:* **A** — Caller-owned buffers keep memory management explicit and stack-friendly.
2. Which 5-point audit guarantees production-grade C deliverables? — (A) Ownership, Error Checks, Bounds, `const`-Correctness, Sanitizers | (B) Macros only | (C) Global variables only | (D) Skipping warnings\
   *Answer:* **A** — Those 5 pillars eliminate the vast majority of C defects.

**Graduated Coding Practice:**

* **\[Easy\] Caller-Buffer Safe Formatter:** Write `void format_badge(char *dst, size_t cap, int id, const char *name)` formatting `[#<id>] <name>` via `snprintf`. Print the result for input `id name`. *(Input: `id name`. Output: `[#<id>] <name>` Constraints: `cap = 32`.)*
  * Sample 1: Input `7 Ada` -> Output `[#7] Ada`
  * Sample 2: Input `101 Grace` -> Output `[#101] Grace`
  * *Hints:* `snprintf(dst, cap, "[#%d] %s", id, name);`

  ```c
  
  ```

#include <stdio.h> #include <stddef.h>

void format_badge(char \*dst, size_t cap, int id, const char \*name) { if (dst && cap > 0) snprintf(dst, cap, "\[#%d\] %s", id, name); }

int main(void) { int id; char name\[64\], out\[32\]; if (scanf("%d %63s", &id, name) != 2) return 1; format_badge(out, sizeof out, id, name); printf("%s\\n", out); return 0; }

````
- **[Medium] Audit & Fix 3-Bug Mini-Program:** Write a clean, leak-free, bounds-checked program that reads `n` (`1..50`) ints into a heap array, sorts them ascending with `qsort`, prints the median (`a[n/2]`), and frees the array. *(Input: `n`, then `n` ints. Output: `a[n/2]` after sorting. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `5 / 9 1 5 3 7` -> Output `5`
- Sample 2: Input `3 / 10 2 8` -> Output `8`
- *Hints:* `cmp`: `(x > y) - (x < y)`.
```c
#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) { int x = *(const int *)a, y = *(const int *)b; return (x > y) - (x < y); }

int main(void) {
  int n; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1;
  int *a = malloc((size_t)n * sizeof *a); if (!a) return 1;
  for (int i = 0; i < n; i++) scanf("%d", &a[i]);
  qsort(a, (size_t)n, sizeof *a, cmp);
  printf("%d\n", a[n / 2]);
  free(a);
  return 0;
}
````

* **\[Hard\] Mini Key-Value Disk Store (PUT/GET):** Read `n` `key value` pairs (ints), persist them to `kv.bin` with a magic header, then read a `query_key` and print the latest matching `value` (or `MISS`). *(Input: `n`, `n` pairs `k v`, then `query_key`. Output: Latest `value` or `MISS`. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 1 100 / 2 200 / 1 999 / 1` -> Output `999`
  * Sample 2: Input `2 / 1 10 / 2 20 / 5` -> Output `MISS`
  * *Hints:* Write magic + `KV` records, scan on reload keeping the latest match.

  ```c
  
  ```

#include <stdio.h> #include <stdint.h>

typedef struct { int k, v; } KV;

int main(void) { int n, qk; if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1; FILE \*fp = fopen("kv.bin", "w+b"); if (!fp) return 1; uint32_t magic = 0x4B564442u; fwrite(&magic, sizeof magic, 1, fp); for (int i = 0; i < n; i++) { KV p = {0}; scanf("%d %d", &p.k, &p.v); fwrite(&p, sizeof p, 1, fp); } scanf("%d", &qk); rewind(fp); uint32_t m2 = 0; fread(&m2, sizeof m2, 1, fp); int found = 0, ans = 0; KV p = {0}; if (m2 == magic) while (fread(&p, sizeof p, 1, fp) == 1) if (p.k == qk) { found = 1; ans = p.v; } fclose(fp); if (found) printf("%d\\n", ans); else printf("MISS\\n"); return 0; }

````
**Debugging Drill (Spot & Fix the Bug):** Fix the missing `fclose(fp)` on the early error path.
```c
FILE *fp = fopen("db.bin", "rb");
if (!fp) return 1;
if (fread(&hdr, sizeof hdr, 1, fp) != 1) return 1; // Leaks file descriptor!
fclose(fp);
````

*Fix & Explanation:* Always close `fp` on both success and failure paths.

### Section 10 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why should core business logic functions return status enums instead of printing directly? — (A) Faster execution | (B) Keeps domain logic decoupled, reusable, and unit-testable | (C) Enums cannot fail | (D) Required by C11 *(Ans: **B** — Separating domain rules from CLI I/O enables clean testing and modularity.)*
2. Why is `strtol` preferred over `atoi` for parsing user input? — (A) `atoi` only parses hex | (B) `strtol` reports trailing invalid characters via `endptr` and overflow via `errno == ERANGE` | (C) `strtol` never fails | (D) `atoi` is slower *(Ans: **B** — `atoi` silently returns 0 on junk and has UB on overflow.)*
3. What does a binary file header `magic` constant guard against? — (A) CPU overheating | (B) Accidentally parsing a corrupt or wrong-format file as valid structs | (C) Memory leaks | (D) Stack overflow *(Ans: **B** — Checking the magic signature rejects incompatible files immediately.)*
4. How do you enforce a compile-time struct size guarantee in C11? — (A) `assert(sizeof(T) == 8)` | (B) `_Static_assert(sizeof(T) == 8, "msg");` | (C) `if (sizeof(T) != 8)` | (D) `#define SIZE 8` *(Ans: **B** — `_Static_assert` fails compilation immediately if the struct size changes.)*
5. What is a soft-delete tombstone in a binary record file? — (A) Deleting the entire file | (B) Setting an `active = 0` flag in-place in $O(1)$ without shifting subsequent records | (C) Calling `free()` on `FILE *` | (D) Zeroing the magic header *(Ans: **B** — Tombstones keep deletions $O(1)$ until a periodic compaction pass runs.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `strtol` + `endptr` + `errno` -> Strict overflow-safe integer input parsing; `active = 0` tombstone -> $O(1)$ in-place soft delete in binary files; `_Static_assert` -> Compile-time verification of struct size/layout; Magic Header + Checksum -> Detects wrong-format or corrupted binary files
* *Lego Code-Block Puzzle:* Order the lines for a leak-free single-exit file read: (Correct block order: `[1, 2, 3, 0]`)

**Mini-Project — Mini Key-Value Disk Store:** Build a crash-safe, versioned binary key-value store supporting `PUT`, `GET`, `DEL` (tombstone), and `COMPACT`.

* Prefix `kv.bin` with a magic-number + version header.
* Support `PUT <key> <val>`, `GET <key>`, `DEL <key>`, and `COMPACT` via strict `fgets` + `strtol` CLI parsing.
* Pass `-std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined` with zero leaks.

## C Programming — Advanced Certification Assessment (Sections 6–10)

*Passing Score: 80% · Time Limit: 45 mins*

* **AC-Q1 (Sec 6):** Given `const int *p = &a;`, which operation is a compile-time error? — (A) `p = &b;` | (B) `int x = *p;` | (C) `*p = 25;` | (D) `p == NULL` *(Ans: **C** — `const int *p` forbids mutating the target integer through `*p`.)*
* **AC-Q2 (Sec 6):** Why must a `qsort` integer comparator use `(x > y) - (x < y)` instead of `x - y`? — (A) Faster | (B) `x - y` can cause signed integer overflow (UB) for extreme values like `INT_MIN - 1` | (C) Required by syntax | (D) Works on floats too *(Ans: **B** — Signed subtraction overflows when `x` and `y` have opposite signs and large magnitudes.)*
* **AC-Q3 (Sec 7):** What happens if `p = realloc(p, huge);` fails and returns `NULL`? — (A) The old block is freed automatically | (B) The old block remains allocated but its pointer is lost (memory leak) | (C) It retries automatically | (D) The stack grows *(Ans: **B** — Always assign `realloc` to a temporary pointer `tmp` first.)*
* **AC-Q4 (Sec 7):** Which function is strictly required when copying overlapping byte regions? — (A) `memcpy` | (B) `memmove` | (C) `strcpy` | (D) `memset` *(Ans: **B** — `memmove` is overlap-safe; overlapping `memcpy` is Undefined Behavior.)*
* **AC-Q5 (Sec 7):** Which compiler flags catch heap overflows, Use-After-Free, memory leaks, and signed overflow at runtime? — (A) `-O3 -Wall` | (B) `-g -fsanitize=address,undefined` | (C) `-lm -c` | (D) `-std=c11` *(Ans: **B** — ASan + UBSan instrument runtime checks for memory safety and UB.)*
* **AC-Q6 (Sec 8):** Which expression clears bit `k` of `uint32_t flags`? — (A) `flags &= ~(1u << k)` | (B) `flags &= !(1u << k)` | (C) `flags |= (1u << k)` | (D) `flags ^= (1u << k)` *(Ans: **A** — Bitwise NOT `~` inverts only bit `k` to `0`.)*
* **AC-Q7 (Sec 8):** Between `fread` and `fwrite` on an `"r+b"` stream, what does the C standard require? — (A) Calling `fclose` | (B) A positioning call such as `fseek` or `rewind` | (C) Calling `malloc` | (D) Nothing *(Ans: **B** — Switching between read and write on an update stream requires an intervening positioning call.)*
* **AC-Q8 (Sec 9):** How do you safely free all nodes of a singly linked list? — (A) `free(head);` | (B) Save `Node *nx = head->next;` before `free(head);` in a `while (head)` loop | (C) `for (p=head; p; p=p->next) free(p);` | (D) `memset(head, 0, sizeof *head);` *(Ans: **B** — Saving `head->next` before freeing avoids Use-After-Free.)*
* **AC-Q9 (Sec 9):** In ISO C11, how do you compute byte offset `i * elem_size` from `void *base`? — (A) `base + i * elem_size` | (B) `(unsigned char *)base + i * elem_size` | (C) `*base + i` | (D) `(void *)(base[i])` *(Ans: **B** — Cast `void *` to `unsigned char *` for portable 1-byte pointer arithmetic.)*
* **AC-Q10 (Sec 10):** Which combination guarantees strict integer parsing from a user input line? — (A) `atoi(line)` | (B) `fgets` + `strtol` checking `endptr != buf`, `*endptr == '\0'/'\n'`, and `errno != ERANGE` | (C) `gets` + `scanf` | (D) `sscanf("%s")` *(Ans: **B** — `strtol` with `endptr` and `errno` rejects junk characters and numeric overflow cleanly.)*

## Advanced Capstone: Memory-Safe Bank / Library Management System

*Unlocks: C Programming — Advanced Certification · Est. Time: 120 mins*

Build a layered, persistent binary-file Bank (or Library) Management System using fixed-width structs, `fseek` in-place updates, tombstone soft-deletes, an in-memory ID index, strict `strtol`/`strtod` parsing, and zero ASan/UBSan defects.

**Project Files & Architecture:**

* domain.h / domain.c — Account/Book structs, status enums, atomic deposit/withdraw/transfer or borrow/return rules.
* storage.h / storage.c — Versioned binary header (`magic`, `version`, `checksum`), `fseek` O(1) updates, tombstones, and compaction.
* main.c — Layered CLI shell with strict `fgets` + `strtol` parsing and `--audit` integrity check flag.

**Core Requirements:**

* Persist all records in a versioned binary file with magic signature and checksum verification.
* Support Create, Lookup by ID (in-memory index + `fseek`), Update in-place, Soft-Delete, and Compaction.
* Enforce overflow-safe financial/count math and reject malformed input cleanly.
* Pass `gcc -std=c11 -g -Wall -Wextra -Werror -fsanitize=address,undefined` with 0 warnings and 0 leaks.

| Grading Criterion | Weight |
| :--- | :---: |
| Layered Architecture & Encapsulation | 20% |
| Binary Persistence, `fseek` Updates & Header Integrity | 25% |
| Memory Safety & Zero ASan/UBSan/Valgrind Defects | 25% |
| Defensive Input Validation (`strtol`/`strtod`) | 15% |
| Automated `<assert.h>` Domain Unit Tests | 15% |

## Complete Mastery Capstones (Milestone 3 — Sections 1–10)

### Mastery Project 1: File-Based Employee Record System

*Unlocks: C Programming — Complete Mastery Certification (Basic + Advanced) · Est. Time: 120 mins*

End-to-end persistent HR/Payroll CLI supporting binary CRUD, department bitmask permissions, `qsort` multi-key reporting (salary/name/ID), CSV export, and full audit logging.

* Fixed-width `Employee` records with nested `Date hired`, `uint32_t role_flags`, and `active` tombstone.
* Supports Add, Search (binary search on index), Promote/Salary Update (`fseek` in-place), Delete + Compact, and CSV Report Export.
* Zero warnings and zero leaks under `-fsanitize=address,undefined` and Valgrind.

### Mastery Project 2: Custom Data Structures Library in C (`libcvds`)

*Unlocks: C Programming — Complete Mastery Certification (Basic + Advanced) · Est. Time: 120 mins*

Reusable, opaque-pointer C11 library implementing Singly Linked List, Dynamic Stack, and Circular Queue with generic `void *` support, failure-atomic `realloc`, and a comprehensive `<assert.h>` test suite.

* Separate guarded headers (`cv_list.h`, `cv_stack.h`, `cv_queue.h`) and `.c` implementations compiled cleanly into a static library (`ar rcs libcvds.a ...`).
* Every container returns explicit `CvStatus` error codes and provides `create`/`destroy(&handle)` ownership semantics.
* Includes stress tests (10,000+ push/pop/insert/delete ops) passing ASan + UBSan with 0 bytes leaked.

## Plain-Language Glossary (Sections 6–10)

| Term | Definition | First Seen |
| :--- | :--- | :---: |
| **`calloc(n, size)`** | Allocates `n * size` zero-initialized bytes with built-in multiplication overflow protection. | `C-7.2` |
| **`errno` / `perror`** | Standard error code and human-readable diagnostic printer for failed library/OS calls. | `C-8.6` |
| **`malloc(bytes)`** | Allocates `bytes` of uninitialized heap memory; returns `NULL` on failure. | `C-7.2` |
| **`memcpy`** | Fast raw byte copy requiring strictly non-overlapping source and destination ranges. | `C-7.5` |
| **`memmove`** | Overlap-safe raw byte copy that behaves as if copying through a temporary buffer. | `C-7.5` |
| **`NULL` Pointer** | A sentinel pointer value guaranteed to point to no valid object. | `C-6.2` |
| **`ptrdiff_t`** | Signed integer type from `<stddef.h>` holding the difference between two pointers (`%td`). | `C-6.3` |
| **`sscanf`** | Parses formatted fields from an in-memory C-string instead of `stdin` or a file. | `C-8.4` |
| **`strtol` Validation** | Checking `endptr != buf`, `*endptr == '\0'`, and `errno != ERANGE` for rock-solid integer parsing. | `C-10.3` |
| **AddressSanitizer (ASan)** | Compiler instrumentation that catches memory errors (OOB, UAF, double-free, leaks) immediately at runtime. | `C-7.7` |
| **Array Decay** | Implicit conversion of an array expression into a pointer to its first element. | `C-6.4` |
| **Arrow Operator (`->`)** | Dereferences a struct pointer and accesses a field in one step (`p->x` equals `(*p).x`). | `C-6.5` |
| **Binary Serialization** | Writing raw in-memory bytes of fixed-layout structs directly to a binary file. | `C-8.5` |
| **Bitmask** | An integer with specific bits set to `1` used to select or modify target bits in another integer. | `C-8.2` |
| **Bitwise XOR (`^`)** | Yields 1 where bits differ and 0 where they match (`x ^ x == 0`, `x ^ 0 == x`). | `C-8.1` |
| **Checksum** | A compact fingerprint computed over data bytes to detect accidental file corruption. | `C-10.4` |
| **Const Pointer (`T * const p`)** | Fixes `p` permanently to one address, while allowing `*p` to be modified. | `C-6.6` |
| **Dereferencing (`*p`)** | Following a pointer's address to read or modify the value stored there. | `C-6.1` |
| **Double-Free** | Calling `free()` twice on the same non-NULL heap address, corrupting the allocator. | `C-7.4` |
| **Failure-Atomic `realloc`** | Storing `realloc`'s return in a temporary pointer so `p` is preserved if resizing fails. | `C-7.3` |
| **File Stream (`FILE *`)** | Buffered abstraction over an OS file descriptor managed by `<stdio.h>`. | `C-8.3` |
| **Fixed-Width Record** | Every struct occupies the exact same `sizeof(Record)` bytes, enabling $O(1)$ random access. | `C-8.5` |
| **Function Pointer (Callback)** | A pointer storing the address of executable function code, passed as an argument to customize behavior. | `C-6.7` |
| **Geometric Growth (2x Doubling)** | Doubling capacity when full so `N` appends take $O(N)$ total copy time ($O(1)$ amortized). | `C-7.3` |
| **Head Pointer** | Pointer to the first node of a linked list (`NULL` when empty). | `C-9.1` |
| **Heap Memory** | Manually managed dynamic memory pool allocated via `malloc`/`calloc`/`realloc` and released via `free`. | `C-7.1` |
| **Indirect-Pointer Deletion (`Node **pp`)** | Walking the address of link pointers (`&head`, `&(*pp)->next`) so deleting the head needs no special `if`. | `C-9.2` |
| **Indirection** | Accessing data indirectly through a stored memory address. | `C-6.1` |
| **Layered Architecture** | Separating UI, business logic, and disk storage into independent `.h`/`.c` modules. | `C-10.1` |
| **Logical Right Shift** | On unsigned types, `>>` shifts bits right and fills top bits with zeros. | `C-8.1` |
| **Magic Number** | A fixed signature constant at byte 0 of a binary file identifying its format. | `C-10.4` |
| **Memory Leak** | Losing all pointers to a heap block without calling `free`, wasting RAM until process exit. | `C-7.4` |
| **Opaque Pointer (PIMPL in C)** | Exposing only a forward-declared struct pointer in `.h` so internal fields stay completely private to `.c`. | `C-9.6` |
| **Out-Parameter** | A pointer parameter through which a function writes an extra result back to the caller. | `C-6.5` |
| **Ownership Contract** | Explicit documentation of whether the caller or callee is responsible for calling `free()` on a heap pointer. | `C-10.6` |
| **Pointer** | A variable whose value is the memory address of another object (or `NULL`). | `C-6.1` |
| **Pointer Scaling** | Adding `k` to `T *p` adds `k * sizeof(T)` to the raw byte address. | `C-6.3` |
| **Pointer to Array (`int (*p)[3]`)** | A pointer whose step size is an entire row of 3 `int`s (12 bytes), used for 2D arrays. | `C-6.4` |
| **Pointer to Const (`const T *p`)** | Prevents mutating the pointee through `p`, while allowing `p` to point elsewhere. | `C-6.6` |
| **Pointer-to-Pointer (`T **`)** | A pointer storing the address of another pointer variable. | `C-6.7` |
| **Pre-Condition Overflow Guard** | Checking `b > 0 && a > INT_MAX - b` BEFORE performing `a + b`. | `C-7.6` |
| **Random Access (`fseek`)** | Jumping directly to any byte offset in a binary file in $O(1)$ time. | `C-8.6` |
| **Redzone** | Poisoned guard bytes placed around buffers by ASan to trap 1-byte overflows. | `C-7.7` |
| **Ring Buffer (Circular Queue)** | Fixed-capacity FIFO buffer where indices wrap modulo capacity for $O(1)$ enqueue and dequeue. | `C-9.4` |
| **Row-Major Cache Hit** | Iterating `a[r][c]` with `c` innermost matches sequential RAM layout, dramatically speeding up 2D loops. | `C-10.5` |
| **Scanset (`%31[^,]`)** | Reads up to 31 characters stopping before a comma `,`. | `C-8.4` |
| **Self-Referential Struct** | A `struct` containing a pointer to its own struct type (`struct Node *next;`). | `C-9.1` |
| **Stack Memory** | Automatically managed LIFO region for local variables and function call frames. | `C-7.1` |
| **Stack Underflow** | Attempting to `pop` or `peek` from an empty stack (`len == 0`). | `C-9.3` |
| **Tombstone (Soft Delete)** | Marking a binary record `active = 0` in-place in $O(1)$ instead of shifting the entire file. | `C-10.2` |
| **Truncation (`"w"`)** | Opening an existing file in `"w"` mode immediately erases its previous contents. | `C-8.3` |
| **Type-Erased Generic (`void *`)** | Storing or operating on arbitrary data types using `void *` + byte size `elem_size`. | `C-9.5` |
| **Undefined Behavior (UB)** | Code whose behavior the C standard leaves completely unconstrained—can silently pass, corrupt data, or crash. | `C-7.6` |
| **Use-After-Free (UAF)** | Reading or writing through a dangling pointer after its heap block was freed. | `C-7.4` |
| **Wild Pointer** | An uninitialized local pointer holding a random garbage address. | `C-6.2` |