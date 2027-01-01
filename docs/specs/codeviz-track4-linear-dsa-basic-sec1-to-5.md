# Track 4: Linear DSA (Data Structures & Algorithms) — Basic Certification Tier (Sections 1–5)

**Track ID:** `dsa-linear` | **Sections Covered:** 1–5 (Basic Certification Tier) | **Total Lessons:** 32 | **Estimated Time:** 11–13 hrs | **Sandbox:** Pyodide Python 3 + CodeViz Visualizers

| Section | Title | Level & Difficulty | Lessons | Mini-Project |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Algorithm Analysis, ADTs & Complexity Foundations | Level 1 — Foundation (Easy) | 6 | Algorithmic Complexity Profiler & Constraint Advisor |
| 2 | Arrays, 2D Matrices & In-Place Transformations | Level 1 — Foundation (Easy–Medium) | 7 | In-Place Image & Telemetry Matrix Transformer |
| 3 | Searching Algorithms & Binary Search Mastery | Level 1 — Foundation (Easy–Medium) | 6 | Adaptive Capacity Planner & Search Engine |
| 4 | Classical & Divide-and-Conquer Sorting Algorithms | Level 2 — Core Linear Structures (Medium) | 7 | Multi-Key Leaderboard & Sorting Benchmark Suite |
| 5 | Linked Lists & Pointer Manipulation | Level 2 — Core Linear Structures (Medium) | 6 | Doubly Linked Music Playlist & Browser History Engine |

## Section 1: Algorithm Analysis, ADTs & Complexity Foundations

*Basic Certification Tier · Level 1 — Foundation · Easy · \~95 mins*

### LDSA-1.1: What is DSA? Abstract Data Types (ADTs) vs Concrete Data Structures

**Difficulty:** Easy | **Duration:** 14 min | **Objective:** Distinguish between an Abstract Data Type (what operations exist) and a Concrete Data Structure (how those operations are stored and implemented).

**Why It Matters:** An Abstract Data Type is like a car's steering wheel and pedals—it defines what actions you can take (steer, accelerate, brake). The Concrete Data Structure is what sits under the hood (electric motor vs combustion engine) determining speed and efficiency. *Real-world use:* Software libraries like Python's `collections`, Java's `List`/`ArrayList`/`LinkedList`, and database storage engines separate interfaces (ADTs) from implementations so teams can swap internals without breaking callers.

**Core Concept:** An **Abstract Data Type (ADT)** specifies a logical model of data and the operations allowed on it (e.g., List: get, insert, delete; Stack: push, pop) without dictating memory layout. A **Concrete Data Structure** (e.g., contiguous array or linked list) implements that ADT with specific time and memory trade-offs.

**Visual Trace Spec (`adt-vs-implementation`):**

* Step 1 — **Define ADT Contract**: List ADT requires: `get(i)`, `append(x)`, `insert(i, x)`, `remove(i)`.
* Step 2 — **Concrete Option A (Array)**: Contiguous block: `get(i)` is instant O(1), `insert(0, x)` shifts all elements O(n).
* Step 3 — **Concrete Option B (Linked List)**: Pointer chain: `insert(0, x)` rewires 1 pointer O(1), `get(i)` walks i nodes O(n).

**Syntax & Code Example:**

```python
class BagADT:
    """Simple Bag ADT backed by a Python list (dynamic array)."""
    def __init__(self):
        self._items = []

    def add(self, value):
        self._items.append(value)

    def contains(self, value):
        return value in self._items

    def size(self):
        return len(self._items)

bag = BagADT()
bag.add("book")
bag.add("pen")
print(bag.size(), bag.contains("pen"))
```

* Line 1: Defines `BagADT` exposing high-level operations (`add`, `contains`, `size`).
* Line 4: Hides the concrete backing structure (`_items` list) behind a private attribute.
* Line 7: `add` delegates to `list.append`.
* Line 10: `contains` performs a linear scan over `_items`.
* Line 18: Caller uses the ADT contract without depending on internal list mechanics.

**Common Mistake — Reaching directly into private implementation details:** If you later swap `_items` from a `list` to a `set` for O(1) lookup, any caller touching `_items.append()` will crash.

```python
# Avoid:
bag = BagADT()
bag._items.append("pen")  # Breaks ADT encapsulation
# Use:
bag = BagADT()
bag.add("pen")  # Uses the ADT interface
```

**Quick Check (Active Recall):**

1. Which statement accurately distinguishes an ADT from a Data Structure? — (A) An ADT defines memory layout; a Data Structure defines syntax | (B) An ADT defines WHAT operations exist; a Data Structure defines HOW they are implemented | (C) They are exact synonyms | (D) ADTs only exist in C\
   *Answer:* **B** — An ADT specifies behavior/operations (the interface), while a Data Structure provides the concrete memory representation.
2. In `BagADT` above, if we replace `self._items = []` with `self._items = set()` and update `add` to `.add()`, what happens to callers using `bag.add()` and `bag.contains()`? — (A) All callers crash | (B) Callers keep working unchanged while `contains` speeds up | (C) Python forbids sets inside classes | (D) `size()` stops working\
   *Answer:* **B** — Encapsulation lets you swap the underlying concrete data structure without breaking external code.

**Graduated Coding Practice:**

* **\[Easy\] Counter ADT:** Implement a `CounterADT` class with `inc()`, `dec()` (never dropping below 0), and `value()`. Process `n` commands (`INC`, `DEC`, `VAL`) and print the result for each `VAL`. *(Input: Integer `n`, followed by `n` command lines. Output: One integer per `VAL` command. Constraints: 1 <= n <= 1000.)*
  * Sample 1: Input `5 / INC / INC / DEC / VAL / DEC / ` -> Output `1`
  * Sample 2: Input `3 / DEC / INC / VAL` -> Output `1`
  * *Hints:* Clamp `self._count = max(0, self._count - 1)` inside `dec()`. | Read `n = int(input())` then loop `n` times.

  ```python
  
  ```

class CounterADT: def **init**(self): self.\_count = 0 def inc(self): self.\_count += 1 def dec(self): if self.\_count > 0: self.\_count -= 1 def value(self): return self.\_count

n = int(input()) c = CounterADT() for \_ in range(n): cmd = input().strip() if cmd == "INC": c.inc() elif cmd == "DEC": c.dec() elif cmd == "VAL": print(c.value())

````
- **[Medium] Set-Backed UniqueBag ADT:** Implement a `UniqueBag` ADT supporting `ADD x`, `DEL x`, `HAS x`, and `SIZE`. Print `YES`/`NO` for `HAS` and an integer for `SIZE`. *(Input: Integer `q`, followed by `q` operations. Output: Output line for each `HAS` and `SIZE` query. Constraints: 1 <= q <= 5000.)*
- Sample 1: Input `5 / ADD 10 / ADD 10 / SIZE / HAS 10 / DEL 10` -> Output `1 / YES`
- Sample 2: Input `4 / ADD 7 / DEL 7 / HAS 7 / SIZE` -> Output `NO / 0`
- *Hints:* Use `self._data.discard(x)` instead of `.remove(x)`. | Split each input line on whitespace.
```python
class UniqueBag:
  def __init__(self):
      self._data = set()
  def add(self, x):
      self._data.add(x)
  def delete(self, x):
      self._data.discard(x)
  def has(self, x):
      return x in self._data
  def size(self):
      return len(self._data)

q = int(input())
bag = UniqueBag()
for _ in range(q):
  parts = input().split()
  op = parts[0]
  if op == "ADD":
      bag.add(int(parts[1]))
  elif op == "DEL":
      bag.delete(int(parts[1]))
  elif op == "HAS":
      print("YES" if bag.has(int(parts[1])) else "NO")
  elif op == "SIZE":
      print(bag.size())
````

* **\[Hard\] BoundedHistory ADT:** Implement a `BoundedHistory(cap)` ADT that stores at most `cap` most recent strings. `VISIT url` adds `url` (evicting the oldest if full); `LIST` prints stored URLs oldest-to-newest separated by spaces. *(Input: Line 1: `cap q`. Next `q` lines: `VISIT <url>` or `LIST`. Output: One line per `LIST` command (`EMPTY` if none). Constraints: 1 <= cap <= 50, 1 <= q <= 1000.)*
  * Sample 1: Input `2 4 / VISIT a.com / VISIT b.com / VISIT c.com / LIST` -> Output `b.com c.com`
  * Sample 2: Input `3 3 / LIST / VISIT x.io / LIST` -> Output `EMPTY / x.io`
  * *Hints:* `deque(maxlen=cap)` automatically evicts the oldest element on `append`. | Join with `' '.join(items)`.

  ```python
  
  ```

from collections import deque

class BoundedHistory: def **init**(self, cap): self.\_buf = deque(maxlen=cap) def visit(self, url): self.\_buf.append(url) def entries(self): return list(self.\_buf)

cap, q = map(int, input().split()) hist = BoundedHistory(cap) for \_ in range(q): parts = input().split() if parts\[0\] == "VISIT": hist.visit(parts\[1\]) elif parts\[0\] == "LIST": items = hist.entries() print(" ".join(items) if items else "EMPTY")

````
**Debugging Drill (Spot & Fix the Bug):** This `UniqueBag.delete` crashes when deleting an element that is not present.
```python
class UniqueBag:
  def __init__(self):
      self._s = set()
  def delete(self, x):
      self._s.remove(x)
````

*Fix & Explanation:* `set.remove(x)` raises `KeyError` if `x` is absent, whereas `set.discard(x)` safely does nothing.

### LDSA-1.2: Counting Operations, Growth Rates & Big-O Notation

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Derive the Big-O time complexity of loops by counting primitive operations and dropping constants and lower-order terms.

**Why It Matters:** Measuring an algorithm with a stopwatch depends on your laptop's CPU speed. Counting operations with Big-O is like measuring a road trip by distance in kilometers—it tells you how the trip scales whether you drive a scooter or a sports car. *Real-world use:* Engineers use Big-O to predict whether a search or analytics query that takes 10 ms on 1,000 users will still be fast—or freeze the server—at 10 million users.

**Core Concept:** **Big-O notation** describes the asymptotic upper bound on how an algorithm's runtime grows as input size $n \to \infty$. We count dominant primitive operations, then apply two simplification rules: (1) drop constant multipliers ($5n \to O(n)$) and (2) keep only the fastest-growing term ($n^2 + 100n + 50 \to O(n^2)$). Common hierarchy: $O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n)$.

**Visual Trace Spec (`complexity-growth-curve`):**

* Step 1 — **n = 10**: O(1)=1, O(log n)\~3, O(n)=10, O(n log n)\~33, O(n^2)=100.
* Step 2 — **n = 1,000**: O(1)=1, O(log n)\~10, O(n)=1,000, O(n log n)\~10,000, O(n^2)=1,000,000.
* Step 3 — **Drop Lower Terms**: At n=1,000: 3n^2 + 50n + 20 = 3,050,020 -> dominated by n^2 -> O(n^2).

**Syntax & Code Example:**

```python
def sum_formula(n):
    # O(1): constant number of arithmetic operations
    return n * (n + 1) // 2

def sum_loop(n):
    # O(n): loop executes n times
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

print(sum_formula(100), sum_loop(100))
```

* Line 3: Gauss's formula executes 3 arithmetic ops regardless of `n`: O(1).
* Line 7: Initializes accumulator `total = 0` once: O(1).
* Line 8: Loops `n` times, adding `i` each step: O(n).
* Line 12: Both return 5050, but `sum_formula` stays instant even for `n = 10^12`.

**Common Mistake — Assuming two sequential loops are O(n^2):** Sequential loops add their step counts (`O(n + n) = O(n)`); only nested dependent loops multiply (`O(n * n) = O(n^2)`).

```python
# Avoid:
# Thinking two separate loops multiply:
# for x in arr: ...  # n steps
# for y in arr: ...  # n steps
# Wrong guess: O(n^2)
# Use:
# Sequential loops ADD: n + n = 2n -> O(n)
# Nested loops MULTIPLY: n * n -> O(n^2)
```

**Quick Check (Active Recall):**

1. What is the Big-O complexity of `4n^2 + 120n + 9000`? — (A) O(n) | (B) O(n^2) | (C) O(4n^2) | (D) O(n^3)\
   *Answer:* **B** — Drop lower-order terms (`120n + 9000`) and constant factor (`4`), leaving `O(n^2)`.
2. A loop starts at `i = 1` and multiplies `i *= 2` while `i < n`. What is its Big-O time complexity? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n log n)\
   *Answer:* **B** — Doubling `i` reaches `n` in approximately `log2(n)` iterations, so time complexity is `O(log n)`.

**Graduated Coding Practice:**

* **\[Easy\] O(1) Range Sum:** Given two integers `L` and `R` (`1 <= L <= R <= 10^9`), compute the sum of all integers from `L` to `R` inclusive in `O(1)` time. *(Input: Two space-separated integers `L` and `R`. Output: Single integer sum. Constraints: 1 <= L <= R <= 10^9.)*
  * Sample 1: Input `1 5` -> Output `15`
  * Sample 2: Input `10 12` -> Output `33`
  * *Hints:* Number of terms is `count = R - L + 1`. | Sum of an arithmetic progression is `count * (L + R) // 2`.

  ```python
  
  ```

L, R = map(int, input().split()) print((R - L + 1) \* (L + R) // 2)

````
- **[Medium] Count Halvings (Logarithmic Steps):** Given a positive integer `n`, count how many times you can integer-divide `n` by 2 before it becomes 0. *(Input: Single integer `n`. Output: Number of halvings. Constraints: 1 <= n <= 10^18.)*
- Sample 1: Input `8` -> Output `4`
- Sample 2: Input `1` -> Output `1`
- *Hints:* Loop `while n > 0: n //= 2; steps += 1`. | Equivalently `n.bit_length()`.
```python
n = int(input())
steps = 0
while n > 0:
  n //= 2
  steps += 1
print(steps)
````

* **\[Hard\] Upgrade O(n^2) Pair Count to O(n):** Given `n` integers, count the number of pairs `(i, j)` with `i < j` such that `arr[i] == arr[j]` in `O(n)` time. *(Input: Line 1: `n`. Line 2: `n` space-separated integers. Output: Single integer pair count. Constraints: 1 <= n <= 200000.)*
  * Sample 1: Input `4 / 1 2 1 1` -> Output `3`
  * Sample 2: Input `5 / 5 5 5 5 5` -> Output `10`
  * *Hints:* If a value appears `c` times, it forms `c * (c - 1) // 2` pairs. | Use a frequency dictionary (`collections.Counter`).

  ```python
  
  ```

from collections import Counter n = int(input()) arr = list(map(int, input().split())) freq = Counter(arr) ans = sum(c \* (c - 1) // 2 for c in freq.values()) print(ans)

````
**Debugging Drill (Predict the Output):** How many times does `ops += 1` execute for `n = 16`?
```python
n = 16
ops = 0
i = 1
while i < n:
  ops += 1
  i *= 2
print(ops)
````

*Fix & Explanation:* Since `i` doubles each iteration (`1 -> 2 -> 4 -> 8 -> 16`), the loop runs `log2(16) = 4` times.

### LDSA-1.3: Best, Average & Worst Case Analysis (Omega, Theta, Big-O)

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Differentiate best-case, average-case, and worst-case performance and relate them to Big-Omega, Big-Theta, and Big-O.

**Why It Matters:** Looking for your house keys in a 10-pocket backpack: best case you find them in pocket 1, average case around pocket 5, and worst case they're in pocket 10 (or not there at all). *Real-world use:* Real-time systems (medical devices, trading engines, UI frames) care about worst-case guarantees so a single unlucky input never causes a latency spike.

**Core Concept:** An algorithm's step count can depend on the *arrangement* of the input, not just its size $n$. **Best case** is the minimum steps for an ideal input; **Average case** is the expected steps over a distribution of inputs; **Worst case** is the maximum steps for an adversarial input. Asymptotically, $O$ is an upper bound, $\Omega$ is a lower bound, and $\Theta$ is a tight bound when upper and lower bounds match.

**Visual Trace Spec (`case-comparison-bars`):**

* Step 1 — **Best Case (Target at Index 0)**: Linear search checks 1 item -> O(1).
* Step 2 — **Average Case (Uniform Random)**: Linear search checks \~(n+1)/2 items -> O(n).
* Step 3 — **Worst Case (Target Absent)**: Linear search checks all n items -> O(n).

**Syntax & Code Example:**

```python
def find_first(arr, target):
    comparisons = 0
    for i, val in enumerate(arr):
        comparisons += 1
        if val == target:
            return i, comparisons
    return -1, comparisons

data = [10, 20, 30, 40, 50]
print("Best:", find_first(data, 10))
print("Mid:", find_first(data, 30))
print("Worst:", find_first(data, 99))
```

* Line 3: Iterates left-to-right with index and value.
* Line 5: Early return on match gives Best Case = 1 comparison (O(1)).
* Line 7: Target missing forces all `n` checks -> Worst Case = `n` comparisons (O(n)).

**Common Mistake — Confusing Big-O with Worst Case and Big-Omega with Best Case:** Case (best/average/worst) specifies WHICH input you analyze; notation (O/Ω/Θ) specifies whether your bound is upper, lower, or tight.

```python
# Avoid:
# Myth: Big-O ALWAYS means worst case, Big-Omega ALWAYS means best case.
# Use:
# Truth: O, Omega, Theta are math bounds applicable to ANY case.
# E.g., Linear Search worst-case is Theta(n), best-case is Theta(1).
```

**Quick Check (Active Recall):**

1. If an algorithm always inspects every element in an array of size `n` (such as computing the sum), what are its best and worst cases? — (A) Best O(1), Worst O(n) | (B) Both are Θ(n) | (C) Best O(log n), Worst O(n) | (D) Both are O(1)\
   *Answer:* **B** — You cannot know the sum without reading all `n` elements, so every input takes `Θ(n)` time.
2. Why do engineering interviews and SLA guarantees focus primarily on worst-case complexity? — (A) Best case is impossible to measure | (B) Worst case guarantees an upper bound that no valid input can exceed | (C) Worst case is always faster | (D) Average case is always O(1)\
   *Answer:* **B** — Worst-case analysis protects systems against adversarial or pathological inputs.

**Graduated Coding Practice:**

* **\[Easy\] Comparison Counter:** Given an array of `n` integers and a `target`, perform linear search and print `index comparisons` (`-1 n` if not found). *(Input: Line 1: `n target`. Line 2: `n` integers. Output: Two integers: found index (or -1) and number of comparisons. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 10 / 10 20 30 40 50` -> Output `0 1`
  * Sample 2: Input `5 99 / 10 20 30 40 50` -> Output `-1 5`
  * *Hints:* Increment `comps` before checking `arr[i] == target`. | Break immediately on match.

  ```python
  
  ```

n, target = map(int, input().split()) arr = list(map(int, input().split())) found = -1 comps = 0 for i, x in enumerate(arr): comps += 1 if x == target: found = i break print(found, comps)

````
- **[Medium] Early-Exit Sorted Check:** Check whether an array is sorted in non-decreasing order using an early-exit loop. Print `SORTED <checks>` or `UNSORTED <checks>`, where `<checks>` is the number of adjacent pair comparisons made. *(Input: Line 1: `n`. Line 2: `n` integers. Output: `SORTED <checks>` or `UNSORTED <checks>`. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `5 / 1 2 3 4 5` -> Output `SORTED 4`
- Sample 2: Input `5 / 9 2 3 4 5` -> Output `UNSORTED 1`
- *Hints:* Compare `arr[i] > arr[i+1]` for `i` in `range(n - 1)`. | Stop immediately when a violation occurs.
```python
n = int(input())
arr = list(map(int, input().split()))
checks = 0
sorted_flag = True
for i in range(n - 1):
  checks += 1
  if arr[i] > arr[i + 1]:
      sorted_flag = False
      break
print("SORTED" if sorted_flag else "UNSORTED", checks)
````

* **\[Hard\] Average Comparisons Simulator:** Given `n` distinct integers, compute the exact average number of comparisons linear search takes across all `n` present elements (formatted to 2 decimal places). *(Input: Line 1: `n`. Line 2: `n` distinct integers. Output: Average comparisons to 2 decimal places. Constraints: 1 <= n <= 10^6.)*
  * Sample 1: Input `5 / 10 20 30 40 50` -> Output `3.00`
  * Sample 2: Input `4 / 7 3 9 1` -> Output `2.50`
  * *Hints:* Finding element at 0-based index `i` takes `i + 1` comparisons. | Average of `1..n` is `(n + 1) / 2`.

  ```python
  
  ```

n = int(input()) \_ = input() print(f"{(n + 1) / 2:.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** This function claims to use early exit for finding a negative number, but always scans the whole array.
```python
def has_negative(arr):
  found = False
  for x in arr:
      if x < 0:
          found = True
  return found
````

*Fix & Explanation:* Setting `found = True` without `return` or `break` forces the loop to finish all `n` iterations even when `arr[0]` is negative.

### LDSA-1.4: Space Complexity, Auxiliary Memory & Call Stack Frames

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Distinguish total space from auxiliary space and calculate call-stack memory used by recursive functions.

**Why It Matters:** Cooking a meal uses your pantry ingredients (input space) plus the extra bowls and pans you dirty on the counter (auxiliary space). In-place algorithms cook right in the original pot so you barely dirty any extra dishes. *Real-world use:* Mobile apps, embedded microcontrollers, and large-scale data pipelines often hit out-of-memory (OOM) crashes before they hit CPU limits if auxiliary space is O(n) or O(n^2) unnecessarily.

**Core Concept:** **Total Space Complexity** equals Input Space + **Auxiliary Space** (extra memory allocated by your algorithm). In DSA, we usually report Auxiliary Space. Don't forget **call stack space**: a recursive function that recurses to depth $d$ uses $O(d)$ stack frames even if it allocates no lists.

**Visual Trace Spec (`call-stack-memory`):**

* Step 1 — **Iterative Sum**: 1 stack frame (`total`, `i`) -> O(1) auxiliary space.
* Step 2 — **Recursive Sum(4)**: Stack grows: sum(4) -> sum(3) -> sum(2) -> sum(1) -> sum(0) (depth 5).
* Step 3 — **Unwind Stack**: Peak auxiliary space = O(n) frames.

**Syntax & Code Example:**

```python
def copy_double(arr):
    # O(n) auxiliary space: allocates a brand-new list
    return [x * 2 for x in arr]

def inplace_double(arr):
    # O(1) auxiliary space: mutates existing list
    for i in range(len(arr)):
        arr[i] *= 2
    return arr

a = [1, 2, 3]
print(copy_double(a), inplace_double(a))
```

* Line 3: List comprehension allocates `n` new slots -> O(n) auxiliary space.
* Line 7: Loop index `i` is the only extra variable -> O(1) auxiliary space.
* Line 8: Mutates `arr[i]` directly in place.

**Common Mistake — Forgetting that slicing `arr[1:]` in recursion creates O(n^2) total copies:** In Python, `arr[1:]` allocates a brand-new list slice on every recursive call, blowing both time and space up to O(n^2).

```python
# Avoid:
def sum_bad(arr):
    if not arr: return 0
    return arr[0] + sum_bad(arr[1:])  # Copies n-1, n-2... elements!
# Use:
def sum_good(arr, idx=0):
    if idx == len(arr): return 0
    return arr[idx] + sum_good(arr, idx + 1)  # O(n) stack, 0 copies
```

**Quick Check (Active Recall):**

1. What is the auxiliary space complexity of a recursive function that computes `factorial(n)` without tail-call optimization? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n^2)\
   *Answer:* **C** — Python does not optimize tail recursion, so `n` stack frames stay live simultaneously -> `O(n)` auxiliary space.
2. Which operation is O(1) auxiliary space on a Python list `arr` of size `n`? — (A) `b = arr[:]` | (B) `arr.reverse()` | (C) `b = arr[::-1]` | (D) `b = sorted(arr)`\
   *Answer:* **B** — `arr.reverse()` reverses the list in place using constant extra memory; slicing and `sorted()` allocate a new O(n) list.

**Graduated Coding Practice:**

* **\[Easy\] O(1)-Space Running Max:** Given `n` integers, compute the maximum value without creating any extra list or copying the array. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Single integer maximum. Constraints: 1 <= n <= 10^5, -10^9 <= arr\[i\] <= 10^9.)*
  * Sample 1: Input `5 / -3 7 2 9 1` -> Output `9`
  * Sample 2: Input `3 / -10 -5 -20` -> Output `-5`
  * *Hints:* Initialize `best = arr[0]`. | Update `best` in one pass.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) best = arr\[0\] for x in arr\[1:\]: if x > best: best = x print(best)

````
- **[Medium] O(1)-Space Fibonacci:** Compute the `n`-th Fibonacci number (`F(0)=0, F(1)=1`) in `O(n)` time and `O(1)` auxiliary space. *(Input: Single integer `n`. Output: `F(n)`. Constraints: 0 <= n <= 80.)*
- Sample 1: Input `7` -> Output `13`
- Sample 2: Input `0` -> Output `0`
- *Hints:* Keep only `a, b = 0, 1`. | Update `a, b = b, a + b` `n` times.
```python
n = int(input())
a, b = 0, 1
for _ in range(n):
  a, b = b, a + b
print(a)
````

* **\[Hard\] In-Place Zero Mover:** Move all `0`s in an array to the end while keeping the relative order of non-zero elements, using `O(1)` auxiliary space. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Modified array as space-separated integers. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 / 0 1 0 3 12` -> Output `1 3 12 0 0`
  * Sample 2: Input `4 / 0 0 0 5` -> Output `5 0 0 0`
  * *Hints:* Maintain a `write` pointer starting at 0. | Copy non-zero elements to `arr[write]` and fill the remainder with `0`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) write = 0 for x in arr: if x != 0: arr\[write\] = x write += 1 for i in range(write, n): arr\[i\] = 0 print(\*arr)

````
**Debugging Drill (Spot & Fix the Bug):** This recursive array sum works for small lists but hits O(n^2) memory because of list slicing.
```python
def rec_sum(arr):
  if len(arr) == 0:
      return 0
  return arr[0] + rec_sum(arr[1:])
````

*Fix & Explanation:* Passing an index `i` avoids allocating `n` copied sublists, reducing space from O(n^2) to O(n) stack frames.

### LDSA-1.5: Dynamic Arrays & Amortized Complexity Analysis

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Explain how geometric resizing (2x capacity doubling) achieves O(1) amortized append time in dynamic arrays.

**Why It Matters:** Imagine buying a binder for trading cards. If you buy a binder with just 1 extra slot every time it fills up, you spend all day moving cards. If you double the binder's size whenever it fills, moving cards happens so rarely that the average effort per card stays tiny. *Real-world use:* Python's `list`, C++'s `std::vector`, Java's `ArrayList`, and Rust's `Vec` all use geometric growth to give O(1) amortized `append`/`push_back`.

**Core Concept:** A **dynamic array** wraps a fixed-capacity buffer. When `size == capacity`, it allocates a new buffer of size `2 * capacity`, copies all elements ($O(n)$), and inserts the new item. Across $n$ appends, total copies equal $1 + 2 + 4 + \dots + n/2 < n$, so total work for $n$ appends is $< 2n$, giving **$O(1)$ amortized** cost per append (even though a single resize costs $O(n)$). Growing by a constant $+k$ instead of $\times 2$ degrades $n$ appends to $O(n^2)$!

**Visual Trace Spec (`dynamic-array-resizing`):**

* Step 1 — **Appends 1..2**: cap=1 -> resize to cap=2 (1 copy). Total copies=1.
* Step 2 — **Appends 3..4**: cap=2 -> resize to cap=4 (2 copies). Total copies=3.
* Step 3 — **Appends 5..8**: cap=4 -> resize to cap=8 (4 copies). Total copies=7 < 8 -> O(1) amortized!

**Syntax & Code Example:**

```python
def simulate_doubling(n):
    cap = 1
    size = 0
    total_copies = 0
    for _ in range(n):
        if size == cap:
            total_copies += size
            cap *= 2
        size += 1
    return cap, total_copies

print("n=16 -> cap, copies:", simulate_doubling(16))
```

* Line 2: Starts with initial capacity 1.
* Line 6: When full, copies `size` existing elements and doubles `cap`.
* Line 9: Appends the new element in O(1).
* Line 12: For `n=16`, total copies = 1+2+4+8 = 15, less than `n`.

**Common Mistake — Growing capacity by a fixed constant (+10) instead of multiplying:** Additive growth triggers `n/10` resizes copying `10 + 20 + 30 + ... + n = O(n^2)` elements.

```python
# Avoid:
if size == cap:
    cap += 10  # Leads to O(n^2) total copies across n appends!
# Use:
if size == cap:
    cap *= 2   # Geometric growth -> O(n) total copies, O(1) amortized
```

**Quick Check (Active Recall):**

1. If a dynamic array starts at capacity 1 and doubles whenever full, how many total element copies happen during 32 appends? — (A) 32 | (B) 31 | (C) 64 | (D) 1024\
   *Answer:* **B** — Resizes occur at sizes 1, 2, 4, 8, and 16: `1 + 2 + 4 + 8 + 16 = 31` copies.
2. What is the worst-case time of a SINGLE `append()` on a dynamic array, vs its amortized time? — (A) Worst O(1), Amortized O(n) | (B) Worst O(n), Amortized O(1) | (C) Both O(n) | (D) Both O(log n)\
   *Answer:* **B** — A single append that triggers resizing takes `O(n)` to copy elements, but amortized over `n` appends it is `O(1)`.

**Graduated Coding Practice:**

* **\[Easy\] Doubling Resize Counter:** Starting with capacity `1` and size `0`, simulate `n` appends with 2x doubling and print `final_capacity total_copies`. *(Input: Single integer `n`. Output: Two space-separated integers: `final_capacity` and `total_copies`. Constraints: 1 <= n <= 10^6.)*
  * Sample 1: Input `5` -> Output `8 7`
  * Sample 2: Input `1` -> Output `1 0`
  * *Hints:* Track `cap = 1`, `size = 0`, `copies = 0`. | Double `cap` before incrementing `size` when `size == cap`.

  ```python
  
  ```

n = int(input()) cap = 1 size = 0 copies = 0 for \_ in range(n): if size == cap: copies += size cap \*= 2 size += 1 print(cap, copies)

````
- **[Medium] Additive vs Geometric Cost Ratio:** For `n` appends starting at capacity `k`, compute total copies under additive growth (`cap += k`) vs geometric growth (`cap *= 2`) and print both. *(Input: Two integers `n k`. Output: Two integers: `additive_copies geometric_copies`. Constraints: 1 <= k <= 100, 1 <= n <= 10000.)*
- Sample 1: Input `10 2` -> Output `20 14`
- Sample 2: Input `5 5` -> Output `0 0`
- *Hints:* Run two simple loops simulating `cap += k` and `cap *= 2`.
```python
def sim(n, k, geometric):
  cap, size, copies = k, 0, 0
  for _ in range(n):
      if size == cap:
          copies += size
          cap = cap * 2 if geometric else cap + k
      size += 1
  return copies

n, k = map(int, input().split())
print(sim(n, k, False), sim(n, k, True))
````

* **\[Hard\] Shrink-on-Quarter Dynamic Array:** Simulate a dynamic array starting with `cap = 1`, `size = 0`. On `PUSH`, double `cap` if `size == cap`, then `size += 1`. On `POP` (if `size > 0`), `size -= 1`, and if `cap > 1` and `size <= cap // 4`, halve `cap`. Print final `size cap`. *(Input: Line 1: `q`. Next `q` lines: `PUSH` or `POP`. Output: `size cap`. Constraints: 1 <= q <= 10^5.)*
  * Sample 1: Input `6 / PUSH / PUSH / PUSH / PUSH / POP / POP` -> Output `2 4`
  * Sample 2: Input `7 / PUSH / PUSH / PUSH / PUSH / POP / POP / POP` -> Output `1 2`
  * *Hints:* Halve capacity only when `cap > 1 and size <= cap // 4`. | Ignore `POP` if `size == 0`.

  ```python
  
  ```

q = int(input()) size, cap = 0, 1 for \_ in range(q): op = input().strip() if op == "PUSH": if size == cap: cap \*= 2 size += 1 elif op == "POP" and size > 0: size -= 1 if cap > 1 and size <= cap // 4: cap //= 2 print(size, cap)

````
**Debugging Drill (Spot & Fix the Bug):** Why does shrinking at `size == cap // 2` cause O(n) per operation under alternating PUSH/POP?
```python
# At size=8, cap=8:
# PUSH -> resizes to cap=16 (8 copies)
# POP  -> if shrink at cap//2, shrinks to cap=8 (8 copies)
# Repeat -> O(n) every single step!
````

*Fix & Explanation:* Shrinking at 1/2 creates a boundary thrashing loop; shrinking at 1/4 guarantees a buffer of O(cap) operations between resizes.

### LDSA-1.6: Recursion Complexity & Reading Problem Constraints

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Use input size constraints (like n <= 10^5) to select a feasible target time complexity before writing code.

**Why It Matters:** Before building a bridge, an engineer checks the weight limit first. In DSA, reading the input constraint `n` tells you immediately whether an `O(n^2)` solution will pass or time out (TLE). *Real-world use:* Technical interviews, competitive programming, and production SLA budgeting all start with back-of-the-envelope operation estimates (\~10^7–10^8 simple ops per second).

**Core Concept:** A typical CPU or Pyodide sandbox runs roughly $10^7$ to $10^8$ basic operations per second. Mapping input size $n$ to target complexity: $n \le 20 \implies O(2^n)$, $n \le 500 \implies O(n^3)$, $n \le 5{,}000 \implies O(n^2)$, $n \le 10^5 \implies O(n \log n)$ or $O(n)$, $n \le 10^9 \implies O(\log n)$ or $O(1)$. For recursion, draw the recursion tree: total work = (work per level) $\times$ (number of levels).

**Visual Trace Spec (`constraint-complexity-matrix`):**

* Step 1 — **Check n = 10^5**: n^2 = 10^10 ops (TLE!). Need O(n log n) \~ 1.7e6 ops or O(n).
* Step 2 — **Check n = 10^12**: Even O(n) is too slow! Need O(sqrt(n)), O(log n), or O(1).
* Step 3 — **Recursion Tree (Binary Split)**: T(n) = 2T(n/2) + n -> log2(n) levels \* n work/level = O(n log n).

**Syntax & Code Example:**

```python
def fast_power(base, exp):
    # T(exp) = T(exp/2) + O(1) -> O(log exp)
    if exp == 0:
        return 1
    half = fast_power(base, exp // 2)
    if exp % 2 == 0:
        return half * half
    return half * half * base

print(fast_power(2, 10))
```

* Line 3: Base case: any number to power 0 is 1.
* Line 5: Single recursive call halves `exp` -> O(log exp) depth.
* Line 7: Squares `half` in O(1) without recomputing `fast_power` twice.

**Common Mistake — Calling `fast_power(base, exp // 2)` twice instead of caching `half`:** Two recursive calls per level create a full binary tree with `2^(log exp) = exp` nodes, erasing the logarithmic speedup.

```python
# Avoid:
return fast_power(base, exp // 2) * fast_power(base, exp // 2)  # O(exp)!
# Use:
half = fast_power(base, exp // 2)
return half * half  # O(log exp)!
```

**Quick Check (Active Recall):**

1. A problem states `n <= 2 * 10^5` with a 1-second time limit. Which complexity is safest? — (A) O(n^2) | (B) O(n^3) | (C) O(n log n) or O(n) | (D) O(2^n)\
   *Answer:* **C** — At `n = 2*10^5`, `n^2 = 4*10^10` (far too slow), whereas `n log n ~ 3.5*10^6` runs comfortably in under a second.
2. What is the time complexity of `fast_power(base, exp)` when `half` is stored in a variable? — (A) O(exp) | (B) O(log exp) | (C) O(exp^2) | (D) O(1)\
   *Answer:* **B** — `exp` halves on every call, giving `O(log exp)` calls and `O(1)` work per call.

**Graduated Coding Practice:**

* **\[Easy\] Modular Fast Power:** Compute `(base ** exp) % mod` using binary exponentiation in `O(log exp)` time. *(Input: Three integers `base exp mod`. Output: Single integer result. Constraints: 0 <= base, exp <= 10^9, 1 <= mod <= 10^9.)*
  * Sample 1: Input `2 10 1000` -> Output `24`
  * Sample 2: Input `3 0 7` -> Output `1`
  * *Hints:* Multiply `res = (res * base) % mod` when `exp % 2 == 1`. | Square `base = (base * base) % mod` and halve `exp //= 2`.

  ```python
  
  ```

base, exp, mod = map(int, input().split()) res = 1 % mod base %= mod while exp > 0: if exp & 1: res = (res \* base) % mod base = (base \* base) % mod exp >>= 1 print(res)

````
- **[Medium] Complexity Tier Advisor:** Given `n`, print the slowest safe Big-O tier: `O(2^n)` if `n <= 20`, `O(n^3)` if `n <= 400`, `O(n^2)` if `n <= 5000`, `O(n log n)` if `n <= 200000`, else `O(log n)`. *(Input: Single integer `n`. Output: Complexity string. Constraints: 1 <= n <= 10^18.)*
- Sample 1: Input `15` -> Output `O(2^n)`
- Sample 2: Input `100000` -> Output `O(n log n)`
- *Hints:* Use an `if / elif / else` ladder in ascending order of `n`.
```python
n = int(input())
if n <= 20:
  print("O(2^n)")
elif n <= 400:
  print("O(n^3)")
elif n <= 5000:
  print("O(n^2)")
elif n <= 200000:
  print("O(n log n)")
else:
  print("O(log n)")
````

* **\[Hard\] Count Divisors in O(sqrt(n)):** Given an integer `n` up to `10^12`, count its positive divisors in `O(sqrt(n))` time. *(Input: Single integer `n`. Output: Count of positive divisors. Constraints: 1 <= n <= 10^12.)*
  * Sample 1: Input `36` -> Output `9`
  * Sample 2: Input `13` -> Output `2`
  * *Hints:* Iterate `d` from `1` while `d * d <= n`. | If `n % d == 0`, add `1` if `d * d == n` else `2`.

  ```python
  
  ```

n = int(input()) count = 0 d = 1 while d \* d <= n: if n % d == 0: count += 1 if d \* d == n else 2 d += 1 print(count)

````
**Debugging Drill (Spot & Fix the Bug):** This divisor counter returns 10 instead of 9 for `n = 36`.
```python
n = 36
cnt = 0
d = 1
while d * d <= n:
  if n % d == 0:
      cnt += 2
  d += 1
print(cnt)
````

*Fix & Explanation:* When `d == 6`, `d` and `n // d` are both 6, so adding 2 double-counts the square root.

### Section 1 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which growth rate grows the FASTEST as `n -> infinity`? — (A) O(n log n) | (B) O(n^2) | (C) O(2^n) | (D) O(n) *(Ans: **C** — Exponential `O(2^n)` overtakes every polynomial like `O(n^2)`.)*
2. What is the time complexity of two sequential `for` loops each running `n` times? — (A) O(n^2) | (B) O(n) | (C) O(log n) | (D) O(1) *(Ans: **B** — `n + n = 2n`, which simplifies to `O(n)`.)*
3. Why does Python's `list.append()` achieve `O(1)` amortized time? — (A) Lists never resize | (B) Capacity grows geometrically so resizes become exponentially rarer | (C) Python uses a linked list | (D) Appends are ignored until print *(Ans: **B** — Geometric resizing ensures total copied elements across `n` appends stay `O(n)`, or `O(1)` amortized.)*
4. What is the auxiliary space complexity of a recursive function with maximum call depth `d` and `O(1)` local variables per call? — (A) O(1) | (B) O(d) | (C) O(d^2) | (D) O(2^d) *(Ans: **B** — Each active recursive frame stays on the call stack until it returns, consuming `O(d)` stack space.)*
5. If `n <= 10^12`, which complexity is guaranteed to time out in a 1-second sandbox? — (A) O(1) | (B) O(log n) | (C) O(sqrt(n)) | (D) O(n) *(Ans: **D** — `10^12` operations takes minutes or hours; `O(sqrt(n)) = 10^6` and `O(log n) ~ 40` pass easily.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Big-O (O) -> Asymptotic upper bound; Big-Omega (Ω) -> Asymptotic lower bound; Amortized O(1) -> Dynamic array append with 2x doubling; Auxiliary Space -> Extra memory excluding input
* *Lego Code-Block Puzzle:* Arrange the blocks to implement O(log exp) recursive fast power. (Correct block order: `[0, 1, 2, 3]`)

**Mini-Project — Algorithmic Complexity Profiler & Constraint Advisor:** Build a Python utility that benchmarks O(1), O(log n), O(n), and O(n^2) routines via operation counters and recommends safe complexities for any given constraint `n`.

* Implement operation-counted versions of sum_formula, linear_scan, binary_halving, and pair_scan.
* Simulate dynamic array resizing under both additive (+10) and geometric (2x) strategies.
* Output a clean comparison table for n = 10, 100, 1000.

## Section 2: Arrays, 2D Matrices & In-Place Transformations

*Basic Certification Tier · Level 1 — Foundation · Easy–Medium · \~115 mins*

### LDSA-2.1: Contiguous Memory Layout, Indexing & Array Traversal Patterns

**Difficulty:** Easy | **Duration:** 14 min | **Objective:** Explain why array indexing is O(1) via base-address arithmetic and write single-pass traversal patterns.

**Why It Matters:** An array is a row of numbered lockers sitting side-by-side. If Locker 0 starts at step 100 and each locker is 4 steps wide, you walk straight to Locker 7 at step `100 + 7 * 4 = 128` without checking Lockers 0–6. *Real-world use:* CPU caches prefetch contiguous memory lines, making arrays the fastest linear container for image pixels, audio buffers, and database column stores.

**Core Concept:** Arrays store elements in **contiguous memory**. Computing the address of element `i` takes one multiplication and one addition: `base_addr + i * element_size`, which is **$O(1)$ random access**. Single-pass traversals let you compute aggregates (min, max, second largest, frequency checks) in $O(n)$ time and $O(1)$ space.

**Visual Trace Spec (`array-memory-strip`):**

* Step 1 — **Allocate Array**: arr = \[12, 45, 7, 30\] at addresses 1000, 1004, 1008, 1012.
* Step 2 — **Direct Lookup arr\[2\]**: Address = 1000 + 2\*4 = 1008 -> value 7 in O(1).
* Step 3 — **Single-Pass Scan**: Track `first` and `second` max across indices 0..3 in O(n).

**Syntax & Code Example:**

```python
def second_largest(arr):
    first = second = float("-inf")
    for x in arr:
        if x > first:
            second = first
            first = x
        elif first > x > second:
            second = x
    return None if second == float("-inf") else second

print(second_largest([12, 45, 7, 45, 30]))
```

* Line 2: Initializes both trackers to negative infinity to handle negative inputs safely.
* Line 5: When a new maximum is found, demotes old `first` to `second`.
* Line 7: Strict `first > x > second` ensures duplicates of `first` don't overwrite `second`.
* Line 11: Returns `30` in one O(n) pass with O(1) space.

**Common Mistake — Allowing duplicate maximums to become the second largest:** Without `x < first`, seeing the maximum value a second time sets `second = first`.

```python
# Avoid:
elif x > second:  # Wrong when x == first (e.g., [45, 45, 30] -> 45!)
# Use:
elif first > x > second:  # Strictly less than first
```

**Quick Check (Active Recall):**

1. Why is accessing `arr[99999]` just as fast as accessing `arr[0]`? — (A) The CPU skips odd indices | (B) Memory address is computed directly as `base + i * size` in O(1) | (C) Arrays are stored as hash maps | (D) Python caches index 99999\
   *Answer:* **B** — Contiguous storage allows direct offset arithmetic in constant time.
2. What does `second_largest([5, 5, 5])` return in the example above? — (A) 5 | (B) 0 | (C) None | (D) -inf\
   *Answer:* **C** — `second` stays `-inf` because no element is strictly smaller than `first`, so it returns `None`.

**Graduated Coding Practice:**

* **\[Easy\] Second Largest Distinct Element:** Given `n` integers, print the second largest distinct integer, or `-1` if none exists. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Second largest distinct integer or `-1`. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 / 12 45 7 45 30` -> Output `30`
  * Sample 2: Input `3 / 9 9 9` -> Output `-1`
  * *Hints:* Track `first` and `second` in one pass. | Check `first > x > second`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) first = second = None for x in arr: if first is None or x > first: if first is not None and x != first: second = first first = x elif x < first and (second is None or x > second): second = x print(-1 if second is None else second)

````
- **[Medium] Leaders in an Array:** An element is a leader if it is strictly greater than all elements to its right (the rightmost element is always a leader). Print all leaders in left-to-right order in `O(n)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Space-separated leaders in original order. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `6 / 16 17 4 3 5 2` -> Output `17 5 2`
- Sample 2: Input `4 / 10 8 6 4` -> Output `10 8 6 4`
- *Hints:* Scan from right to left tracking `max_right`. | Reverse the collected leaders at the end.
```python
n = int(input())
arr = list(map(int, input().split()))
leaders = []
max_right = float("-inf")
for x in reversed(arr):
  if x > max_right:
      leaders.append(x)
      max_right = x
leaders.reverse()
print(*leaders)
````

* **\[Hard\] Max Consecutive Ones After One Flip:** Given a binary array (`0`s and `1`s), find the maximum number of consecutive `1`s if you may flip at most one `0` to `1`. *(Input: Line 1: `n`. Line 2: `n` integers (`0` or `1`). Output: Maximum consecutive `1`s. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `6 / 1 0 1 1 0 1` -> Output `4`
  * Sample 2: Input `4 / 1 1 1 1` -> Output `4`
  * *Hints:* Track `prev_run` (ones before last zero) and `curr_run`. | Best at any zero is `prev_run + 1 + curr_run`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) left = 0 zeros = 0 best = 0 for right, x in enumerate(arr): if x == 0: zeros += 1 while zeros > 1: if arr\[left\] == 0: zeros -= 1 left += 1 best = max(best, right - left + 1) print(best)

````
**Debugging Drill (Spot & Fix the Bug):** This leader finder includes equal elements instead of strictly greater elements.
```python
leaders = []
mx = -10**18
for x in reversed([5, 5, 2]):
  if x >= mx:
      leaders.append(x)
      mx = x
````

*Fix & Explanation:* Changing `>=` to `>` enforces strict inequality so the first `5` is not counted as strictly greater than the second `5`.

### LDSA-2.2: Insertion, Deletion & Shift Costs in Static vs Dynamic Arrays

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Trace element shifting during mid-array insertion/deletion and use swap-with-last for O(1) unordered deletion.

**Why It Matters:** Inserting a person into the front of a packed movie theater row forces everyone else to stand up and scoot down one seat—that's O(n) shifting. Sitting at the empty end seat costs O(1). *Real-world use:* Game engines use swap-with-last deletion on particle arrays to remove expired particles in O(1) time without shifting thousands of elements.

**Core Concept:** Inserting or deleting at index `k` in an array of size `n` requires shifting `n - k` elements to keep storage contiguous: $O(n)$ in the worst case (front, `k = 0`) and $O(1)$ at the end (`k = n`). When element order does *not* matter, **swap-with-last deletion** overwrites `arr[k] = arr[-1]` and pops the tail in **$O(1)$**!

**Visual Trace Spec (`array-shift-trace`):**

* Step 1 — **Insert 99 at idx 1**: \[10, 20, 30, 40\] -> shift 40, 30, 20 right -> \[10, 99, 20, 30, 40\] (3 shifts).
* Step 2 — **Ordered Delete idx 1**: Shift 20, 30, 40 left -> \[10, 20, 30, 40\] (3 shifts).
* Step 3 — **Unordered Delete idx 1**: Copy 40 to idx 1, pop tail -> \[10, 40, 30\] (0 shifts, O(1)).

**Syntax & Code Example:**

```python
def insert_at(arr, idx, val):
    arr.append(None)
    for i in range(len(arr) - 1, idx, -1):
        arr[i] = arr[i - 1]
    arr[idx] = val

def unordered_delete(arr, idx):
    arr[idx] = arr[-1]
    arr.pop()

data = [10, 20, 30, 40]
insert_at(data, 1, 99)
print("After insert:", data)
unordered_delete(data, 1)
print("After O(1) delete:", data)
```

* Line 3: Shifts from right-to-left (`len-1` down to `idx+1`) so values aren't overwritten.
* Line 5: Places `val` into the opened slot `idx`.
* Line 8: Overwrites `arr[idx]` with the last item and pops in O(1).

**Common Mistake — Shifting left-to-right during insertion (clobbering the whole tail):** Writing `arr[i+1] = arr[i]` forward overwrites `arr[i+1]` before you've saved its original value.

```python
# Avoid:
for i in range(idx, len(arr) - 1):
    arr[i + 1] = arr[i]  # Copies arr[idx] into every slot!
# Use:
for i in range(len(arr) - 1, idx, -1):
    arr[i] = arr[i - 1]  # Shifts safely from right to left
```

**Quick Check (Active Recall):**

1. How many element shifts are needed to delete index `0` from an ordered array of 100 elements? — (A) 0 | (B) 1 | (C) 99 | (D) 100\
   *Answer:* **C** — Elements at indices 1 through 99 (99 elements) must each shift left by 1.
2. When is swap-with-last deletion NOT valid? — (A) When the array has duplicates | (B) When relative order of elements must be preserved | (C) When deleting the last element | (D) When elements are integers\
   *Answer:* **B** — Swap-with-last moves the tail element into the deleted slot, altering element order.

**Graduated Coding Practice:**

* **\[Easy\] Manual Insert & Shift Count:** Insert `val` at 0-based index `idx` in an array of `n` integers and print the new array on line 1 and the number of shifted elements on line 2. *(Input: Line 1: `n idx val`. Line 2: `n` integers. Output: Line 1: updated array. Line 2: shift count. Constraints: 1 <= n <= 10^4, 0 <= idx <= n.)*
  * Sample 1: Input `4 1 99 / 10 20 30 40` -> Output `10 99 20 30 40 / 3`
  * Sample 2: Input `3 3 7 / 1 2 3` -> Output `1 2 3 7 / 0`
  * *Hints:* Shift count is `n - idx`. | Shift backwards from `n` down to `idx + 1`.

  ```python
  
  ```

n, idx, val = map(int, input().split()) arr = list(map(int, input().split())) arr.append(0) shifts = 0 for i in range(n, idx, -1): arr\[i\] = arr\[i - 1\] shifts += 1 arr\[idx\] = val print(\*arr) print(shifts)

````
- **[Medium] Remove All Occurrences In-Place:** Given an array and target `val`, remove all occurrences of `val` in-place in `O(n)` time (no nested shifts!) and print the new length followed by the remaining elements. *(Input: Line 1: `n val`. Line 2: `n` integers. Output: Line 1: `new_len`. Line 2: remaining elements (`EMPTY` if 0). Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `6 3 / 3 2 2 3 5 3` -> Output `3 / 2 2 5`
- Sample 2: Input `3 7 / 7 7 7` -> Output `0 / EMPTY`
- *Hints:* Use a `write` pointer to avoid O(n^2) repeated `.pop(i)` calls.
```python
n, val = map(int, input().split())
arr = list(map(int, input().split()))
w = 0
for x in arr:
  if x != val:
      arr[w] = x
      w += 1
print(w)
print(*arr[:w]) if w else print("EMPTY")
````

* **\[Hard\] O(1) Unordered Pool with Swap-Delete:** Maintain an unordered array pool supporting `ADD x` (appends `x`) and `DEL idx` (O(1) swap-with-last delete at valid `idx`). Print the final array. *(Input: Line 1: `q`. Next `q` lines: `ADD x` or `DEL idx`. Output: Final space-separated elements (`EMPTY` if none). Constraints: 1 <= q <= 10^5.)*
  * Sample 1: Input `5 / ADD 10 / ADD 20 / ADD 30 / ADD 40 / DEL 1` -> Output `10 40 30`
  * Sample 2: Input `3 / ADD 5 / DEL 0 / ADD 9` -> Output `9`
  * *Hints:* On `DEL idx`, set `pool[idx] = pool[-1]` then `pool.pop()`.

  ```python
  
  ```

q = int(input()) pool = \[\] for \_ in range(q): parts = input().split() if parts\[0\] == "ADD": pool.append(int(parts\[1\])) else: idx = int(parts\[1\]) pool\[idx\] = pool\[-1\] pool.pop() print(\*pool) if pool else print("EMPTY")

````
**Debugging Drill (Spot & Fix the Bug):** This loop deletes even numbers while iterating forward, skipping adjacent even numbers.
```python
arr = [2, 4, 5, 6]
for i, x in enumerate(arr):
  if x % 2 == 0:
      arr.pop(i)
print(arr)  # Prints [4, 5] instead of [5]!
````

*Fix & Explanation:* Mutating a list with `.pop(i)` while iterating shifts later elements left, causing the loop to skip the element immediately after each deleted item.

### LDSA-2.3: In-Place Reversal, Array Rotation (3-Reverse Algorithm) & Cyclic Shifts

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Rotate an array by k positions in O(n) time and O(1) auxiliary space using the 3-reverse algorithm.

**Why It Matters:** Rotating a row of books by `k` slots is like flipping the whole shelf upside down, then flipping the first `k` books right-side up, and flipping the remaining `n-k` books right-side up—zero extra shelf space needed! *Real-world use:* Circular audio buffers, carousel UI components, and text-editor block moves rely on in-place rotation to avoid allocating temporary copies.

**Core Concept:** To **right-rotate** an array of length $n$ by $k$ positions in $O(n)$ time and $O(1)$ space: first normalize $k = k \bmod n$. Then apply the **3-Reverse Algorithm**: (1) reverse `[0, n-1]`, (2) reverse `[0, k-1]`, (3) reverse `[k, n-1]`. Each element moves at most twice!

**Visual Trace Spec (`array-rotation-reversals`):**

* Step 1 — **Start (k=2)**: \[1, 2, 3, 4, 5\], k = 2 % 5 = 2.
* Step 2 — **Reverse All \[0..4\]**: \[5, 4, 3, 2, 1\].
* Step 3 — **Reverse \[0..1\] & \[2..4\]**: \[4, 5, 3, 2, 1\] -> \[4, 5, 1, 2, 3\]. Done in O(1) space!

**Syntax & Code Example:**

```python
def reverse_range(arr, left, right):
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1

def rotate_right(arr, k):
    n = len(arr)
    if n == 0:
        return
    k %= n
    reverse_range(arr, 0, n - 1)
    reverse_range(arr, 0, k - 1)
    reverse_range(arr, k, n - 1)

a = [1, 2, 3, 4, 5]
rotate_right(a, 2)
print(a)
```

* Line 2: Two-pointer swap reverses `[left..right]` in place.
* Line 11: `k %= n` handles `k >= n` safely.
* Line 12: Three calls to `reverse_range` complete the rotation in O(n) time and O(1) space.

**Common Mistake — Forgetting `k %= n` when `k > n`:** Without modulo normalization, `k - 1` points past the end of the array.

```python
# Avoid:
reverse_range(arr, 0, k - 1)  # IndexError if k > len(arr)!
# Use:
k %= len(arr)
reverse_range(arr, 0, k - 1)
```

**Quick Check (Active Recall):**

1. What is `[10, 20, 30, 40]` after right-rotating by `k = 6`? — (A) \[10, 20, 30, 40\] | (B) \[30, 40, 10, 20\] | (C) \[20, 30, 40, 10\] | (D) \[40, 10, 20, 30\]\
   *Answer:* **B** — `6 % 4 = 2`, so the last 2 elements `[30, 40]` wrap to the front.
2. How do you LEFT-rotate an array of length `n` by `k` using `rotate_right`? — (A) Call `rotate_right(arr, n - (k % n))` | (B) Call `rotate_right(arr, k + 1)` | (C) Reverse only once | (D) Not possible\
   *Answer:* **A** — Left-rotating by `k` is identical to right-rotating by `n - (k % n)`.

**Graduated Coding Practice:**

* **\[Easy\] In-Place Subarray Reverse:** Given an array and indices `L` and `R` (0-based, inclusive), reverse `arr[L..R]` in place. *(Input: Line 1: `n L R`. Line 2: `n` integers. Output: Updated array. Constraints: 1 <= n <= 10^5, 0 <= L <= R < n.)*
  * Sample 1: Input `5 1 3 / 10 20 30 40 50` -> Output `10 40 30 20 50`
  * Sample 2: Input `4 0 3 / 1 2 3 4` -> Output `4 3 2 1`
  * *Hints:* Swap `arr[L]` and `arr[R]` while `L < R`.

  ```python
  
  ```

n, L, R = map(int, input().split()) arr = list(map(int, input().split())) while L < R: arr\[L\], arr\[R\] = arr\[R\], arr\[L\] L += 1 R -= 1 print(\*arr)

````
- **[Medium] Right Rotate by K (O(1) Space):** Right-rotate an array of `n` integers by `k` positions using the 3-reverse algorithm. *(Input: Line 1: `n k`. Line 2: `n` integers. Output: Rotated array. Constraints: 1 <= n <= 10^5, 0 <= k <= 10^9.)*
- Sample 1: Input `5 2 / 1 2 3 4 5` -> Output `4 5 1 2 3`
- Sample 2: Input `4 7 / 10 20 30 40` -> Output `20 30 40 10`
- *Hints:* Normalize `k %= n` first. | Reverse `[0, n-1]`, `[0, k-1]`, `[k, n-1]`.
```python
n, k = map(int, input().split())
arr = list(map(int, input().split()))
k %= n
def rev(l, r):
  while l < r:
      arr[l], arr[r] = arr[r], arr[l]
      l += 1
      r -= 1
rev(0, n - 1)
rev(0, k - 1)
rev(k, n - 1)
print(*arr)
````

* **\[Hard\] Check if Array is Sorted & Rotated:** Return `YES` if an array could be obtained by rotating a non-decreasing sorted array (by 0 or more positions), else `NO`. *(Input: Line 1: `n`. Line 2: `n` integers. Output: `YES` or `NO`. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 / 3 4 5 1 2` -> Output `YES`
  * Sample 2: Input `4 / 2 1 3 4` -> Output `NO`
  * *Hints:* Count circular drops where `arr[i] > arr[(i + 1) % n]`. | A sorted rotated array has at most 1 circular drop.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) drops = sum(1 for i in range(n) if arr\[i\] > arr\[(i + 1) % n\]) print("YES" if drops <= 1 else "NO")

````
**Debugging Drill (Spot & Fix the Bug):** This rotation helper fails when `n == 0` with `ZeroDivisionError`.
```python
def rotate(arr, k):
  k %= len(arr)
  return arr[-k:] + arr[:-k]
````

*Fix & Explanation:* Both `k % 0` (ZeroDivisionError) and `arr[-0:]` (which returns the full array twice when `k == 0`) must be guarded.

### LDSA-2.4: Prefix Sums & Difference Arrays for O(1) Range Queries

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Precompute prefix sums to answer range-sum queries in O(1) and use difference arrays for O(1) range updates.

**Why It Matters:** A car's odometer records total kilometers driven from the start. To know how far you drove between hour 2 and hour 5, you don't re-drive the road—you just subtract `odometer[5] - odometer[2]` in one step! *Real-world use:* Financial dashboards (revenue between any two dates), telemetry rollups, and booking calendars (flight seat occupancy) rely on prefix sums and difference arrays.

**Core Concept:** Build a 1-indexed **prefix sum** array `pref` of size `n + 1` with `pref[0] = 0` and `pref[i + 1] = pref[i] + arr[i]`. Then any inclusive range sum `sum(arr[L..R])` equals **`pref[R + 1] - pref[L]`** in $O(1)$ time! Conversely, a **difference array** `diff` lets you add `val` to every element in `[L..R]` in $O(1)$ via `diff[L] += val; diff[R + 1] -= val`, then reconstruct the final array with one prefix-sum pass.

**Visual Trace Spec (`prefix-sum-strip`):**

* Step 1 — **Input Array**: arr = \[3, 1, 4, 2, 5\]
* Step 2 — **Build Prefix Sums**: pref = \[0, 3, 4, 8, 10, 15\] (O(n) once).
* Step 3 — **Query \[1..3\]**: pref\[4\] - pref\[1\] = 10 - 3 = 7 (= 1 + 4 + 2) in O(1)!

**Syntax & Code Example:**

```python
arr = [3, 1, 4, 2, 5]
pref = [0] * (len(arr) + 1)
for i, x in enumerate(arr):
    pref[i + 1] = pref[i] + x

def range_sum(L, R):
    return pref[R + 1] - pref[L]

print(range_sum(1, 3), range_sum(0, 4))
```

* Line 2: Allocates `n + 1` slots with `pref[0] = 0`.
* Line 4: Accumulates running sum in one O(n) pass.
* Line 7: Answers any inclusive query `[L, R]` in O(1) without special-casing `L == 0`.

**Common Mistake — Off-by-one error: `pref[R] - pref[L]` instead of `pref[R + 1] - pref[L]`:** With 1-indexed padding (`pref[0] = 0`), `pref[k]` holds the sum of the first `k` elements (`arr[0..k-1]`).

```python
# Avoid:
return pref[R] - pref[L]  # Excludes arr[R]!
# Use:
return pref[R + 1] - pref[L]  # Includes arr[L] through arr[R]
```

**Quick Check (Active Recall):**

1. If `arr = [2, 5, 1, 4]`, what is `pref` with leading zero padding? — (A) \[2, 7, 8, 12\] | (B) \[0, 2, 7, 8, 12\] | (C) \[0, 2, 5, 1, 4\] | (D) \[12, 10, 5, 4, 0\]\
   *Answer:* **B** — Each entry accumulates the previous sum starting from `pref[0] = 0`.
2. To add `+10` to indices `L=2..R=4` using a difference array `diff`, which two updates do you perform? — (A) `diff[2] += 10; diff[4] -= 10` | (B) `diff[2] += 10; diff[5] -= 10` | (C) `diff[1] += 10; diff[4] -= 10` | (D) `diff[2] = 10; diff[5] = 0`\
   *Answer:* **B** — The `+10` starts at `L=2` and cancels out right AFTER `R=4`, i.e., at `R + 1 = 5`.

**Graduated Coding Practice:**

* **\[Easy\] Fast Range Sum Queries:** Given an array of `n` integers and `q` queries `[L, R]` (0-based inclusive), print the sum of each range. *(Input: Line 1: `n q`. Line 2: `n` integers. Next `q` lines: `L R`. Output: One sum per query. Constraints: 1 <= n, q <= 10^5.)*
  * Sample 1: Input `5 2 / 3 1 4 2 5 / 1 3 / 0 4` -> Output `7 / 15`
  * Sample 2: Input `3 2 / -5 10 -3 / 0 0 / 1 2` -> Output `-5 / 7`
  * *Hints:* Build `pref` of length `n + 1` once. | Answer each query with `pref[R + 1] - pref[L]`.

  ```python
  
  ```

n, q = map(int, input().split()) arr = list(map(int, input().split())) pref = \[0\] \* (n + 1) for i, x in enumerate(arr): pref\[i + 1\] = pref\[i\] + x for \_ in range(q): L, R = map(int, input().split()) print(pref\[R + 1\] - pref\[L\])

````
- **[Medium] Equilibrium (Pivot) Index:** Find the leftmost index `i` where the sum of elements strictly left of `i` equals the sum strictly right of `i`, or `-1` if none exists. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Leftmost pivot index or `-1`. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `6 / 1 7 3 6 5 6` -> Output `3`
- Sample 2: Input `3 / 1 2 3` -> Output `-1`
- *Hints:* `right_sum = total - left_sum - arr[i]`. | Check `left_sum == right_sum` before adding `arr[i]`.
```python
n = int(input())
arr = list(map(int, input().split()))
total = sum(arr)
left_sum = 0
ans = -1
for i, x in enumerate(arr):
  if left_sum == total - left_sum - x:
      ans = i
      break
  left_sum += x
print(ans)
````

* **\[Hard\] Difference Array Range Additions:** Start with `n` zeros. Apply `u` updates `L R val` adding `val` to every index in `[L..R]` (0-based inclusive), then print the final array in `O(n + u)` time. *(Input: Line 1: `n u`. Next `u` lines: `L R val`. Output: Final `n` space-separated integers. Constraints: 1 <= n, u <= 10^5.)*
  * Sample 1: Input `5 2 / 1 3 10 / 2 4 5` -> Output `0 10 15 15 5`
  * Sample 2: Input `4 2 / 0 3 2 / 0 0 -2` -> Output `0 2 2 2`
  * *Hints:* Allocate `diff = [0] * (n + 1)`. | For each update: `diff[L] += val; diff[R + 1] -= val`.

  ```python
  
  ```

n, u = map(int, input().split()) diff = \[0\] \* (n + 1) for \_ in range(u): L, R, val = map(int, input().split()) diff\[L\] += val diff\[R + 1\] -= val res = \[\] run = 0 for i in range(n): run += diff\[i\] res.append(run) print(\*res)

````
**Debugging Drill (Spot & Fix the Bug):** This difference array update crashes with `IndexError` when `R == n - 1`.
```python
n = 4
diff = [0] * n
L, R, val = 1, 3, 5
diff[L] += val
diff[R + 1] -= val
````

*Fix & Explanation:* Allocating `n + 1` elements lets `diff[R + 1]` safely write to index `n` without needing an extra bounds check.

### LDSA-2.5: Two Pointers: Opposite-Ends Convergence & Sorted Pair Search

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Eliminate nested loops on sorted arrays by converging left and right pointers in O(n) time.

**Why It Matters:** Finding two books whose prices add up to \$50 on a price-sorted shelf: put your left finger on the cheapest book and right finger on the priciest. Too expensive? Move right finger left. Too cheap? Move left finger right. *Real-world use:* Sorted join merging, palindrome verification, container-area optimization, and 3-Sum financial reconciliation.

**Core Concept:** On a **sorted** array, two pointers starting at `left = 0` and `right = n - 1` can eliminate an entire row or column of candidate pairs at every step. If `arr[left] + arr[right] > target`, moving `right -= 1` decreases the sum; if `< target`, moving `left += 1` increases it. Total pointer moves are at most `n`, turning $O(n^2)$ brute force into **$O(n)$ time and $O(1)$ space**.

**Visual Trace Spec (`two-pointer-scanner`):**

* Step 1 — **Start (target=11)**: arr=\[1, 3, 4, 7, 10\], L=0(1), R=4(10) -> sum=11 == target!
* Step 2 — **If target=10**: L=0(1), R=4(10): 11 > 10 -> R-- to R=3(7).
* Step 3 — **Converge**: L=0(1), R=3(7): 8 < 10 -> L++ to L=1(3). 3+7=10 FOUND!

**Syntax & Code Example:**

```python
def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target:
            return (left, right)
        elif s < target:
            left += 1
        else:
            right -= 1
    return (-1, -1)

print(two_sum_sorted([1, 3, 4, 7, 10], 10))
```

* Line 2: Places `left` at smallest value and `right` at largest value.
* Line 3: `left < right` ensures we never pair an element with itself.
* Line 8: Sum too small -> advance `left` to increase sum.
* Line 10: Sum too large -> retreat `right` to decrease sum.

**Common Mistake — Using `while left <= right` when elements must be distinct indices:** If `target == 2 * arr[i]`, allowing `left == right` falsely reports `(i, i)` as a valid pair.

```python
# Avoid:
while left <= right:  # Pairs arr[left] with itself!
# Use:
while left < right:   # Guarantees two distinct indices
```

**Quick Check (Active Recall):**

1. Why does opposite-ends Two Sum require the input array to be sorted? — (A) Sorted arrays use less RAM | (B) Sorting guarantees `left += 1` increases the sum and `right -= 1` decreases it | (C) Python only allows two pointers on sorted lists | (D) Unsorted arrays cannot be indexed\
   *Answer:* **B** — Monotonic order is what makes it safe to discard the current extreme without missing any valid pair.
2. What is the time and auxiliary space complexity of `two_sum_sorted`? — (A) O(n^2) time, O(1) space | (B) O(n) time, O(1) space | (C) O(n log n) time, O(n) space | (D) O(log n) time, O(1) space\
   *Answer:* **B** — Each step moves either `left` or `right` inward, doing at most `n - 1` steps with two integer variables.

**Graduated Coding Practice:**

* **\[Easy\] Alphanumeric Palindrome Check:** Given a string, ignore non-alphanumeric characters and case, and print `YES` if it is a palindrome, else `NO`. *(Input: One line string `s`. Output: `YES` or `NO`. Constraints: 1 <= len(s) <= 10^5.)*
  * Sample 1: Input `A man, a plan, a canal: Panama` -> Output `YES`
  * Sample 2: Input `race a car` -> Output `NO`
  * *Hints:* Skip non-alphanumeric chars using `.isalnum()`. | Compare `s[l].lower()` and `s[r].lower()`.

  ```python
  
  ```

s = input() l, r = 0, len(s) - 1 ok = True while l < r: while l < r and not s\[l\].isalnum(): l += 1 while l < r and not s\[r\].isalnum(): r -= 1 if s\[l\].lower() != s\[r\].lower(): ok = False break l += 1 r -= 1 print("YES" if ok else "NO")

````
- **[Medium] Container With Most Water:** Given `n` vertical bar heights, pick two bars `(i, j)` maximizing `(j - i) * min(h[i], h[j])` in `O(n)` time. *(Input: Line 1: `n`. Line 2: `n` non-negative integers. Output: Maximum water area. Constraints: 2 <= n <= 10^5.)*
- Sample 1: Input `9 / 1 8 6 2 5 4 8 3 7` -> Output `49`
- Sample 2: Input `2 / 1 1` -> Output `1`
- *Hints:* Always move the pointer at the SHORTER bar inward. | Moving the taller bar can never increase `min(h[l], h[r])` while width shrinks.
```python
n = int(input())
h = list(map(int, input().split()))
l, r = 0, n - 1
best = 0
while l < r:
  area = (r - l) * min(h[l], h[r])
  if area > best:
      best = area
  if h[l] < h[r]:
      l += 1
  else:
      r -= 1
print(best)
````

* **\[Hard\] Count Unique 3-Sum Triplets Equal to Zero:** Given `n` integers, count the number of unique value triplets `(a, b, c)` (`a <= b <= c`) whose sum is `0` in `O(n^2)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Count of unique zero-sum triplets. Constraints: 3 <= n <= 2000.)*
  * Sample 1: Input `6 / -1 0 1 2 -1 -4` -> Output `2`
  * Sample 2: Input `4 / 0 0 0 0` -> Output `1`
  * *Hints:* Sort `arr` first. | Fix `i` and run opposite-ends two pointers on `i+1..n-1`.

  ```python
  
  ```

n = int(input()) arr = sorted(map(int, input().split())) count = 0 for i in range(n - 2): if i > 0 and arr\[i\] == arr\[i - 1\]: continue l, r = i + 1, n - 1 while l < r: s = arr\[i\] + arr\[l\] + arr\[r\] if s == 0: count += 1 l += 1 r -= 1 while l < r and arr\[l\] == arr\[l - 1\]: l += 1 while l < r and arr\[r\] == arr\[r + 1\]: r -= 1 elif s < 0: l += 1 else: r -= 1 print(count)

````
**Debugging Drill (Spot & Fix the Bug):** This Container With Most Water loop moves the taller bar instead of the shorter bar and misses the optimal answer.
```python
if h[l] > h[r]:
  l += 1
else:
  r -= 1
````

*Fix & Explanation:* The water height is bottlenecked by the shorter bar, so only moving the shorter bar can potentially find a taller bar that compensates for the smaller width.

### LDSA-2.6: Same-Direction Writer Pointer & Dutch National Flag (3-Way Partitioning)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Implement same-direction read/write compaction and Dijkstra's 3-way Dutch National Flag partition in one pass.

**Why It Matters:** Sorting red, white, and blue marbles into three zones on a table in one sweep: red goes to the left bin, blue goes to the right bin, and white stays in the middle. *Real-world use:* 3-way partitioning makes Quick Sort run in O(n) on arrays full of duplicate keys (standard in Java's Dual-Pivot Quicksort) and powers in-place deduplication.

**Core Concept:** Two pointers moving in the **same direction** (`read` scouts ahead, `write` marks the next kept slot) compact sorted arrays in $O(n)$ time and $O(1)$ space. For 3-way partitioning (**Dutch National Flag**), maintain three invariants: `[0..low-1]` = 0s, `[low..mid-1]` = 1s, `[mid..high]` = unknown, `[high+1..n-1]` = 2s. Note: when swapping `mid` with `high`, do **not** increment `mid` because the incoming value from `high` is still uninspected!

**Visual Trace Spec (`dnf-three-way-partition`):**

* Step 1 — **Start**: \[2, 0, 2, 1, 1, 0\], low=0, mid=0, high=5.
* Step 2 — **arr\[mid\]==2**: Swap mid(0) & high(5) -> \[0, 0, 2, 1, 1, 2\], high=4 (mid stays 0!).
* Step 3 — **Finish**: After mid > high: \[0, 0, 1, 1, 2, 2\] in one pass!

**Syntax & Code Example:**

```python
def sort_colors(arr):
    low, mid, high = 0, 0, len(arr) - 1
    while mid <= high:
        if arr[mid] == 0:
            arr[low], arr[mid] = arr[mid], arr[low]
            low += 1
            mid += 1
        elif arr[mid] == 1:
            mid += 1
        else:
            arr[mid], arr[high] = arr[high], arr[mid]
            high -= 1
    return arr

print(sort_colors([2, 0, 2, 1, 1, 0]))
```

* Line 2: Initializes `low=0`, `mid=0`, `high=n-1`.
* Line 5: Places `0` in the left zone; both `low` and `mid` advance.
* Line 9: `1` belongs in the middle zone; advance `mid`.
* Line 11: Swaps `2` to the right zone and decrements `high` WITHOUT advancing `mid`.

**Common Mistake — Incrementing `mid += 1` after swapping with `high` in Dutch National Flag:** The element brought from `arr[high]` could be a `0` or another `2`; advancing `mid` leaves it unsorted in the middle.

```python
# Avoid:
else:
    arr[mid], arr[high] = arr[high], arr[mid]
    high -= 1
    mid += 1  # BUG: skips inspecting the element swapped from high!
# Use:
else:
    arr[mid], arr[high] = arr[high], arr[mid]
    high -= 1  # Re-check arr[mid] on next iteration
```

**Quick Check (Active Recall):**

1. In Dutch National Flag, why IS it safe to increment `mid` after swapping `arr[low]` and `arr[mid]`? — (A) `arr[low]` is guaranteed to be a 1 (or `low == mid`) | (B) `arr[low]` is always 2 | (C) It is not safe | (D) Because `high` moves too\
   *Answer:* **A** — Everything in `[low..mid-1]` has already been inspected and is guaranteed to be `1`.
2. What is the time and auxiliary space complexity of `sort_colors`? — (A) O(n log n) time, O(n) space | (B) O(n) time, O(1) space | (C) O(n^2) time, O(1) space | (D) O(n) time, O(n) space\
   *Answer:* **B** — Every iteration shrinks the unknown region `high - mid + 1` by 1, using only 3 index variables.

**Graduated Coding Practice:**

* **\[Easy\] Remove Duplicates from Sorted Array:** Given a sorted array of `n` integers, deduplicate it in place and print the new length followed by the unique elements. *(Input: Line 1: `n`. Line 2: `n` sorted integers. Output: Line 1: `k`. Line 2: `k` unique integers. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `7 / 1 1 2 2 2 3 4` -> Output `4 / 1 2 3 4`
  * Sample 2: Input `3 / 5 5 5` -> Output `1 / 5`
  * *Hints:* Start `write = 1` and scan `read` from `1` to `n-1`. | Write whenever `arr[read] != arr[write - 1]`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) w = 1 for r in range(1, n): if arr\[r\] != arr\[w - 1\]: arr\[w\] = arr\[r\] w += 1 print(w) print(\*arr\[:w\])

````
- **[Medium] Sort 0s, 1s, and 2s (Dutch National Flag):** Sort an array containing only `0`, `1`, and `2` in a single pass with `O(1)` auxiliary space. *(Input: Line 1: `n`. Line 2: `n` values in `{0, 1, 2}`. Output: Sorted array. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `6 / 2 0 2 1 1 0` -> Output `0 0 1 1 2 2`
- Sample 2: Input `4 / 2 2 0 0` -> Output `0 0 2 2`
- *Hints:* Maintain `low = 0, mid = 0, high = n - 1`. | Only decrement `high` on `2`.
```python
n = int(input())
arr = list(map(int, input().split()))
low, mid, high = 0, 0, n - 1
while mid <= high:
  if arr[mid] == 0:
      arr[low], arr[mid] = arr[mid], arr[low]
      low += 1
      mid += 1
  elif arr[mid] == 1:
      mid += 1
  else:
      arr[mid], arr[high] = arr[high], arr[mid]
      high -= 1
print(*arr)
````

* **\[Hard\] 3-Way Partition Around Pivot:** Given an array and a `pivot`, partition the array in-place so all elements `< pivot` come first, then `== pivot`, then `> pivot`. Print the counts `less equal greater`. *(Input: Line 1: `n pivot`. Line 2: `n` integers. Output: Three counts: `less equal greater`. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `7 5 / 9 5 2 8 5 1 5` -> Output `2 3 2`
  * Sample 2: Input `4 10 / 1 2 3 4` -> Output `4 0 0`
  * *Hints:* Use DNF comparing `arr[mid] < pivot`, `== pivot`, `> pivot`. | At the end: `less = low`, `equal = high - low + 1`, `greater = n - 1 - high`.

  ```python
  
  ```

n, pivot = map(int, input().split()) arr = list(map(int, input().split())) low, mid, high = 0, 0, n - 1 while mid <= high: if arr\[mid\] < pivot: arr\[low\], arr\[mid\] = arr\[mid\], arr\[low\] low += 1 mid += 1 elif arr\[mid\] == pivot: mid += 1 else: arr\[mid\], arr\[high\] = arr\[high\], arr\[mid\] high -= 1 print(low, high - low + 1, n - 1 - high)

````
**Debugging Drill (Spot & Fix the Bug):** This DNF loop stops one element too early when `mid == high`.
```python
while mid < high:
  if arr[mid] == 0:
      arr[low], arr[mid] = arr[mid], arr[low]
      low += 1; mid += 1
  elif arr[mid] == 1:
      mid += 1
  else:
      arr[mid], arr[high] = arr[high], arr[mid]
      high -= 1
````

*Fix & Explanation:* Index `high` itself is still in the unknown zone, so the loop must continue while `mid <= high`.

### LDSA-2.7: 2D Arrays & Matrix Traversals (Spiral, Transpose, 90° Rotation & 2D Prefix Sum)

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Master boundary-shrinking spiral traversal, in-place 90-degree matrix rotation, and 2D prefix sum queries.

**Why It Matters:** Rotating a square photo 90 degrees clockwise in-place is a two-step origami fold: flip it diagonally across the top-left-to-bottom-right crease (transpose), then mirror each row left-to-right. *Real-world use:* Image processing (convolution filters, rotation), spreadsheet grids, game tilemaps, and heatmaps all run on 2D array algorithms.

**Core Concept:** In a 2D matrix `mat[r][c]`, **Transpose** swaps `mat[r][c]` with `mat[c][r]` for `c > r`. **90° Clockwise Rotation** = Transpose + Reverse each row ($O(n^2)$ time, $O(1)$ space). **Spiral Traversal** shrinks four boundaries (`top`, `bottom`, `left`, `right`). **2D Prefix Sum** builds `P[r+1][c+1] = mat[r][c] + P[r][c+1] + P[r+1][c] - P[r][c]` for $O(1)$ submatrix sums.

**Visual Trace Spec (`matrix-2d-grid`):**

* Step 1 — **Start 3x3 Matrix**: \[\[1,2,3\], \[4,5,6\], \[7,8,9\]\]
* Step 2 — **Transpose (c > r)**: \[\[1,4,7\], \[2,5,8\], \[3,6,9\]\]
* Step 3 — **Reverse Each Row**: \[\[7,4,1\], \[8,5,2\], \[9,6,3\]\] -> 90° clockwise in O(1) space!

**Syntax & Code Example:**

```python
def rotate_90_cw(mat):
    n = len(mat)
    for r in range(n):
        for c in range(r + 1, n):
            mat[r][c], mat[c][r] = mat[c][r], mat[r][c]
    for row in mat:
        row.reverse()
    return mat

m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(rotate_90_cw(m))
```

* Line 4: `c` starts at `r + 1` so each pair is swapped once (not twice back to original!).
* Line 6: Reversing each row completes the 90° clockwise rotation in place.

**Common Mistake — Swapping the full matrix during transpose (`for c in range(n)`):** Swapping `(r, c)` and later swapping `(c, r)` cancels out the transpose.

```python
# Avoid:
for r in range(n):
    for c in range(n):  # Swaps every pair TWICE -> matrix unchanged!
# Use:
for r in range(n):
    for c in range(r + 1, n):  # Upper triangle only
```

**Quick Check (Active Recall):**

1. What happens if you transpose a square matrix and then reverse the order of ROWS (top-to-bottom)? — (A) 90° clockwise rotation | (B) 90° counter-clockwise rotation | (C) 180° rotation | (D) No change\
   *Answer:* **B** — Transpose + reverse rows top-to-bottom produces a 90° counter-clockwise rotation.
2. In spiral traversal of a rectangular `R x C` matrix, why must you check `if top <= bottom` before traversing the bottom row right-to-left? — (A) To save memory | (B) To avoid re-visiting the single remaining row on odd-height matrices | (C) Python requires it | (D) To sort the row\
   *Answer:* **B** — After advancing `top += 1`, a 1-row remaining strip was already traversed left-to-right; without the guard it would be printed twice.

**Graduated Coding Practice:**

* **\[Easy\] In-Place 90° Clockwise Matrix Rotation:** Given an `n x n` matrix, rotate it 90° clockwise in place and print the result. *(Input: Line 1: `n`. Next `n` lines: `n` integers each. Output: `n` lines of `n` integers. Constraints: 1 <= n <= 200.)*
  * Sample 1: Input `2 / 1 2 / 3 4` -> Output `3 1 / 4 2`
  * Sample 2: Input `3 / 1 2 3 / 4 5 6 / 7 8 9` -> Output `7 4 1 / 8 5 2 / 9 6 3`
  * *Hints:* Transpose upper triangle `c > r`. | Reverse each row.

  ```python
  
  ```

n = int(input()) mat = \[list(map(int, input().split())) for \_ in range(n)\] for r in range(n): for c in range(r + 1, n): mat\[r\]\[c\], mat\[c\]\[r\] = mat\[c\]\[r\], mat\[r\]\[c\] for row in mat: row.reverse() print(\*row)

````
- **[Medium] Spiral Matrix Traversal:** Print all elements of an `R x C` matrix in clockwise spiral order. *(Input: Line 1: `R C`. Next `R` lines: `C` integers. Output: Single line of `R * C` space-separated integers. Constraints: 1 <= R, C <= 200.)*
- Sample 1: Input `3 3 / 1 2 3 / 4 5 6 / 7 8 9` -> Output `1 2 3 6 9 8 7 4 5`
- Sample 2: Input `1 4 / 10 20 30 40` -> Output `10 20 30 40`
- *Hints:* Maintain `top, bottom, left, right`. | Guard bottom-row and left-column passes with `if top <= bottom` and `if left <= right`.
```python
R, C = map(int, input().split())
mat = [list(map(int, input().split())) for _ in range(R)]
top, bottom, left, right = 0, R - 1, 0, C - 1
out = []
while top <= bottom and left <= right:
  for c in range(left, right + 1):
      out.append(mat[top][c])
  top += 1
  for r in range(top, bottom + 1):
      out.append(mat[r][right])
  right -= 1
  if top <= bottom:
      for c in range(right, left - 1, -1):
          out.append(mat[bottom][c])
      bottom -= 1
  if left <= right:
      for r in range(bottom, top - 1, -1):
          out.append(mat[r][left])
      left += 1
print(*out)
````

* **\[Hard\] O(1) 2D Submatrix Sum Queries:** Given an `R x C` matrix and `q` queries `r1 c1 r2 c2` (0-based inclusive), output the sum of each submatrix in `O(1)` per query. *(Input: Line 1: `R C q`. Next `R` lines: `C` integers. Next `q` lines: `r1 c1 r2 c2`. Output: One integer sum per query. Constraints: 1 <= R, C <= 300, 1 <= q <= 10^5.)*
  * Sample 1: Input `3 3 2 / 1 2 3 / 4 5 6 / 7 8 9 / 0 0 1 1 / 1 1 2 2` -> Output `12 / 28`
  * Sample 2: Input `2 2 1 / 5 -2 / 3 4 / 0 1 1 1` -> Output `2`
  * *Hints:* Build `(R+1) x (C+1)` prefix matrix `P`. | Query = `P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`.

  ```python
  
  ```

R, C, q = map(int, input().split()) mat = \[list(map(int, input().split())) for \_ in range(R)\] P = \[\[0\] \* (C + 1) for \_ in range(R + 1)\] for r in range(R): for c in range(C): P\[r + 1\]\[c + 1\] = mat\[r\]\[c\] + P\[r\]\[c + 1\] + P\[r + 1\]\[c\] - P\[r\]\[c\] for \_ in range(q): r1, c1, r2, c2 = map(int, input().split()) ans = P\[r2 + 1\]\[c2 + 1\] - P\[r1\]\[c2 + 1\] - P\[r2 + 1\]\[c1\] + P\[r1\]\[c1\] print(ans)

````
**Debugging Drill (Spot & Fix the Bug):** This 2D matrix initializer causes all rows to mutate together when changing `grid[0][0]`.
```python
grid = [[0] * 3] * 3
grid[0][0] = 9
print(grid)  # [[9,0,0], [9,0,0], [9,0,0]]!
````

*Fix & Explanation:* `[[0] * 3] * 3` copies references to the SAME inner list 3 times; a list comprehension creates 3 independent rows.

### Section 2 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. What is the time complexity of inserting an element at index 0 of an array of length `n`? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n^2) *(Ans: **C** — All `n` existing elements must shift right by 1 slot.)*
2. How many sub-array reversals does the in-place 3-Reverse Rotation algorithm perform? — (A) 1 | (B) 2 | (C) 3 | (D) k *(Ans: **C** — Reverse all `[0..n-1]`, reverse `[0..k-1]`, reverse `[k..n-1]`.)*
3. Given 1-indexed prefix sum array `pref`, what is the sum of `arr[L..R]` inclusive? — (A) `pref[R] - pref[L]` | (B) `pref[R + 1] - pref[L]` | (C) `pref[R] - pref[L - 1]` | (D) `pref[R + 1] + pref[L]` *(Ans: **B** — `pref[R + 1]` is the sum of `arr[0..R]` and `pref[L]` is `arr[0..L-1]`.)*
4. In Dijkstra's Dutch National Flag algorithm, what do you do when `arr[mid] == 2`? — (A) Swap with `low`, increment `low` and `mid` | (B) Swap with `high`, decrement `high`, keep `mid` unchanged | (C) Increment `mid` only | (D) Swap with `high` and increment `mid` *(Ans: **B** — The element swapped from `high` is uninspected, so `mid` must stay put.)*
5. Which two in-place operations rotate an `n x n` matrix 90° clockwise? — (A) Reverse rows then reverse columns | (B) Transpose then reverse each row | (C) Transpose twice | (D) Spiral then reverse *(Ans: **B** — Transpose maps `(r, c) -> (c, r)`; reversing each row maps `(c, r) -> (c, n-1-r)`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Prefix Sum -> O(1) range sum query after O(n) precomputation; Difference Array -> O(1) range addition update; Dutch National Flag -> Single-pass 3-way in-place partition; 3-Reverse Algorithm -> O(n) time, O(1) space cyclic rotation
* *Lego Code-Block Puzzle:* Order the blocks for an in-place 90° clockwise rotation of an `n x n` matrix. (Correct block order: `[0, 1, 2, 3]`)

**Mini-Project — In-Place Image & Telemetry Matrix Transformer:** Build a 2D pixel/telemetry toolkit supporting 90° clockwise/counter-clockwise rotation, spiral readout, O(1) rectangular region sums via 2D prefix sums, and O(1) batch range adjustments via difference arrays.

* Implement in-place 90° rotation and spiral traversal with rectangular matrix guards.
* Build a 2D prefix sum class answering submatrix brightness queries in O(1).
* Include a 1D difference array batch updater for telemetry calibration windows.

## Section 3: Searching Algorithms & Binary Search Mastery

*Basic Certification Tier · Level 1 — Foundation · Easy–Medium · \~100 mins*

### LDSA-3.1: Linear Search, Sentinel Optimization & When Linear Beats Binary

**Difficulty:** Easy | **Duration:** 13 min | **Objective:** Recognize when linear search outperforms sorting + binary search and apply the sentinel technique.

**Why It Matters:** If you only need to find one card in a shuffled deck once, flipping through the deck takes 52 glances. Sorting the whole deck first just to binary-search it once would waste far more time! *Real-world use:* Tiny arrays (n < 32), unsorted one-off queries, and streaming data use linear search because sequential CPU cache prefetching beats branch-heavy binary search.

**Core Concept:** **Linear search** scans elements sequentially in $O(n)$ time and requires **zero preconditions** (works on unsorted arrays and linked lists). Sorting takes $O(n \log n)$, so for a single search on unsorted data, linear search ($O(n)$) beats sort + binary search ($O(n \log n)$). Binary search only wins when data is already sorted or queried many times ($q \gg \log n$).

**Visual Trace Spec (`linear-vs-binary-tradeoff`):**

* Step 1 — **1 Query on Unsorted n=1000**: Linear: <=1000 ops. Sort+Binary: \~10,000 + 10 ops. Linear wins!
* Step 2 — **1000 Queries on Unsorted n=1000**: Linear: \~500,000 ops. Sort once + 1000 Binary: \~20,000 ops. Binary wins!
* Step 3 — **Sentinel Optimization**: Place target at end -> loop checks only `arr[i] != target`.

**Syntax & Code Example:**

```python
def sentinel_search(arr, target):
    n = len(arr)
    if n == 0:
        return -1
    last = arr[-1]
    arr[-1] = target
    i = 0
    while arr[i] != target:
        i += 1
    arr[-1] = last
    if i < n - 1 or last == target:
        return i
    return -1

print(sentinel_search([4, 9, 2, 7, 5], 7))
```

* Line 5: Saves the original last element and overwrites it with `target` as a stopper.
* Line 8: Inner loop needs only 1 comparison (`arr[i] != target`) instead of 2.
* Line 10: Restores the original last element before returning.
* Line 11: Distinguishes a real match at `n-1` from hitting the sentinel.

**Common Mistake — Forgetting to restore the original last element in sentinel search:** Overwriting `arr[-1]` mutates the caller's list unless restored immediately after the loop.

```python
# Avoid:
arr[-1] = target
while arr[i] != target: i += 1
return i  # Corrupted arr[-1] permanently!
# Use:
last = arr[-1]
arr[-1] = target
# ... scan ...
arr[-1] = last
```

**Quick Check (Active Recall):**

1. You have an unsorted array of 100,000 items and need to search for ONE item once. Which is faster asymptotically? — (A) Sort then Binary Search — O(n log n) | (B) Linear Search — O(n) | (C) Both are O(log n) | (D) Bubble Sort then Linear Search\
   *Answer:* **B** — A single linear scan is O(n), whereas sorting first costs O(n log n).
2. Does sentinel search change the Big-O complexity of linear search? — (A) Yes, to O(log n) | (B) Yes, to O(1) | (C) No, it remains O(n) with a smaller constant factor | (D) Yes, to O(n^2)\
   *Answer:* **C** — Eliminating one comparison per iteration halves the constant factor but keeps worst-case growth at O(n).

**Graduated Coding Practice:**

* **\[Easy\] All Indices of Target:** Given an array of `n` integers and `target`, print all 0-based indices where `arr[i] == target` (or `-1` if absent). *(Input: Line 1: `n target`. Line 2: `n` integers. Output: Space-separated indices or `-1`. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `6 5 / 5 1 5 3 5 2` -> Output `0 2 4`
  * Sample 2: Input `4 9 / 1 2 3 4` -> Output `-1`
  * *Hints:* Collect `[i for i, x in enumerate(arr) if x == target]`.

  ```python
  
  ```

n, target = map(int, input().split()) arr = list(map(int, input().split())) idx = \[i for i, x in enumerate(arr) if x == target\] print(\*idx) if idx else print(-1)

````
- **[Medium] Move-to-Front Self-Organizing Search:** Process `q` searches on an array. Whenever `target` is found at index `i`, move it to index `0` (shifting `0..i-1` right) so hot items become faster. Print the index where each target was found (`-1` if absent). *(Input: Line 1: `n q`. Line 2: `n` integers. Line 3: `q` query targets. Output: `q` space-separated found indices. Constraints: 1 <= n, q <= 1000.)*
- Sample 1: Input `4 3 / 10 20 30 40 / 30 30 10` -> Output `2 0 1`
- Sample 2: Input `3 2 / 5 6 7 / 9 7` -> Output `-1 2`
- *Hints:* When found at `i`, pop `arr.pop(i)` and `arr.insert(0, val)`.
```python
n, q = map(int, input().split())
arr = list(map(int, input().split()))
queries = list(map(int, input().split()))
res = []
for t in queries:
  pos = -1
  for i, x in enumerate(arr):
      if x == t:
          pos = i
          break
  res.append(pos)
  if pos > 0:
      val = arr.pop(pos)
      arr.insert(0, val)
print(*res)
````

* **\[Hard\] 2D Staircase Search (Sorted Rows & Columns):** Given an `R x C` matrix where every row and every column is sorted ascending, determine if `target` exists in `O(R + C)` time. *(Input: Line 1: `R C target`. Next `R` lines: `C` integers. Output: `YES` or `NO`. Constraints: 1 <= R, C <= 500.)*
  * Sample 1: Input `3 3 5 / 1 4 7 / 2 5 8 / 3 6 9` -> Output `YES`
  * Sample 2: Input `2 2 10 / 1 3 / 2 4` -> Output `NO`
  * *Hints:* At `(r, c)`: if `mat[r][c] > target`, eliminate column (`c -= 1`); if `< target`, eliminate row (`r += 1`).

  ```python
  
  ```

R, C, target = map(int, input().split()) mat = \[list(map(int, input().split())) for \_ in range(R)\] r, c = 0, C - 1 found = False while r < R and c >= 0: if mat\[r\]\[c\] == target: found = True break elif mat\[r\]\[c\] > target: c -= 1 else: r += 1 print("YES" if found else "NO")

````
**Debugging Drill (Spot & Fix the Bug):** This staircase search starts at `(0, 0)`, where both right and down increase, making the choice ambiguous.
```python
r, c = 0, 0
while r < R and c < C:
  if mat[r][c] < target:
      c += 1  # Could also need r += 1!
````

*Fix & Explanation:* Starting at top-right (or bottom-left) guarantees one direction decreases and the other increases, eliminating a full row or column each step.

### LDSA-3.2: Classic Binary Search, Loop Invariants & Overflow-Safe Midpoint

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Write bug-free iterative binary search using closed-interval invariants `[lo, hi]` and overflow-safe midpoint calculation.

**Why It Matters:** Guessing a secret number from 1 to 1,000: always guess the exact middle (500). One 'too high' or 'too low' cuts the remaining possibilities in half—you are guaranteed to win in at most 10 guesses! *Real-world use:* Database B-Tree page lookups, `git bisect` bug hunting, and dictionary/index searches rely on binary search.

**Core Concept:** On a sorted array, **Binary Search** maintains the invariant that if `target` exists, it lies inside `[lo, hi]`. Compute `mid = lo + (hi - lo) // 2` (overflow-safe in C/C++/Java). If `arr[mid] == target`, return `mid`. If `arr[mid] < target`, discard `[lo..mid]` (`lo = mid + 1`); else discard `[mid..hi]` (`hi = mid - 1`). Each step halves the search space: **$O(\log n)$ time, $O(1)$ space**.

**Visual Trace Spec (`binary-search-bounds`):**

* Step 1 — **Start (target=23)**: arr=\[2,5,8,12,16,23,38,56\], lo=0, hi=7, mid=3 (12 < 23).
* Step 2 — **Discard Left Half**: lo=4, hi=7, mid=5 (23 == 23) -> FOUND at index 5!
* Step 3 — **Total Comparisons**: 2 checks instead of 6.

**Syntax & Code Example:**

```python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23, 38, 56], 23))
```

* Line 2: Closed interval `[0, len(arr) - 1]`.
* Line 3: `lo <= hi` ensures the final single-element interval `lo == hi` is checked.
* Line 4: Overflow-safe midpoint formula.
* Line 8: Strict `mid + 1` and `mid - 1` guarantee termination (no infinite loop).

**Common Mistake — Using `lo = mid` or `hi = mid` inside `while lo <= hi` (infinite loop!):** When `lo = 4, hi = 5`, `mid` is `4`. Setting `lo = mid` leaves `lo = 4` forever.

```python
# Avoid:
while lo <= hi:
    mid = (lo + hi) // 2
    if arr[mid] < target:
        lo = mid  # Infinite loop when hi == lo + 1!
# Use:
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if arr[mid] < target:
        lo = mid + 1
```

**Quick Check (Active Recall):**

1. At most how many comparisons does binary search need on a sorted array of 1,000,000 elements? — (A) 10 | (B) 20 | (C) 1,000 | (D) 500,000\
   *Answer:* **B** — `2^20 = 1,048,576`, so at most 20 comparisons suffice.
2. Why is `lo + (hi - lo) // 2` preferred over `(lo + hi) // 2`? — (A) It is faster in Python | (B) In fixed-width integer languages (C/C++/Java), `lo + hi` can overflow 32-bit `int` | (C) It rounds up | (D) It handles unsorted arrays\
   *Answer:* **B** — If `lo` and `hi` are both near `2^30`, `lo + hi` overflows signed 32-bit integers.

**Graduated Coding Practice:**

* **\[Easy\] Classic Binary Search:** Given a sorted array of `n` distinct integers and `q` queries, print the index of each target (`-1` if not found). *(Input: Line 1: `n q`. Line 2: `n` sorted integers. Line 3: `q` targets. Output: `q` space-separated indices. Constraints: 1 <= n, q <= 10^5.)*
  * Sample 1: Input `5 3 / 1 4 7 10 15 / 7 2 15` -> Output `2 -1 4`
  * Sample 2: Input `1 2 / 42 / 42 0` -> Output `0 -1`
  * *Hints:* Wrap `binary_search(arr, t)` in a helper function.

  ```python
  
  ```

def bs(arr, t): lo, hi = 0, len(arr) - 1 while lo <= hi: mid = lo + (hi - lo) // 2 if arr\[mid\] == t: return mid elif arr\[mid\] < t: lo = mid + 1 else: hi = mid - 1 return -1

n, q = map(int, input().split()) arr = list(map(int, input().split())) queries = list(map(int, input().split())) print(\*(bs(arr, t) for t in queries))

````
- **[Medium] Integer Square Root (Floor):** Given a non-negative integer `x`, compute `floor(sqrt(x))` using binary search in `O(log x)` time without `math.sqrt`. *(Input: Single integer `x`. Output: `floor(sqrt(x))`. Constraints: 0 <= x <= 10^18.)*
- Sample 1: Input `27` -> Output `5`
- Sample 2: Input `0` -> Output `0`
- *Hints:* Search `lo = 0, hi = x` (or `min(x, 10**9)`). | Whenever `mid * mid <= x`, record `ans = mid` and search right (`lo = mid + 1`).
```python
x = int(input())
lo, hi, ans = 0, x, 0
while lo <= hi:
  mid = lo + (hi - lo) // 2
  if mid * mid <= x:
      ans = mid
      lo = mid + 1
  else:
      hi = mid - 1
print(ans)
````

* **\[Hard\] Search in Flattened 2D Sorted Matrix:** An `R x C` matrix has sorted rows and `mat[r][0] > mat[r-1][C-1]`. Search for `target` in `O(log(R * C))` time and print `r c` or `-1 -1`. *(Input: Line 1: `R C target`. Next `R` lines: `C` integers. Output: `r c` or `-1 -1`. Constraints: 1 <= R, C <= 500.)*
  * Sample 1: Input `3 4 16 / 1 3 5 7 / 10 11 16 20 / 23 30 34 60` -> Output `1 2`
  * Sample 2: Input `2 2 9 / 1 2 / 5 8` -> Output `-1 -1`
  * *Hints:* Treat the matrix as a virtual 1D array of length `R * C`. | Use `r, c = divmod(mid, C)`.

  ```python
  
  ```

R, C, target = map(int, input().split()) mat = \[list(map(int, input().split())) for \_ in range(R)\] lo, hi = 0, R \* C - 1 ans = (-1, -1) while lo <= hi: mid = lo + (hi - lo) // 2 r, c = divmod(mid, C) if mat\[r\]\[c\] == target: ans = (r, c) break elif mat\[r\]\[c\] < target: lo = mid + 1 else: hi = mid - 1 print(ans\[0\], ans\[1\])

````
**Debugging Drill (Spot & Fix the Bug):** This binary search misses the target when the array has only 1 element (`[7]`, `target=7`).
```python
def bs(arr, t):
  lo, hi = 0, len(arr) - 1
  while lo < hi:
      mid = (lo + hi) // 2
      if arr[mid] == t: return mid
      elif arr[mid] < t: lo = mid + 1
      else: hi = mid - 1
  return -1
````

*Fix & Explanation:* With `lo < hi`, when `lo == hi == 0` the loop never runs at all.

### LDSA-3.3: Lower Bound, Upper Bound & First/Last Occurrence Patterns

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Use half-open `[lo, hi)` binary search templates to compute lower_bound, upper_bound, and occurrence counts in O(log n).

**Why It Matters:** In a phonebook with 200 entries for 'Patel', classic binary search lands on a random 'Patel'. Lower bound finds the VERY FIRST 'Patel', and upper bound finds the first name right AFTER the last 'Patel'. *Real-world use:* Database range scans (`WHERE price BETWEEN 10 AND 50`), time-series log slicing, and Python's `bisect_left` / `bisect_right`.

**Core Concept:** **`lower_bound(arr, x)`** returns the smallest index `i` where `arr[i] >= x` (or `len(arr)` if none). **`upper_bound(arr, x)`** returns the smallest index `i` where `arr[i] > x`. Using the half-open template `lo = 0, hi = len(arr); while lo < hi`, if `arr[mid] < x` set `lo = mid + 1` else `hi = mid`. Count of `x` in sorted `arr` is simply `upper_bound(arr, x) - lower_bound(arr, x)`!

**Visual Trace Spec (`binary-search-bounds`):**

* Step 1 — **Sorted With Duplicates**: arr = \[2, 4, 4, 4, 7, 9\], target = 4.
* Step 2 — **lower_bound(4)**: Converges to index 1 (first 4).
* Step 3 — **upper_bound(4)**: Converges to index 4 (first element > 4). Count = 4 - 1 = 3!

**Syntax & Code Example:**

```python
def lower_bound(arr, x):
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return lo

def upper_bound(arr, x):
    lo, hi = 0, len(arr)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] <= x:
            lo = mid + 1
        else:
            hi = mid
    return lo

a = [2, 4, 4, 4, 7, 9]
print("first:", lower_bound(a, 4), "count:", upper_bound(a, 4) - lower_bound(a, 4))
```

* Line 2: `hi = len(arr)` allows returning `len(arr)` when `x` is larger than all elements.
* Line 5: In `lower_bound`, `<` skips elements strictly less than `x`.
* Line 15: In `upper_bound`, `<=` also skips elements equal to `x`.
* Line 22: Subtracting bounds yields exact frequency in O(log n).

**Common Mistake — Assuming `lower_bound(arr, x)` always means `x` exists in `arr`:** `lower_bound` returns the insertion index where `x` WOULD go, even if `x` is missing.

```python
# Avoid:
idx = lower_bound(arr, x)
return idx  # Might be len(arr) or point to a larger number!
# Use:
idx = lower_bound(arr, x)
found = idx < len(arr) and arr[idx] == x
```

**Quick Check (Active Recall):**

1. For `arr = [1, 3, 5, 7]`, what does `lower_bound(arr, 4)` return? — (A) -1 | (B) 1 | (C) 2 | (D) 4\
   *Answer:* **C** — Index 2 (`arr[2] = 5`) is the first element `>= 4`.
2. How many elements in a sorted array fall in the inclusive range `[L, R]`? — (A) `lower_bound(R) - lower_bound(L)` | (B) `upper_bound(R) - lower_bound(L)` | (C) `upper_bound(R) - upper_bound(L)` | (D) `R - L + 1`\
   *Answer:* **B** — `lower_bound(L)` starts at the first `>= L`; `upper_bound(R)` stops right after the last `<= R`.

**Graduated Coding Practice:**

* **\[Easy\] First & Last Position of Element:** Given a sorted array and `target`, print `first_idx last_idx` (or `-1 -1` if absent) in `O(log n)` time. *(Input: Line 1: `n target`. Line 2: `n` sorted integers. Output: `first last` or `-1 -1`. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `6 4 / 2 4 4 4 7 9` -> Output `1 3`
  * Sample 2: Input `4 6 / 1 3 5 7` -> Output `-1 -1`
  * *Hints:* Compute `lb = lower_bound(arr, target)` and `ub = upper_bound(arr, target)`. | If `lb == ub`, target is absent; else answer is `(lb, ub - 1)`.

  ```python
  
  ```

def lb(a, x): lo, hi = 0, len(a) while lo < hi: m = (lo + hi) // 2 if a\[m\] < x: lo = m + 1 else: hi = m return lo

def ub(a, x): lo, hi = 0, len(a) while lo < hi: m = (lo + hi) // 2 if a\[m\] <= x: lo = m + 1 else: hi = m return lo

n, target = map(int, input().split()) arr = list(map(int, input().split())) l, r = lb(arr, target), ub(arr, target) print(-1, -1) if l == r else print(l, r - 1)

````
- **[Medium] Count Elements in Value Range [L, R]:** Given an array of `n` integers (possibly unsorted!) and `q` queries `[L, R]`, print how many elements satisfy `L <= x <= R`. *(Input: Line 1: `n q`. Line 2: `n` integers. Next `q` lines: `L R`. Output: One count per query. Constraints: 1 <= n, q <= 10^5.)*
- Sample 1: Input `5 2 / 10 1 10 3 4 / 1 4 / 5 10` -> Output `3 / 2`
- Sample 2: Input `3 1 / 2 4 6 / 7 9` -> Output `0`
- *Hints:* Sort `arr` first. | Count = `bisect_right(arr, R) - bisect_left(arr, L)`.
```python
from bisect import bisect_left, bisect_right
n, q = map(int, input().split())
arr = sorted(map(int, input().split()))
for _ in range(q):
  L, R = map(int, input().split())
  print(bisect_right(arr, R) - bisect_left(arr, L))
````

* **\[Hard\] Closest Element in Sorted Array:** Given a sorted array and `target`, print the element closest to `target` (break ties in favor of the smaller value) in `O(log n)` time. *(Input: Line 1: `n target`. Line 2: `n` sorted integers. Output: Closest value. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 6 / 1 4 8 10 15` -> Output `4`
  * Sample 2: Input `4 9 / 2 5 8 12` -> Output `8`
  * *Hints:* Find `pos = bisect_left(arr, target)`. | Compare `arr[pos - 1]` and `arr[pos]` when both exist.

  ```python
  
  ```

from bisect import bisect_left n, target = map(int, input().split()) arr = list(map(int, input().split())) pos = bisect_left(arr, target) if pos == 0: print(arr\[0\]) elif pos == n: print(arr\[-1\]) else: left, right = arr\[pos - 1\], arr\[pos\] print(left if target - left <= right - target else right)

````
**Debugging Drill (Spot & Fix the Bug):** This `lower_bound` returns `n - 1` instead of `n` when `x` is greater than all elements.
```python
def lower_bound(arr, x):
  lo, hi = 0, len(arr) - 1
  while lo < hi:
      mid = (lo + hi) // 2
      if arr[mid] < x: lo = mid + 1
      else: hi = mid
  return lo
````

*Fix & Explanation:* Initializing `hi = len(arr)` (half-open) includes `len(arr)` as a valid return value when every element is `< x`.

### LDSA-3.4: Searching in Rotated Sorted Arrays & Finding the Pivot

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Exploit the invariant that at least one half of a rotated sorted array is always sorted to search in O(log n).

**Why It Matters:** Imagine an encyclopedia split in half and stacked backwards (M–Z followed by A–L). When you open the middle page, either the left side or the right side is guaranteed to be in clean alphabetical order—check if your word fits in that ordered half! *Real-world use:* Circular log files that wrap around midnight and ring buffers maintain rotated sorted timestamps.

**Core Concept:** In a rotated sorted array with distinct elements, cutting at `mid` ALWAYS leaves at least one half (`[lo..mid]` or `[mid..hi]`) strictly sorted. If `arr[lo] <= arr[mid]`, the left half is sorted: check if `arr[lo] <= target < arr[mid]` to go left, else go right. Otherwise the right half is sorted: check if `arr[mid] < target <= arr[hi]` to go right, else go left. Runs in **$O(\log n)$**.

**Visual Trace Spec (`rotated-binary-search`):**

* Step 1 — **Start (target=0)**: arr=\[4,5,6,7,0,1,2\], lo=0(4), hi=6(2), mid=3(7).
* Step 2 — **Check Sorted Half**: Left \[4..7\] is sorted. Is 0 in \[4, 7)? NO -> search right (lo=4).
* Step 3 — **Converge**: lo=4(0), hi=6(2), mid=5(1) -> go left -> lo=4, hi=4 -> FOUND 0!

**Syntax & Code Example:**

```python
def search_rotated(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] == target:
            return mid
        if arr[lo] <= arr[mid]:
            if arr[lo] <= target < arr[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if arr[mid] < target <= arr[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1

print(search_rotated([4, 5, 6, 7, 0, 1, 2], 0))
```

* Line 7: `arr[lo] <= arr[mid]` detects that the left half `[lo..mid]` is sorted (includes `lo == mid`).
* Line 8: If `target` lies inside `[arr[lo], arr[mid])`, narrow to left half.
* Line 13: Otherwise right half is sorted; check if `target` lies in `(arr[mid], arr[hi]]`.

**Common Mistake — Using strict `<` in `arr[lo] < arr[mid]` instead of `<=`:** When `hi == lo + 1`, `mid == lo`, so `arr[lo] == arr[mid]`. Strict `<` misclassifies the left half as unsorted.

```python
# Avoid:
if arr[lo] < arr[mid]:  # Fails on 2-element slice [3, 1] when lo==mid!
# Use:
if arr[lo] <= arr[mid]:  # Correctly treats 1-element left half as sorted
```

**Quick Check (Active Recall):**

1. In `[6, 7, 0, 1, 2, 4, 5]` with `lo=0, hi=6, mid=3`, which half is sorted? — (A) Left half \[6, 7, 0, 1\] | (B) Right half \[1, 2, 4, 5\] | (C) Neither half | (D) Both halves\
   *Answer:* **B** — `arr[0]=6 > arr[3]=1`, so the pivot is on the left and the right half `[1, 2, 4, 5]` is sorted.
2. How do you find the minimum element in a rotated sorted array with distinct values? — (A) Compare `arr[mid]` with `arr[hi]`: if `arr[mid] > arr[hi]`, `lo = mid + 1` else `hi = mid` | (B) Always return `arr[0]` | (C) Always return `arr[-1]` | (D) It requires O(n)\
   *Answer:* **A** — If `arr[mid] > arr[hi]`, the wrap-around drop (minimum) MUST lie strictly to the right of `mid`.

**Graduated Coding Practice:**

* **\[Easy\] Find Minimum in Rotated Sorted Array:** Given a rotated sorted array of `n` distinct integers, find the minimum value in `O(log n)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Minimum element. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `7 / 4 5 6 7 0 1 2` -> Output `0`
  * Sample 2: Input `4 / 11 13 15 17` -> Output `11`
  * *Hints:* Compare `arr[mid]` with `arr[hi]`. | Loop `while lo < hi`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) lo, hi = 0, n - 1 while lo < hi: mid = lo + (hi - lo) // 2 if arr\[mid\] > arr\[hi\]: lo = mid + 1 else: hi = mid print(arr\[lo\])

````
- **[Medium] Search Target in Rotated Sorted Array:** Given a rotated sorted array of distinct integers and `target`, print its index or `-1` in `O(log n)` time. *(Input: Line 1: `n target`. Line 2: `n` integers. Output: Index or `-1`. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `7 0 / 4 5 6 7 0 1 2` -> Output `4`
- Sample 2: Input `7 3 / 4 5 6 7 0 1 2` -> Output `-1`
- *Hints:* Identify which half is sorted with `arr[lo] <= arr[mid]`.
```python
n, target = map(int, input().split())
arr = list(map(int, input().split()))
lo, hi, ans = 0, n - 1, -1
while lo <= hi:
  mid = lo + (hi - lo) // 2
  if arr[mid] == target:
      ans = mid
      break
  if arr[lo] <= arr[mid]:
      if arr[lo] <= target < arr[mid]:
          hi = mid - 1
      else:
          lo = mid + 1
  else:
      if arr[mid] < target <= arr[hi]:
          lo = mid + 1
      else:
          hi = mid - 1
print(ans)
````

* **\[Hard\] Rotation Count with Duplicates Check:** Given a rotated sorted array of `n` distinct integers, output how many times the sorted array was right-rotated (`0` to `n-1`) in `O(log n)` time. *(Input: Line 1: `n`. Line 2: `n` distinct integers. Output: Number of right rotations. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 / 15 18 2 3 6` -> Output `2`
  * Sample 2: Input `4 / 1 2 3 4` -> Output `0`
  * *Hints:* Find the index `lo` of the minimum element using binary search.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) lo, hi = 0, n - 1 while lo < hi: mid = lo + (hi - lo) // 2 if arr\[mid\] > arr\[hi\]: lo = mid + 1 else: hi = mid print(lo)

````
**Debugging Drill (Spot & Fix the Bug):** This minimum-finder compares `arr[mid]` with `arr[lo]`, which fails on an unrotated sorted array `[1, 2, 3, 4]`.
```python
if arr[mid] >= arr[lo]:
  lo = mid + 1  # Discards 1 when array is NOT rotated!
else:
  hi = mid
````

*Fix & Explanation:* Comparing with `arr[hi]` handles both rotated and unrotated sorted arrays uniformly.

### LDSA-3.5: Peak Element & Bitonic Array Binary Search

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Apply binary search to non-sorted arrays that have local slope invariants (peak finding and bitonic arrays).

**Why It Matters:** Hiking in thick fog to reach ANY mountain summit: check if the trail just ahead goes uphill or downhill. If it goes uphill, a peak MUST exist ahead; if downhill, a peak lies behind you (or right under your feet). *Real-world use:* Signal processing (finding resonance peaks), unimodal optimization, and physics telemetry.

**Core Concept:** Binary search does **not** require a globally sorted array—it only needs a rule that eliminates half the search space! For **Peak Element** (`arr[i] > arr[i-1]` and `arr[i] > arr[i+1]` with `-inf` boundaries), compare `arr[mid]` vs `arr[mid + 1]`: if `arr[mid] < arr[mid + 1]`, we are on an ascending slope so a peak MUST exist in `[mid + 1, hi]`; otherwise a peak exists in `[lo, mid]`. Runs in **$O(\log n)$**.

**Visual Trace Spec (`peak-slope-search`):**

* Step 1 — **Check Midpoint Slope**: arr=\[1,3,8,12,4,2\], lo=0, hi=5, mid=2: arr\[2\]=8 < arr\[3\]=12 (uphill).
* Step 2 — **Move Uphill**: lo=3, hi=5, mid=4: arr\[4\]=4 > arr\[5\]=2 (downhill) -> hi=4.
* Step 3 — **Summit Reached**: lo=3, hi=4, mid=3: arr\[3\]=12 > arr\[4\]=4 -> hi=3 -> Peak at index 3 (12)!

**Syntax & Code Example:**

```python
def find_peak_index(arr):
    lo, hi = 0, len(arr) - 1
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] < arr[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo

print(find_peak_index([1, 3, 8, 12, 4, 2]))
```

* Line 3: `lo < hi` guarantees `mid < hi`, so `mid + 1` is ALWAYS in bounds!
* Line 5: Ascending slope -> peak must exist to the right (`lo = mid + 1`).
* Line 8: Descending slope -> `mid` itself could be the peak (`hi = mid`).

**Common Mistake — Using `while lo <= hi` and accessing `arr[mid + 1]` out of bounds:** Because `lo < hi` and integer division rounds down, `mid` is always `<= hi - 1`, making `mid + 1` safe.

```python
# Avoid:
while lo <= hi:
    mid = (lo + hi) // 2
    if arr[mid] < arr[mid + 1]:  # IndexError when mid == n - 1!
# Use:
while lo < hi:
    mid = lo + (hi - lo) // 2
    if arr[mid] < arr[mid + 1]:
```

**Quick Check (Active Recall):**

1. Why is `arr[mid + 1]` guaranteed never to raise `IndexError` in `find_peak_index`? — (A) Python pads arrays with 0 | (B) Because `lo < hi` implies `mid = (lo + hi) // 2 <= hi - 1 < len(arr) - 1` | (C) Because `hi = len(arr)` | (D) It can raise IndexError\
   *Answer:* **B** — Floor division of `lo + hi` when `lo < hi` is strictly less than `hi`.
2. How do you search for a target in a bitonic array in `O(log n)` time? — (A) Linear scan | (B) Find peak index in O(log n), then binary search ascending left half and descending right half | (C) Sort the array first | (D) Impossible in O(log n)\
   *Answer:* **B** — Three O(log n) binary searches total = O(log n).

**Graduated Coding Practice:**

* **\[Easy\] Peak Index in a Mountain Array:** Given a bitonic (mountain) array of length `n >= 3`, print the index of its peak in `O(log n)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Peak index. Constraints: 3 <= n <= 10^5.)*
  * Sample 1: Input `5 / 0 2 5 3 1` -> Output `2`
  * Sample 2: Input `4 / 1 4 9 2` -> Output `2`
  * *Hints:* Compare `arr[mid] < arr[mid + 1]`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) lo, hi = 0, n - 1 while lo < hi: mid = lo + (hi - lo) // 2 if arr\[mid\] < arr\[mid + 1\]: lo = mid + 1 else: hi = mid print(lo)

````
- **[Medium] Search in Bitonic Array:** Given a bitonic array of distinct integers and `target`, print the index of `target` (or `-1` if absent) in `O(log n)` time. *(Input: Line 1: `n target`. Line 2: `n` integers. Output: Index or `-1`. Constraints: 3 <= n <= 10^5.)*
- Sample 1: Input `6 4 / 1 3 8 12 4 2` -> Output `4`
- Sample 2: Input `5 7 / 1 5 9 6 2` -> Output `-1`
- *Hints:* Find peak `p` first. | Run ascending binary search on `[0..p]`, then descending binary search on `[p+1..n-1]`.
```python
n, target = map(int, input().split())
arr = list(map(int, input().split()))
lo, hi = 0, n - 1
while lo < hi:
  m = (lo + hi) // 2
  if arr[m] < arr[m + 1]: lo = m + 1
  else: hi = m
peak = lo

def bs(l, r, asc):
  while l <= r:
      m = (l + r) // 2
      if arr[m] == target: return m
      if (arr[m] < target) == asc: l = m + 1
      else: r = m - 1
  return -1

ans = bs(0, peak, True)
if ans == -1:
  ans = bs(peak + 1, n - 1, False)
print(ans)
````

* **\[Hard\] Single Non-Duplicate in Sorted Pairs:** Every element in a sorted array appears exactly twice except one element that appears once. Find that single element in `O(log n)` time. *(Input: Line 1: `n` (odd). Line 2: `n` sorted integers. Output: The single element. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `7 / 1 1 2 3 3 4 4` -> Output `2`
  * Sample 2: Input `5 / 3 3 7 7 10` -> Output `10`
  * *Hints:* Before the single element, pairs start at EVEN indices (`mid % 2 == 0`, `arr[mid] == arr[mid+1]`). | Force `mid` to be even (`if mid % 2 == 1: mid -= 1`).

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) lo, hi = 0, n - 1 while lo < hi: mid = (lo + hi) // 2 if mid % 2 == 1: mid -= 1 if arr\[mid\] == arr\[mid + 1\]: lo = mid + 2 else: hi = mid print(arr\[lo\])

````
**Debugging Drill (Spot & Fix the Bug):** In Single Non-Duplicate, setting `lo = mid + 1` instead of `mid + 2` misaligns the search.
```python
if mid % 2 == 1: mid -= 1
if arr[mid] == arr[mid + 1]:
  lo = mid + 1
````

*Fix & Explanation:* Both `mid` and `mid + 1` form a verified pair, so the single element must start at least at `mid + 2`.

### LDSA-3.6: Binary Search on Answer (Monotonic Predicate Search)

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Transform 'minimize the maximum' or 'maximize the minimum' optimization problems into O(n log(range)) binary search over a monotonic feasibility predicate.

**Why It Matters:** Finding the smallest shipping truck that can deliver all boxes within 5 days: if a 20-ton truck works, every bigger truck (21, 22, ...) also works! That `False, False, ..., True, True` pattern lets you binary-search the truck size directly. *Real-world use:* Cloud autoscaling capacity planning, job-scheduler load balancing, bandwidth throttling, and logistics fleet sizing.

**Core Concept:** **Binary Search on Answer** applies whenever a feasibility function `can(x)` is **monotonic** (`False...False, True...True` or `True...True, False...False`) over an answer range `[lo, hi]`. Instead of searching an input array, you binary-search the *answer space* `x` and run an $O(n)$ greedy check `can(mid)`. Total complexity: **$O(n \log(\text{hi} - \text{lo}))$**.

**Visual Trace Spec (`predicate-search-timeline`):**

* Step 1 — **Define Range**: Packages \[1,2,3,4,5\], D=2 days -> lo=max=5, hi=sum=15.
* Step 2 — **Test mid=10**: can(10): Day1=[1,2,3,4](https://www.google.com/search?q=10), Day2=[5](https://www.google.com/search?q=5) -> True! Try smaller (hi=10).
* Step 3 — **Converge**: can(8)=False, can(9)=True -> Minimum ship capacity = 9!

**Syntax & Code Example:**

```python
def min_ship_capacity(weights, days):
    def can(cap):
        used_days, curr = 1, 0
        for w in weights:
            if curr + w > cap:
                used_days += 1
                curr = 0
            curr += w
        return used_days <= days

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if can(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo

print(min_ship_capacity([1, 2, 3, 4, 5], 2))
```

* Line 2: Greedy O(n) checker packs weights sequentially into days.
* Line 11: Tight bounds: must fit heaviest box (`max`), never exceeds `sum`.
* Line 15: If `mid` works, keep `mid` and try smaller (`hi = mid`); else `lo = mid + 1`.

**Common Mistake — Setting `lo = 0` when `cap < max(weights)` breaks the feasibility checker:** If a single package weighs more than `cap`, the greedy packer cannot ship it in any number of days.

```python
# Avoid:
lo, hi = 0, sum(weights)  # If cap < max(w), single box exceeds cap!
# Use:
lo, hi = max(weights), sum(weights)  # Valid lower bound
```

**Quick Check (Active Recall):**

1. When searching for the MAXIMUM valid `x` (where `can(x)` is `True, True, ..., False, False`), how should you compute `mid` in `while lo < hi`? — (A) `mid = (lo + hi) // 2` with `lo = mid` | (B) `mid = (lo + hi + 1) // 2` (upper mid) with `lo = mid` and `hi = mid - 1` | (C) Always `hi = mid` | (D) It cannot be done\
   *Answer:* **B** — When updating `lo = mid`, using upper-mid `(lo + hi + 1) // 2` prevents an infinite loop when `hi == lo + 1`.
2. What is the time complexity of `min_ship_capacity` on `n` packages with total weight `S`? — (A) O(n) | (B) O(log S) | (C) O(n log S) | (D) O(n \* S)\
   *Answer:* **C** — Binary search runs `O(log S)` iterations, each calling the `O(n)` greedy checker.

**Graduated Coding Practice:**

* **\[Easy\] Koko Eating Speed:** Given `n` piles of bananas and `H` hours, find the minimum integer eating speed `k` (bananas/hour) to finish all piles within `H` hours. *(Input: Line 1: `n H`. Line 2: `n` pile sizes. Output: Minimum integer speed `k`. Constraints: 1 <= n <= H <= 10^5, 1 <= pile <= 10^9.)*
  * Sample 1: Input `4 8 / 3 6 7 11` -> Output `4`
  * Sample 2: Input `5 5 / 30 11 23 4 20` -> Output `30`
  * *Hints:* Search `lo = 1, hi = max(piles)`. | Hours needed at speed `k` is `sum((p + k - 1) // k for p in piles)`.

  ```python
  
  ```

n, H = map(int, input().split()) piles = list(map(int, input().split())) lo, hi = 1, max(piles) while lo < hi: mid = lo + (hi - lo) // 2 hours = sum((p + mid - 1) // mid for p in piles) if hours <= H: hi = mid else: lo = mid + 1 print(lo)

````
- **[Medium] Ship Packages Within D Days:** Given `n` package weights in order and `D` days, find the minimum ship capacity to deliver all packages in `D` days. *(Input: Line 1: `n D`. Line 2: `n` weights. Output: Minimum ship capacity. Constraints: 1 <= D <= n <= 10^5.)*
- Sample 1: Input `5 2 / 1 2 3 4 5` -> Output `9`
- Sample 2: Input `10 5 / 1 2 3 4 5 6 7 8 9 10` -> Output `15`
- *Hints:* Search `[max(weights), sum(weights)]`.
```python
n, D = map(int, input().split())
weights = list(map(int, input().split()))
lo, hi = max(weights), sum(weights)
while lo < hi:
  mid = lo + (hi - lo) // 2
  days, curr = 1, 0
  for w in weights:
      if curr + w > mid:
          days += 1
          curr = 0
      curr += w
  if days <= D:
      hi = mid
  else:
      lo = mid + 1
print(lo)
````

* **\[Hard\] Aggressive Cows (Maximize Minimum Distance):** Given `n` stall coordinates and `k` cows, place the `k` cows in stalls to MAXIMIZE the minimum distance between any two cows. *(Input: Line 1: `n k`. Line 2: `n` stall positions. Output: Maximum possible minimum distance. Constraints: 2 <= k <= n <= 10^5.)*
  * Sample 1: Input `5 3 / 1 2 8 4 9` -> Output `3`
  * Sample 2: Input `4 2 / 1 5 10 20` -> Output `19`
  * *Hints:* Greedily place the first cow at `stalls[0]` and each next cow at the first stall `>= last + dist`.

  ```python
  
  ```

n, k = map(int, input().split()) stalls = sorted(map(int, input().split()))

def can(dist): placed, last = 1, stalls\[0\] for pos in stalls\[1:\]: if pos - last >= dist: placed += 1 last = pos if placed == k: return True return placed >= k

lo, hi = 0, stalls\[-1\] - stalls\[0\] while lo < hi: mid = (lo + hi + 1) // 2 if can(mid): lo = mid else: hi = mid - 1 print(lo)

````
**Debugging Drill (Spot & Fix the Bug):** This Maximize-Answer binary search hangs in an infinite loop when `lo = 3, hi = 4` and `can(3)` is True.
```python
while lo < hi:
  mid = (lo + hi) // 2
  if can(mid):
      lo = mid
  else:
      hi = mid - 1
````

*Fix & Explanation:* Rounding `mid` UP (`(lo + hi + 1) // 2`) guarantees progress whenever `lo = mid` is used.

### Section 3 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. For a single search on an unsorted array of size `n`, which is asymptotically faster? — (A) Sort then Binary Search | (B) Linear Search | (C) Rotated Binary Search | (D) Both are O(1) *(Ans: **B** — Linear search is `O(n)` vs `O(n log n)` to sort first.)*
2. What does `upper_bound(arr, x) - lower_bound(arr, x)` compute on a sorted array? — (A) The index of `x` | (B) The number of occurrences of `x` | (C) The array length | (D) The maximum value *(Ans: **B** — It counts all elements equal to `x` in `O(log n)` time.)*
3. In a rotated sorted array with distinct elements, what is guaranteed at every midpoint `mid`? — (A) `arr[mid]` is the minimum | (B) At least one of `[lo..mid]` or `[mid..hi]` is sorted | (C) Both halves are unsorted | (D) `arr[0]` is the maximum *(Ans: **B** — Only one wrap-around drop exists, so at least one half is free of it.)*
4. Why does peak finding work in `O(log n)` even though the array is not sorted? — (A) Because comparing `arr[mid]` and `arr[mid+1]` guarantees a peak in the uphill half | (B) Because Python sorts internally | (C) Because peaks are always at `n//2` | (D) It actually takes `O(n)` *(Ans: **A** — A local slope invariant is enough to eliminate half the array every step.)*
5. What precondition is required for Binary Search on Answer? — (A) Input must be sorted | (B) The feasibility predicate `can(x)` must be monotonic over the answer space | (C) Answer must be <= 100 | (D) Array must have unique elements *(Ans: **B** — Monotonicity (`False...True` or `True...False`) allows halving the candidate answer range.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* lower_bound -> First index with `arr[i] >= x`; upper_bound -> First index with `arr[i] > x`; Peak Search -> Compare `arr[mid]` vs `arr[mid + 1]`; Binary Search on Answer -> Search monotonic feasibility predicate `can(mid)`
* *Lego Code-Block Puzzle:* Order the blocks for overflow-safe classic binary search. (Correct block order: `[0, 1, 2, 3, 4, 5]`)

**Mini-Project — Adaptive Capacity Planner & Search Engine:** Build a multi-mode search engine combining lower/upper bound range counters, rotated log search, and a Binary Search on Answer capacity planner.

* Support O(log n) range frequency queries `[L, R]` on sorted event timestamps.
* Locate timestamps inside a wrapped (rotated) circular log buffer.
* Compute minimum worker bandwidth to process all queued jobs within a target SLA deadline.

## Section 4: Classical & Divide-and-Conquer Sorting Algorithms

*Basic Certification Tier · Level 2 — Core Linear Structures · Medium · \~120 mins*

### LDSA-4.1: Sorting Fundamentals, Stability, In-Place Property & Custom Comparators

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Define sorting stability and write multi-key custom comparators (`key=` and `cmp_to_key`) in Python.

**Why It Matters:** Imagine sorting a spreadsheet first by Name, then by Department. A **stable** sort keeps employees within the same Department still sorted by Name—an unstable sort scrambles those ties! *Real-world use:* E-commerce product listings (sort by rating, tie-break by price), SQL `ORDER BY`, and leaderboards rely on stable sorting and custom comparators.

**Core Concept:** A sorting algorithm is **stable** if two records with equal sort keys keep their original relative order. It is **in-place** if it uses $O(1)$ (or $O(\log n)$ stack) extra memory. In Python, `.sort(key=...)` and `sorted(..., key=...)` use **Timsort** (stable, $O(n \log n)$). Use tuple keys like `key=lambda x: (-x[1], x[0])` for multi-column sorting, or `functools.cmp_to_key` for pairwise comparison rules (like Largest Number concatenation).

**Visual Trace Spec (`stability-comparator-trace`):**

* Step 1 — **Input Records**: \[('Ava', 90), ('Ben', 80), ('Cam', 90)\]
* Step 2 — **Stable Sort by Score Desc**: \[('Ava', 90), ('Cam', 90), ('Ben', 80)\] -> Ava stays before Cam!
* Step 3 — **Tuple Key (-score, name)**: Explicitly sorts score descending, then name ascending.

**Syntax & Code Example:**

```python
from functools import cmp_to_key

students = [("Cam", 90), ("Ben", 80), ("Ava", 90)]
# Multi-key: highest score first, then alphabetical name
ranked = sorted(students, key=lambda s: (-s[1], s[0]))
print("Ranked:", ranked)

# Custom pairwise comparator: largest concatenated number
nums = ["3", "30", "34", "5", "9"]
nums.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))
print("Largest:", "".join(nums))
```

* Line 5: Negating numeric score `-s[1]` sorts descending while `s[0]` breaks ties ascending.
* Line 10: `cmp_to_key` compares `a + b` vs `b + a` to decide whether `a` should precede `b`.
* Line 11: Produces `9534330` instead of lexicographical `9534303`.

**Common Mistake — Returning a boolean (`True`/`False`) from a `cmp_to_key` comparator:** `cmp_to_key` expects negative (`a < b`), zero (`a == b`), or positive (`a > b`); booleans only produce `0` or `1`.

```python
# Avoid:
nums.sort(key=cmp_to_key(lambda a, b: a + b > b + a))  # Returns 1/0, never -1!
# Use:
nums.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))
```

**Quick Check (Active Recall):**

1. Which sorting algorithms are STABLE in their standard implementations? — (A) Quick Sort and Selection Sort | (B) Insertion Sort, Merge Sort, and Timsort | (C) Heap Sort and Selection Sort | (D) Only Quick Sort\
   *Answer:* **B** — Insertion Sort, Merge Sort, Counting/Radix Sort, and Python's Timsort preserve equal-key order.
2. How do you sort `(name, score)` tuples by `score` descending and `name` ascending in Python? — (A) `key=lambda x: (x[1], x[0])` | (B) `key=lambda x: (-x[1], x[0])` | (C) `reverse=True` alone | (D) `key=lambda x: (x[0], -x[1])`\
   *Answer:* **B** — Tuple `(-score, name)` sorts smaller `-score` (higher score) first, breaking ties alphabetically by `name`.

**Graduated Coding Practice:**

* **\[Easy\] Multi-Key Leaderboard Sort:** Given `n` players (`name score`), sort by `score` descending, breaking ties by `name` ascending. *(Input: Line 1: `n`. Next `n` lines: `name score`. Output: `n` sorted lines `name score`. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `3 / Cam 90 / Ben 80 / Ava 90` -> Output `Ava 90 / Cam 90 / Ben 80`
  * Sample 2: Input `2 / Zoe 50 / Amy 50` -> Output `Amy 50 / Zoe 50`
  * *Hints:* Parse `(name, int(score))`. | Sort with `key=lambda p: (-p[1], p[0])`.

  ```python
  
  ```

n = int(input()) players = \[\] for \_ in range(n): name, sc = input().split() players.append((name, int(sc))) players.sort(key=lambda p: (-p\[1\], p\[0\])) for name, sc in players: print(name, sc)

````
- **[Medium] Sort by Frequency Then Value:** Sort `n` integers by increasing frequency; break ties by decreasing value. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted space-separated integers. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `6 / 1 1 2 2 2 3` -> Output `3 1 1 2 2 2`
- Sample 2: Input `5 / 2 3 1 3 2` -> Output `1 3 3 2 2`
- *Hints:* Precompute `freq = Counter(arr)`. | Sort with `key=lambda x: (freq[x], -x)`.
```python
from collections import Counter
n = int(input())
arr = list(map(int, input().split()))
freq = Counter(arr)
arr.sort(key=lambda x: (freq[x], -x))
print(*arr)
````

* **\[Hard\] Largest Concatenated Number:** Given `n` non-negative integers, arrange them to form the largest possible integer string. *(Input: Line 1: `n`. Line 2: `n` non-negative integers. Output: Largest integer string (return `0` if all zeros). Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 / 3 30 34 5 9` -> Output `9534330`
  * Sample 2: Input `2 / 0 0` -> Output `0`
  * *Hints:* Compare `a + b` vs `b + a` with `cmp_to_key`. | If `nums[0] == '0'`, print `'0'`.

  ```python
  
  ```

from functools import cmp_to_key n = int(input()) nums = input().split() def cmp(a, b): if a + b > b + a: return -1 if a + b < b + a: return 1 return 0 nums.sort(key=cmp_to_key(cmp)) print("0" if nums\[0\] == "0" else "".join(nums))

````
**Debugging Drill (Spot & Fix the Bug):** This Largest Number solution prints `000` for input `[0, 0, 0]`.
```python
res = "".join(nums)
print(res)
````

*Fix & Explanation:* If the largest digit string placed first is `'0'`, every string is `'0'`, so the numeric result is `'0'`.

### LDSA-4.2: Bubble Sort (Early Exit) & Selection Sort — Mechanics & Trade-offs

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Compare Bubble Sort's adaptive O(n) best case against Selection Sort's O(n) maximum swaps.

**Why It Matters:** Bubble Sort repeatedly swaps neighbors until the heaviest bubble floats to the top. Selection Sort scans the whole room for the shortest person and does just ONE swap to put them in seat 0. *Real-world use:* Selection Sort minimizes writes (at most n-1 swaps), making it useful on flash/EEPROM memory where writes are expensive; Bubble Sort teaches adaptive early exit.

**Core Concept:** **Bubble Sort** compares adjacent pairs and swaps out-of-order neighbors; with a `swapped` flag, an already-sorted array finishes in **$O(n)$** best case (worst $O(n^2)$, **stable**). **Selection Sort** finds the minimum in `[i..n-1]` and swaps it into index `i`: always **$O(n^2)$** comparisons, at most **$n - 1$ swaps**, and **unstable** (long-distance swaps jump over equal keys).

**Visual Trace Spec (`sorting-bars-visualizer`):**

* Step 1 — **Bubble Pass 1**: \[5, 1, 4, 2\] -> \[1, 4, 2, 5\] (5 bubbled to index 3).
* Step 2 — **Selection Pass 1**: \[5, 1, 4, 2\] -> min is 1 at idx 1 -> 1 swap -> \[1, 5, 4, 2\].
* Step 3 — **Trade-off**: Bubble: stable, adaptive O(n) best. Selection: <= n-1 swaps, unstable.

**Syntax & Code Example:**

```python
def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

print(bubble_sort([5, 1, 4, 2]), selection_sort([5, 1, 4, 2]))
```

* Line 5: Inner loop shrinks by `i` each pass because the last `i` elements are already locked in place.
* Line 9: Early exit breaks immediately if a pass makes 0 swaps (array is sorted).
* Line 20: Selection sort executes at most 1 swap per outer iteration.

**Common Mistake — Using `>=` instead of `>` in Bubble Sort (destroys stability!):** Swapping equal elements reverses their original order and wastes swaps.

```python
# Avoid:
if arr[j] >= arr[j + 1]:  # Swaps equal elements -> UNSTABLE!
# Use:
if arr[j] > arr[j + 1]:   # Preserves relative order of equal keys
```

**Quick Check (Active Recall):**

1. Why is Selection Sort unstable on `[4a, 4b, 1]`? — (A) It never swaps | (B) Swapping `4a` with `1` jumps `4a` past `4b`, producing `[1, 4b, 4a]` | (C) It uses extra RAM | (D) It only works on unique numbers\
   *Answer:* **B** — A long-range swap moves `4a` behind `4b`, inverting their equal-key order.
2. On an already-sorted array of 1,000 elements, how many passes does Early-Exit Bubble Sort run? — (A) 1 pass (999 comparisons, 0 swaps) | (B) 500 passes | (C) 1,000 passes | (D) 0 comparisons\
   *Answer:* **A** — Pass 1 verifies `swapped == False` and immediately breaks in O(n).

**Graduated Coding Practice:**

* **\[Easy\] Bubble Sort Swap Counter:** Sort an array using Bubble Sort and print the sorted array on line 1 and the total number of adjacent swaps on line 2. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Line 1: sorted array. Line 2: swap count. Constraints: 1 <= n <= 500.)*
  * Sample 1: Input `4 / 4 3 2 1` -> Output `1 2 3 4 / 6`
  * Sample 2: Input `4 / 1 2 3 4` -> Output `1 2 3 4 / 0`
  * *Hints:* Increment `swaps += 1` inside `if arr[j] > arr[j + 1]`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) swaps = 0 for i in range(n - 1): did = False for j in range(n - 1 - i): if arr\[j\] > arr\[j + 1\]: arr\[j\], arr\[j + 1\] = arr\[j + 1\], arr\[j\] swaps += 1 did = True if not did: break print(\*arr) print(swaps)

````
- **[Medium] Selection Sort Write Counter:** Sort an array using Selection Sort, swapping ONLY when `min_idx != i`. Print the sorted array on line 1 and the exact swap count on line 2. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Line 1: sorted array. Line 2: swap count. Constraints: 1 <= n <= 500.)*
- Sample 1: Input `5 / 64 25 12 22 11` -> Output `11 12 22 25 64 / 3`
- Sample 2: Input `4 / 1 2 3 4` -> Output `1 2 3 4 / 0`
- *Hints:* Find `min_idx` in `i..n-1`; swap and increment count only if `min_idx != i`.
```python
n = int(input())
arr = list(map(int, input().split()))
swaps = 0
for i in range(n - 1):
  m = i
  for j in range(i + 1, n):
      if arr[j] < arr[m]:
          m = j
  if m != i:
      arr[i], arr[m] = arr[m], arr[i]
      swaps += 1
print(*arr)
print(swaps)
````

* **\[Hard\] K-th Pass Snapshot of Bubble Sort:** Given `n`, `k`, and an array, print the array state after exactly `k` full outer passes of Bubble Sort. *(Input: Line 1: `n k`. Line 2: `n` integers. Output: Array after `k` passes. Constraints: 1 <= n <= 500, 0 <= k <= n.)*
  * Sample 1: Input `5 1 / 5 1 4 2 8` -> Output `1 4 2 5 8`
  * Sample 2: Input `5 2 / 5 1 4 2 8` -> Output `1 2 4 5 8`
  * *Hints:* Run outer loop for `min(k, n - 1)` passes.

  ```python
  
  ```

n, k = map(int, input().split()) arr = list(map(int, input().split())) for i in range(min(k, n - 1)): for j in range(n - 1 - i): if arr\[j\] > arr\[j + 1\]: arr\[j\], arr\[j + 1\] = arr\[j + 1\], arr\[j\] print(\*arr)

````
**Debugging Drill (Spot & Fix the Bug):** This Bubble Sort causes `IndexError` on `arr[j + 1]`.
```python
for i in range(n):
  for j in range(n - i):
      if arr[j] > arr[j + 1]:
          arr[j], arr[j + 1] = arr[j + 1], arr[j]
````

*Fix & Explanation:* When `i == 0`, `j` reaches `n - 1`, making `j + 1 == n` out of bounds; inner range must stop at `n - 1 - i`.

### LDSA-4.3: Insertion Sort & Why It Shines on Nearly Sorted Small Arrays

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Implement shift-based Insertion Sort and explain why production hybrids (Timsort, Introsort) switch to it for small subarrays.

**Why It Matters:** Sorting playing cards in your hand: you pick up one new card at a time and slide larger cards slightly right until you drop the new card into its exact sorted spot. *Real-world use:* Python's Timsort, Java's Dual-Pivot Quicksort, and C++'s `std::sort` all switch to Insertion Sort when subarray size drops below \~16–32 elements because its tiny constant factor and cache locality beat recursive sorts!

**Core Concept:** **Insertion Sort** grows a sorted prefix `[0..i-1]`. For each `key = arr[i]`, shift elements `> key` one slot right, then drop `key` into the gap. Complexity: **$O(n)$ best case** (already sorted), **$O(n + I)$** where $I$ is the number of inversions (so **nearly sorted** arrays with $I = O(n)$ finish in linear time!), $O(n^2)$ worst case, $O(1)$ space, **stable**, and **online** (can sort streaming elements as they arrive).

**Visual Trace Spec (`sorting-bars-visualizer`):**

* Step 1 — **i=1, key=3**: \[7 | 3, 5, 2\] -> shift 7 right -> \[3, 7 | 5, 2\].
* Step 2 — **i=2, key=5**: Shift 7 right -> \[3, 5, 7 | 2\].
* Step 3 — **i=3, key=2**: Shift 7, 5, 3 right -> \[2, 3, 5, 7\].

**Syntax & Code Example:**

```python
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr

print(insertion_sort([7, 3, 5, 2, 6]))
```

* Line 3: Saves `key = arr[i]` before shifting overwrites slot `i`.
* Line 5: Strict `arr[j] > key` preserves stability for equal keys.
* Line 8: Drops `key` into its final sorted position `j + 1`.

**Common Mistake — Checking `arr[j] > key` BEFORE `j >= 0` (wrap-around bug in Python!):** Python allows negative indexing (`arr[-1]`), so evaluating `arr[j]` when `j == -1` silently compares against the end of the array!

```python
# Avoid:
while arr[j] > key and j >= 0:  # In Python, arr[-1] is the LAST element!
# Use:
while j >= 0 and arr[j] > key:  # Short-circuits safely when j == -1
```

**Quick Check (Active Recall):**

1. If every element in an array of size `n` is at most `k = 3` positions away from its sorted spot, what is Insertion Sort's runtime? — (A) O(n^2) | (B) O(n \* k) = O(n) | (C) O(log n) | (D) O(2^n)\
   *Answer:* **B** — Each element shifts at most `k = 3` times, giving `O(n * k) = O(n)`.
2. Why does shift-based Insertion Sort beat swap-based Insertion Sort? — (A) Different Big-O | (B) Shifting does 1 write per step instead of 3 writes per swap | (C) Swap-based is unstable | (D) Shift-based uses O(n) space\
   *Answer:* **B** — Saving `key` and shifting overwrites once per element, cutting memory writes by \~3x.

**Graduated Coding Practice:**

* **\[Easy\] Insertion Sort Shift Counter:** Sort an array with Insertion Sort and print the sorted array on line 1 and the total number of element shifts on line 2. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Line 1: sorted array. Line 2: total shifts. Constraints: 1 <= n <= 1000.)*
  * Sample 1: Input `5 / 2 1 3 1 2` -> Output `1 1 2 2 3 / 4`
  * Sample 2: Input `4 / 1 2 3 4` -> Output `1 2 3 4 / 0`
  * *Hints:* Increment `shifts += 1` inside the `while j >= 0 and arr[j] > key` loop.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) shifts = 0 for i in range(1, n): key = arr\[i\] j = i - 1 while j >= 0 and arr\[j\] > key: arr\[j + 1\] = arr\[j\] j -= 1 shifts += 1 arr\[j + 1\] = key print(\*arr) print(shifts)

````
- **[Medium] Binary Insertion Sort:** Use binary search (`bisect_right`) to find the insertion index for each element, reducing comparisons to `O(n log n)`, and print the sorted array. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted array. Constraints: 1 <= n <= 2000.)*
- Sample 1: Input `5 / 7 3 5 2 6` -> Output `2 3 5 6 7`
- Sample 2: Input `4 / 4 4 1 2` -> Output `1 2 4 4`
- *Hints:* Find `pos = bisect_right(arr, key, 0, i)`. | Shift `arr[pos:i]` right by 1 and place `key` at `pos`.
```python
from bisect import bisect_right
n = int(input())
arr = list(map(int, input().split()))
for i in range(1, n):
  key = arr[i]
  pos = bisect_right(arr, key, 0, i)
  arr[pos + 1:i + 1] = arr[pos:i]
  arr[pos] = key
print(*arr)
````

* **\[Hard\] Online Running Median (Insertion Stream):** As `n` integers arrive one by one, maintain a sorted list using online insertion and print the running median after each arrival (formatted to 1 decimal place). *(Input: Line 1: `n`. Line 2: `n` integers. Output: `n` space-separated medians (1 decimal place). Constraints: 1 <= n <= 2000.)*
  * Sample 1: Input `4 / 5 15 1 3` -> Output `5.0 10.0 5.0 4.0`
  * Sample 2: Input `3 / 2 4 6` -> Output `2.0 3.0 4.0`
  * *Hints:* Call `insort(sorted_list, x)` for each incoming `x`. | Compute middle element(s) based on `len(sorted_list)`.

  ```python
  
  ```

from bisect import insort n = int(input()) stream = list(map(int, input().split())) s = \[\] out = \[\] for x in stream: insort(s, x) m = len(s) med = s\[m // 2\] if m % 2 == 1 else (s\[m // 2 - 1\] + s\[m // 2\]) / 2 out.append(f"{med:.1f}") print(\*out)

````
**Debugging Drill (Spot & Fix the Bug):** This Insertion Sort corrupts the list in Python because `arr[j]` is checked before `j >= 0`.
```python
while arr[j] > key and j >= 0:
  arr[j + 1] = arr[j]
  j -= 1
````

*Fix & Explanation:* Always put the bounds check `j >= 0` FIRST so short-circuit evaluation stops before indexing `arr[-1]`.

### LDSA-4.4: Merge Sort — Divide, Conquer, Merge & Counting Inversions

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Implement guaranteed O(n log n) stable Merge Sort and extend its merge step to count array inversions.

**Why It Matters:** Sorting a huge stack of 1,000 exam papers with friends: keep splitting the stack in half until each person holds 1 paper (already sorted!), then zip two sorted stacks back together by always picking the smaller top paper. *Real-world use:* External disk sorting (terabyte files that don't fit in RAM), linked-list sorting, and inversion counting in recommendation engines.

**Core Concept:** **Merge Sort** recursively divides the array in half (`log2 n` levels) and merges two sorted halves in $O(n)$ per level -> guaranteed **$O(n \log n)$** in best, average, and worst cases! It is **stable** (when taking from left on `left[i] <= right[j]`) and uses **$O(n)$ auxiliary space**. Bonus: whenever `right[j] < left[i]` during merge, EVERY remaining element in `left[i..]` forms an inversion with `right[j]` (+`len(left) - i`), counting all inversions in $O(n \log n)$!

**Visual Trace Spec (`merge-sort-tree`):**

* Step 1 — **Divide**: \[38, 27, 43, 3\] -> \[38, 27\] & \[43, 3\] -> \[38\],\[27\],\[43\],\[3\].
* Step 2 — **Merge Level 1**: \[27, 38\] and \[3, 43\] (2 inversions counted).
* Step 3 — **Merge Root**: \[3, 27, 38, 43\] (2 more inversions -> total 4). Guaranteed O(n log n)!

**Syntax & Code Example:**

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged

print(merge_sort([38, 27, 43, 3, 9, 82, 10]))
```

* Line 2: Base case: arrays of size 0 or 1 are already sorted.
* Line 5: Recursively sorts left and right halves.
* Line 10: `<=` takes from `left` on ties, guaranteeing stability.
* Line 14: Appends remaining tail elements from whichever half wasn't exhausted.

**Common Mistake — Using strict `<` in `left[i] < right[j]` during merge (breaks stability!):** Because `left` came before `right` in the original array, equal keys must be taken from `left` first.

```python
# Avoid:
if left[i] < right[j]:  # Picks right[j] on tie -> UNSTABLE!
# Use:
if left[i] <= right[j]:  # Picks left[i] first on tie -> STABLE!
```

**Quick Check (Active Recall):**

1. What is the worst-case time complexity of Merge Sort? — (A) O(n) | (B) O(n log n) | (C) O(n^2) | (D) O(log n)\
   *Answer:* **B** — Merge Sort always splits evenly into halves, guaranteeing `O(n log n)` regardless of input order.
2. When merging `left = [4, 7]` and `right = [2, 5]`, picking `2` from `right` reveals how many inversions with `left`? — (A) 0 | (B) 1 | (C) 2 (both 4 and 7 are > 2) | (D) 4\
   *Answer:* **C** — Since `left` is sorted, if `left[i] > right[j]`, then all `len(left) - i` remaining elements in `left` are also `> right[j]`.

**Graduated Coding Practice:**

* **\[Easy\] Merge Two Sorted Arrays:** Given two sorted arrays of sizes `n` and `m`, merge them into one sorted array in `O(n + m)` time. *(Input: Line 1: `n m`. Line 2: `n` sorted ints. Line 3: `m` sorted ints. Output: `n + m` merged sorted integers. Constraints: 1 <= n, m <= 10^5.)*
  * Sample 1: Input `3 3 / 1 4 7 / 2 3 8` -> Output `1 2 3 4 7 8`
  * Sample 2: Input `2 3 / 5 10 / 1 2 3` -> Output `1 2 3 5 10`
  * *Hints:* Advance `i` and `j` with a `while i < n and j < m` loop, then extend leftovers.

  ```python
  
  ```

n, m = map(int, input().split()) a = list(map(int, input().split())) b = list(map(int, input().split())) out, i, j = \[\], 0, 0 while i < n and j < m: if a\[i\] <= b\[j\]: out.append(a\[i\]); i += 1 else: out.append(b\[j\]); j += 1 out.extend(a\[i:\]) out.extend(b\[j:\]) print(\*out)

````
- **[Medium] Implement Full Merge Sort:** Sort `n` integers using Merge Sort and print the sorted array. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted array. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `6 / 9 3 7 5 6 4` -> Output `3 4 5 6 7 9`
- Sample 2: Input `4 / -5 0 -1 2` -> Output `-5 -1 0 2`
- *Hints:* Split at `mid = len(a) // 2`, recurse, and merge.
```python
def msort(a):
  if len(a) <= 1:
      return a
  m = len(a) // 2
  L, R = msort(a[:m]), msort(a[m:])
  res, i, j = [], 0, 0
  while i < len(L) and j < len(R):
      if L[i] <= R[j]:
          res.append(L[i]); i += 1
      else:
          res.append(R[j]); j += 1
  res.extend(L[i:])
  res.extend(R[j:])
  return res

n = int(input())
arr = list(map(int, input().split()))
print(*msort(arr))
````

* **\[Hard\] Count Inversions in O(n log n):** Given `n` integers, count the total number of pairs `(i, j)` with `i < j` and `arr[i] > arr[j]` in `O(n log n)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Total inversion count. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `5 / 2 4 1 3 5` -> Output `3`
  * Sample 2: Input `4 / 4 3 2 1` -> Output `6`
  * *Hints:* Whenever `R[j] < L[i]`, add `len(L) - i` to the inversion count.

  ```python
  
  ```

def sort_count(a): if len(a) <= 1: return a, 0 m = len(a) // 2 L, inv_l = sort_count(a\[:m\]) R, inv_r = sort_count(a\[m:\]) res, inv, i, j = \[\], inv_l + inv_r, 0, 0 while i < len(L) and j < len(R): if L\[i\] <= R\[j\]: res.append(L\[i\]); i += 1 else: res.append(R\[j\]); j += 1 inv += len(L) - i res.extend(L\[i:\]) res.extend(R\[j:\]) return res, inv

n = int(input()) arr = list(map(int, input().split())) print(sort_count(arr)\[1\])

````
**Debugging Drill (Spot & Fix the Bug):** This inversion counter adds `1` instead of `len(L) - i` when `R[j] < L[i]`, severely undercounting inversions.
```python
else:
  res.append(R[j]); j += 1
  inv += 1  # Misses all remaining elements in L[i+1:]!
````

*Fix & Explanation:* Because `L` is sorted, every element from `L[i]` through `L[-1]` is strictly greater than `R[j]`.

### LDSA-4.5: Quick Sort — Lomuto vs Hoare Partitioning & Pivot Selection

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Trace Lomuto and Hoare partitioning, explain why worst-case Quick Sort hits O(n^2), and prevent it with randomized or median-of-three pivots.

**Why It Matters:** Organizing a crowd by height: pick one random person as the 'pivot'. Everyone shorter steps left, everyone taller steps right—now the pivot is in their exact final seat, and both groups organize themselves independently! *Real-world use:* C's `qsort`, C++'s Introsort, and Java's Dual-Pivot Quicksort rely on Quick Sort's in-place cache locality for top real-world speed.

**Core Concept:** **Quick Sort** picks a **pivot**, partitions the array so elements `<= pivot` are on the left and `>= pivot` on the right, then recurses on both sides. Average time: **$O(n \log n)$**, auxiliary stack space: **$O(\log n)$** (in-place!), **unstable**. Worst case ($O(n^2)$) happens if you always pick the smallest/largest element (e.g., last element on an already-sorted array). Fix: **random pivot** or **median-of-three** (plus 3-way DNF partition for many duplicates).

**Visual Trace Spec (`quicksort-partition-bars`):**

* Step 1 — **Pick Pivot=4**: \[7, 2, 1, 6, 8, 5, 3, 4\] -> pivot at end (4).
* Step 2 — **Lomuto Scan**: Move <=4 left -> \[2, 1, 3, 4, 8, 5, 7, 6\]. Pivot 4 locked at index 3!
* Step 3 — **Recurse**: Sort \[2, 1, 3\] and \[8, 5, 7, 6\] independently in place.

**Syntax & Code Example:**

```python
import random

def partition_lomuto(arr, lo, hi):
    piv_idx = random.randint(lo, hi)
    arr[piv_idx], arr[hi] = arr[hi], arr[piv_idx]
    pivot = arr[hi]
    i = lo
    for j in range(lo, hi):
        if arr[j] <= pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    return i

def quicksort(arr, lo, hi):
    if lo < hi:
        p = partition_lomuto(arr, lo, hi)
        quicksort(arr, lo, p - 1)
        quicksort(arr, p + 1, hi)

a = [7, 2, 1, 6, 8, 5, 3, 4]
quicksort(a, 0, len(a) - 1)
print(a)
```

* Line 4: Picks a random pivot in `[lo, hi]` and moves it to `hi` to defeat sorted-input worst cases.
* Line 9: Elements `<= pivot` swap into the growing left zone `[lo..i-1]`.
* Line 12: Places pivot directly into its final sorted index `i`.
* Line 18: Recurses on `[lo..p-1]` and `[p+1..hi]` (pivot `p` is already final!).

**Common Mistake — Always picking `arr[hi]` as pivot on sorted input without randomization:** Sorted or reverse-sorted inputs are common in production; deterministic end-pivots degrade Quick Sort to O(n^2) and blow the call stack.

```python
# Avoid:
pivot = arr[hi]  # On [1,2,3,...,10000], partitions into (n-1) and 0 -> O(n^2) + RecursionError!
# Use:
piv_idx = random.randint(lo, hi)
arr[piv_idx], arr[hi] = arr[hi], arr[piv_idx]
```

**Quick Check (Active Recall):**

1. What happens to naive Lomuto Quick Sort when ALL elements in the array are equal (`[5, 5, 5, ..., 5]`)? — (A) O(n) | (B) O(n log n) | (C) O(n^2) because every element satisfies `<= pivot` and partitions are maximally unbalanced | (D) O(1)\
   *Answer:* **C** — Lomuto puts all equal elements on one side; 3-way DNF partitioning fixes this to O(n).
2. Why is Quick Sort often faster than Merge Sort in practice despite having an O(n^2) worst case? — (A) Better worst case | (B) In-place cache locality and zero O(n) buffer allocation overhead | (C) Quick Sort is stable | (D) Merge Sort cannot sort integers\
   *Answer:* **B** — In-place sequential scans keep data hot in CPU L1/L2 cache with no extra array allocations.

**Graduated Coding Practice:**

* **\[Easy\] Lomuto Partition Step:** Given an array of `n` integers, perform a single Lomuto partition using `arr[n - 1]` as the pivot. Print the partitioned array on line 1 and the pivot's final index on line 2. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Line 1: partitioned array. Line 2: pivot index. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `7 / 10 80 30 90 40 50 70` -> Output `10 30 40 50 70 90 80 / 4`
  * Sample 2: Input `4 / 4 3 2 1` -> Output `1 3 2 4 / 0`
  * *Hints:* Keep `i = 0`; swap `arr[i]` and `arr[j]` whenever `arr[j] <= pivot`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) pivot = arr\[-1\] i = 0 for j in range(n - 1): if arr\[j\] <= pivot: arr\[i\], arr\[j\] = arr\[j\], arr\[i\] i += 1 arr\[i\], arr\[-1\] = arr\[-1\], arr\[i\] print(\*arr) print(i)

````
- **[Medium] Randomized 3-Way Quick Sort:** Implement Randomized 3-Way Quick Sort (Dutch National Flag partition) so even all-duplicate arrays sort in `O(n)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted array. Constraints: 1 <= n <= 10^5.)*
- Sample 1: Input `7 / 5 2 5 1 5 3 5` -> Output `1 2 3 5 5 5 5`
- Sample 2: Input `5 / 9 8 7 6 5` -> Output `5 6 7 8 9`
- *Hints:* Pick `pivot = arr[random.randint(lo, hi)]`. | Partition into `< pivot`, `== pivot`, `> pivot`, then recurse only on `<` and `>`.
```python
import random
def qsort3(a, lo, hi):
  if lo >= hi:
      return
  pivot = a[random.randint(lo, hi)]
  lt, i, gt = lo, lo, hi
  while i <= gt:
      if a[i] < pivot:
          a[lt], a[i] = a[i], a[lt]
          lt += 1; i += 1
      elif a[i] > pivot:
          a[i], a[gt] = a[gt], a[i]
          gt -= 1
      else:
          i += 1
  qsort3(a, lo, lt - 1)
  qsort3(a, gt + 1, hi)

n = int(input())
arr = list(map(int, input().split()))
qsort3(arr, 0, n - 1)
print(*arr)
````

* **\[Hard\] Hoare Partition Implementation:** Implement Quick Sort using Hoare's two-pointer partition scheme (with middle element as pivot) and print the sorted array. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted array. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `6 / 10 7 8 9 1 5` -> Output `1 5 7 8 9 10`
  * Sample 2: Input `4 / 3 3 1 2` -> Output `1 2 3 3`
  * *Hints:* Choose `pivot = arr[(lo + hi) // 2]`. | Advance `i` while `arr[i] < pivot`, retreat `j` while `arr[j] > pivot`.

  ```python
  
  ```

def hoare(a, lo, hi): pivot = a\[(lo + hi) // 2\] i, j = lo - 1, hi + 1 while True: i += 1 while a\[i\] < pivot: i += 1 j -= 1 while a\[j\] > pivot: j -= 1 if i >= j: return j a\[i\], a\[j\] = a\[j\], a\[i\]

def qsort(a, lo, hi): if lo < hi: p = hoare(a, lo, hi) qsort(a, lo, p) qsort(a, p + 1, hi)

n = int(input()) arr = list(map(int, input().split())) qsort(arr, 0, n - 1) print(\*arr)

````
**Debugging Drill (Spot & Fix the Bug):** This Hoare Quick Sort leaves elements unsorted because it skips index `p` like Lomuto.
```python
p = hoare(a, lo, hi)
qsort(a, lo, p - 1)  # Wrong for Hoare! Pivot is NOT guaranteed to sit at p.
qsort(a, p + 1, hi)
````

*Fix & Explanation:* Hoare partition guarantees `a[lo..p] <= pivot <= a[p+1..hi]`, not that `a[p] == pivot`, so `p` must be included in the left recursive call.

### LDSA-4.6: Non-Comparison Sorts: Counting Sort, Radix Sort & Bucket Sort

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Break the O(n log n) comparison-sort barrier using Counting Sort, LSD Radix Sort, and Bucket Sort when input keys have bounded structure.

**Why It Matters:** Sorting 10,000 exam papers graded 0–100: instead of comparing papers two at a time, set out 101 labeled trays (0 to 100) and drop each paper straight into its tray—done in one linear pass! *Real-world use:* GPU radix sort (millions of 3D particles per frame), IP packet routing, and histogram-based image processing.

**Core Concept:** Any comparison-based sort has an $\Omega(n \log n)$ lower bound. **Non-comparison sorts** beat it by exploiting key structure: (1) **Counting Sort** counts occurrences in `[0..k]` in **$O(n + k)$** (stable when placing backwards via prefix counts); (2) **LSD Radix Sort** runs stable Counting Sort digit-by-digit from least to most significant in **$O(d(n + b))$**; (3) **Bucket Sort** distributes uniformly random floats into $n$ buckets, sorts each tiny bucket, and concatenates in **$O(n)$ average**.

**Visual Trace Spec (`counting-radix-buckets`):**

* Step 1 — **Count Frequencies**: arr=\[4, 2, 2, 8, 3, 3, 1\], count=\[0,1,2,2,1,0,0,0,1\].
* Step 2 — **Prefix Positions**: pref=\[0,1,3,5,6,6,6,6,7\] gives end index of each key.
* Step 3 — **Place Backwards**: Iterating right-to-left places duplicates stably in O(n + k)!

**Syntax & Code Example:**

```python
def counting_sort_by_digit(arr, exp):
    n = len(arr)
    out = [0] * n
    count = [0] * 10
    for x in arr:
        count[(x // exp) % 10] += 1
    for d in range(1, 10):
        count[d] += count[d - 1]
    for i in range(n - 1, -1, -1):
        digit = (arr[i] // exp) % 10
        count[digit] -= 1
        out[count[digit]] = arr[i]
    return out

def radix_sort(arr):
    if not arr:
        return arr
    mx = max(arr)
    exp = 1
    while mx // exp > 0:
        arr = counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr

print(radix_sort([170, 45, 75, 90, 802, 24, 2, 66]))
```

* Line 6: Extracts the current decimal digit `(x // exp) % 10`.
* Line 8: Converts counts into cumulative ending positions.
* Line 9: Iterates BACKWARDS (`n-1` down to `0`) so equal digits preserve prior digit order (critical for Radix Sort!).
* Line 20: Repeats for units (1), tens (10), hundreds (100), etc.

**Common Mistake — Using an UNSTABLE subroutine inside LSD Radix Sort:** LSD Radix Sort relies on stability so ties on the tens digit stay sorted by their ones digit.

```python
# Avoid:
# Placing elements forward (i = 0..n-1) in Counting Sort reverses ties
# -> Destroys the lower-digit order from previous Radix passes!
# Use:
for i in range(n - 1, -1, -1):  # Backward placement preserves stability!
```

**Quick Check (Active Recall):**

1. When is Counting Sort a BAD choice? — (A) Sorting 100,000 exam scores in 0..100 | (B) Sorting 10 integers whose values range from 0 to 10^9 | (C) Sorting lowercase ASCII characters | (D) Sorting ages 0..120\
   *Answer:* **B** — `O(n + k)` allocates a `10^9`-sized count array for just 10 numbers, blowing up memory and time.
2. Why does LSD Radix Sort process digits from RIGHT to LEFT (least significant first)? — (A) It's arbitrary | (B) Stable passes let higher digits break ties while preserving lower-digit order without recursion | (C) Left-to-right is impossible | (D) Because Python reads strings backwards\
   *Answer:* **B** — Each stable pass refines the ordering; the final (most significant) pass leaves equal prefixes ordered by lower digits.

**Graduated Coding Practice:**

* **\[Easy\] Counting Sort with Offset (Handles Negatives):** Sort `n` integers in range `[-1000, 1000]` using Counting Sort in `O(n + k)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted integers. Constraints: 1 <= n <= 10^5, -1000 <= arr\[i\] <= 1000.)*
  * Sample 1: Input `6 / -3 5 0 -3 2 -1` -> Output `-3 -3 -1 0 2 5`
  * Sample 2: Input `4 / 10 10 -10 0` -> Output `-10 0 10 10`
  * *Hints:* `mn, mx = min(arr), max(arr)`. | Allocate `count = [0] * (mx - mn + 1)` and index `x - mn`.

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) mn, mx = min(arr), max(arr) count = \[0\] \* (mx - mn + 1) for x in arr: count\[x - mn\] += 1 out = \[\] for idx, c in enumerate(count): out.extend(\[idx + mn\] \* c) print(\*out)

````
- **[Medium] LSD Radix Sort for Non-Negative Integers:** Sort `n` non-negative integers using LSD Radix Sort (base 10) and print the sorted array. *(Input: Line 1: `n`. Line 2: `n` non-negative integers. Output: Sorted integers. Constraints: 1 <= n <= 10^5, 0 <= arr[i] <= 10^9.)*
- Sample 1: Input `6 / 170 45 75 90 802 24` -> Output `24 45 75 90 170 802`
- Sample 2: Input `4 / 0 100 10 1` -> Output `0 1 10 100`
- *Hints:* Use stable backward-placement Counting Sort per digit `exp = 1, 10, 100...`.
```python
n = int(input())
arr = list(map(int, input().split()))
mx = max(arr)
exp = 1
while mx // exp > 0:
  out = [0] * n
  cnt = [0] * 10
  for x in arr:
      cnt[(x // exp) % 10] += 1
  for d in range(1, 10):
      cnt[d] += cnt[d - 1]
  for i in range(n - 1, -1, -1):
      d = (arr[i] // exp) % 10
      cnt[d] -= 1
      out[cnt[d]] = arr[i]
  arr = out
  exp *= 10
print(*arr)
````

* **\[Hard\] Maximum Gap (Pigeonhole Bucket Sort in O(n)):** Given `n` unsorted non-negative integers, find the maximum difference between two successive elements in their sorted form in `O(n)` time. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Maximum adjacent gap in sorted order (`0` if `n < 2`). Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `4 / 3 6 9 1` -> Output `3`
  * Sample 2: Input `5 / 1 100 50 2 99` -> Output `48`
  * *Hints:* Bucket size `b = max(1, (mx - mn) // (n - 1))`. | By Pigeonhole Principle, the max gap never occurs inside a bucket—only between `prev_max` and `curr_min` of consecutive non-empty buckets!

  ```python
  
  ```

n = int(input()) arr = list(map(int, input().split())) mn, mx = min(arr), max(arr) if n < 2 or mn == mx: print(0) else: bsize = max(1, (mx - mn) // (n - 1)) num_b = (mx - mn) // bsize + 1 bmin = \[None\] \* num_b bmax = \[None\] \* num_b for x in arr: idx = (x - mn) // bsize bmin\[idx\] = x if bmin\[idx\] is None else min(bmin\[idx\], x) bmax\[idx\] = x if bmax\[idx\] is None else max(bmax\[idx\], x) gap, prev = 0, mn for i in range(num_b): if bmin\[i\] is not None: gap = max(gap, bmin\[i\] - prev) prev = bmax\[i\] print(gap)

````
**Debugging Drill (Spot & Fix the Bug):** This Counting Sort crashes on negative numbers because Python indexes `count[-3]` from the end of the array.
```python
count = [0] * (max(arr) + 1)
for x in arr:
  count[x] += 1  # Silent corruption if x < 0!
````

*Fix & Explanation:* Shifting every key by `-min(arr)` maps the full `[mn..mx]` range cleanly onto `[0..mx-mn]`.

### LDSA-4.7: Sorting Complexity Comparison, Quickselect (k-th Element) & Timsort Intuition

**Difficulty:** Medium–Hard | **Duration:** 19 min | **Objective:** Choose the right sorting algorithm for any constraint and use Quickselect to find the k-th smallest element in O(n) expected time.

**Why It Matters:** To find the 3rd-fastest runner in a 1,000-person race, you don't need to sort runners #4 through #1,000! Quickselect partitions the field and only recurses into the side containing rank #3. *Real-world use:* Computing p95/p99 latency percentiles in monitoring dashboards, median filtering in images, and Timsort inside Python & Java.

**Core Concept:** **Quickselect** uses Quick Sort's randomized partition but recurses on **only ONE side** (the side containing target index `k`). Expected work: $n + n/2 + n/4 + \dots = 2n \implies$ **$O(n)$ average time** and $O(1)$ space! Meanwhile, Python's built-in **Timsort** detects natural sorted runs, extends short runs with Insertion Sort, and merges them stably with Merge Sort—achieving $O(n)$ on real-world nearly-sorted data and $O(n \log n)$ worst case.

**Visual Trace Spec (`quickselect-partition-narrowing`):**

* Step 1 — **Find k=2 (3rd smallest)**: arr=\[9, 2, 7, 1, 5, 8\], pivot=5 -> \[2, 1, 5, 9, 7, 8\], p=2.
* Step 2 — **Compare p vs k**: p == k == 2 -> Return arr\[2\] = 5 immediately!
* Step 3 — **Skipped Work**: Never sorted \[2, 1\] or \[9, 7, 8\] -> O(n) expected!

**Syntax & Code Example:**

```python
import random

def quickselect(arr, k):
    """Returns the k-th smallest element (0-indexed) in O(n) expected time."""
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        piv = random.randint(lo, hi)
        arr[piv], arr[hi] = arr[hi], arr[piv]
        pivot = arr[hi]
        i = lo
        for j in range(lo, hi):
            if arr[j] <= pivot:
                arr[i], arr[j] = arr[j], arr[i]
                i += 1
        arr[i], arr[hi] = arr[hi], arr[i]
        if i == k:
            return arr[i]
        elif i < k:
            lo = i + 1
        else:
            hi = i - 1
    return -1

print(quickselect([9, 2, 7, 1, 5, 8], 2))
```

* Line 6: Iterative loop eliminates recursion stack overhead (O(1) auxiliary space).
* Line 16: If pivot lands exactly at `k`, we found the k-th smallest element!
* Line 19: Discards the entire irrelevant half, narrowing `[lo, hi]`.

**Common Mistake — Confusing 1-indexed 'k-th largest' with 0-indexed 'k-th smallest':** In a 0-indexed sorted array, the 1st largest is at `n - 1`, and the `k`-th largest is at `n - k`.

```python
# Avoid:
quickselect(arr, k)  # Wrong when problem asks for 1-indexed k-th LARGEST!
# Use:
quickselect(arr, len(arr) - k)  # 1st largest = index n - 1
```

**Quick Check (Active Recall):**

1. Why is Quickselect's average time `O(n)` while Quick Sort's is `O(n log n)`? — (A) Quickselect doesn't partition | (B) Quickselect recurses on ONLY ONE side (`n + n/2 + n/4 + ... = 2n`), whereas Quick Sort recurses on BOTH sides | (C) Quickselect uses Counting Sort | (D) They have the same complexity\
   *Answer:* **B** — The geometric series `n + n/2 + n/4 + ...` converges to `2n = O(n)`.
2. Which built-in algorithm powers Python's `list.sort()` and `sorted()`? — (A) Quick Sort | (B) Heap Sort | (C) Timsort | (D) Radix Sort\
   *Answer:* **C** — Timsort is Python's stable, adaptive hybrid of Insertion Sort and Merge Sort.

**Graduated Coding Practice:**

* **\[Easy\] K-th Smallest Element (Quickselect):** Given `n` integers and 1-based `k`, find the `k`-th smallest element in `O(n)` expected time. *(Input: Line 1: `n k`. Line 2: `n` integers. Output: The `k`-th smallest integer. Constraints: 1 <= k <= n <= 10^5.)*
  * Sample 1: Input `6 3 / 9 2 7 1 5 8` -> Output `5`
  * Sample 2: Input `5 1 / 10 4 8 2 6` -> Output `2`
  * *Hints:* Use 3-way partition in Quickselect to stay O(n) even on duplicate-heavy inputs!

  ```python
  
  ```

import random n, k = map(int, input().split()) arr = list(map(int, input().split())) target = k - 1 lo, hi = 0, n - 1 while lo <= hi: pivot = arr\[random.randint(lo, hi)\] lt, i, gt = lo, lo, hi while i <= gt: if arr\[i\] < pivot: arr\[lt\], arr\[i\] = arr\[i\], arr\[lt\] lt += 1; i += 1 elif arr\[i\] > pivot: arr\[i\], arr\[gt\] = arr\[gt\], arr\[i\] gt -= 1 else: i += 1 if target < lt: hi = lt - 1 elif target > gt: lo = gt + 1 else: print(pivot) break

````
- **[Medium] K-th Largest Element:** Given `n` integers and 1-based `k`, find the `k`-th largest element in `O(n)` expected time. *(Input: Line 1: `n k`. Line 2: `n` integers. Output: The `k`-th largest integer. Constraints: 1 <= k <= n <= 10^5.)*
- Sample 1: Input `6 2 / 3 2 1 5 6 4` -> Output `5`
- Sample 2: Input `4 4 / 10 20 30 40` -> Output `10`
- *Hints:* Set `target = n - k` and run 3-way Quickselect.
```python
import random
n, k = map(int, input().split())
arr = list(map(int, input().split()))
target = n - k
lo, hi = 0, n - 1
while lo <= hi:
  pivot = arr[random.randint(lo, hi)]
  lt, i, gt = lo, lo, hi
  while i <= gt:
      if arr[i] < pivot:
          arr[lt], arr[i] = arr[i], arr[lt]
          lt += 1; i += 1
      elif arr[i] > pivot:
          arr[i], arr[gt] = arr[gt], arr[i]
          gt -= 1
      else:
          i += 1
  if target < lt:
      hi = lt - 1
  elif target > gt:
      lo = gt + 1
  else:
      print(pivot)
      break
````

* **\[Hard\] Merge Overlapping Intervals:** Given `n` closed intervals `[start, end]`, merge all overlapping intervals and print the merged intervals sorted by start time. *(Input: Line 1: `n`. Next `n` lines: `start end`. Output: Merged intervals, one `start end` per line. Constraints: 1 <= n <= 10^5.)*
  * Sample 1: Input `4 / 1 3 / 2 6 / 8 10 / 15 18` -> Output `1 6 / 8 10 / 15 18`
  * Sample 2: Input `2 / 1 4 / 4 5` -> Output `1 5`
  * *Hints:* Sort intervals by `start` ascending. | Merge if `curr_start <= merged[-1][1]` by taking `max(end)`.

  ```python
  
  ```

n = int(input()) intervals = \[list(map(int, input().split())) for \_ in range(n)\] intervals.sort(key=lambda x: x\[0\]) merged = \[intervals\[0\]\] for s, e in intervals\[1:\]: if s <= merged\[-1\]\[1\]: if e > merged\[-1\]\[1\]: merged\[-1\]\[1\] = e else: merged.append(\[s, e\]) for s, e in merged: print(s, e)

````
**Debugging Drill (Spot & Fix the Bug):** This interval merger overwrites `merged[-1][1] = e` blindly, shrinking `[1, 10]` into `[1, 5]` when `[2, 5]` is inside it.
```python
if s <= merged[-1][1]:
  merged[-1][1] = e
````

*Fix & Explanation:* A nested interval `[2, 5]` inside `[1, 10]` has a smaller end time; always take `max`.

### Section 4 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which sorting algorithm guarantees `O(n log n)` worst-case time AND is stable? — (A) Quick Sort | (B) Selection Sort | (C) Merge Sort | (D) Bubble Sort *(Ans: **C** — Merge Sort is both guaranteed `O(n log n)` in the worst case and stable.)*
2. Which algorithm runs in `O(n)` on nearly sorted arrays and is used as the small-subarray engine inside Timsort? — (A) Selection Sort | (B) Insertion Sort | (C) Quick Sort | (D) Radix Sort *(Ans: **B** — Insertion Sort runs in `O(n + inversions)` with tiny constant overhead.)*
3. Why must Counting Sort place elements backwards (`n-1` down to `0`) when used inside LSD Radix Sort? — (A) To save RAM | (B) To keep the pass stable so lower-digit ordering is preserved | (C) To sort descending | (D) Python requires reverse loops *(Ans: **B** — Stability is mandatory for LSD Radix Sort to maintain lower-digit order across passes.)*
4. What is the expected time complexity of randomized Quickselect for finding the median? — (A) O(log n) | (B) O(n) | (C) O(n log n) | (D) O(n^2) *(Ans: **B** — Recursing on only one side yields `n + n/2 + n/4 + ... = O(n)` expected time.)*
5. What is the theoretical lower bound for any comparison-based sorting algorithm? — (A) Ω(n) | (B) Ω(n log n) | (C) Ω(n^2) | (D) Ω(log n) *(Ans: **B** — A decision tree distinguishing `n!` permutations has height at least `log2(n!) = Ω(n log n)`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Merge Sort -> Guaranteed O(n log n), stable, O(n) space; Insertion Sort -> O(n) best case on nearly sorted arrays; Quickselect -> O(n) expected time for k-th smallest; Counting Sort -> O(n + k) non-comparison integer sort
* *Lego Code-Block Puzzle:* Order the blocks for the stable merge step of Merge Sort. (Correct block order: `[0, 1, 2, 3]`)

**Mini-Project — Multi-Key Leaderboard & Sorting Benchmark Suite:** Build a Python sorting engine comparing Insertion Sort, Merge Sort, 3-Way Quick Sort, and Radix Sort on sorted, reverse, random, and duplicate-heavy datasets, plus a multi-key leaderboard ranker.

* Implement comparison/swap counters for Insertion, Merge, and Quick Sort.
* Verify stability on `(department, score)` records across all stable algorithms.
* Use Quickselect to report exact p50 and p90 scores in O(n) expected time.

## Section 5: Linked Lists & Pointer Manipulation

*Basic Certification Tier · Level 2 — Core Linear Structures · Medium · \~110 mins*

### LDSA-5.1: Singly Linked List Anatomy, Nodes & Dynamic Allocation vs Arrays

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Model singly linked list nodes in Python and contrast linked-list pointer chasing against contiguous array access.

**Why It Matters:** A linked list is a treasure hunt: each clue card holds a piece of data plus the address of the NEXT clue card. Adding a new clue at the start only rewrites one arrow, but reaching clue #50 means walking clues 1 through 49 first! *Real-world use:* OS kernel task queues, memory allocator free-lists, chaining buckets in hash tables, and undo/redo histories.

**Core Concept:** A **Singly Linked List** consists of `Node(val, next)` objects scattered in heap memory, linked by `next` references ending at `None`. Trade-off vs Arrays: **O(1)** head insertion/deletion (no shifting!) vs **O(n)** random access (no `arr[i]` offset math, poorer CPU cache locality, plus extra pointer memory per node).

**Visual Trace Spec (`linked-list-pointer-graph`):**

* Step 1 — **Allocate Nodes**: Node(10) -> Node(20) -> Node(30) -> None, head = Node(10).
* Step 2 — **Traverse**: curr = head; loop while curr is not None: visit(curr.val); curr = curr.next.
* Step 3 — **Prepend 5**: n = Node(5, head); head = n -> O(1) with zero shifts!

**Syntax & Code Example:**

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def from_list(values):
    head = None
    for v in reversed(values):
        head = Node(v, head)
    return head

def to_list(head):
    out = []
    curr = head
    while curr is not None:
        out.append(curr.val)
        curr = curr.next
    return out

head = from_list([10, 20, 30])
print(to_list(head))
```

* Line 1: Defines `Node` storing `val` and `next` (default `None`).
* Line 8: Prepending in reverse builds `[10 -> 20 -> 30 -> None]` in O(n) cleanly.
* Line 15: Standard traversal loop: `while curr is not None: curr = curr.next`.

**Common Mistake — Advancing `head` directly during traversal (losing the start of the list!):** Moving the only reference to the first node makes earlier nodes unreachable.

```python
# Avoid:
while head is not None:
    print(head.val)
    head = head.next  # Now head is None — entire list is lost!
# Use:
curr = head
while curr is not None:
    print(curr.val)
    curr = curr.next  # head still points to the first node
```

**Quick Check (Active Recall):**

1. Which operation is FASTER on a Singly Linked List than on a dynamic array? — (A) Random access `get(i)` | (B) Inserting at the front (`prepend`) | (C) Binary search | (D) Cache-friendly sequential sum\
   *Answer:* **B** — Prepending to a linked list takes `O(1)` by rewiring `new_node.next = head; head = new_node`, vs `O(n)` shifting in an array.
2. What happens if you try to access `curr.next` when `curr` is `None`? — (A) Returns `None` | (B) Raises `AttributeError` | (C) Wraps back to `head` | (D) Deletes the list\
   *Answer:* **B** — `None` has no `.next` attribute; always guard with `if curr is not None`.

**Graduated Coding Practice:**

* **\[Easy\] Build, Length & Sum of Singly Linked List:** Build a singly linked list from `n` integers, then traverse it to print `length sum`. *(Input: Line 1: `n`. Line 2: `n` integers. Output: `length sum`. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `4 / 10 20 30 40` -> Output `4 100`
  * Sample 2: Input `3 / -5 5 12` -> Output `3 12`
  * *Hints:* Build from reversed list or tail pointer. | Traverse with `curr = head`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n = int(input()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) cnt = total = 0 curr = head while curr: cnt += 1 total += curr.val curr = curr.next print(cnt, total)

````
- **[Medium] O(1) Head & Tail Linked List Builder:** Maintain both `head` and `tail` pointers to process `q` commands: `PREPEND x` (O(1)) and `APPEND x` (O(1)). Print the final list. *(Input: Line 1: `q`. Next `q` lines: `PREPEND x` or `APPEND x`. Output: Space-separated node values. Constraints: 1 <= q <= 10^4.)*
- Sample 1: Input `4 / APPEND 2 / PREPEND 1 / APPEND 3 / PREPEND 0` -> Output `0 1 2 3`
- Sample 2: Input `2 / APPEND 9 / APPEND 8` -> Output `9 8`
- *Hints:* When `head is None`, `head = tail = Node(x)`.
```python
class Node:
  def __init__(self, val, nxt=None):
      self.val = val
      self.next = nxt

q = int(input())
head = tail = None
for _ in range(q):
  op, x = input().split()
  node = Node(int(x))
  if head is None:
      head = tail = node
  elif op == "PREPEND":
      node.next = head
      head = node
  else:
      tail.next = node
      tail = node
out, curr = [], head
while curr:
  out.append(curr.val)
  curr = curr.next
print(*out)
````

* **\[Hard\] Search & Move-to-Head in Linked List:** Given `n` values forming a linked list and a `target`, if `target` exists, unlink its first occurrence and move that node to `head` in `O(n)` time and `O(1)` extra space. Print the updated list. *(Input: Line 1: `n target`. Line 2: `n` integers. Output: Updated list values. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `5 30 / 10 20 30 40 50` -> Output `30 10 20 40 50`
  * Sample 2: Input `4 99 / 1 2 3 4` -> Output `1 2 3 4`
  * *Hints:* Track `prev` and `curr`. | When `curr.val == target` and `prev is not None`: `prev.next = curr.next; curr.next = head; head = curr`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n, target = map(int, input().split()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) prev, curr = None, head while curr: if curr.val == target: if prev is not None: prev.next = curr.next curr.next = head head = curr break prev, curr = curr, curr.next out, c = \[\], head while c: out.append(c.val) c = c.next print(\*out)

````
**Debugging Drill (Spot & Fix the Bug):** Appending to an empty list crashes with `AttributeError: 'NoneType' object has no attribute 'next'`.
```python
head = tail = None
node = Node(10)
tail.next = node
tail = node
````

*Fix & Explanation:* When the list is empty, `tail` is `None`, so you must initialize both `head` and `tail` to the new node.

### LDSA-5.2: Insertion, Deletion & the Dummy Head Sentinel Technique

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Eliminate special-case head bugs during linked list insertions and deletions using a dummy sentinel node.

**Why It Matters:** A dummy head node is like a permanent hitch attached to the front of a train: even if you unlink Car #1, the hitch stays put, so unlinking Car #1 works with the exact same code as unlinking Car #5! *Real-world use:* Nearly every production linked-list mutation (removing matching values, partitioning, merging sorted lists) uses a dummy sentinel to guarantee clean, branch-free pointer rewiring.

**Core Concept:** Without a sentinel, deleting or inserting at index 0 requires a separate `if head` branch. Creating `dummy = Node(0, head)` gives EVERY real node (including the original `head`!) a valid predecessor `prev`. When done, simply return `dummy.next`.

**Visual Trace Spec (`linked-list-dummy-sentinel`):**

* Step 1 — **Attach Dummy**: dummy(0) -> 7 -> 3 -> 7 -> 5 -> None (delete all 7s).
* Step 2 — **Bypass First 7**: prev=dummy: prev.next = prev.next.next -> dummy -> 3 -> 7 -> 5.
* Step 3 — **Return dummy.next**: dummy -> 3 -> 5 -> None -> return Node(3)!

**Syntax & Code Example:**

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def remove_all(head, target):
    dummy = Node(0, head)
    prev = dummy
    while prev.next is not None:
        if prev.next.val == target:
            prev.next = prev.next.next
        else:
            prev = prev.next
    return dummy.next

h = Node(7, Node(3, Node(7, Node(5))))
h = remove_all(h, 7)
vals = []
while h:
    vals.append(h.val); h = h.next
print(vals)
```

* Line 7: Wraps `head` behind `dummy`.
* Line 10: When deleting `prev.next`, DO NOT advance `prev` (the new `prev.next` might also equal `target`!).
* Line 13: Only advance `prev` when `prev.next` is kept.
* Line 14: Returns `dummy.next`, which works even if every node was deleted (`None`).

**Common Mistake — Advancing `prev` right after deleting `prev.next` (skips consecutive targets!):** After bypassing `prev.next`, the next node moves into `prev.next` and must be inspected before moving `prev` forward.

```python
# Avoid:
if prev.next.val == target:
    prev.next = prev.next.next
prev = prev.next  # Skips the second 7 in [7, 7, 3]!
# Use:
if prev.next.val == target:
    prev.next = prev.next.next
else:
    prev = prev.next
```

**Quick Check (Active Recall):**

1. If `remove_all` deletes EVERY node in `[7, 7]`, what does `return dummy.next` return? — (A) Node(0) | (B) Node(7) | (C) `None` | (D) Raises AttributeError\
   *Answer:* **C** — Both `7`s are bypassed, leaving `dummy.next` pointing to `None`.
2. To insert a new node at 0-based index `idx` using `dummy`, how many steps do you advance `prev` starting from `dummy`? — (A) `idx - 1` | (B) `idx` | (C) `idx + 1` | (D) `0`\
   *Answer:* **B** — At 0 steps `prev` is `dummy` (before index 0); after `idx` steps `prev` sits right before index `idx`.

**Graduated Coding Practice:**

* **\[Easy\] Remove All Matching Values:** Given a linked list of `n` integers and `target`, delete all nodes with `val == target` using a dummy head and print the remaining list (`EMPTY` if none). *(Input: Line 1: `n target`. Line 2: `n` integers. Output: Remaining values or `EMPTY`. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `5 7 / 7 3 7 7 5` -> Output `3 5`
  * Sample 2: Input `3 2 / 2 2 2` -> Output `EMPTY`
  * *Hints:* Only advance `prev` in the `else` branch.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n, target = map(int, input().split()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) dummy = Node(0, head) prev = dummy while prev.next: if prev.next.val == target: prev.next = prev.next.next else: prev = prev.next out, c = \[\], dummy.next while c: out.append(c.val) c = c.next print(\*out) if out else print("EMPTY")

````
- **[Medium] Insert & Delete at Index Operations:** Start with an empty linked list and process `q` operations: `INS idx val` (insert at 0-based `idx`) and `DEL idx` (delete node at `idx`). Print the final list (`EMPTY` if none). *(Input: Line 1: `q`. Next `q` lines: `INS idx val` or `DEL idx`. Output: Final list or `EMPTY`. Constraints: 1 <= q <= 2000; all indices are guaranteed valid.)*
- Sample 1: Input `4 / INS 0 10 / INS 1 30 / INS 1 20 / DEL 0` -> Output `20 30`
- Sample 2: Input `2 / INS 0 5 / DEL 0` -> Output `EMPTY`
- *Hints:* Keep a persistent `dummy = Node(0)` and advance `prev` `idx` steps.
```python
class Node:
  def __init__(self, val, nxt=None):
      self.val = val
      self.next = nxt

q = int(input())
dummy = Node(0)
for _ in range(q):
  parts = input().split()
  idx = int(parts[1])
  prev = dummy
  for _ in range(idx):
      prev = prev.next
  if parts[0] == "INS":
      prev.next = Node(int(parts[2]), prev.next)
  else:
      prev.next = prev.next.next
out, c = [], dummy.next
while c:
  out.append(c.val)
  c = c.next
print(*out) if out else print("EMPTY")
````

* **\[Hard\] Partition Linked List Around X (Stable):** Given a linked list and value `x`, partition it so all nodes `< x` come before nodes `>= x`, preserving original relative order within each partition. *(Input: Line 1: `n x`. Line 2: `n` integers. Output: Partitioned list values. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `6 3 / 1 4 3 2 5 2` -> Output `1 2 2 4 3 5`
  * Sample 2: Input `3 5 / 6 7 8` -> Output `6 7 8`
  * *Hints:* Use TWO dummy heads: `lt_dummy` and `ge_dummy`. | Connect `lt_tail.next = ge_dummy.next` and set `ge_tail.next = None`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n, x = map(int, input().split()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) lt_d, ge_d = Node(0), Node(0) lt, ge = lt_d, ge_d curr = head while curr: if curr.val < x: lt.next = curr lt = lt.next else: ge.next = curr ge = ge.next curr = curr.next ge.next = None lt.next = ge_d.next out, c = \[\], lt_d.next while c: out.append(c.val) c = c.next print(\*out)

````
**Debugging Drill (Spot & Fix the Bug):** Partitioning `[1, 4, 2]` around `x=3` creates an infinite cycle if `ge.next = None` is omitted.
```python
lt.next = ge_d.next
return lt_d.next  # ge(4).next still points to Node(2) -> CYCLE!
````

*Fix & Explanation:* Reusing existing nodes leaves old `.next` pointers intact; always null-terminate the final tail node.

### LDSA-5.3: Iterative & Recursive Linked List Reversal (Full & Sublist)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Reverse a singly linked list in O(n) time and O(1) space using the 3-pointer dance (`prev`, `curr`, `nxt`) and extend it to sublist `[L..R]` reversal.

**Why It Matters:** Reversing a line of people holding hands: before person B lets go of person C's hand to grab person A's hand, remember who C is—otherwise the rest of the line drifts away! *Real-world use:* Palindrome linked-list verification, k-group batch reversal, and reversing stack/history chains in place.

**Core Concept:** Iterative reversal uses three pointers: `prev = None`, `curr = head`. Each step: (1) save `nxt = curr.next`, (2) flip arrow `curr.next = prev`, (3) advance `prev = curr; curr = nxt`. When `curr` hits `None`, `prev` is the new head! Complexity: **$O(n)$ time, $O(1)$ auxiliary space** (vs $O(n)$ stack space for recursive reversal).

**Visual Trace Spec (`linked-list-reversal-arrows`):**

* Step 1 — **Start**: prev=None, curr=1 -> 2 -> 3 -> None.
* Step 2 — **Flip 1 & 2**: None <- 1 <- 2 (prev), curr=3 -> None.
* Step 3 — **Done**: None <- 1 <- 2 <- 3 (prev=new head), curr=None.

**Syntax & Code Example:**

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def reverse_list(head):
    prev, curr = None, head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

h = Node(1, Node(2, Node(3, Node(4))))
h = reverse_list(h)
res = []
while h:
    res.append(h.val); h = h.next
print(res)
```

* Line 9: Saves `curr.next` BEFORE overwriting `curr.next = prev`.
* Line 10: Flips the link backwards to `prev`.
* Line 11: Shifts `(prev, curr)` one step right.
* Line 13: Returns `prev` as the new head.

**Common Mistake — Overwriting `curr.next` before saving it:** Once `curr.next` points to `prev`, the reference to the rest of the original list is lost unless saved in `nxt`.

```python
# Avoid:
curr.next = prev
curr = curr.next  # Moves BACKWARDS to prev instead of forward!
# Use:
nxt = curr.next
curr.next = prev
prev, curr = curr, nxt
```

**Quick Check (Active Recall):**

1. Why is iterative reversal preferred over recursive reversal for a list of 100,000 nodes in Python? — (A) Iterative is O(log n) | (B) Recursive reversal uses O(n) call stack frames and hits Python's recursion limit (\~1000) | (C) Recursive reversal is incorrect | (D) Iterative creates new nodes\
   *Answer:* **B** — Iterative reversal runs in O(1) stack space and never risks `RecursionError`.
2. In `reverse_list(head)`, what is returned when `head` is `None`? — (A) Raises AttributeError | (B) `None` | (C) `0` | (D) Infinite loop\
   *Answer:* **B** — The `while` loop never executes and `prev` (`None`) is returned cleanly.

**Graduated Coding Practice:**

* **\[Easy\] Reverse Entire Singly Linked List:** Reverse a singly linked list of `n` integers in `O(1)` auxiliary space and print the reversed sequence. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Reversed space-separated integers. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `5 / 1 2 3 4 5` -> Output `5 4 3 2 1`
  * Sample 2: Input `1 / 42` -> Output `42`
  * *Hints:* Use `prev, curr = None, head` and save `nxt = curr.next`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n = int(input()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) prev, curr = None, head while curr: nxt = curr.next curr.next = prev prev, curr = curr, nxt out, c = \[\], prev while c: out.append(c.val) c = c.next print(\*out)

````
- **[Medium] Reverse Sublist Between Positions L and R:** Given a linked list and 1-based positions `L` and `R`, reverse ONLY the nodes from position `L` to `R` in one pass. *(Input: Line 1: `n L R`. Line 2: `n` integers. Output: Modified list values. Constraints: 1 <= L <= R <= n <= 10^4.)*
- Sample 1: Input `5 2 4 / 1 2 3 4 5` -> Output `1 4 3 2 5`
- Sample 2: Input `3 1 3 / 10 20 30` -> Output `30 20 10`
- *Hints:* Move `pre` `L - 1` steps from `dummy`. | Let `curr = pre.next`; repeat `R - L` times: pull `nxt = curr.next` to right after `pre`.
```python
class Node:
  def __init__(self, val, nxt=None):
      self.val = val
      self.next = nxt

n, L, R = map(int, input().split())
vals = list(map(int, input().split()))
head = None
for v in reversed(vals):
  head = Node(v, head)
dummy = Node(0, head)
pre = dummy
for _ in range(L - 1):
  pre = pre.next
curr = pre.next
for _ in range(R - L):
  nxt = curr.next
  curr.next = nxt.next
  nxt.next = pre.next
  pre.next = nxt
out, c = [], dummy.next
while c:
  out.append(c.val)
  c = c.next
print(*out)
````

* **\[Hard\] Reverse Nodes in K-Groups:** Reverse nodes of a linked list `k` at a time. If fewer than `k` nodes remain at the end, leave them as-is. *(Input: Line 1: `n k`. Line 2: `n` integers. Output: Modified list values. Constraints: 1 <= k <= n <= 10^4.)*
  * Sample 1: Input `5 2 / 1 2 3 4 5` -> Output `2 1 4 3 5`
  * Sample 2: Input `5 3 / 1 2 3 4 5` -> Output `3 2 1 4 5`
  * *Hints:* Check if `k` nodes exist ahead of `group_prev` first. | Reverse `[group_prev.next .. kth]` and connect `group_prev` to `kth`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n, k = map(int, input().split()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) dummy = Node(0, head) gp = dummy while True: kth = gp for \_ in range(k): kth = kth.next if not kth: break if not kth: break gnext = kth.next prev, curr = gnext, gp.next while curr is not gnext: nxt = curr.next curr.next = prev prev, curr = curr, nxt old_first = gp.next gp.next = kth gp = old_first out, c = \[\], dummy.next while c: out.append(c.val) c = c.next print(\*out)

````
**Debugging Drill (Spot & Fix the Bug):** This K-group reverser reverses a trailing partial group of size < k instead of leaving it intact.
```python
# Starts reversing immediately without checking if k nodes remain!
````

*Fix & Explanation:* Scouting ahead `k` steps before reversing ensures partial tail groups stay in their original order.

### LDSA-5.4: Fast & Slow Pointers: Middle Node, k-th from End & Floyd's Cycle Detection

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Use the tortoise-and-hare pointer technique to find the middle node, remove the k-th node from the end, and detect/locate cycles in O(1) space.

**Why It Matters:** Two runners on a track: if Runner B runs at 2x the speed of Runner A, then (1) on a straight track, when B finishes, A is at the EXACT midpoint; (2) on a circular track, B is guaranteed to lap A! *Real-world use:* Deadlock/cycle detection in resource graphs, garbage collector reachability checks, and O(1)-space linked list palindrome checks.

**Core Concept:** Start `slow = fast = head`. Advance `slow = slow.next` (1 step) and `fast = fast.next.next` (2 steps) while `fast and fast.next`. (1) **Middle Node:** when `fast` reaches the end, `slow` is at the middle. (2) **Floyd's Cycle Detection:** if a cycle exists, `slow == fast` MUST occur in $O(n)$ time and **$O(1)$ space**. To find the **cycle entry node**, reset one pointer to `head` and move both 1 step at a time—they meet at the exact cycle entry!

**Visual Trace Spec (`floyd-tortoise-hare`):**

* Step 1 — **Start**: 1 -> 2 -> 3 -> 4 -> 5 -> (back to 3). slow=1, fast=1.
* Step 2 — **Chase**: Step 1: s=2,f=3; Step 2: s=3,f=5; Step 3: s=4,f=4 -> COLLISION!
* Step 3 — **Find Entry**: Reset p1=head(1), p2=4 -> step 1x: (2,5) -> (3,3) -> Entry is Node(3)!

**Syntax & Code Example:**

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def detect_cycle_entry(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            p1, p2 = head, slow
            while p1 is not p2:
                p1 = p1.next
                p2 = p2.next
            return p1
    return None

n1, n2, n3, n4 = Node(1), Node(2), Node(3), Node(4)
n1.next, n2.next, n3.next, n4.next = n2, n3, n4, n2
print("Cycle starts at:", detect_cycle_entry(n1).val)
```

* Line 8: Guard `while fast and fast.next` prevents `NoneType` error when jumping 2 steps.
* Line 11: Identity check `slow is fast` (not `==` on values!) detects the exact same node object.
* Line 12: Phase 2: resetting `p1 = head` and stepping both 1x finds the exact cycle entry.

**Common Mistake — Comparing `slow.val == fast.val` instead of `slow is fast`:** Two distinct nodes in an acyclic list can hold the same integer value; a cycle means reaching the exact same node reference.

```python
# Avoid:
if slow.val == fast.val:  # False positive on duplicate values like [1, 2, 1, 2]!
# Use:
if slow is fast:  # Compares node object identity
```

**Quick Check (Active Recall):**

1. In a linked list with NO cycle, why must the loop check `while fast and fast.next`? — (A) To skip odd nodes | (B) Because `fast.next.next` crashes if either `fast` or `fast.next` is `None` | (C) To reverse the list | (D) To save memory\
   *Answer:* **B** — Checking `fast` first short-circuits if `fast` is `None`, and checking `fast.next` ensures `fast.next.next` is valid.
2. Why does Floyd's algorithm beat a `visited = set()` approach for cycle detection? — (A) Faster Big-O time | (B) Uses O(1) auxiliary space instead of O(n) hash-set memory | (C) Works on arrays | (D) Finds the middle automatically\
   *Answer:* **B** — Both run in O(n) time, but Floyd's uses only two pointers (O(1) space).

**Graduated Coding Practice:**

* **\[Easy\] Middle of Linked List (One Pass):** Given `n` integers forming a linked list, find the middle node's value (if even length, return the second middle) in one pass. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Middle node value. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `5 / 1 2 3 4 5` -> Output `3`
  * Sample 2: Input `6 / 1 2 3 4 5 6` -> Output `4`
  * *Hints:* Advance `slow = slow.next`, `fast = fast.next.next` while `fast and fast.next`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n = int(input()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) slow = fast = head while fast and fast.next: slow = slow.next fast = fast.next.next print(slow.val)

````
- **[Medium] Remove K-th Node From End (One Pass):** Remove the `k`-th node from the end of a linked list in ONE pass and print the resulting list (`EMPTY` if none). *(Input: Line 1: `n k`. Line 2: `n` integers. Output: Remaining values or `EMPTY`. Constraints: 1 <= k <= n <= 10^4.)*
- Sample 1: Input `5 2 / 1 2 3 4 5` -> Output `1 2 3 5`
- Sample 2: Input `1 1 / 9` -> Output `EMPTY`
- *Hints:* Start `slow = fast = dummy`. | Move `fast` `k` steps ahead, then move both until `fast.next is None`.
```python
class Node:
  def __init__(self, val, nxt=None):
      self.val = val
      self.next = nxt

n, k = map(int, input().split())
vals = list(map(int, input().split()))
head = None
for v in reversed(vals):
  head = Node(v, head)
dummy = Node(0, head)
slow = fast = dummy
for _ in range(k):
  fast = fast.next
while fast.next:
  slow = slow.next
  fast = fast.next
slow.next = slow.next.next
out, c = [], dummy.next
while c:
  out.append(c.val)
  c = c.next
print(*out) if out else print("EMPTY")
````

* **\[Hard\] O(1)-Space Palindrome Linked List:** Check whether a singly linked list is a palindrome in `O(n)` time and `O(1)` auxiliary space. Print `YES` or `NO`. *(Input: Line 1: `n`. Line 2: `n` integers. Output: `YES` or `NO`. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `5 / 1 2 3 2 1` -> Output `YES`
  * Sample 2: Input `4 / 1 2 3 4` -> Output `NO`
  * *Hints:* 1) Find middle with fast/slow. 2) Reverse second half in place. 3) Compare both halves node-by-node.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n = int(input()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) slow = fast = head while fast and fast.next: slow = slow.next fast = fast.next.next prev, curr = None, slow while curr: nxt = curr.next curr.next = prev prev, curr = curr, nxt p1, p2, ok = head, prev, True while p2: if p1.val != p2.val: ok = False break p1, p2 = p1.next, p2.next print("YES" if ok else "NO")

````
**Debugging Drill (Spot & Fix the Bug):** This cycle detector checks `while fast.next and fast:` which crashes when `fast` becomes `None`.
```python
while fast.next and fast:
  slow = slow.next
  fast = fast.next.next
````

*Fix & Explanation:* Always test `fast` BEFORE `fast.next` so Python short-circuits when `fast` is `None`.

### LDSA-5.5: Merging Sorted Lists, Splitting & Merge Sort on Linked Lists

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Merge sorted linked lists in O(1) extra space and sort any singly linked list in O(n log n) time using Merge Sort.

**Why It Matters:** Merging two sorted linked lists is like zipping a jacket: you don't buy new teeth (allocate new nodes)—you just re-latch the existing links in sorted order! *Real-world use:* Because linked lists lack O(1) random access for Quick Sort, Merge Sort is the gold-standard O(n log n) stable sort for linked lists (e.g., C++ `std::list::sort`).

**Core Concept:** Merging two sorted linked lists uses a `dummy` node and a `tail` pointer, splicing the smaller head node onto `tail.next` in **$O(n + m)$ time and $O(1)$ space**. For **Linked List Merge Sort**: (1) split at the middle (initializing `fast = head.next` so a 2-node list splits 1-1 instead of 2-0!), (2) set `mid.next = None` to sever the halves, (3) recursively sort both halves, and (4) merge them -> **$O(n \log n)$ time, $O(\log n)$ stack space, stable**!

**Visual Trace Spec (`linked-list-merge-sort`):**

* Step 1 — **Split \[4 -> 2 -> 1 -> 3\]**: fast=head.next -> slow stops at 2 -> sever: \[4 -> 2\] and \[1 -> 3\].
* Step 2 — **Sort Halves**: \[2 -> 4\] and \[1 -> 3\].
* Step 3 — **Splice Merge**: dummy -> 1 -> 2 -> 3 -> 4 -> None in O(1) extra node memory!

**Syntax & Code Example:**

```python
class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

def merge_lists(a, b):
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next

def sort_list(head):
    if not head or not head.next:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    right = slow.next
    slow.next = None
    return merge_lists(sort_list(head), sort_list(right))

h = Node(4, Node(2, Node(1, Node(3))))
h = sort_list(h)
out = []
while h:
    out.append(h.val); h = h.next
print(out)
```

* Line 14: `tail.next = a or b` attaches the entire remaining sorted tail in O(1)!
* Line 20: `fast = head.next` ensures a 2-node list splits into 1 + 1 (preventing infinite recursion).
* Line 24: `slow.next = None` cleanly severs the first half from the second half.

**Common Mistake — Starting `fast = head` in Linked List Merge Sort (infinite recursion on 2-node list!):** On a 2-node list, `fast = head` moves `slow` to the 2nd node, leaving the left half with 2 nodes again forever.

```python
# Avoid:
slow = fast = head  # On [2 -> 1], slow ends at 1, head is still [2 -> 1] -> RecursionError!
# Use:
slow, fast = head, head.next  # On [2 -> 1], slow stays at 2 -> splits [2] and [1]
```

**Quick Check (Active Recall):**

1. Why does `tail.next = a or b` finish merging in O(1) for linked lists (unlike arrays)? — (A) Linked lists are shorter | (B) The remaining nodes in `a` or `b` are ALREADY linked together in sorted order | (C) Python copies them automatically | (D) It doesn't work\
   *Answer:* **B** — Pointing `tail.next` to the remaining head splices the entire tail chain in one pointer assignment.
2. Why is Merge Sort preferred over Quick Sort on singly linked lists? — (A) Merge Sort splits sequentially without needing O(1) random access and merges with O(1) extra node memory | (B) Quick Sort cannot compare nodes | (C) Merge Sort is O(n) | (D) Linked lists are always sorted\
   *Answer:* **A** — Merge Sort only needs sequential forward traversal and guarantees stable O(n log n) performance.

**Graduated Coding Practice:**

* **\[Easy\] Merge Two Sorted Linked Lists:** Merge two sorted singly linked lists of sizes `n` and `m` by splicing nodes and print the merged values. *(Input: Line 1: `n m`. Line 2: `n` sorted ints. Line 3: `m` sorted ints. Output: Merged sorted values. Constraints: 1 <= n, m <= 10^4.)*
  * Sample 1: Input `3 3 / 1 2 4 / 1 3 4` -> Output `1 1 2 3 4 4`
  * Sample 2: Input `2 2 / 5 9 / 1 2` -> Output `1 2 5 9`
  * *Hints:* Use `dummy = tail = Node(0)` and `tail.next = a or b`.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

def build(arr): h = None for v in reversed(arr): h = Node(v, h) return h

n, m = map(int, input().split()) a = build(list(map(int, input().split()))) b = build(list(map(int, input().split()))) dummy = tail = Node(0) while a and b: if a.val <= b.val: tail.next, a = a, a.next else: tail.next, b = b, b.next tail = tail.next tail.next = a or b out, c = \[\], dummy.next while c: out.append(c.val) c = c.next print(\*out)

````
- **[Medium] Sort Singly Linked List in O(n log n):** Sort an unsorted singly linked list of `n` integers using Linked List Merge Sort. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Sorted values. Constraints: 1 <= n <= 10^4.)*
- Sample 1: Input `5 / 4 2 1 3 0` -> Output `0 1 2 3 4`
- Sample 2: Input `4 / -1 5 3 0` -> Output `-1 0 3 5`
- *Hints:* Split with `slow, fast = head, head.next`, sever `slow.next = None`, recurse, and merge.
```python
class Node:
  def __init__(self, val, nxt=None):
      self.val = val
      self.next = nxt

def merge(a, b):
  d = t = Node(0)
  while a and b:
      if a.val <= b.val:
          t.next, a = a, a.next
      else:
          t.next, b = b, b.next
      t = t.next
  t.next = a or b
  return d.next

def sort_list(h):
  if not h or not h.next:
      return h
  s, f = h, h.next
  while f and f.next:
      s, f = s.next, f.next.next
  r = s.next
  s.next = None
  return merge(sort_list(h), sort_list(r))

n = int(input())
vals = list(map(int, input().split()))
h = None
for v in reversed(vals):
  h = Node(v, h)
h = sort_list(h)
out = []
while h:
  out.append(h.val); h = h.next
print(*out)
````

* **\[Hard\] Reorder List (L0 -> Ln -> L1 -> Ln-1 ...):** Reorder a singly linked list `L0 -> L1 -> ... -> Ln` in-place into `L0 -> Ln -> L1 -> Ln-1 -> ...` in `O(n)` time and `O(1)` space. *(Input: Line 1: `n`. Line 2: `n` integers. Output: Reordered list values. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `5 / 1 2 3 4 5` -> Output `1 5 2 4 3`
  * Sample 2: Input `4 / 1 2 3 4` -> Output `1 4 2 3`
  * *Hints:* 1) Split at left-biased middle. 2) Reverse second half. 3) Interleave first and second halves.

  ```python
  
  ```

class Node: def **init**(self, val, nxt=None): self.val = val self.next = nxt

n = int(input()) vals = list(map(int, input().split())) head = None for v in reversed(vals): head = Node(v, head) s, f = head, head.next while f and f.next: s, f = s.next, f.next.next second = s.next s.next = None prev, curr = None, second while curr: nxt = curr.next curr.next = prev prev, curr = curr, nxt p1, p2 = head, prev while p2: t1, t2 = p1.next, p2.next p1.next = p2 p2.next = t1 p1, p2 = t1, t2 out, c = \[\], head while c: out.append(c.val) c = c.next print(\*out)

````
**Debugging Drill (Spot & Fix the Bug):** This Linked List Merge Sort hits `RecursionError` on `[2, 1]`.
```python
slow = fast = head
while fast and fast.next:
  slow, fast = slow.next, fast.next.next
right = slow.next
slow.next = None
````

*Fix & Explanation:* Starting `fast = head.next` ensures `slow` stops at the first node of a 2-node list, guaranteeing strictly smaller subproblems.

### LDSA-5.6: Doubly Linked Lists & Circular Linked Lists (O(1) Node Removal & Ring Buffers)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Use sentinel-bounded Doubly Linked Lists for O(1) arbitrary node removal and Circular Linked Lists for round-robin scheduling.

**Why It Matters:** A Doubly Linked List is a two-way street (like browser Back/Forward history): every node knows both who is ahead AND who is behind, so removing yourself from the middle takes O(1) without walking from the start! *Real-world use:* LRU Cache (Hash Map + Doubly Linked List for O(1) eviction), music playlists, text editors, and OS round-robin CPU schedulers (Circular Linked List).

**Core Concept:** A **Doubly Linked List (DLL)** node stores `(val, prev, next)`. Wrapping a DLL between two permanent sentinels (`head_sentinel <-> tail_sentinel`) eliminates EVERY `None` edge case: removing any node `x` is ALWAYS 2 lines (`x.prev.next = x.next; x.next.prev = x.prev`) in **$O(1)$**! A **Circular Linked List** connects `tail.next = head`, ideal for cyclic round-robin stepping.

**Visual Trace Spec (`doubly-linked-list-sentinels`):**

* Step 1 — **Empty Sentinel DLL**: HEAD <-> TAIL (no None checks ever!).
* Step 2 — **Insert A, B**: HEAD <-> A <-> B <-> TAIL.
* Step 3 — **O(1) Remove A**: A.prev.next = A.next; A.next.prev = A.prev -> HEAD <-> B <-> TAIL!

**Syntax & Code Example:**

```python
class DNode:
    def __init__(self, val=0):
        self.val = val
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = DNode()
        self.tail = DNode()
        self.head.next = self.tail
        self.tail.prev = self.head

    def append(self, val):
        node = DNode(val)
        last = self.tail.prev
        last.next = node
        node.prev = last
        node.next = self.tail
        self.tail.prev = node
        return node

    def remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

dll = DoublyLinkedList()
a = dll.append("Song A")
b = dll.append("Song B")
dll.remove(a)
print(dll.head.next.val)
```

* Line 9: Permanent `head` and `tail` sentinels linked together.
* Line 16: `append` inserts right before `self.tail` in O(1) updating 4 pointers.
* Line 24: `remove(node)` unlinks any node in O(1) with zero `if` branches!

**Common Mistake — Updating only `.next` and forgetting `.prev` in a Doubly Linked List:** Leaving a stale `.prev` pointer breaks backward traversal and causes subtle corruption on the next deletion.

```python
# Avoid:
node.prev.next = node.next  # Forgot node.next.prev = node.prev!
# Use:
node.prev.next = node.next
node.next.prev = node.prev
```

**Quick Check (Active Recall):**

1. Given a direct reference to a middle node `x`, what is the time complexity to delete `x` in a Singly Linked List vs a Doubly Linked List? — (A) Both O(1) | (B) Singly O(n) (to find predecessor), Doubly O(1) | (C) Singly O(1), Doubly O(n) | (D) Both O(n)\
   *Answer:* **B** — A DLL node already knows `x.prev`, allowing instant O(1) unlinking.
2. What is the termination condition when traversing a non-empty Circular Linked List starting from `head`? — (A) `while curr is not None` | (B) Stop when `curr` wraps back to `head` (check after first step) | (C) Count to 100 | (D) Never stops\
   *Answer:* **B** — A circular list has no `None` terminator, so checking `curr is not None` would loop infinitely!

**Graduated Coding Practice:**

* **\[Easy\] Browser History (Doubly Linked List):** Start at `homepage`. Process `q` commands: `VISIT url` (clears forward history and moves to `url`), `BACK k` (move up to `k` steps back), `FWD k` (move up to `k` steps forward). Print the current URL after each `BACK` or `FWD`. *(Input: Line 1: `homepage q`. Next `q` lines: commands. Output: Current URL after each `BACK` or `FWD`. Constraints: 1 <= q <= 2000.)*
  * Sample 1: Input `codeviz.io 5 / VISIT a.com / VISIT b.com / BACK 1 / BACK 5 / FWD 1` -> Output `a.com / codeviz.io / a.com`
  * Sample 2: Input `home.dev 3 / VISIT docs.dev / FWD 2 / BACK 1` -> Output `docs.dev / home.dev`
  * *Hints:* Step `curr = curr.prev` while `k > 0 and curr.prev`. | On `VISIT`, link `curr.next = DNode(url, prev=curr)` and advance `curr`.

  ```python
  
  ```

class DNode: def **init**(self, url, prev=None, nxt=None): self.url = url self.prev = prev self.next = nxt

home, q = input().split() q = int(q) curr = DNode(home) for \_ in range(q): parts = input().split() if parts\[0\] == "VISIT": node = DNode(parts\[1\], prev=curr) curr.next = node curr = node elif parts\[0\] == "BACK": k = int(parts\[1\]) while k > 0 and curr.prev: curr = curr.prev k -= 1 print(curr.url) else: k = int(parts\[1\]) while k > 0 and curr.next: curr = curr.next k -= 1 print(curr.url)

````
- **[Medium] Josephus Elimination Circle (Circular Linked List):** `n` players numbered `1..n` stand in a circle. Counting from `1`, every `k`-th player is eliminated until one survivor remains. Simulate with a Circular Linked List and print the survivor. *(Input: Two integers `n k`. Output: Survivor number (1..n). Constraints: 1 <= n <= 2000, 1 <= k <= 2000.)*
- Sample 1: Input `5 2` -> Output `3`
- Sample 2: Input `6 5` -> Output `1`
- *Hints:* Keep `prev` pointing to the node BEFORE `curr`. | Advance `k - 1` steps, unlink `prev.next = curr.next`, and set `curr = prev.next`.
```python
class Node:
  def __init__(self, val):
      self.val = val
      self.next = None

n, k = map(int, input().split())
nodes = [Node(i) for i in range(1, n + 1)]
for i in range(n):
  nodes[i].next = nodes[(i + 1) % n]
prev, curr = nodes[-1], nodes[0]
while curr.next is not curr:
  for _ in range(k - 1):
      prev, curr = curr, curr.next
  prev.next = curr.next
  curr = prev.next
print(curr.val)
````

* **\[Hard\] O(1) Move-to-Front Playlist (DLL + Dict):** Manage a playlist supporting `ADD id`, `PLAY id` (moves existing `id` to front in O(1)), `DEL id` (removes `id` in O(1)), and `SHOW` (prints IDs front-to-back, or `EMPTY`). *(Input: Line 1: `q`. Next `q` lines: commands. Output: One line per `SHOW` command. Constraints: 1 <= q <= 5000.)*
  * Sample 1: Input `6 / ADD 1 / ADD 2 / ADD 3 / PLAY 3 / DEL 2 / SHOW` -> Output `3 1`
  * Sample 2: Input `3 / ADD 9 / DEL 9 / SHOW` -> Output `EMPTY`
  * *Hints:* Store `id -> DNode` in a dictionary. | Write helpers `_remove(node)`, `_insert_after(pos, node)`.

  ```python
  
  ```

class DNode: def **init**(self, val=0): self.val = val self.prev = self.next = None

head, tail = DNode(), DNode() head.next, tail.prev = tail, head pos = {}

def unlink(node): node.prev.next = node.next node.next.prev = node.prev

def insert_after(anchor, node): nxt = anchor.next anchor.next = node node.prev = anchor node.next = nxt nxt.prev = node

q = int(input()) for \_ in range(q): parts = input().split() op = parts\[0\] if op == "ADD": x = int(parts\[1\]) if x not in pos: n = DNode(x) insert_after(tail.prev, n) pos\[x\] = n elif op == "PLAY": x = int(parts\[1\]) if x in pos: unlink(pos\[x\]) insert_after(head, pos\[x\]) elif op == "DEL": x = int(parts\[1\]) if x in pos: unlink(pos.pop(x)) elif op == "SHOW": out, c = \[\], head.next while c is not tail: out.append(c.val) c = c.next print(\*out) if out else print("EMPTY")

````
**Debugging Drill (Spot & Fix the Bug):** Traversing a circular linked list with `while curr is not None` loops forever!
```python
curr = head
while curr is not None:
  print(curr.val)
  curr = curr.next  # Infinite loop in a circular list!
````

*Fix & Explanation:* In a circular list no node points to `None`; stop as soon as `curr` returns to `head`.

### Section 5 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why is a dummy head sentinel used in linked list mutations? — (A) To make random access O(1) | (B) So every real node (including the first) has a non-None predecessor, removing head special cases | (C) To sort the list | (D) To save memory *(Ans: **B** — The dummy sentinel guarantees uniform `prev.next` logic for head and non-head nodes alike.)*
2. What is the auxiliary space complexity of iterative 3-pointer linked list reversal? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n^2) *(Ans: **A** — It uses only three pointer references (`prev`, `curr`, `nxt`).)*
3. In Floyd's Cycle Detection, after `slow` and `fast` collide inside a cycle, how do you find the cycle's entry node? — (A) Return `slow` immediately | (B) Reset one pointer to `head` and step both 1 node at a time until they meet | (C) Reverse the list | (D) Move `fast` 3x speed *(Ans: **B** — By modular distance math, the distance from `head` to entry equals the distance from collision to entry modulo cycle length.)*
4. Why does Linked List Merge Sort initialize `fast = head.next` instead of `fast = head`? — (A) Faster traversal | (B) So a 2-node list splits into 1 + 1 instead of recursing infinitely on 2 + 0 | (C) To make it unstable | (D) To reverse the list *(Ans: **B** — Left-biased middle ensures both halves are strictly smaller than the input list.)*
5. What data structure combination enables O(1) lookup AND O(1) move-to-front / deletion (as in an LRU Cache)? — (A) Array + Binary Search | (B) Hash Map + Sentinel Doubly Linked List | (C) Singly Linked List only | (D) 2D Matrix *(Ans: **B** — The hash map locates any node in O(1), and the DLL unlinks/re-inserts it in O(1).)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Dummy Head Sentinel -> Eliminates head-deletion special cases; Floyd's Tortoise & Hare -> O(1)-space cycle detection; Doubly Linked List -> O(1) removal given a node reference; Circular Linked List -> Wrap-around ring for round-robin stepping
* *Lego Code-Block Puzzle:* Order the blocks for iterative 3-pointer linked list reversal. (Correct block order: `[0, 1, 2, 3, 4, 5]`)

**Mini-Project — Doubly Linked Music Playlist & Browser History Engine:** Build an interactive playlist & browser-navigation engine using a sentinel Doubly Linked List + dictionary index supporting O(1) play/promote, O(1) remove, Back/Forward history, and circular repeat-all mode.

* Implement sentinel-bounded DoublyLinkedList with O(1) append, remove, and move_to_front.
* Support browser-style `VISIT`, `BACK k`, and `FWD k` navigation.
* Add a circular repeat-all iterator and cycle-detection self-test.

## Track 4: Linear DSA — Basic Certification Assessment (Sections 1–5)

*Passing Score: 80% · Time Limit: 35 mins*

* **LDSA-B-Q01 (Sec 1):** Which statement correctly contrasts an ADT with a Concrete Data Structure? — (A) ADTs specify memory addresses | (B) ADTs define allowed operations; Data Structures define concrete storage and implementation | (C) They are identical | (D) ADTs are slower than Data Structures *(Ans: **B** — An ADT is the logical interface; a Data Structure is the concrete memory layout implementing it.)*
* **LDSA-B-Q02 (Sec 1):** What is the Big-O complexity of `for i in range(n): j = 1; while j < n: j *= 2`? — (A) O(n) | (B) O(n log n) | (C) O(n^2) | (D) O(log n) *(Ans: **B** — The outer loop runs `n` times and the inner halving/doubling loop runs `log2(n)` times -> `O(n log n)`.)*
* **LDSA-B-Q03 (Sec 1):** Why does 2x capacity doubling yield `O(1)` amortized append time? — (A) Resizing takes O(1) | (B) Total copies across `n` appends sum to `1 + 2 + 4 + ... + n/2 < n`, averaging < 2 ops per append | (C) It never copies elements | (D) It uses linked nodes *(Ans: **B** — Geometric growth makes resizes exponentially less frequent, keeping average cost constant.)*
* **LDSA-B-Q04 (Sec 2):** Given 1-indexed prefix sum array `pref`, how do you compute the inclusive range sum `arr[L..R]` in O(1)? — (A) `pref[R] - pref[L]` | (B) `pref[R + 1] - pref[L]` | (C) `pref[R] - pref[L + 1]` | (D) `pref[R + 1] + pref[L]` *(Ans: **B** — `pref[R + 1]` holds `arr[0..R]` and `pref[L]` holds `arr[0..L-1]`.)*
* **LDSA-B-Q05 (Sec 2):** In Dutch National Flag 3-way partitioning, why must `mid` NOT be incremented after swapping `arr[mid]` with `arr[high]`? — (A) Because `arr[high]` is always 0 | (B) Because the value swapped from `high` has not been inspected yet | (C) Because `mid` is already at the end | (D) To sort descending *(Ans: **B** — The newly arrived element at `arr[mid]` from the unknown zone must be checked on the next iteration.)*
* **LDSA-B-Q06 (Sec 2):** Which two in-place steps rotate an `n x n` matrix 90° clockwise? — (A) Transpose then reverse each row | (B) Reverse each row then reverse each column | (C) Transpose twice | (D) Swap diagonals only *(Ans: **A** — Transposing across the main diagonal and reversing every row rotates 90° clockwise in O(1) space.)*
* **LDSA-B-Q07 (Sec 3):** For a sorted array with duplicates, what does `upper_bound(arr, x) - lower_bound(arr, x)` return? — (A) First index of `x` | (B) Exact frequency of `x` in `O(log n)` time | (C) Last index of `x` | (D) Sum of all `x` *(Ans: **B** — It counts all elements satisfying `arr[i] == x`.)*
* **LDSA-B-Q08 (Sec 3):** In a rotated sorted array of distinct elements, what holds at any midpoint `mid`? — (A) Both halves are sorted | (B) At least one of `[lo..mid]` or `[mid..hi]` is sorted | (C) `arr[mid]` is always the minimum | (D) Binary search cannot be used *(Ans: **B** — Because only one wrap-around drop exists, at least one half is guaranteed sorted.)*
* **LDSA-B-Q09 (Sec 3):** When maximizing the answer `x` with Binary Search on Answer (`lo = mid` on True), which midpoint formula prevents infinite loops? — (A) `(lo + hi) // 2` | (B) `(lo + hi + 1) // 2` | (C) `(lo + hi - 1) // 2` | (D) `lo * 2` *(Ans: **B** — Upper-mid `(lo + hi + 1) // 2` guarantees progress when `hi == lo + 1`.)*
* **LDSA-B-Q10 (Sec 4):** Which sorting algorithm is stable, guaranteed `O(n log n)` worst-case, and extends naturally to count inversions? — (A) Quick Sort | (B) Selection Sort | (C) Merge Sort | (D) Heap Sort *(Ans: **C** — Merge Sort's merge step counts cross-half inversions in O(n log n) while staying stable.)*
* **LDSA-B-Q11 (Sec 4):** What causes naive Lomuto Quick Sort to hit `O(n^2)` time? — (A) Random pivots | (B) Already-sorted or all-equal inputs with deterministic end-pivot selection | (C) Even array lengths | (D) Negative numbers *(Ans: **B** — Unbalanced `(n-1, 0)` partitions degrade Quick Sort to quadratic time; randomized + 3-way partition fixes this.)*
* **LDSA-B-Q12 (Sec 4):** What is the expected time complexity of randomized Quickselect for finding the `k`-th smallest element? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n log n) *(Ans: **C** — Recursing on only one partition half yields `n + n/2 + n/4 + ... = O(n)` expected work.)*
* **LDSA-B-Q13 (Sec 5):** Why does iterative 3-pointer linked list reversal save `nxt = curr.next` before `curr.next = prev`? — (A) To speed up Python | (B) Because overwriting `curr.next` otherwise loses access to the rest of the list | (C) To detect cycles | (D) To sort values *(Ans: **B** — Preserving `nxt` lets `curr` advance forward after its pointer is flipped backward.)*
* **LDSA-B-Q14 (Sec 5):** What is the auxiliary space complexity of Floyd's Tortoise and Hare cycle detection? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n^2) *(Ans: **A** — Only two pointer variables (`slow` and `fast`) are required.)*
* **LDSA-B-Q15 (Sec 5):** Why does a sentinel-bounded Doubly Linked List support `O(1)` removal of any given node? — (A) It uses binary search | (B) Every real node has direct `prev` and `next` pointers to valid neighbors, avoiding traversal and None checks | (C) It stores an index array | (D) Python optimizes DLLs *(Ans: **B** — Rewiring `node.prev.next = node.next` and `node.next.prev = node.prev` takes constant time.)*

## Mid-Course Capstone: CodeViz Linear Analytics & Playlist Engine

*Unlocks: Track 4: Linear DSA — Foundation / Basic Certification · Est. Time: 90 mins*

Build an integrated Python CLI library uniting Sections 1–5: a 1D/2D Prefix-Sum & Difference-Array telemetry analyzer, a Binary Search on Answer SLA capacity planner, a multi-key Timsort/Quickselect leaderboard ranker, and a sentinel Doubly Linked List playlist & browser-history engine.

**Project Files & Architecture:**

* telemetry_matrix.py — 1D/2D prefix sums, difference array batch updater, in-place 90° matrix rotation
* capacity_planner.py — lower/upper bound range queries, rotated log search, Binary Search on Answer worker planner
* ranker_suite.py — multi-key stable comparator leaderboard, Merge Sort inversion counter, O(n) Quickselect percentiles
* playlist_dll.py — sentinel Doubly Linked List + dict index for O(1) play/promote/delete and Back/Forward history
* test_linear_engine.py — automated assertions covering edge cases, empty inputs, and complexity invariants

**Core Requirements:**

* Answer range sum queries in O(1) and range additions in O(1) per update via prefix/difference arrays.
* Compute minimum worker throughput for SLA job batches via Binary Search on Answer in O(n log S).
* Rank multi-key player records stably and compute p50/p90 percentiles via O(n) Quickselect without full sorting.
* Support O(1) move-to-front, O(1) delete, and Back/Forward navigation on a sentinel Doubly Linked List.

| Grading Criterion | Weight |
| :--- | :---: |
| Correctness & Edge-Case Resilience (Empty, Single, Duplicates, Negatives) | 30% |
| Asymptotic Time & Space Complexity Compliance (O(1) Queries, O(log n) Search, O(n) Select) | 30% |
| Clean Pointer & In-Place Mechanics (Zero Cycles, Zero Off-By-One Errors) | 25% |
| Modular Architecture & Automated Self-Tests | 15% |

## Plain-Language Glossary (Sections 1–5)

| Term | Definition | First Seen |
| :--- | :--- | :---: |
| **1-Indexed Padding** | Placing a leading 0 at `pref[0]` to eliminate `if L == 0` boundary checks. | `LDSA-2.4` |
| **3-Pointer Reversal** | In-place O(n) time, O(1) space linked-list reversal using `prev`, `curr`, and saved `nxt`. | `LDSA-5.3` |
| **3-Reverse Rotation** | In-place O(n) time, O(1) space array rotation using three sub-array reversals. | `LDSA-2.3` |
| **Abstract Data Type (ADT)** | A mathematical or interface specification of data and its permitted operations, independent of implementation. | `LDSA-1.1` |
| **Adaptive Sort** | A sorting algorithm that runs faster when the input is already partially or fully sorted. | `LDSA-4.2` |
| **Algorithm** | A finite, unambiguous sequence of steps that transforms input into desired output. | `LDSA-1.1` |
| **Amortized Complexity** | Average cost per operation over a worst-case sequence of operations. | `LDSA-1.5` |
| **Answer Space** | The `[lo, hi]` interval containing the minimum and maximum possible answers. | `LDSA-3.6` |
| **Asymptotic Analysis** | Evaluating algorithm efficiency as input size approaches infinity, ignoring hardware constants. | `LDSA-1.2` |
| **Auxiliary Space** | Extra temporary memory allocated by an algorithm beyond the input itself. | `LDSA-1.4` |
| **Big-O Notation** | Asymptotic upper bound describing the worst-case growth rate of an algorithm relative to input size n. | `LDSA-1.2` |
| **Big-Omega (Ω)** | Asymptotic lower bound: the algorithm takes at least this growth rate. | `LDSA-1.3` |
| **Big-Theta (Θ)** | Asymptotic tight bound: both upper and lower bounds share the same growth rate. | `LDSA-1.3` |
| **Binary Search** | O(log n) divide-and-conquer search on sorted data that halves the search interval every step. | `LDSA-3.2` |
| **Binary Search on Answer** | Binary searching over the range of candidate answers using a monotonic feasibility predicate. | `LDSA-3.6` |
| **Bitonic Array** | An array that strictly increases up to a single peak, then strictly decreases. | `LDSA-3.5` |
| **Boundary Shrinking** | Maintaining `top, bottom, left, right` walls that contract inward during spiral traversal. | `LDSA-2.7` |
| **Bubble Sort** | Adjacent-swap O(n^2) stable sort with O(n) best case when early-exit is enabled. | `LDSA-4.2` |
| **Bucket Sort** | Distributes uniformly spread values into buckets, sorts each bucket, and concatenates in O(n) expected time. | `LDSA-4.6` |
| **Cache Locality** | Hardware speedup achieved when sequentially accessed data resides close together in memory. | `LDSA-2.1` |
| **Call Stack Frame** | Memory block pushed onto the call stack per active function call to store local variables and return address. | `LDSA-1.4` |
| **Capacity vs Size** | Size is the count of stored elements; capacity is the total allocated slots in the backing array. | `LDSA-1.5` |
| **Circular Linked List** | Linked list where the last node's `next` points back to the first node, forming a ring. | `LDSA-5.6` |
| **Closed Interval \[lo, hi\]** | Search convention where both endpoints are valid candidates, requiring `while lo <= hi`. | `LDSA-3.2` |
| **Comparator / Key Function** | A function defining custom ordering between elements (e.g., descending score, ascending name). | `LDSA-4.1` |
| **Constraint-Driven Design** | Inferring the required Big-O complexity directly from the problem's maximum input size. | `LDSA-1.6` |
| **Contiguous Memory** | Adjacent memory addresses with no gaps between elements, enabling O(1) index calculation and cache locality. | `LDSA-2.1` |
| **Counting Sort** | O(n + k) non-comparison integer sort using a frequency/prefix-count array. | `LDSA-4.6` |
| **Cycle Entry Node** | The first node where the linked list loops back into itself. | `LDSA-5.4` |
| **Cyclic Shift** | Shifting elements circularly so items pushed off one end wrap around to the other. | `LDSA-2.3` |
| **Data Structure** | A concrete way of organizing and storing data in memory to implement an ADT efficiently. | `LDSA-1.1` |
| **Difference Array** | Array of adjacent differences enabling O(1) range-addition updates reconstructed via prefix sum. | `LDSA-2.4` |
| **Divide and Conquer** | Breaking a problem into smaller subproblems, solving recursively, and combining results. | `LDSA-4.4` |
| **Dominant Term** | The term in a step-count formula that grows fastest as n becomes very large. | `LDSA-1.2` |
| **Doubly Linked List (DLL)** | Linked list whose nodes have both `prev` and `next` pointers, enabling O(1) bidirectional traversal and O(1) removal given a node reference. | `LDSA-5.6` |
| **Dummy Head (Sentinel)** | A temporary placeholder node placed before `head` so every real node has a non-None predecessor. | `LDSA-5.2` |
| **Dutch National Flag (DNF)** | Single-pass O(n) time, O(1) space 3-way partitioning algorithm using low, mid, and high pointers. | `LDSA-2.6` |
| **Floyd's Tortoise & Hare** | O(n) time, O(1) space cycle detection using 1x slow and 2x fast pointers. | `LDSA-5.4` |
| **Gap-of-K Pointers** | Advancing `fast` k steps ahead of `slow` so when `fast` hits None, `slow` sits at the k-th node from the end. | `LDSA-5.4` |
| **Geometric Resizing** | Multiplying buffer capacity by a constant factor (e.g., 2x or 1.5x) when full. | `LDSA-1.5` |
| **Half-Open Interval \[lo, hi)** | Binary search convention with `hi = len(arr)` and `while lo < hi` that converges cleanly to a single boundary index. | `LDSA-3.3` |
| **Head & Tail Sentinels** | Permanent dummy endpoints in a DLL so every real node sits strictly between two valid neighbors. | `LDSA-5.6` |
| **Head Insertion Reversal** | Repeatedly pulling the next node in `[L..R]` and inserting it right after `pre` (node before `L`). | `LDSA-5.3` |
| **Head Pointer** | Reference to the first node of the linked list (`None` if the list is empty). | `LDSA-5.1` |
| **Hoare Partition** | Two-pointer opposite-ends partition that performs \~3x fewer swaps than Lomuto. | `LDSA-4.5` |
| **Hybrid Sort Threshold** | Subarray size (\~16–32) below which Timsort/Introsort switches to Insertion Sort for cache speed. | `LDSA-4.3` |
| **In-Place Algorithm** | An algorithm that transforms input using only O(1) (or O(log n)) auxiliary space. | `LDSA-1.4` |
| **Inclusion-Exclusion (2D Prefix)** | Adding top and left regions and subtracting their double-counted overlap. | `LDSA-2.7` |
| **Insertion Sort** | Stable, adaptive, in-place sort running in O(n + inversions) time. | `LDSA-4.3` |
| **Introsort** | Hybrid sort starting with Quick Sort, switching to Heap Sort if recursion gets too deep, and Insertion Sort on small slices. | `LDSA-4.7` |
| **Inversion** | A pair of indices (i < j) where arr\[i\] > arr\[j\]; a sorted array has 0 inversions. | `LDSA-4.1` |
| **Inversion Count** | Number of pairs (i < j) with arr\[i\] > arr\[j\], measuring how far an array is from sorted. | `LDSA-4.4` |
| **Left Shift** | Moving elements from index k+1..n-1 one slot left to close a gap after deletion. | `LDSA-2.2` |
| **Left-Biased Middle** | Starting `fast = head.next` so an even-length list stops `slow` at the end of the first half. | `LDSA-5.5` |
| **Linear Search** | Sequential scan comparing each element against the target in O(n) worst-case time. | `LDSA-3.1` |
| **List Severing** | Setting `mid.next = None` to split one linked list into two independent halves. | `LDSA-5.5` |
| **Lomuto Partition** | Simple single-pass partition using the last element as pivot and a boundary pointer `i`. | `LDSA-4.5` |
| **Loop Invariant** | A condition that remains true before and after every iteration of a loop, proving correctness. | `LDSA-2.6` |
| **Lower Bound (`bisect_left`)** | First index where `arr[i] >= target` (insertion point before duplicates). | `LDSA-3.3` |
| **LSD Radix Sort** | Sorts multi-digit integers from least-significant digit to most-significant digit using a stable subroutine. | `LDSA-4.6` |
| **Matrix Transpose** | Flipping a matrix over its main diagonal so rows become columns (`mat[r][c] <-> mat[c][r]`). | `LDSA-2.7` |
| **Merge Step** | Linear O(n) two-pointer pass zipping two sorted arrays into one sorted array. | `LDSA-4.4` |
| **Modulo Normalization** | Reducing k via `k % n` because rotating by n returns the array to its original state. | `LDSA-2.3` |
| **Monotonic Predicate** | A boolean function whose outputs switch from False to True (or True to False) at most once. | `LDSA-3.6` |
| **Node** | A linked-list unit storing a data payload (`val`) and a reference (`next`) to the following node. | `LDSA-5.1` |
| **Online Algorithm** | An algorithm that can process input items one by one as they arrive without seeing the full dataset upfront. | `LDSA-4.3` |
| **Opposite-Ends Two Pointers** | Pointers starting at 0 and n-1 that move inward based on monotonic comparisons. | `LDSA-2.5` |
| **Overflow-Safe Midpoint** | Computing `lo + (hi - lo) // 2` instead of `(lo + hi) // 2` to prevent 32-bit integer overflow. | `LDSA-3.2` |
| **Palindrome Check** | Comparing mirrored characters from both ends inward until pointers cross. | `LDSA-2.5` |
| **Peak Element** | An element strictly greater than its immediate neighbors. | `LDSA-3.5` |
| **Pointer Chasing** | Following `curr = curr.next` references across non-contiguous heap locations. | `LDSA-5.1` |
| **Pointer Splicing** | Rewiring existing node `.next` pointers into a merged list without allocating new nodes. | `LDSA-5.5` |
| **Precondition** | A requirement on the input (such as sortedness) that must hold for an algorithm to be valid. | `LDSA-3.1` |
| **Predecessor (`prev`)** | The node immediately before `curr`, whose `.next` pointer must be updated to insert or delete `curr`. | `LDSA-5.2` |
| **Prefix Sum Array** | Precomputed cumulative sums enabling O(1) range sum queries after O(n) setup. | `LDSA-2.4` |
| **Quickselect** | Randomized O(n) expected-time selection algorithm that finds the k-th smallest element without fully sorting. | `LDSA-4.7` |
| **Random Access** | Reading or writing any index directly in O(1) time regardless of array length. | `LDSA-2.1` |
| **Randomized Pivot** | Swapping a random element into the pivot slot to make O(n^2) adversarial inputs astronomically unlikely. | `LDSA-4.5` |
| **Read/Write Pointers** | Same-direction two-pointer pattern for in-place filtering or deduplication. | `LDSA-2.6` |
| **Recursion Tree** | A visual tree showing each recursive call as a node to sum total work across levels. | `LDSA-1.6` |
| **Right Shift** | Moving elements from index k..n-1 one slot right to open a gap at index k. | `LDSA-2.2` |
| **Rotated Sorted Array** | A sorted array shifted cyclically so it consists of two sorted segments. | `LDSA-3.4` |
| **Rotation Pivot** | The index of the minimum element where the wrap-around drop occurs. | `LDSA-3.4` |
| **Search Space Pruning** | Proving that an entire set of pairs cannot beat or match the target and skipping them in O(1). | `LDSA-2.5` |
| **Selection Sort** | O(n^2) unstable sort that performs at most n-1 total swaps. | `LDSA-4.2` |
| **Sentinel Search** | Placing the target temporarily at the end of the array to eliminate bounds checking inside the loop. | `LDSA-3.1` |
| **Slope Invariant** | Using local monotonicity (`arr[mid] < arr[mid + 1]`) to guide binary search without global sortedness. | `LDSA-3.5` |
| **Sorted-Half Invariant** | Property that at any midpoint `mid`, at least one of `[lo..mid]` or `[mid..hi]` is completely sorted. | `LDSA-3.4` |
| **Stable Sort** | A sort that preserves the original relative order of elements with equal keys. | `LDSA-4.1` |
| **Sublist Reversal** | Reversing only nodes from 1-based position `L` to `R` while keeping surrounding links intact. | `LDSA-5.3` |
| **Swap-with-Last Deletion** | O(1) deletion trick for unordered arrays: overwrite target slot with last element, then pop. | `LDSA-2.2` |
| **Timsort** | Hybrid stable sort combining natural run detection, Insertion Sort, and Merge Sort (default in Python & Java). | `LDSA-4.7` |
| **TLE (Time Limit Exceeded)** | Failure mode when an algorithm's asymptotic complexity requires too many operations for the given input size. | `LDSA-1.6` |
| **Unlinking** | Bypassing a node via `prev.next = curr.next` so it is removed from the list. | `LDSA-5.2` |
| **Upper Bound (`bisect_right`)** | First index where `arr[i] > target` (insertion point after duplicates). | `LDSA-3.3` |
| **Worst-Case Guarantee** | The maximum time an algorithm can ever take on any valid input of size n. | `LDSA-1.3` |