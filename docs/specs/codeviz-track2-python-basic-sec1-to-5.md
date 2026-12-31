# Track 2: Python Programming (Fundamentals to Real-World Applications) — Basic Certification Tier (Sections 1–5)

**Track ID:** `python` | **Sections Covered:** 1–5 (Basic Certification Tier) | **Total Lessons:** 32 | **Estimated Time:** 10–12 hrs | **Sandbox:** Pyodide (In-Browser Python 3)

| Section | Title | Level & Difficulty | Lessons | Mini-Project |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Python Foundations, Object Binding & I/O | Level 1 — Foundation (Easy) | 6 | Interactive Receipt & Tip Calculator CLI |
| 2 | Control Flow, Loops & Number Logic | Level 1–2 — Foundation to Core (Easy–Medium) | 6 | Terminal ATM & Menu-Driven Number Analyzer |
| 3 | Core Data Structures & Mutability Mastery | Level 2 — Core (Easy–Medium) | 7 | Student Gradebook & Frequency Analytics Engine |
| 4 | Functions, Scope, Modules & Type Hints | Level 2–3 — Core to Intermediate (Medium) | 7 | Modular Text Statistics & Password Toolkit |
| 5 | Error Handling, File I/O, JSON & Unit Testing | Level 3 — Intermediate (Medium) | 6 | Persistent Task & Log File Manager (JSONL + Unit Tests) |

## Section 1: Python Foundations, Object Binding & I/O

*Basic Certification Tier · Level 1 — Foundation · Easy · \~95 mins*

### PY-1.1: Introduction to Python, Runtime Model & Indentation

**Difficulty:** Easy | **Duration:** 14 min | **Objective:** Explain how Python executes code via bytecode and use indentation correctly to define code blocks.

**Why It Matters:** Writing Python is like writing a clean recipe in plain English: instead of wrapping steps in curly braces, you indent sub-steps underneath a heading so both humans and the Python interpreter can read the structure at a glance. *Real-world use:* Python powers data pipelines, AI/ML frameworks (PyTorch, scikit-learn), backend web APIs (FastAPI, Django), DevOps automation, and browser-based Pyodide sandboxes.

**Core Concept:** CPython (the standard Python runtime) compiles your `.py` source code into compact bytecode and executes it on the Python Virtual Machine (PVM). Unlike C or Java, Python uses consistent indentation (4 spaces per level, per PEP 8) instead of `{}` braces to delimit blocks.

**Visual Trace Spec (`execution-flow`):**

* Step 1 — **Parse Source**: Python reads lines and verifies 4-space indentation blocks.
* Step 2 — **Compile to Bytecode**: AST is compiled into PVM bytecode instructions.
* Step 3 — **Execute Line by Line**: PVM runs top-level statements and flushes stdout.

**Syntax & Code Example:**

```python
language = "Python"
version = 3
if version >= 3:
    print(f"Welcome to {language} {version} on CodeViz!")
    print("Indentation defines this block.")
```

* Line 1: Binds the name `language` to the string object `"Python"`.
* Line 2: Binds `version` to the integer object `3`.
* Line 3: Header ends with `:` to begin an indented block.
* Line 4: Indented 4 spaces: runs only when `version >= 3` is True.
* Line 5: Still indented 4 spaces: part of the same `if` block.

**Common Mistake — Mixing inconsistent indentation or forgetting the colon:** Python relies on a trailing `:` and uniform 4-space indentation to know where a block starts and ends.

```python
# Avoid:
if True
  print("Line 1")
    print("Line 2")  # IndentationError!
# Use:
if True:
    print("Line 1")
    print("Line 2")
```

**Quick Check (Active Recall):**

1. In the example above, what happens if line 5 is indented by 2 spaces instead of 4? — (A) Python ignores the extra spaces | (B) Python raises an IndentationError | (C) Line 5 runs twice | (D) Line 5 becomes a comment\
   *Answer:* **B** — All statements in the same block must align at the exact same indentation level; mismatching triggers `IndentationError`.
2. What is the standard PEP 8 indentation width in Python? — (A) 2 spaces | (B) 3 spaces | (C) 4 spaces | (D) 1 tab mixed with 2 spaces\
   *Answer:* **C** — PEP 8 recommends 4 spaces per indentation level and discourages mixing tabs and spaces.

**Graduated Coding Practice:**

* **\[Easy\] CodeViz Greeting:** Write a Python program that prints `Hello, CodeViz!` on the first line and `Python 3 Ready` on the second line. *(Input: No input. Output: Two lines of exact text. Constraints: Use two `print()` calls.)*
  * Sample 1: Input `(none)` -> Output `Hello, CodeViz! / Python 3 Ready`
  * Sample 2: Input `(no stdin)` -> Output `Hello, CodeViz! / Python 3 Ready`
  * *Hints:* Each `print()` call adds a newline automatically. | Check exact spacing in `Hello, CodeViz!`.

  ```python
  
  ```

print("Hello, CodeViz!") print("Python 3 Ready")

````
- **[Medium] Indented Status Check:** Given an integer `score` from input, if `score >= 50` print `PASS` followed by `Badge Unlocked` on the next line; otherwise print `RETRY`. *(Input: One integer `score`. Output: Two lines if passing, one line otherwise. Constraints: 0 <= score <= 100.)*
- Sample 1: Input `75` -> Output `PASS / Badge Unlocked`
- Sample 2: Input `40` -> Output `RETRY`
- *Hints:* Indent both `PASS` and `Badge Unlocked` 4 spaces inside `if score >= 50:`. | Use `else:` for scores below 50.
```python
score = int(input())
if score >= 50:
  print("PASS")
  print("Badge Unlocked")
else:
  print("RETRY")
````

* **\[Hard\] Multi-Line Banner Formatter:** Read a course name string and print it inside a 3-line ASCII box where the top and bottom borders match the exact width `len(name) + 4` using `*` characters. *(Input: One line string `name`. Output: Three lines forming a `*` border around `* <name> *`. Constraints: 1 <= len(name) <= 40.)*
  * Sample 1: Input `Python` -> Output `********** / * Python * / **********`
  * Sample 2: Input `AI` -> Output `****** / * AI * / ******`
  * *Hints:* String repetition `"*" * n` builds borders cleanly. | Border width is `len(name) + 4`.

  ```python
  
  ```

name = input().strip() border = "*" \* (len(name) + 4) print(border) print(f"* {name} \*") print(border)

````
**Debugging Drill (Spot & Fix the Bug):** This code should only print `Done` when `x > 0`, but it always prints `Done`.
```python
x = -5
if x > 0:
  print("Positive")
print("Done")
````

*Fix & Explanation:* Because `print("Done")` was unindented, it sat outside the `if` block and ran unconditionally.

### PY-1.2: Variables, Dynamic Typing & Object Binding Mental Model

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Visualize Python variables as name-to-object bindings rather than fixed memory boxes.

**Why It Matters:** In C, a variable is a labeled box that holds raw bytes. In Python, a variable is a sticky note (name) attached to an object floating in memory—rebinding moves the sticky note to a new object. *Real-world use:* Understanding name binding prevents subtle aliasing bugs when sharing lists, configs, or API payloads across functions.

**Core Concept:** Every value in Python is an object stored on the heap with an identity (`id(obj)`), a type (`type(obj)`), and a value. Assignment (`x = 10`) binds the name `x` to the `int` object `10`. Reassigning `x = "ten"` simply rebinds the name `x` to a `str` object—this is dynamic typing.

**Visual Trace Spec (`object-reference-graph`):**

* Step 1 — **Bind a = 42**: Name `a` points to `int(42)` object at heap address A1.
* Step 2 — **Bind b = a**: Name `b` points to the SAME `int(42)` object at A1 (`a is b` is True).
* Step 3 — **Rebind a = 99**: Name `a` moves to new `int(99)` at A2; `b` still points to `int(42)` at A1.

**Syntax & Code Example:**

```python
a = 42
b = a
print(a is b, type(a).__name__)
a = "forty-two"
print(a, b, type(a).__name__)
```

* Line 1: Creates/retrieves `int(42)` and binds `a` to it.
* Line 2: Binds `b` to the exact same object as `a`.
* Line 3: `a is b` checks identity (`True`); `type(a).__name__` is `'int'`.
* Line 4: Rebinds `a` to a string object; `b` remains bound to `42`.
* Line 5: Prints `forty-two 42 str`.

**Common Mistake — Using `is` instead of `==` to compare values:** `is` checks whether two names reference the exact same object in memory, whereas `==` compares their values. Reserve `is` for `None` (`x is None`).

```python
# Avoid:
x = 1000
y = int("1000")
print(x is y)  # False! Different objects with equal value
# Use:
x = 1000
y = int("1000")
print(x == y)  # True! Compares values
```

**Quick Check (Active Recall):**

1. After `a = 42; b = a; a = "forty-two"`, what is the value of `b`? — (A) "forty-two" | (B) 42 | (C) None | (D) NameError\
   *Answer:* **B** — Rebinding `a` only moves `a`'s reference; `b` still points to the original `42` object.
2. Which operator should you use to check if a variable equals `None`? — (A) == | (B) is | (C) in | (D) =\
   *Answer:* **B** — `None` is a singleton object in Python, so `x is None` is the idiomatic and fastest check.

**Graduated Coding Practice:**

* **\[Easy\] Pythonic Value Swap:** Read two strings `a` and `b` on separate lines, swap their bindings in one line using tuple unpacking, and print `a` then `b`. *(Input: Two lines of text. Output: Two lines: original `b`, then original `a`. Constraints: No temporary variable needed.)*
  * Sample 1: Input `alpha / beta` -> Output `beta / alpha`
  * Sample 2: Input `10 / 20` -> Output `20 / 10`
  * *Hints:* Use `a, b = b, a`. | Python evaluates the right-hand tuple before rebinding the left-hand names.

  ```python
  
  ```

a = input() b = input() a, b = b, a print(a) print(b)

````
- **[Medium] Type Inspector:** Given a raw string `s`, print three lines: `s` as `str`, `int(s)` type name if it consists only of digits (else `NA`), and whether `s` is empty (`True`/`False`). *(Input: One line string `s`. Output: Three lines showing type name, numeric status, and emptiness. Constraints: Use `.isdigit()` and `type(...).__name__`.)*
- Sample 1: Input `123` -> Output `str / int / False`
- Sample 2: Input `abc` -> Output `str / NA / False`
- *Hints:* `type(s).__name__` returns `'str'`. | Check `s.isdigit()` before converting to `int`.
```python
s = input()
print(type(s).__name__)
print(type(int(s)).__name__ if s.isdigit() else "NA")
print(len(s) == 0)
````

* **\[Hard\] Aliasing vs. Rebinding Simulator:** Start with `nums = [1, 2]`, bind `alias = nums`, append an input integer `k` to `alias`, then rebind `alias = [99]`. Print `nums` and `alias` on separate lines. *(Input: One integer `k`. Output: Two lines: final `nums` list and final `alias` list. Constraints: -1000 <= k <= 1000.)*
  * Sample 1: Input `3` -> Output `[1, 2, 3] / [99]`
  * Sample 2: Input `10` -> Output `[1, 2, 10] / [99]`
  * *Hints:* `alias = nums` shares the list object. | `alias.append(k)` mutates the shared list; `alias = [99]` only moves the `alias` name.

  ```python
  
  ```

k = int(input()) nums = \[1, 2\] alias = nums alias.append(k) alias = \[99\] print(nums) print(alias)

````
**Debugging Drill (Predict the Output):** What does this snippet print?
```python
x = [10, 20]
y = x
y.append(30)
y = [0]
print(len(x), len(y))
````

*Fix & Explanation:* Mutation (`append`) changes the shared object in place (`x` becomes `[10, 20, 30]`), whereas assignment (`y = [0]`) rebinds only `y`.

### PY-1.3: Core Data Types & Safe Type Conversion

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Use Python's core scalar types (`int`, `float`, `str`, `bool`, `None`) and convert between them safely.

**Why It Matters:** Data types are like specialized shipping containers: integers hold exact counts (with unlimited digits!), floats hold measurements with decimals, strings hold text, and booleans hold True/False switches. *Real-world use:* Web forms and CSV files arrive as strings—converting them cleanly to `int`, `float`, or `bool` is the first step in every backend and data script.

**Core Concept:** Python's `int` has arbitrary precision (no 32-bit overflow like C!). `float` uses IEEE 754 64-bit binary floating point, which means `0.1 + 0.2 != 0.3` exactly. `bool` is a subclass of `int` (`True == 1`, `False == 0`). `None` represents the explicit absence of a value. Conversion constructors `int()`, `float()`, `str()`, and `bool()` create new objects of the target type.

**Visual Trace Spec (`type-conversion-pipeline`):**

* Step 1 — **Raw String**: `raw = "42.5"` (`str`).
* Step 2 — **Parse Float**: `price = float(raw)` -> `42.5` (`float`).
* Step 3 — **Truncate to Int**: `whole = int(price)` -> `42` (`int`, truncates toward zero).

**Syntax & Code Example:**

```python
count = 10 ** 25
price = float("19.95")
is_ready = bool("non-empty")
missing = None
print(count, price, is_ready, missing is None)
```

* Line 1: Computes $10^{25}$ with zero overflow using Python's arbitrary-precision `int`.
* Line 2: Converts string `"19.95"` to `float`.
* Line 3: `bool()` returns `True` for any non-empty string.
* Line 4: Assigns the `None` singleton.
* Line 5: Prints all values and verifies `missing is None` is `True`.

**Common Mistake — Passing a decimal string directly to `int()`:** `int()` only parses whole-number strings; parse as `float()` first if the text contains a decimal point.

```python
# Avoid:
val = int("3.14")  # ValueError: invalid literal for int()
# Use:
val = int(float("3.14"))  # 3
```

**Quick Check (Active Recall):**

1. What does `bool("False")` evaluate to in Python? — (A) False | (B) True | (C) None | (D) ValueError\
   *Answer:* **B** — Any non-empty string—even `"False"` or `"0"`—is truthy in Python, so `bool("False")` is `True`.
2. What is the result of `int(-3.9)`? — (A) -4 | (B) -3 | (C) 3 | (D) ValueError\
   *Answer:* **B** — `int()` truncates toward zero rather than flooring, so `int(-3.9)` produces `-3`.

**Graduated Coding Practice:**

* **\[Easy\] Total Cost Calculator:** Read an integer quantity and a float unit price on two lines, then print the total cost rounded to 2 decimal places. *(Input: Line 1: integer `qty`; Line 2: float `unit_price`. Output: Total cost formatted to 2 decimal places. Constraints: 0 <= qty <= 10^6, 0 <= unit_price <= 10^5.)*
  * Sample 1: Input `3 / 12.5` -> Output `37.50`
  * Sample 2: Input `4 / 2.99` -> Output `11.96`
  * *Hints:* Multiply `qty * unit_price`. | Use `f"{total:.2f}"` for 2 decimal places.

  ```python
  
  ```

qty = int(input()) unit_price = float(input()) total = qty \* unit_price print(f"{total:.2f}")

````
- **[Medium] Celsius to Fahrenheit Converter:** Read a temperature in Celsius (may be float or int string) and print the Fahrenheit value rounded to 1 decimal place using $F = C \times 9/5 + 32$. *(Input: One numeric line `c`. Output: Fahrenheit temperature with 1 decimal place. Constraints: -273.15 <= c <= 10000.)*
- Sample 1: Input `0` -> Output `32.0`
- Sample 2: Input `37` -> Output `98.6`
- *Hints:* Formula: `f = c * 9 / 5 + 32`. | Format using `f"{f:.1f}"`.
```python
c = float(input())
f = c * 9 / 5 + 32
print(f"{f:.1f}")
````

* **\[Hard\] Safe Boolean String Parser:** Read a string `s` (case-insensitive). Print `True` if it is one of `true`, `yes`, `1`, `on`; print `False` if it is `false`, `no`, `0`, `off`; otherwise print `INVALID`. *(Input: One line string `s`. Output: `True`, `False`, or `INVALID`. Constraints: Ignore leading/trailing spaces and letter case.)*
  * Sample 1: Input ` YES` -> Output `True`
  * Sample 2: Input `Off` -> Output `False`
  * *Hints:* Normalize with `.strip().lower()`. | Check membership in `{"true", "yes", "1", "on"}` and `{"false", "no", "0", "off"}`.

  ```python
  
  ```

s = input().strip().lower() if s in {"true", "yes", "1", "on"}: print(True) elif s in {"false", "no", "0", "off"}: print(False) else: print("INVALID")

````
**Debugging Drill (Spot & Fix the Bug):** This code intends to add two numbers from input, but prints `1020` instead of `30`.
```python
a = input()
b = input()
print(a + b)
````

*Fix & Explanation:* `input()` always returns a `str`, so `+` concatenated `"10"` and `"20"` instead of adding integers.

### PY-1.4: Standard Input/Output & f-String Formatting

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Master `input()`, `print(sep=..., end=...)`, and modern f-string format specifiers.

**Why It Matters:** f-strings are like fill-in-the-blank templates where Python evaluates expressions live inside `{}` slots and aligns numbers cleanly like a spreadsheet. *Real-world use:* CLI tools, financial reports, log lines, and competitive programming solutions rely on fast input parsing and exact output formatting.

**Core Concept:** `print(*objects, sep=' ', end='\n')` lets you control the separator between arguments and the line ending. f-strings (`f"{expr:spec}"`) support alignment (`<`, `>`, `^`), thousands separators (`,`), fixed precision (`.2f`), percentages (`.1%`), and debug syntax (`f"{x=}"`).

**Visual Trace Spec (`io-stream-trace`):**

* Step 1 — **Read Stdin**: `input()` reads one line without the trailing newline.
* Step 2 — **Evaluate f-String**: `f"{item:<10} ${cost:>7.2f}"` pads text left and price right.
* Step 3 — **Write Stdout**: `print(..., sep=' | ')` joins arguments with `' | '`.

**Syntax & Code Example:**

```python
item = "Keyboard"
price = 1299.5
print("ITEM", "PRICE", sep=" | ")
print(f"{item:<10} | {price:>9,.2f}")
```

* Line 1: Binds product name string.
* Line 2: Binds float price.
* Line 3: Prints header joined by `|` via `sep`.
* Line 4: Left-aligns `item` in 10 chars and right-aligns `price` with commas and 2 decimals.

**Common Mistake — Forgetting the `f` prefix before a template string:** Without the leading `f`, Python treats `{name}` as ordinary literal characters.

```python
# Avoid:
name = "Riya"
print("Hello, {name}!")  # Literally prints {name}
# Use:
name = "Riya"
print(f"Hello, {name}!")
```

**Quick Check (Active Recall):**

1. What does `print(1, 2, 3, sep="-", end="!")` output? — (A) 1 2 3! | (B) 1-2-3! | (C) 1-2-3!\\n | (D) -1-2-3\
   *Answer:* **B** — `sep="-"` places `-` between items and `end="!"` replaces the default trailing newline with `!`.
2. What does `f"{0.875:.1%}"` produce? — (A) 0.9% | (B) 87.5% | (C) 87.50% | (D) 0.875%\
   *Answer:* **B** — The `%` format type multiplies by 100 and appends `%`, while `.1` keeps one decimal digit.

**Graduated Coding Practice:**

* **\[Easy\] CSV Line Builder:** Read three words on separate lines and print them on one line separated by commas with no spaces. *(Input: Three lines of text. Output: Single comma-separated line. Constraints: Use `print(..., sep=",")`.)*
  * Sample 1: Input `Alice / CS / 2029` -> Output `Alice,CS,2029`
  * Sample 2: Input `a / b / c` -> Output `a,b,c`
  * *Hints:* Pass `sep=","` to `print()`.

  ```python
  
  ```

a = input().strip() b = input().strip() c = input().strip() print(a, b, c, sep=",")

````
- **[Medium] Space-Separated Sum:** Read two integers given on a single space-separated line and print `<a> + <b> = <sum>`. *(Input: One line with two integers `a b`. Output: Formatted equation string. Constraints: -10^9 <= a, b <= 10^9.)*
- Sample 1: Input `12 30` -> Output `12 + 30 = 42`
- Sample 2: Input `-5 5` -> Output `-5 + 5 = 0`
- *Hints:* Use `a, b = map(int, input().split())`. | Format output with an f-string.
```python
a, b = map(int, input().split())
print(f"{a} + {b} = {a + b}")
````

* **\[Hard\] Invoice Row Formatter:** Read item name (str), quantity (int), and unit price (float) on separate lines. Print `Item: <name (left, width 12)> | Qty: <qty (right, width 3)> | Total: <total (comma, 2 decimals)>`. *(Input: Three lines: `name`, `qty`, `price`. Output: Formatted invoice row. Constraints: len(name) <= 12.)*
  * Sample 1: Input `Monitor / 2 / 12500.5` -> Output `Item: Monitor      | Qty:   2 | Total: 25,001.00`
  * Sample 2: Input `Mouse / 10 / 499.9` -> Output `Item: Mouse        | Qty:  10 | Total: 4,999.00`
  * *Hints:* Use `{name:<12}`, `{qty:>3}`, and `{total:,.2f}`.

  ```python
  
  ```

name = input().strip() qty = int(input()) price = float(input()) total = qty \* price print(f"Item: {name:<12} | Qty: {qty:>3} | Total: {total:,.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** This code should print `Progress: 50.0%`, but raises a `ValueError` or wrong output.
```python
done = 1
total = 2
print(f"Progress: {done / total:.1f}%")
````

*Fix & Explanation:* `.1f` formatted `0.5` as `0.5%` instead of `50.0%`; using `.1%` automatically multiplies by 100 and adds `%`.

### PY-1.5: Operators, Precedence & Chained Comparisons

**Difficulty:** Easy | **Duration:** 17 min | **Objective:** Apply Python arithmetic (`//`, `%`, `**`), logical short-circuiting, and chained comparisons accurately.

**Why It Matters:** Python's chained comparison `18 <= age <= 65` reads just like high-school math, and its floor division `//` works cleanly even on negative numbers. *Real-world use:* Pagination math, time conversions (`divmod`), range validation, and feature flags all depend on exact operator behavior.

**Core Concept:** True division `/` always returns a `float` (`6 / 2 == 3.0`), whereas floor division `//` rounds down toward $-\infty$ (`-7 // 2 == -4`). Exponentiation `**` is right-associative (`2 ** 3 ** 2 == 512`). Logical `and`/`or` short-circuit and return one of their operands (not necessarily a `bool`). Chained comparisons like `0 < x < 10` evaluate `x` only once.

**Visual Trace Spec (`expression-tree`):**

* Step 1 — **Exponentiation First**: `2 + 3 * 2 ** 3` evaluates `2 ** 3 -> 8`.
* Step 2 — **Multiplication Next**: `3 * 8 -> 24`.
* Step 3 — **Addition Last**: `2 + 24 -> 26`.

**Syntax & Code Example:**

```python
minutes = 135
hours, rem = divmod(minutes, 60)
in_range = 1 <= hours <= 3
print(f"{hours}h {rem}m | in_range={in_range}")
print(7 / 2, 7 // 2, 2 ** 3 ** 2)
```

* Line 1: Total duration in minutes.
* Line 2: `divmod(135, 60)` returns `(135 // 60, 135 % 60)` -> `(2, 15)`.
* Line 3: Chained comparison checks if `hours` is between 1 and 3 inclusive.
* Line 4: Prints `2h 15m | in_range=True`.
* Line 5: Shows `/` (`3.5`), `//` (`3`), and right-associative `**` (`512`).

**Common Mistake — Assuming `^` is exponentiation instead of bitwise XOR:** In Python, `**` is exponentiation while `^` performs bitwise XOR.

```python
# Avoid:
sq = 5 ^ 2  # 7 (bitwise XOR), NOT 25!
# Use:
sq = 5 ** 2  # 25
```

**Quick Check (Active Recall):**

1. What is the value of `10 / 2` in Python 3? — (A) 5 (int) | (B) 5.0 (float) | (C) 2.0 (float) | (D) TypeError\
   *Answer:* **B** — In Python 3, `/` always performs true division and returns a `float`.
2. What does `"" or "Guest"` evaluate to? — (A) True | (B) False | (C) "" | (D) "Guest"\
   *Answer:* **D** — `or` returns the first truthy operand; since `""` is falsy, it returns `"Guest"`.

**Graduated Coding Practice:**

* **\[Easy\] Seconds to HH:MM:SS:** Read a non-negative integer number of seconds and print it as `HH:MM:SS` with zero-padded 2-digit fields. *(Input: One integer `total_sec`. Output: String `HH:MM:SS`. Constraints: 0 <= total_sec < 360000.)*
  * Sample 1: Input `3661` -> Output `01:01:01`
  * Sample 2: Input `59` -> Output `00:00:59`
  * *Hints:* Use `hours, rem = divmod(total_sec, 3600)`. | Use `{hours:02d}` for 2-digit zero padding.

  ```python
  
  ```

total_sec = int(input()) hours, rem = divmod(total_sec, 3600) minutes, secs = divmod(rem, 60) print(f"{hours:02d}:{minutes:02d}:{secs:02d}")

````
- **[Medium] Leap Year Checker:** Read a year integer and print `True` if it is a Gregorian leap year, else `False`. *(Input: One integer `year`. Output: `True` or `False`. Constraints: 1 <= year <= 9999.)*
- Sample 1: Input `2024` -> Output `True`
- Sample 2: Input `1900` -> Output `False`
- *Hints:* Divisible by 4 and not by 100, OR divisible by 400.
```python
year = int(input())
is_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)
print(is_leap)
````

* **\[Hard\] Pagination Page Count:** Given `total_items` and `page_size` on one line, compute the exact number of pages needed using integer math only (no `math.ceil` or floats). *(Input: Two integers `total_items page_size`. Output: Single integer page count. Constraints: 0 <= total_items <= 10^18, 1 <= page_size <= 10^9.)*
  * Sample 1: Input `25 10` -> Output `3`
  * Sample 2: Input `20 10` -> Output `2`
  * *Hints:* Ceiling division formula: `(total_items + page_size - 1) // page_size`. | Verify when `total_items == 0`.

  ```python
  
  ```

total_items, page_size = map(int, input().split()) pages = (total_items + page_size - 1) // page_size print(pages)

````
**Debugging Drill (Predict the Output):** What does `-7 // 2` evaluate to in Python, and why is it different from C?
```python
print(-7 // 2, -7 % 2)
````

*Fix & Explanation:* Python's `//` floors toward negative infinity so remainder `%` always shares the sign of the positive divisor.

### PY-1.6: Comments, Docstrings, PEP 8 & Clean Debugging

**Difficulty:** Easy | **Duration:** 17 min | **Objective:** Write readable PEP 8-compliant Python code with meaningful docstrings and self-documenting debug prints.

**Why It Matters:** Code is read ten times more often than it is written; PEP 8 is the shared grammar that makes any Python engineer's code instantly familiar to teammates. *Real-world use:* Production repositories enforce PEP 8 via linters like Ruff and Black, and auto-generate API documentation from docstrings.

**Core Concept:** PEP 8 defines Python's style conventions: `snake_case` for variables and functions, `UPPER_SNAKE_CASE` for constants, `PascalCase` for classes, and 4-space indentation. Inline `#` comments explain *why* (not *what*). Triple-quoted docstrings (`"""..."""`) live as the first statement of a module/function and are accessible at runtime via `.__doc__`. For fast debugging, Python 3.8+ supports `print(f"{var=}")`.

**Visual Trace Spec (`execution-flow`):**

* Step 1 — **Ignore Comments**: Tokenizer strips `#` comments before bytecode compilation.
* Step 2 — **Store Docstring**: Triple-quoted docstring attaches to `__doc__` attribute.
* Step 3 — **Debug Output**: `f"{subtotal=}, {tax=}"` prints variable names alongside values.

**Syntax & Code Example:**

```python
"""Calculate final bill with GST."""

GST_RATE = 0.18  # Standard service tax rate
subtotal = 500.0
tax = subtotal * GST_RATE
total = subtotal + tax
print(f"{subtotal=}, {tax=}, {total=}")
```

* Line 1: Module-level docstring describing the file's purpose.
* Line 3: `UPPER_SNAKE_CASE` signals a constant value; `#` comment explains business meaning.
* Line 4: `snake_case` for local variables.
* Line 7: `f"{subtotal=}"` prints `subtotal=500.0` automatically.

**Common Mistake — Shadowing Python built-in names like `list`, `str`, `sum`, or `id`:** Assigning to a built-in name hides the built-in function in the current scope, breaking later calls.

```python
# Avoid:
sum = 10 + 20
# Later: sum([1, 2, 3]) -> TypeError: 'int' object is not callable!
# Use:
total_sum = 10 + 20
print(sum([1, 2, 3]))
```

**Quick Check (Active Recall):**

1. Which identifier follows PEP 8 naming for a constant? — (A) maxRetries | (B) Max_Retries | (C) MAX_RETRIES | (D) max-retries\
   *Answer:* **C** — PEP 8 specifies `UPPER_SNAKE_CASE` for module-level constants.
2. What does `x = 7; print(f"{x=}")` output? — (A) 7 | (B) x=7 | (C) "x=7" | (D) SyntaxError\
   *Answer:* **B** — The `=` debug specifier inside an f-string prints `expression=value`, so `x=7`.

**Graduated Coding Practice:**

* **\[Easy\] Debug Print Formatter:** Read two integers `width` and `height` on separate lines, compute `area = width * height`, and print `width=<w>, height=<h>, area=<a>` using `f"{var=}"` syntax. *(Input: Two lines: `width`, `height`. Output: One line with debug output. Constraints: 1 <= width, height <= 10^4.)*
  * Sample 1: Input `5 / 4` -> Output `width=5, height=4, area=20`
  * Sample 2: Input `10 / 3` -> Output `width=10, height=3, area=30`
  * *Hints:* Use `print(f"{width=}, {height=}, {area=}")`.

  ```python
  
  ```

width = int(input()) height = int(input()) area = width \* height print(f"{width=}, {height=}, {area=}")

````
- **[Medium] Safe Constant-Based Tax Split:** Define `TAX_RATE = 0.08` and `TIP_RATE = 0.15`. Read a meal subtotal (float) and print `Subtotal`, `Tax`, `Tip`, and `Grand Total` rounded to 2 decimals. *(Input: One float `subtotal`. Output: Four labeled lines. Constraints: 0 <= subtotal <= 10^5.)*
- Sample 1: Input `100` -> Output `Subtotal: 100.00 / Tax: 8.00 / Tip: 15.00 / Grand Total: 123.00`
- Sample 2: Input `50` -> Output `Subtotal: 50.00 / Tax: 4.00 / Tip: 7.50 / Grand Total: 61.50`
- *Hints:* Compute `tax = subtotal * TAX_RATE` and `tip = subtotal * TIP_RATE`.
```python
TAX_RATE = 0.08
TIP_RATE = 0.15
subtotal = float(input())
tax = subtotal * TAX_RATE
tip = subtotal * TIP_RATE
grand_total = subtotal + tax + tip
print(f"Subtotal: {subtotal:.2f}")
print(f"Tax: {tax:.2f}")
print(f"Tip: {tip:.2f}")
print(f"Grand Total: {grand_total:.2f}")
````

* **\[Hard\] PEP 8 Identifier Validator:** Read a proposed variable name `s`. Print `VALID` if it is a valid Python identifier (`s.isidentifier()`) and is lowercase snake_case (`s == s.lower()`) and not a keyword (`keyword.iskeyword(s)`); otherwise print `INVALID`. *(Input: One line string `s`. Output: `VALID` or `INVALID`. Constraints: Use the standard `keyword` module.)*
  * Sample 1: Input `user_age` -> Output `VALID`
  * Sample 2: Input `for` -> Output `INVALID`
  * *Hints:* Check `s.isidentifier()`, `not keyword.iskeyword(s)`, and `s == s.lower()`.

  ```python
  
  ```

import keyword s = input().strip() is_valid = s.isidentifier() and not keyword.iskeyword(s) and s == s.lower() print("VALID" if is_valid else "INVALID")

````
**Debugging Drill (Spot & Fix the Bug):** This code crashes with `TypeError: 'int' object is not callable` on line 3.
```python
max = 100
scores = [45, 88, 72]
print(max(scores))
````

*Fix & Explanation:* Naming a variable `max` shadowed Python's built-in `max()` function. Renaming it to `max_limit` restores `max(scores)`.

### Section 1 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. How does Python group statements inside an `if` block? — (A) Curly braces `{}` | (B) `begin` and `end` keywords | (C) Consistent indentation (4 spaces) | (D) Semicolons *(Ans: **C** — Python uses indentation levels rather than braces to delimit blocks.)*
2. After `a = [1, 2]; b = a; a = [3, 4]`, what is `b`? — (A) \[3, 4\] | (B) \[1, 2\] | (C) None | (D) Error *(Ans: **B** — Rebinding `a` to `[3, 4]` does not modify the original `[1, 2]` object that `b` references.)*
3. What is the result of `9 // 2` and `9 / 2` in Python 3? — (A) 4 and 4 | (B) 4 and 4.5 | (C) 4.5 and 4 | (D) 4.0 and 4.5 *(Ans: **B** — `//` performs floor division (`4`) while `/` performs true float division (`4.5`).)*
4. Which expression safely converts `"42.9"` to integer `42`? — (A) int("42.9") | (B) int(float("42.9")) | (C) bool("42.9") | (D) str(42.9) *(Ans: **B** — Convert the decimal string to `float` first, then truncate with `int()`.)*
5. Which variable name violates PEP 8 or shadows a built-in? — (A) total_price | (B) MAX_ITEMS | (C) list | (D) user_count *(Ans: **C** — `list` shadows Python's built-in `list` constructor.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `//` -> Floor division toward negative infinity; `is` -> Checks object identity (same memory object); `f"{x:.2f}"` -> Formats float to 2 decimal places; `divmod(a, b)` -> Returns `(a // b, a % b)` tuple
* *Lego Code-Block Puzzle:* Assemble the blocks to read a float price, apply 18% GST, and print the formatted total. (Correct block order: `[2, 3, 0, 1]`)

**Mini-Project — Interactive Receipt & Tip Calculator CLI:** Build a clean CLI calculator that reads item name, quantity, unit price, tax rate, and number of diners, then prints an aligned receipt and per-person split.

* Read inputs cleanly with `.strip()` and numeric conversions (`int`, `float`).
* Use `UPPER_SNAKE_CASE` constants for default service charge and PEP 8 naming throughout.
* Format the receipt using aligned f-strings (`:<14`, `:>8,.2f`) with subtotal, tax, tip, grand total, and per-person share.
* Handle `diners == 1` cleanly without division errors.

## Section 2: Control Flow, Loops & Number Logic

*Basic Certification Tier · Level 1–2 — Foundation to Core · Easy–Medium · \~100 mins*

### PY-2.1: Conditionals, Truthiness & Ternary Expressions

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Branch program logic cleanly with `if`/`elif`/`else`, Python truthiness rules, and inline conditional expressions.

**Why It Matters:** Conditionals are railway switches that steer execution down exactly one track based on live data. *Real-world use:* Discount tiers, authentication guards, pricing rules, and validation checks rely on crisp branching.

**Core Concept:** Python evaluates conditions top-to-bottom and executes only the first matching `if`/`elif` branch. Every object has a truth value: `0`, `0.0`, `""`, `[]`, `{}`, `set()`, and `None` are falsy; almost everything else is truthy. For simple assignments, Python offers the ternary expression `value_if_true if cond else value_if_false`.

**Visual Trace Spec (`branch-flow`):**

* Step 1 — **Check `score >= 90`**: False for `score = 78`; skip branch.
* Step 2 — **Check `score >= 75`**: True for `score = 78`; assign `grade = 'B'`.
* Step 3 — **Exit Chain**: Remaining `elif`/`else` branches are skipped.

**Syntax & Code Example:**

```python
score = 78
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"
status = "Pass" if score >= 50 else "Fail"
print(grade, status)
```

* Line 2: Tests top threshold first (`78 >= 90` is `False`).
* Line 4: First matching branch sets `grade = "B"`.
* Line 8: Ternary expression sets `status = "Pass"`.
* Line 9: Prints `B Pass`.

**Common Mistake — Ordering `elif` thresholds from lowest to highest:** Because `elif` stops at the first `True` condition, a score of 95 matches `score >= 50` and never reaches `score >= 90`.

```python
# Avoid:
if score >= 50:
    grade = "C"
elif score >= 90:  # Unreachable for 95!
    grade = "A"
# Use:
if score >= 90:
    grade = "A"
elif score >= 50:
    grade = "C"
```

**Quick Check (Active Recall):**

1. Which of these values is truthy in Python? — (A) \[\] | (B) 0.0 | (C) "0" | (D) None\
   *Answer:* **C** — `"0"` is a non-empty string, so it is truthy.
2. What does `"Even" if 4 % 2 == 0 else "Odd"` evaluate to? — (A) "Odd" | (B) "Even" | (C) True | (D) SyntaxError\
   *Answer:* **B** — `4 % 2 == 0` is `True`, so the ternary expression returns `"Even"`.

**Graduated Coding Practice:**

* **\[Easy\] Sign Classifier:** Read an integer `n` and print `POSITIVE`, `NEGATIVE`, or `ZERO`. *(Input: One integer `n`. Output: One classification word. Constraints: -10^9 <= n <= 10^9.)*
  * Sample 1: Input `12` -> Output `POSITIVE`
  * Sample 2: Input `0` -> Output `ZERO`
  * *Hints:* Use `if n > 0`, `elif n < 0`, `else`.

  ```python
  
  ```

n = int(input()) if n > 0: print("POSITIVE") elif n < 0: print("NEGATIVE") else: print("ZERO")

````
- **[Medium] Triangle Type Classifier:** Read three positive side lengths `a b c` on one line. Print `INVALID` if they cannot form a triangle, else `EQUILATERAL`, `ISOSCELES`, or `SCALENE`. *(Input: Three integers `a b c`. Output: Triangle classification. Constraints: 1 <= a, b, c <= 10^5.)*
- Sample 1: Input `3 3 3` -> Output `EQUILATERAL`
- Sample 2: Input `1 2 3` -> Output `INVALID`
- *Hints:* Triangle inequality: `a + b > c and a + c > b and b + c > a`. | Check `EQUILATERAL` before `ISOSCELES`.
```python
a, b, c = map(int, input().split())
if not (a + b > c and a + c > b and b + c > a):
  print("INVALID")
elif a == b == c:
  print("EQUILATERAL")
elif a == b or b == c or a == c:
  print("ISOSCELES")
else:
  print("SCALENE")
````

* **\[Hard\] Progressive Electricity Bill:** Compute an electricity bill from integer `units`: first 100 units at ₹5/unit, next 100 units (101–200) at ₹7/unit, and units above 200 at ₹10/unit. Print the total bill as an integer. *(Input: One non-negative integer `units`. Output: Total integer bill. Constraints: 0 <= units <= 10^5.)*
  * Sample 1: Input `150` -> Output `850`
  * Sample 2: Input `250` -> Output `1700`
  * *Hints:* Slab 1 max is 500; Slab 2 max adds 700 (total 1200 for 200 units). | Compute progressively across slabs.

  ```python
  
  ```

units = int(input()) if units <= 100: bill = units \* 5 elif units <= 200: bill = 100 \* 5 + (units - 100) \* 7 else: bill = 100 \* 5 + 100 \* 7 + (units - 200) \* 10 print(bill)

````
**Debugging Drill (Spot & Fix the Bug):** This code should print `Weekend` only for `Sat` or `Sun`, but prints `Weekend` for `Mon` too!
```python
day = "Mon"
if day == "Sat" or "Sun":
  print("Weekend")
````

*Fix & Explanation:* `day == "Sat" or "Sun"` evaluates `(day == "Sat") or ("Sun")`, and non-empty string `"Sun"` is always truthy!

### PY-2.2: Structural Pattern Matching (`match-case`)

**Difficulty:** Easy–Medium | **Duration:** 15 min | **Objective:** Dispatch commands and destructure values cleanly using Python 3.10+ `match-case` statements.

**Why It Matters:** `match-case` is like a smart mail-sorting machine: it can match exact labels, multiple options with `|`, or even unpack structured packets in one step. *Real-world use:* CLI command routers, HTTP status code handlers, and AST/JSON event dispatchers use `match-case` for clean, bug-free branching.

**Core Concept:** Introduced in Python 3.10, `match subject:` tests `case` patterns in order with NO fall-through (unlike C's `switch`). Use `|` to match multiple alternatives, `_` as the wildcard default case, and sequence patterns like `case ["move", x, y]:` to unpack and bind variables simultaneously.

**Visual Trace Spec (`pattern-matcher`):**

* Step 1 — **Inspect Subject**: `tokens = ["add", "10", "20"]`.
* Step 2 — **Match Shape**: Matches `case ["add", a, b]:` and binds `a='10', b='20'`.
* Step 3 — **Run Body & Exit**: Prints `30` and exits `match` immediately.

**Syntax & Code Example:**

```python
status = 404
match status:
    case 200 | 201:
        print("Success")
    case 404:
        print("Not Found")
    case _:
        print("Other Status")
```

* Line 2: Evaluates `status` once.
* Line 3: `|` matches either `200` or `201`.
* Line 5: Matches `404` and prints `Not Found` (no `break` needed).
* Line 7: `_` acts as the fallback default case.

**Common Mistake — Placing the wildcard `case _:` before specific cases:** Python rejects unreachable cases after `case _:` with a `SyntaxError` because `_` matches everything.

```python
# Avoid:
match code:
    case _:
        print("Default")
    case 200:  # SyntaxError: wildcard makes remaining patterns unreachable!
# Use:
match code:
    case 200:
        print("OK")
    case _:
        print("Default")
```

**Quick Check (Active Recall):**

1. Does Python's `match-case` require a `break` statement at the end of each `case`? — (A) Yes, just like C | (B) No, only the first matching case executes | (C) Only for numeric cases | (D) Only inside loops\
   *Answer:* **B** — Python's `match-case` never falls through to subsequent cases.
2. What does `case 400 | 401 | 403:` match? — (A) Bitwise OR of 400, 401, 403 | (B) Any of 400, 401, or 403 | (C) A range from 400 to 403 | (D) Only 403\
   *Answer:* **B** — In a `case` pattern, `|` is the OR-pattern combining multiple alternatives.

**Graduated Coding Practice:**

* **\[Easy\] HTTP Status Translator:** Read an integer HTTP status code and use `match-case` to print `OK` (200), `CREATED` (201), `BAD_REQUEST` (400), `NOT_FOUND` (404), or `UNKNOWN` otherwise. *(Input: One integer `code`. Output: Status label. Constraints: 100 <= code <= 599.)*
  * Sample 1: Input `404` -> Output `NOT_FOUND`
  * Sample 2: Input `500` -> Output `UNKNOWN`
  * *Hints:* List each code in its own `case` and end with `case _:`.

  ```python
  
  ```

code = int(input()) match code: case 200: print("OK") case 201: print("CREATED") case 400: print("BAD_REQUEST") case 404: print("NOT_FOUND") case \_: print("UNKNOWN")

````
- **[Medium] Mini CLI Command Router:** Read a command line such as `add 4 5`, `mul 3 7`, or `quit`. Use `match line.split():` to compute and print the result, `BYE` for `quit`, or `INVALID` otherwise. *(Input: One command line. Output: Integer result, `BYE`, or `INVALID`. Constraints: Operands are integers.)*
- Sample 1: Input `add 4 5` -> Output `9`
- Sample 2: Input `quit` -> Output `BYE`
- *Hints:* Use sequence patterns like `case ["add", a, b]:`. | Convert `a` and `b` with `int()`.
```python
parts = input().split()
match parts:
  case ["add", a, b]:
      print(int(a) + int(b))
  case ["mul", a, b]:
      print(int(a) * int(b))
  case ["quit"]:
      print("BYE")
  case _:
      print("INVALID")
````

* **\[Hard\] 2D Point Quadrant Matcher:** Read two integers `x y`. Using `match (x, y):` with guards, print `ORIGIN`, `X_AXIS`, `Y_AXIS`, `Q1`, `Q2`, `Q3`, or `Q4`. *(Input: Two integers `x y`. Output: Location label. Constraints: -10^5 <= x, y <= 10^5.)*
  * Sample 1: Input `0 0` -> Output `ORIGIN`
  * Sample 2: Input `-3 5` -> Output `Q2`
  * *Hints:* `case (0, 0):`, `case (_, 0):`, `case (0, _):` handle origin and axes. | Use `case (px, py) if px > 0 and py > 0:` for quadrants.

  ```python
  
  ```

x, y = map(int, input().split()) match (x, y): case (0, 0): print("ORIGIN") case (\_, 0): print("X_AXIS") case (0, \_): print("Y_AXIS") case (px, py) if px > 0 and py > 0: print("Q1") case (px, py) if px < 0 and py > 0: print("Q2") case (px, py) if px < 0 and py < 0: print("Q3") case \_: print("Q4")

````
**Debugging Drill (Spot & Fix the Bug):** This `match` tries to compare against a constant `TARGET = 10`, but matches EVERY input!
```python
TARGET = 10
x = 99
match x:
  case TARGET:
      print("Matched 10!")
````

*Fix & Explanation:* A bare name like `case TARGET:` is a capture pattern that binds `TARGET` to `x` and always succeeds! Use a guard (`case val if val == TARGET:`) or a dotted attribute (`Config.TARGET`).

### PY-2.3: `for` Loops, `range()`, `enumerate()` & `zip()`

**Difficulty:** Easy | **Duration:** 17 min | **Objective:** Iterate cleanly over sequences and numeric ranges using Pythonic `for`, `range()`, `enumerate()`, and `zip()`.

**Why It Matters:** Instead of manually tracking a counter like `i = 0; i < n; i++`, Python's `for` loop hands you each item directly off a conveyor belt—and `enumerate()` attaches a seat number when you need it. *Real-world use:* Processing rows of data, pairing column headers with values (`zip`), and numbering menu items (`enumerate`) happen in almost every Python script.

**Core Concept:** Python's `for item in iterable:` iterates directly over any iterable (lists, strings, ranges, files). `range(start, stop, step)` generates integers lazily up to `stop - 1`. `enumerate(iterable, start=0)` yields `(index, value)` pairs. `zip(a, b)` pairs items in lockstep until the shortest iterable ends.

**Visual Trace Spec (`loop-iterator-trace`):**

* Step 1 — **Iteration 1**: `enumerate(['A', 'B'], start=1)` yields `(1, 'A')`.
* Step 2 — **Iteration 2**: Yields `(2, 'B')`.
* Step 3 — **StopIteration**: Iterable exhausted; loop exits cleanly.

**Syntax & Code Example:**

```python
names = ["Asha", "Bala", "Chitra"]
scores = [92, 85, 97]
for idx, (name, score) in enumerate(zip(names, scores), start=1):
    print(f"{idx}. {name}: {score}")
```

* Line 1: List of student names.
* Line 2: Parallel list of scores.
* Line 3: `zip` pairs `(name, score)` and `enumerate(..., start=1)` adds 1-based numbering.
* Line 4: Prints `1. Asha: 92`, `2. Bala: 85`, `3. Chitra: 97`.

**Common Mistake — Off-by-one mistake on `range(start, stop)` upper bound:** `range(start, stop)` is half-open `[start, stop)`—it excludes `stop`.

```python
# Avoid:
# Trying to sum 1 to 5 inclusive
total = 0
for i in range(1, 5):  # Stops at 4!
    total += i
# Use:
total = 0
for i in range(1, 6):  # 1, 2, 3, 4, 5
    total += i
```

**Quick Check (Active Recall):**

1. What sequence does `list(range(10, 0, -3))` produce? — (A) \[10, 7, 4, 1\] | (B) \[10, 7, 4, 1, -2\] | (C) \[10, 8, 6, 4, 2\] | (D) \[\]\
   *Answer:* **A** — Starting at 10 and stepping by -3 while strictly greater than 0 yields 10, 7, 4, 1.
2. What does `list(zip([1, 2, 3], ['a', 'b']))` return? — (A) \[(1, 'a'), (2, 'b'), (3, None)\] | (B) \[(1, 'a'), (2, 'b')\] | (C) ValueError | (D) \[(1, 2, 3), ('a', 'b')\]\
   *Answer:* **B** — By default, `zip()` stops when the shortest iterable is exhausted.

**Graduated Coding Practice:**

* **\[Easy\] Sum of Even Numbers:** Read an integer `n` and print the sum of all even integers from `2` to `n` inclusive. *(Input: One integer `n`. Output: Integer sum. Constraints: 0 <= n <= 10^5.)*
  * Sample 1: Input `10` -> Output `30`
  * Sample 2: Input `5` -> Output `6`
  * *Hints:* Use `range(2, n + 1, 2)`.

  ```python
  
  ```

n = int(input()) print(sum(range(2, n + 1, 2)))

````
- **[Medium] Indexed Leaderboard:** Read a line of space-separated player names and print each on a new line as `#<rank> <name>` starting at rank 1. *(Input: One line of space-separated names. Output: Numbered lines. Constraints: 1 <= count <= 100.)*
- Sample 1: Input `Kavi Dev Mia` -> Output `#1 Kavi / #2 Dev / #3 Mia`
- Sample 2: Input `Solo` -> Output `#1 Solo`
- *Hints:* Use `enumerate(players, start=1)`.
```python
players = input().split()
for rank, name in enumerate(players, start=1):
  print(f"#{rank} {name}")
````

* **\[Hard\] Dot Product with `zip()`:** Read two lines of equal-length space-separated integers representing vectors `A` and `B`, and print their dot product $\sum A_i B_i$. *(Input: Two lines of integers. Output: Single integer dot product. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `1 2 3 / 4 5 6` -> Output `32`
  * Sample 2: Input `-1 2 / 3 -4` -> Output `-11`
  * *Hints:* Pair items with `zip(a, b)`. | Accumulate `x * y`.

  ```python
  
  ```

a = list(map(int, input().split())) b = list(map(int, input().split())) print(sum(x \* y for x, y in zip(a, b)))

````
**Debugging Drill (Spot & Fix the Bug):** This countdown should print `3 2 1`, but prints nothing at all!
```python
for i in range(3, 0):
  print(i, end=" ")
````

*Fix & Explanation:* The default step of `range()` is `+1`, so `range(3, 0)` is empty. Specify `-1` as the third argument to count downward.

### PY-2.4: `while` Loops, Sentinel Patterns & Loop `else`

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Use `while` loops for condition-driven iteration, sentinel input streams, and Python's loop `else` clause.

**Why It Matters:** Use `for` when you know the deck of cards upfront; use `while` when you keep drawing until a condition—like hitting zero or typing `quit`—is met. *Real-world use:* Retry loops, interactive menus, reading streams until EOF, and mathematical convergence algorithms rely on `while`.

**Core Concept:** `while condition:` repeats its body as long as `condition` is truthy. Always update state inside the loop so it terminates. Python also supports an `else:` block on `while` and `for` loops: the `else:` block runs ONLY if the loop finished normally without hitting `break`.

**Visual Trace Spec (`loop-state-table`):**

* Step 1 — **Start `n = 123`**: `n > 0` True -> extract digit `3`, `n` becomes `12`.
* Step 2 — **Next `n = 12`**: `n > 0` True -> extract digit `2`, `n` becomes `1`.
* Step 3 — **Final `n = 1`**: Extract digit `1`, `n` becomes `0`; loop exits.

**Syntax & Code Example:**

```python
n = 1234
digit_sum = 0
while n > 0:
    digit_sum += n % 10
    n //= 10
print(digit_sum)
```

* Line 1: Initial positive integer.
* Line 3: Continues while digits remain.
* Line 4: `n % 10` extracts the rightmost digit.
* Line 5: `n //= 10` removes the rightmost digit so `n` shrinks toward 0.

**Common Mistake — Forgetting to update the loop variable inside `while`:** Without modifying `i`, `i <= 5` stays `True` forever.

```python
# Avoid:
i = 1
while i <= 5:
    print(i)  # Infinite loop! i never changes
# Use:
i = 1
while i <= 5:
    print(i)
    i += 1
```

**Quick Check (Active Recall):**

1. When does the `else:` block attached to a `while` loop execute? — (A) Whenever the loop runs at least once | (B) Only when the loop exits via `break` | (C) Only when the loop terminates naturally without `break` | (D) Never\
   *Answer:* **C** — Loop `else` means 'no break occurred'—ideal for search loops.
2. How many times does `while n > 0: n //= 10` run when `n = 500`? — (A) 2 | (B) 3 | (C) 4 | (D) 500\
   *Answer:* **B** — `500 -> 50 -> 5 -> 0` takes 3 iterations (one per decimal digit).

**Graduated Coding Practice:**

* **\[Easy\] Sentinel Sum:** Read integers one per line until `0` is entered, then print the sum of all numbers entered before `0`. *(Input: Multiple lines of integers ending with `0`. Output: Integer sum. Constraints: At most 1000 lines.)*
  * Sample 1: Input `5 / 10 / -3 / 0` -> Output `12`
  * Sample 2: Input `0` -> Output `0`
  * *Hints:* Use `while True:` with `if val == 0: break`.

  ```python
  
  ```

total = 0 while True: val = int(input()) if val == 0: break total += val print(total)

````
- **[Medium] Collatz Steps Counter:** Read a positive integer `n`. Repeatedly replace `n` with `n // 2` if even, or `3 * n + 1` if odd, until `n == 1`. Print the number of steps taken. *(Input: One positive integer `n`. Output: Integer step count. Constraints: 1 <= n <= 10^6.)*
- Sample 1: Input `6` -> Output `8`
- Sample 2: Input `1` -> Output `0`
- *Hints:* Loop `while n != 1:`. | Increment `steps += 1` on each transition.
```python
n = int(input())
steps = 0
while n != 1:
  n = n // 2 if n % 2 == 0 else 3 * n + 1
  steps += 1
print(steps)
````

* **\[Hard\] Integer Reverse Without Strings:** Read a non-negative integer `n` and print its digits reversed using only integer arithmetic (`%` and `//`, no string slicing). *(Input: One non-negative integer `n`. Output: Reversed integer (leading zeros dropped). Constraints: 0 <= n <= 10^18.)*
  * Sample 1: Input `12040` -> Output `4021`
  * Sample 2: Input `0` -> Output `0`
  * *Hints:* Maintain `rev = rev * 10 + (n % 10)`. | Shrink `n //= 10` each step.

  ```python
  
  ```

n = int(input()) rev = 0 while n > 0: rev = rev \* 10 + (n % 10) n //= 10 print(rev)

````
**Debugging Drill (Predict the Output):** What does this `for-else` snippet print?
```python
for x in [2, 4, 6]:
  if x % 2 == 1:
      print("Found odd")
      break
else:
  print("All even")
````

*Fix & Explanation:* Since no element triggered `break`, the loop finished naturally and entered `else:`.

### PY-2.5: Loop Control (`break`, `continue`, `pass`) & Nested Loops

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Control loop flow precisely with `break`, `continue`, and `pass`, and trace 2D nested loops.

**Why It Matters:** `break` pulls the emergency exit cord to leave the loop immediately; `continue` skips just the current station and moves to the next; `pass` is an empty placeholder. *Real-world use:* Searching grids, skipping malformed CSV rows, and generating multiplication tables or coordinate pairs all use loop control and nested loops.

**Core Concept:** `break` exits only the innermost enclosing loop. `continue` jumps straight to the next iteration of the innermost loop. `pass` does nothing—it satisfies Python's syntax when a block is required but not yet implemented. In nested loops (`for r ...: for c ...:`), the inner loop completes all its iterations for every single step of the outer loop.

**Visual Trace Spec (`nested-grid-trace`):**

* Step 1 — **Outer `r = 1`**: Inner `c` runs `1, 2, 3` -> prints row 1.
* Step 2 — **Outer `r = 2`**: Inner `c` runs `1, 2, 3` -> prints row 2.
* Step 3 — **Complete**: Total inner steps = `rows * cols`.

**Syntax & Code Example:**

```python
for r in range(1, 4):
    for c in range(1, 4):
        if r == c:
            continue
        print(f"({r},{c})", end=" ")
    print()
```

* Line 1: Outer loop selects row `1, 2, 3`.
* Line 2: Inner loop selects column `1, 2, 3`.
* Line 3: Skips diagonal cells where `r == c` via `continue`.
* Line 6: Prints a newline after each outer row completes.

**Common Mistake — Forgetting to increment before `continue` in a `while` loop:** `continue` jumps back to the `while` condition, skipping `i += 1` at the bottom.

```python
# Avoid:
i = 0
while i < 5:
    if i == 2:
        continue  # Infinite loop! i stays 2 forever
    print(i)
    i += 1
# Use:
i = 0
while i < 5:
    i += 1
    if i == 2:
        continue
    print(i)
```

**Quick Check (Active Recall):**

1. In a nested `for` loop, which loop does `break` terminate? — (A) Both outer and inner loops | (B) Only the innermost loop containing `break` | (C) Only the outer loop | (D) The entire program\
   *Answer:* **B** — `break` exits only the innermost enclosing loop.
2. What does `pass` do during execution? — (A) Skips to the next loop iteration | (B) Exits the loop | (C) Does nothing (no-op placeholder) | (D) Raises PassError\
   *Answer:* **C** — `pass` is a no-operation placeholder; `continue` skips to the next iteration.

**Graduated Coding Practice:**

* **\[Easy\] Skip Multiples of Three:** Read `n` and print all integers from `1` to `n` that are NOT divisible by 3, separated by spaces. *(Input: One integer `n`. Output: Space-separated integers. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `7` -> Output `1 2 4 5 7`
  * Sample 2: Input `3` -> Output `1 2`
  * *Hints:* Use `if i % 3 == 0: continue`. | Join results with `' '.join(...)`.

  ```python
  
  ```

n = int(input()) out = \[\] for i in range(1, n + 1): if i % 3 == 0: continue out.append(str(i)) print(" ".join(out))

````
- **[Medium] Multiplication Table Grid:** Read `n` and print an `n x n` multiplication table where each row's numbers are separated by single spaces. *(Input: One integer `n`. Output: `n` lines of `n` integers. Constraints: 1 <= n <= 12.)*
- Sample 1: Input `3` -> Output `1 2 3 / 2 4 6 / 3 6 9`
- Sample 2: Input `2` -> Output `1 2 / 2 4`
- *Hints:* Outer loop `r` from `1..n`, inner loop `c` from `1..n`.
```python
n = int(input())
for r in range(1, n + 1):
  print(" ".join(str(r * c) for c in range(1, n + 1)))
````

* **\[Hard\] First Pair Summing to Target:** Read a target integer `T` on line 1 and space-separated integers on line 2. Find the first pair of indices `(i, j)` with `i < j` whose values sum to `T` and print `i j`, or `NONE` if no pair exists. *(Input: Line 1: integer `T`; Line 2: integers. Output: `i j` or `NONE`. Constraints: 2 <= len <= 500.)*
  * Sample 1: Input `9 / 2 7 11 15` -> Output `0 1`
  * Sample 2: Input `10 / 1 2 3` -> Output `NONE`
  * *Hints:* Track `found = False` to break out of the outer loop too.

  ```python
  
  ```

target = int(input()) nums = list(map(int, input().split())) found = False for i in range(len(nums)): for j in range(i + 1, len(nums)): if nums\[i\] + nums\[j\] == target: print(i, j) found = True break if found: break if not found: print("NONE")

````
**Debugging Drill (Spot & Fix the Bug):** This code tries to stop printing once `x == 3`, but only skips `3` and keeps printing `4` and `5`.
```python
for x in range(1, 6):
  if x == 3:
      continue
  print(x)
````

*Fix & Explanation:* `continue` only skips the current iteration; `break` terminates the loop completely.

### PY-2.6: Pattern Printing & Classic Number Logic Algorithms

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Translate geometric patterns and mathematical properties (primality, GCD, Fibonacci) into clean Python loops.

**Why It Matters:** Pattern and number problems are scales for programmers: they train your brain to map row/column indices and invariants cleanly before tackling real algorithms. *Real-world use:* Primality testing underpins RSA cryptography, Euclidean GCD simplifies ratios and scheduling intervals, and loop invariants power every algorithm.

**Core Concept:** For primality of `n`, you only need to check divisors up to $\lfloor\sqrt{n}\rfloor$ (`d * d <= n`), reducing $O(n)$ to $O(\sqrt{n})$. Euclid's algorithm computes $\gcd(a, b)$ in $O(\log(\min(a, b)))$ via `a, b = b, a % b` while `b != 0`. In Python, string multiplication (`" " * spaces + "*" * stars`) makes ASCII pyramid patterns concise and bug-free.

**Visual Trace Spec (`algorithm-trace`):**

* Step 1 — **GCD(48, 18)**: `48 % 18 = 12` -> `(18, 12)`.
* Step 2 — **GCD(18, 12)**: `18 % 12 = 6` -> `(12, 6)`.
* Step 3 — **GCD(12, 6)**: `12 % 6 = 0` -> `(6, 0)` -> returns `6`.

**Syntax & Code Example:**

```python
n = 29
is_prime = n >= 2
d = 2
while d * d <= n and is_prime:
    if n % d == 0:
        is_prime = False
    d += 1
print(f"{n} prime? {is_prime}")
```

* Line 2: Numbers `< 2` are never prime.
* Line 4: Tests divisors only up to `sqrt(29)` (i.e., 2, 3, 4, 5).
* Line 5: Stops immediately if any divisor divides `n` evenly.
* Line 8: Prints `29 prime? True`.

**Common Mistake — Treating `1` as a prime number:** Because `range(2, 1)` is empty, the loop never runs and leaves `is_prime = True` unless `n >= 2` is checked first.

```python
# Avoid:
n = 1
is_prime = True  # Bug! 1 is NOT prime
for d in range(2, n):
    if n % d == 0:
        is_prime = False
# Use:
n = 1
is_prime = n >= 2
```

**Quick Check (Active Recall):**

1. For `n = 100`, what is the largest divisor `d` tested by `while d * d <= n:`? — (A) 10 | (B) 50 | (C) 99 | (D) 100\
   *Answer:* **A** — $10^2 = 100$, so `d = 10` is the last value tested.
2. In Euclid's algorithm `while b: a, b = b, a % b`, what is `a` when `b` becomes `0`? — (A) 0 | (B) The LCM | (C) The GCD | (D) The remainder\
   *Answer:* **C** — When `b == 0`, `a` holds the greatest common divisor.

**Graduated Coding Practice:**

* **\[Easy\] Centered Star Pyramid:** Read an integer `h` and print a centered `*` pyramid of height `h` where row `i` (1-indexed) has `h - i` leading spaces and `2 * i - 1` stars (no trailing spaces). *(Input: One integer `h`. Output: `h` lines forming a pyramid. Constraints: 1 <= h <= 25.)*
  * Sample 1: Input `3` -> Output `  * /  *** / *****`
  * Sample 2: Input `1` -> Output `*`
  * *Hints:* Row `i` (from `1` to `h`): `" " * (h - i) + "*" * (2 * i - 1)`.

  ```python
  
  ```

h = int(input()) for i in range(1, h + 1): print(" " \* (h - i) + "\*" \* (2 \* i - 1))

````
- **[Medium] Euclidean GCD & LCM:** Read two positive integers `a b` and print their `GCD` and `LCM` separated by a space. *(Input: Two positive integers `a b`. Output: `gcd lcm`. Constraints: 1 <= a, b <= 10^9.)*
- Sample 1: Input `12 18` -> Output `6 36`
- Sample 2: Input `7 5` -> Output `1 35`
- *Hints:* Save originals `x, y = a, b` before modifying. | `lcm = (a // g) * b`.
```python
a, b = map(int, input().split())
x, y = a, b
while y:
  x, y = y, x % y
g = x
lcm = (a // g) * b
print(g, lcm)
````

* **\[Hard\] Count Primes up to N:** Read an integer `n` and print how many prime numbers exist in `[2, n]`. *(Input: One integer `n`. Output: Integer count of primes. Constraints: 0 <= n <= 10^5.)*
  * Sample 1: Input `10` -> Output `4`
  * Sample 2: Input `1` -> Output `0`
  * *Hints:* Sieve of Eratosthenes marks multiples of each prime in `O(n log log n)`. | Initialize `is_prime = [True] * (n + 1)`.

  ```python
  
  ```

n = int(input()) if n < 2: print(0) else: is_prime = \[True\] \* (n + 1) is_prime\[0\] = is_prime\[1\] = False p = 2 while p \* p <= n: if is_prime\[p\]: for m in range(p \* p, n + 1, p): is_prime\[m\] = False p += 1 print(sum(is_prime))

````
**Debugging Drill (Spot & Fix the Bug):** This Fibonacci loop prints `0 1 1 2 3` for `n = 5`, but fails to update `a` and `b` simultaneously and prints powers of 2 instead.
```python
a = 0
b = 1
for _ in range(5):
  print(a, end=" ")
  a = b
  b = a + b
````

*Fix & Explanation:* Sequential assignment overwrote `a` before computing `a + b`; tuple unpacking `a, b = b, a + b` evaluates the right-hand side first.

### Section 2 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why does `if x == 1 or 2:` always execute? — (A) `or` has higher precedence than `==` | (B) Non-zero integer `2` is always truthy | (C) Python treats `1 or 2` as a range | (D) It raises a SyntaxError *(Ans: **B** — It evaluates `(x == 1) or (2)`, and `bool(2)` is `True`.)*
2. In `match-case`, what does `case _:` represent? — (A) Matches only `None` | (B) Matches an empty string | (C) Wildcard fallback matching anything | (D) Skips the match block *(Ans: **C** — `_` is the wildcard pattern that matches any value without binding.)*
3. What does `enumerate(['x', 'y'], start=1)` yield on its first step? — (A) (0, 'x') | (B) (1, 'x') | (C) ('x', 1) | (D) 'x' *(Ans: **B** — `start=1` begins the index counter at 1.)*
4. When does a `for` loop's `else:` block run? — (A) If the loop ran 0 times only | (B) If the loop exited via `break` | (C) If the loop completed without executing `break` | (D) Always *(Ans: **C** — A loop's `else` runs whenever no `break` was hit.)*
5. What is the time complexity of checking primality by looping `d * d <= n`? — (A) O(1) | (B) O(log n) | (C) O(sqrt(n)) | (D) O(n) *(Ans: **C** — Testing divisors up to $\sqrt{n}$ takes $O(\sqrt{n})$ steps.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `range(0, 10, 2)` -> Generates `0, 2, 4, 6, 8`; `zip(a, b)` -> Pairs elements from two iterables side by side; `break` -> Exits the innermost enclosing loop immediately; `case 200 | 201:` -> Matches either 200 or 201 in `match-case`
* *Lego Code-Block Puzzle:* Order the blocks to compute the Euclidean GCD of `a` and `b`. (Correct block order: `[1, 3, 2, 0]`)

**Mini-Project — Terminal ATM & Menu-Driven Number Analyzer:** Create a menu-driven CLI loop supporting balance deposit/withdraw (with overdraft guards) plus a number-analyzer mode (primality, digit sum, GCD) dispatched via `match-case`.

* Run a `while True:` sentinel menu loop that exits cleanly on `quit`.
* Dispatch menu commands using Python 3.10+ `match-case`.
* Guard against negative deposits and overdrafts with clear error messages.
* Include prime check ($O(\sqrt{n})$) and Euclidean GCD options.

## Section 3: Core Data Structures & Mutability Mastery

*Basic Certification Tier · Level 2 — Core · Easy–Medium · \~120 mins*

### PY-3.1: Strings Deep Dive: Indexing, Slicing & Essential Methods

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Manipulate immutable Python strings using positive/negative indexing, slicing `[start:stop:step]`, and core methods.

**Why It Matters:** A Python string is like text engraved in stone: you can read any slice or forge a new transformed tablet, but you can never alter a single letter in place. *Real-world use:* Parsing logs, cleaning user input, validating URLs/emails, and tokenizing text for NLP all start with string slicing and methods.

**Core Concept:** Strings are immutable Unicode sequences. Index `0` is the first character and `-1` is the last. Slicing `s[start:stop:step]` extracts substrings without raising `IndexError` on out-of-bounds slice endpoints; `s[::-1]` reverses a string. Key methods (`strip`, `lower`, `split`, `join`, `replace`, `startswith`, `find`) always return new strings.

**Visual Trace Spec (`string-slice-tape`):**

* Step 1 — **Index Mapping**: `s = 'CODEVIZ'` -> indices `0..6`, negative `-7..-1`.
* Step 2 — **Slice `s[0:4]`**: Copies indices `0, 1, 2, 3` -> `'CODE'`.
* Step 3 — **Reverse `s[::-1]`**: Steps backward by `-1` -> `'ZIVEDOC'`.

**Syntax & Code Example:**

```python
raw = "  codeviz_python  "
clean = raw.strip().replace("_", " ").title()
words = clean.split()
print(clean, "|", "-".join(words), "|", clean[::-1])
```

* Line 1: Input string with leading/trailing spaces and underscore.
* Line 2: Chains `.strip()`, `.replace()`, and `.title()` -> `'Codeviz Python'`.
* Line 3: Splits on whitespace into `['Codeviz', 'Python']`.
* Line 4: Joins with `'-'` and slices in reverse.

**Common Mistake — Trying to mutate a character in a string by index:** Strings are immutable; construct a new string via slicing or `.replace()` instead.

```python
# Avoid:
s = "cat"
s[0] = "b"  # TypeError: 'str' object does not support item assignment
# Use:
s = "cat"
s = "b" + s[1:]  # "bat"
```

**Quick Check (Active Recall):**

1. What does `"Python"[1:5:2]` return? — (A) "yh" | (B) "yhn" | (C) "Pto" | (D) "yt"\
   *Answer:* **A** — Indices 1 (`'y'`) and 3 (`'h'`) are selected before stopping at index 5.
2. Why is `' '.join(words)` preferred over `res += w` inside a loop? — (A) `join` mutates strings in place | (B) `join` allocates once in O(n) instead of O(n^2) repeated copies | (C) `+` cannot concatenate strings | (D) `join` removes duplicates\
   *Answer:* **B** — Because strings are immutable, repeated `+=` copies the growing string each iteration, whereas `join()` calculates the total size upfront.

**Graduated Coding Practice:**

* **\[Easy\] Case-Insensitive Palindrome:** Read a string `s`, ignore spaces and letter case, and print `YES` if it reads the same forwards and backwards, else `NO`. *(Input: One line string `s`. Output: `YES` or `NO`. Constraints: 1 <= len(s) <= 10^4.)*
  * Sample 1: Input `Race Car` -> Output `YES`
  * Sample 2: Input `Python` -> Output `NO`
  * *Hints:* Normalize with `clean = s.replace(" ", "").lower()`. | Compare `clean == clean[::-1]`.

  ```python
  
  ```

s = input() clean = s.replace(" ", "").lower() print("YES" if clean == clean\[::-1\] else "NO")

````
- **[Medium] Slug Generator:** Read an article title, strip outer spaces, lowercase it, collapse any runs of whitespace into a single hyphen `-`, and print the resulting URL slug. *(Input: One line title. Output: Hyphenated lowercase slug. Constraints: 1 <= len <= 200.)*
- Sample 1: Input `  Learn   Python  Fast  ` -> Output `learn-python-fast`
- Sample 2: Input `CodeViz 101` -> Output `codeviz-101`
- *Hints:* `title.lower().split()` splits on any run of whitespace. | Join tokens with `"-".join(...)`.
```python
title = input()
print("-".join(title.lower().split()))
````

* **\[Hard\] Run-Length Encoder:** Read a non-empty string `s` of letters and compress consecutive identical characters as `<char><count>` (e.g., `aaabbc` -> `a3b2c1`). *(Input: One non-empty string `s`. Output: Run-length encoded string. Constraints: 1 <= len(s) <= 10^4.)*
  * Sample 1: Input `aaabbc` -> Output `a3b2c1`
  * Sample 2: Input `abcd` -> Output `a1b1c1d1`
  * *Hints:* Track `prev = s[0]` and `count = 1`. | Append `f"{prev}{count}"` to a list and `''.join()` at the end.

  ```python
  
  ```

s = input().strip() parts = \[\] prev = s\[0\] count = 1 for ch in s\[1:\]: if ch == prev: count += 1 else: parts.append(f"{prev}{count}") prev = ch count = 1 parts.append(f"{prev}{count}") print("".join(parts))

````
**Debugging Drill (Spot & Fix the Bug):** This code calls `.upper()` on `name`, but still prints lowercase `"riya"`.
```python
name = "riya"
name.upper()
print(name)
````

*Fix & Explanation:* Strings are immutable: `name.upper()` returns a new uppercase string and leaves `name` unchanged unless you rebind `name = name.upper()`.

### PY-3.2: Lists: Creation, Mutation, Slicing & Built-in Operations

**Difficulty:** Easy | **Duration:** 17 min | **Objective:** Store, mutate, slice, and sort ordered collections using Python lists and understand in-place vs. returning operations.

**Why It Matters:** A Python list is a dynamic resizable shelf of object references: you can append items at the end in $O(1)$ amortized time, insert or pop items, or sort the shelf in place. *Real-world use:* Shopping carts, queues of tasks, time-series readings, and search results are all stored as lists.

**Core Concept:** Lists are mutable, ordered sequences (`[10, 20, 30]`). Mutating methods like `append(x)`, `extend(iter)`, `insert(i, x)`, `remove(x)`, `reverse()`, and `sort()` modify the list **in place** and return `None`! Conversely, `sorted(lst)` returns a **new** sorted list without touching the original. `pop()` removes and returns the last item in $O(1)$.

**Visual Trace Spec (`dynamic-array-slots`):**

* Step 1 — **Init `nums = [3, 1]`**: Slots: `[0]->3, [1]->1`.
* Step 2 — **`nums.append(2)`**: Slots: `[0]->3, [1]->1, [2]->2`.
* Step 3 — **`nums.sort()`**: In-place Timsort -> `[1, 2, 3]`, returns `None`.

**Syntax & Code Example:**

```python
tasks = ["code", "test"]
tasks.append("deploy")
tasks.extend(["monitor", "retro"])
last = tasks.pop()
ordered = sorted(tasks)
print(tasks, "| popped:", last, "| sorted:", ordered)
```

* Line 2: Adds `'deploy'` to the end in $O(1)$ amortized time.
* Line 3: Unpacks both items into `tasks`.
* Line 4: Removes and returns `'retro'`.
* Line 5: Creates a new alphabetically sorted list while keeping `tasks` in original order.

**Common Mistake — Assigning the return value of `.sort()` or `.append()`:** Python's in-place mutators return `None` deliberately to signal that the original list was modified.

```python
# Avoid:
nums = [3, 1, 2]
nums = nums.sort()  # nums is now None!
print(nums)
# Use:
nums = [3, 1, 2]
nums.sort()  # or nums = sorted(nums)
print(nums)
```

**Quick Check (Active Recall):**

1. After `a = [1, 2]; a.append([3, 4])`, what is `len(a)`? — (A) 2 | (B) 3 | (C) 4 | (D) TypeError\
   *Answer:* **B** — `append([3, 4])` adds the entire list `[3, 4]` as a single 3rd element (`[1, 2, [3, 4]]`), so `len(a) == 3`.
2. What does `[10, 20, 30].sort()` return? — (A) \[10, 20, 30\] | (B) \[30, 20, 10\] | (C) None | (D) True\
   *Answer:* **C** — `list.sort()` sorts in place and returns `None`.

**Graduated Coding Practice:**

* **\[Easy\] Second Largest Distinct Value:** Read space-separated integers and print the second largest distinct integer, or `NONE` if fewer than 2 distinct values exist. *(Input: One line of integers. Output: Second largest distinct integer or `NONE`. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `10 20 20 5` -> Output `10`
  * Sample 2: Input `7 7 7` -> Output `NONE`
  * *Hints:* Convert to `sorted(set(nums))`. | Check `len(unique) >= 2` and print `unique[-2]`.

  ```python
  
  ```

nums = list(map(int, input().split())) unique = sorted(set(nums)) print(unique\[-2\] if len(unique) >= 2 else "NONE")

````
- **[Medium] Rotate List Right by K:** Read integer `k` on line 1 and space-separated integers on line 2. Rotate the list to the right by `k` positions using slicing and print the result space-separated. *(Input: Line 1: `k`; Line 2: integers. Output: Rotated space-separated integers. Constraints: 0 <= k <= 10^9, 1 <= len <= 10^4.)*
- Sample 1: Input `2 / 1 2 3 4 5` -> Output `4 5 1 2 3`
- Sample 2: Input `5 / 1 2 3` -> Output `2 3 1`
- *Hints:* Normalize `k %= len(nums)`. | If `k > 0`: `nums = nums[-k:] + nums[:-k]`.
```python
k = int(input())
nums = input().split()
k %= len(nums)
if k:
  nums = nums[-k:] + nums[:-k]
print(" ".join(nums))
````

* **\[Hard\] Move Zeros to End Preserving Order:** Read space-separated integers and move all `0`s to the end while preserving the relative order of non-zero elements. Print space-separated. *(Input: One line of integers. Output: Reordered space-separated integers. Constraints: 1 <= len <= 10^5.)*
  * Sample 1: Input `0 1 0 3 12` -> Output `1 3 12 0 0`
  * Sample 2: Input `0 0 0` -> Output `0 0 0`
  * *Hints:* Filter non-zeros and append `[0] * zero_count`, or use a write pointer in place.

  ```python
  
  ```

nums = list(map(int, input().split())) non_zeros = \[x for x in nums if x != 0\] res = non_zeros + \[0\] \* (len(nums) - len(non_zeros)) print(" ".join(map(str, res)))

````
**Debugging Drill (Spot & Fix the Bug):** This loop tries to remove all even numbers from `nums`, but skips `4` and prints `[1, 4, 5]`!
```python
nums = [1, 2, 4, 5]
for x in nums:
  if x % 2 == 0:
      nums.remove(x)
print(nums)
````

*Fix & Explanation:* Mutating a list while iterating over it shifts indices left, causing the iterator to skip the next element (`4`). Build a new filtered list instead.

### PY-3.3: Tuples, Unpacking (`*rest`) & Immutability Guarantees

**Difficulty:** Easy–Medium | **Duration:** 15 min | **Objective:** Use tuples for fixed records, hashable dictionary keys, and expressive starred unpacking.

**Why It Matters:** If a list is a mutable shopping list, a tuple is a sealed GPS coordinate `(lat, lon)`—fixed structure, lighter in memory, and safe to use as a dictionary key. *Real-world use:* Returning multiple values from functions, representing database rows, and storing `(row, col)` grid coordinates as set/dict keys all rely on tuples.

**Core Concept:** Tuples are immutable ordered sequences created by commas (parentheses are optional except for empty `()`). A 1-element tuple MUST include a trailing comma: `(42,)`, because `(42)` is just the integer `42`. Extended unpacking (`first, *middle, last = seq`) cleanly splits sequences of arbitrary length.

**Visual Trace Spec (`tuple-unpack-diagram`):**

* Step 1 — **Sequence**: `record = ('Asha', 90, 85, 92, 'A')`.
* Step 2 — **Unpack `name, *scores, grade = record`**: `name='Asha'`, `scores=[90, 85, 92]`, `grade='A'`.
* Step 3 — **Immutability Check**: Tuple slots cannot be reassigned, keeping `(x, y)` hashable.

**Syntax & Code Example:**

```python
point = (11, 77)
single = (42,)
name, *scores, grade = ("Asha", 90, 85, 92, "A")
print(type(single).__name__, name, scores, grade)
```

* Line 1: Creates a 2-tuple coordinate.
* Line 2: Trailing comma makes `single` a `tuple`, not an `int`.
* Line 3: `*scores` captures all middle elements as a `list`.
* Line 4: Prints `tuple Asha [90, 85, 92] A`.

**Common Mistake — Forgetting the trailing comma in a 1-element tuple:** Parentheses alone just group expressions; the comma is what creates a tuple.

```python
# Avoid:
t = ("admin")
print(type(t))  # <class 'str'>, NOT tuple!
# Use:
t = ("admin",)
print(type(t))  # <class 'tuple'>
```

**Quick Check (Active Recall):**

1. After `a, *b, c = [10, 20]`, what is `b`? — (A) None | (B) \[\] | (C) () | (D) ValueError\
   *Answer:* **B** — A starred target matches zero or more items and always binds to a `list` (`[]` when nothing sits between `a` and `c`).
2. Can a tuple `([1, 2], 3)` be used as a dictionary key? — (A) Yes, all tuples are hashable | (B) No, because it contains a mutable list | (C) Only in Python 3.12+ | (D) Yes, if sorted\
   *Answer:* **B** — A tuple is hashable only if ALL of its elements are hashable; containing a `list` raises `TypeError: unhashable type: 'list'`.

**Graduated Coding Practice:**

* **\[Easy\] Head, Middle & Tail Unpacker:** Read at least 2 space-separated words. Using starred unpacking, print `First: <first>`, `Middle Count: <count>`, and `Last: <last>` on three lines. *(Input: One line with >= 2 space-separated words. Output: Three labeled lines. Constraints: 2 <= len <= 100.)*
  * Sample 1: Input `a b c d` -> Output `First: a / Middle Count: 2 / Last: d`
  * Sample 2: Input `start end` -> Output `First: start / Middle Count: 0 / Last: end`
  * *Hints:* `first, *middle, last = words`.

  ```python
  
  ```

first, \*middle, last = input().split() print(f"First: {first}") print(f"Middle Count: {len(middle)}") print(f"Last: {last}")

````
- **[Medium] Sort Students by Score Tuple:** Read `n` lines of `<name> <score>`. Store each as a tuple, sort by descending score (tie-break by ascending name), and print `<name>: <score>` per line. *(Input: Line 1: `n`; next `n` lines: `name score`. Output: Sorted lines. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `3 / Bala 90 / Asha 90 / Dev 95` -> Output `Dev: 95 / Asha: 90 / Bala: 90`
- Sample 2: Input `2 / Zoe 80 / Amy 80` -> Output `Amy: 80 / Zoe: 80`
- *Hints:* Store `(name, int(score))`. | Sort with `key=lambda r: (-r[1], r[0])`.
```python
n = int(input())
records = []
for _ in range(n):
  name, s = input().split()
  records.append((name, int(s)))
records.sort(key=lambda r: (-r[1], r[0]))
for name, score in records:
  print(f"{name}: {score}")
````

* **\[Hard\] Unique Visited Grid Cells:** Starting at `(0, 0)`, read a command string of `U`, `D`, `L`, `R` moves and print how many unique `(x, y)` coordinates were visited (including `(0, 0)`). *(Input: One string of `U/D/L/R` characters. Output: Integer count of unique coordinates. Constraints: 0 <= len <= 10^4.)*
  * Sample 1: Input `UDLR` -> Output `3`
  * Sample 2: Input `RRUU` -> Output `5`
  * *Hints:* Initialize `x, y = 0, 0` and `visited = {(0, 0)}`. | Add `(x, y)` after each move.

  ```python
  
  ```

moves = input().strip() delta = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)} x, y = 0, 0 visited = {(0, 0)} for m in moves: dx, dy = delta\[m\] x, y = x + dx, y + dy visited.add((x, y)) print(len(visited))

````
**Debugging Drill (Spot & Fix the Bug):** This code intends to create a 1-element tuple of tags, so `len(tags)` should be `1`, but it prints `6`!
```python
tags = ("python")
print(len(tags))
````

*Fix & Explanation:* Without a trailing comma, `("python")` is just the string `"python"` whose length is 6 characters.

### PY-3.4: Sets & Frozensets: Deduplication & Set Algebra

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Use hash-backed `set` and `frozenset` collections for $O(1)$ membership testing, deduplication, and set operations.

**Why It Matters:** A set is a VIP guest list with a bouncer who checks names in $O(1)$ instant hash lookup and never lets duplicates onto the list. *Real-world use:* Removing duplicate emails, finding mutual friends (intersection), comparing permissions (difference), and fast `in` membership checks.

**Core Concept:** A `set` is an unordered collection of unique, hashable elements backed by a hash table (`x in my_set` is $O(1)$ average vs. $O(n)$ for a list). Empty set MUST be written `set()`, because `{}` creates an empty `dict`. Set algebra operators: union `|`, intersection `&`, difference `-`, symmetric difference `^`. `frozenset` is an immutable, hashable set.

**Visual Trace Spec (`venn-set-ops`):**

* Step 1 — **Sets A & B**: `A = {'py', 'sql', 'c'}`, `B = {'sql', 'go'}`.
* Step 2 — **Intersection `A & B`**: Common elements -> `{'sql'}`.
* Step 3 — **Difference `A - B`**: Only in A -> `{'py', 'c'}`.

**Syntax & Code Example:**

```python
a = {"py", "sql", "c"}
b = {"sql", "go"}
print("Common:", sorted(a & b))
print("All:", sorted(a | b))
print("Only A:", sorted(a - b))
```

* Line 1: Creates set `a` of unique skills.
* Line 3: `a & b` finds shared elements (`['sql']`).
* Line 4: `a | b` combines all unique elements.
* Line 5: `a - b` keeps items in `a` not in `b`.

**Common Mistake — Creating an empty set with `{}` instead of `set()`:** In Python syntax, empty braces `{}` always create an empty dictionary.

```python
# Avoid:
seen = {}
seen.add(10)  # AttributeError: 'dict' object has no attribute 'add'
# Use:
seen = set()
seen.add(10)
```

**Quick Check (Active Recall):**

1. What does `{1, 2, 3} ^ {2, 3, 4}` return? — (A) {2, 3} | (B) {1, 4} | (C) {1, 2, 3, 4} | (D) {1}\
   *Answer:* **B** — `^` is symmetric difference: elements in either set, but NOT both (`{1, 4}`).
2. What is the average time complexity of `target in my_set`? — (A) O(1) | (B) O(log n) | (C) O(n) | (D) O(n log n)\
   *Answer:* **A** — Sets are implemented as hash tables, giving $O(1)$ average lookup time.

**Graduated Coding Practice:**

* **\[Easy\] Unique Word Counter:** Read a sentence, lowercase all words, and print the count of distinct words. *(Input: One line sentence. Output: Integer count of unique words. Constraints: 0 <= len <= 10^4.)*
  * Sample 1: Input `Python is fun and python is fast` -> Output `5`
  * Sample 2: Input `hi HI Hi` -> Output `1`
  * *Hints:* Wrap `words` in `set()` and take `len()`.

  ```python
  
  ```

words = input().lower().split() print(len(set(words)))

````
- **[Medium] Mutual & Exclusive Skills:** Read two lines of space-separated skill names (Candidate A and Candidate B). Print two lines: sorted common skills (`NONE` if empty) and sorted skills unique to A (`NONE` if empty). *(Input: Two lines of skill names. Output: Two space-separated sorted lines. Constraints: 1 <= skills <= 50.)*
- Sample 1: Input `python sql git / sql docker python` -> Output `python sql / git`
- Sample 2: Input `c cpp / python` -> Output `NONE / c cpp`
- *Hints:* Use `sorted(a & b)` and `sorted(a - b)`.
```python
a = set(input().split())
b = set(input().split())
common = sorted(a & b)
only_a = sorted(a - b)
print(" ".join(common) if common else "NONE")
print(" ".join(only_a) if only_a else "NONE")
````

* **\[Hard\] Pangram Checker:** Read a string and print `PANGRAM` if it contains every English letter `a`–`z` at least once (case-insensitive), else print the missing lowercase letters in alphabetical order. *(Input: One line string. Output: `PANGRAM` or missing letters string. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `The quick brown fox jumps over a lazy dog` -> Output `PANGRAM`
  * Sample 2: Input `abcdefghijklmnopqrstuvwx` -> Output `yz`
  * *Hints:* `missing = sorted(set(string.ascii_lowercase) - set(s))`.

  ```python
  
  ```

import string s = input().lower() missing = sorted(set(string.ascii_lowercase) - set(s)) print("PANGRAM" if not missing else "".join(missing))

````
**Debugging Drill (Spot & Fix the Bug):** This code crashes with `KeyError` when removing an item that might not exist in the set.
```python
tags = {"py", "sql"}
tags.remove("rust")
print(tags)
````

*Fix & Explanation:* `set.remove(x)` raises `KeyError` if `x` is absent, whereas `set.discard(x)` removes `x` safely if present and does nothing otherwise.

### PY-3.5: Dictionaries: Key-Value Mapping, `.get()` & Nesting

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Build fast key-value lookups, frequency counters, and nested JSON-like dictionaries using safe access methods.

**Why It Matters:** A dictionary is an indexed phonebook where you jump straight to a contact's details by name in $O(1)$ time instead of scanning every page. *Real-world use:* JSON API responses, configuration objects, caches, word-frequency counters, and database-like in-memory indexes are all Python dicts.

**Core Concept:** Since Python 3.7+, `dict` preserves insertion order while offering $O(1)$ average key lookup. Keys must be hashable. Accessing `d[k]` raises `KeyError` if `k` is missing; use `d.get(k, default)` for safe reads and `d.items()` to iterate over `(key, value)` pairs. Merge two dicts cleanly with `d1 | d2` (Python 3.9+).

**Visual Trace Spec (`hash-table-map`):**

* Step 1 — **Insert Keys**: `counts = {}`; process `'a'`, `'b'`, `'a'`.
* Step 2 — **Update `'a'`**: `counts['a'] = counts.get('a', 0) + 1` -> `2`.
* Step 3 — **Iterate `.items()`**: Yields `('a', 2)`, `('b', 1)` in insertion order.

**Syntax & Code Example:**

```python
words = ["py", "c", "py", "sql", "py"]
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
for k, v in freq.items():
    print(f"{k}: {v}")
```

* Line 2: Initializes empty frequency dict.
* Line 4: Safely fetches current count (default 0) and increments by 1.
* Line 5: Unpacks `(k, v)` pairs via `.items()`.

**Common Mistake — Indexing a missing key with `d[k]` instead of `d.get(k, default)`:** `counts["py"] += 1` tries to read `counts["py"]` before assigning, failing if `'py'` isn't initialized yet.

```python
# Avoid:
counts = {}
counts["py"] += 1  # KeyError: 'py'
# Use:
counts = {}
counts["py"] = counts.get("py", 0) + 1
```

**Quick Check (Active Recall):**

1. What does `{"a": 1, "b": 2} | {"b": 9, "c": 3}` produce? — (A) {"a": 1, "b": 2, "c": 3} | (B) {"a": 1, "b": 9, "c": 3} | (C) TypeError | (D) {"b": 9}\
   *Answer:* **B** — The `|` operator merges dicts, and right-hand keys override left-hand keys (`"b": 9`).
2. What does iterating directly over `for x in my_dict:` yield? — (A) Values | (B) Keys | (C) (key, value) tuples | (D) Indices\
   *Answer:* **B** — Iterating over a dict yields its keys; use `.values()` or `.items()` for values or pairs.

**Graduated Coding Practice:**

* **\[Easy\] Character Frequency Map:** Read a lowercase word and print each distinct character and its count sorted alphabetically as `<char>:<count>` separated by spaces. *(Input: One lowercase word. Output: Space-separated `char:count` pairs. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `banana` -> Output `a:3 b:1 n:2`
  * Sample 2: Input `code` -> Output `c:1 d:1 e:1 o:1`
  * *Hints:* Populate `freq[ch] = freq.get(ch, 0) + 1`. | Iterate `sorted(freq)`.

  ```python
  
  ```

s = input().strip() freq = {} for ch in s: freq\[ch\] = freq.get(ch, 0) + 1 print(" ".join(f"{ch}:{freq\[ch\]}" for ch in sorted(freq)))

````
- **[Medium] Two-Sum Using Hash Map:** Read target `T` on line 1 and space-separated integers on line 2. Find indices `i j` (`i < j`) summing to `T` in $O(n)$ time using a dictionary, or print `NONE`. *(Input: Line 1: `T`; Line 2: integers. Output: `i j` or `NONE`. Constraints: 2 <= len <= 10^5.)*
- Sample 1: Input `9 / 2 7 11 15` -> Output `0 1`
- Sample 2: Input `6 / 3 2 4` -> Output `1 2`
- *Hints:* Store `seen[value] = index` as you scan. | Check `need = target - num` in `seen` BEFORE inserting `num`.
```python
target = int(input())
nums = list(map(int, input().split()))
seen = {}
for i, num in enumerate(nums):
  need = target - num
  if need in seen:
      print(seen[need], i)
      break
  seen[num] = i
else:
  print("NONE")
````

* **\[Hard\] Group Words by Anagram Signature:** Read space-separated lowercase words. Group anagrams together using a dict keyed by `''.join(sorted(word))`, sort each group alphabetically, sort groups by their first word, and print one group per line. *(Input: One line of lowercase words. Output: Sorted anagram groups, one per line. Constraints: 1 <= count <= 500.)*
  * Sample 1: Input `eat tea tan ate nat bat` -> Output `ate eat tea / bat / nat tan`
  * Sample 2: Input `abc bca cab` -> Output `abc bca cab`
  * *Hints:* Use `groups.setdefault(sig, []).append(w)`. | Sort each group and then sort the list of groups.

  ```python
  
  ```

words = input().split() groups = {} for w in words: sig = "".join(sorted(w)) groups.setdefault(sig, \[\]).append(w) ordered = sorted(sorted(g) for g in groups.values()) for g in ordered: print(" ".join(g))

````
**Debugging Drill (Spot & Fix the Bug):** This code tries to print every `key -> value` pair, but crashes with `ValueError: too many values to unpack`.
```python
prices = {"pen": 10, "book": 50}
for k, v in prices:
  print(k, "->", v)
````

*Fix & Explanation:* Iterating over `prices` yields only keys (strings), not `(key, value)` pairs. Call `.items()` to unpack both.

### PY-3.6: Mutable vs. Immutable, Aliasing & Shallow vs. Deep Copy

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Prevent shared-state corruption by distinguishing aliasing, shallow copies, and `copy.deepcopy()`.

**Why It Matters:** Aliasing is two people sharing one Google Doc; a shallow copy duplicates the folder but still links the same inner spreadsheets; a deep copy clones the folder AND every nested document inside it. *Real-world use:* Game boards (`[[0]*3]*3` bug!), cloning nested JSON payloads, and avoiding unintended mutation in caches and undo stacks.

**Core Concept:** Immutable types (`int`, `float`, `str`, `tuple`, `frozenset`) never change in place. Mutable types (`list`, `dict`, `set`) do. `b = a` creates an alias (same object). `b = a.copy()` or `a[:]` creates a **shallow copy**—a new outer container, but nested mutable children are STILL shared! Use `copy.deepcopy(a)` to recursively clone nested containers.

**Visual Trace Spec (`heap-reference-graph`):**

* Step 1 — **Nested Matrix**: `m = [[1, 2], [3, 4]]` -> outer list points to two inner row lists R0, R1.
* Step 2 — **Shallow `s = m.copy()`**: New outer list, but `s[0]` STILL points to R0 (`s[0][0] = 99` mutates `m[0][0]`!).
* Step 3 — **Deep `d = copy.deepcopy(m)`**: New outer list AND cloned inner lists R0', R1'; completely isolated.

**Syntax & Code Example:**

```python
import copy
orig = [[1, 2], [3, 4]]
shallow = orig.copy()
deep = copy.deepcopy(orig)
shallow[0][0] = 99
deep[1][1] = 88
print("orig:", orig, "| deep:", deep)
```

* Line 2: Creates a 2x2 nested list.
* Line 3: Shallow copy shares inner rows with `orig`.
* Line 4: Deep copy duplicates inner rows independently.
* Line 5: Mutating `shallow[0][0]` also alters `orig[0][0]` to `99`!
* Line 6: Mutating `deep[1][1]` leaves `orig[1][1]` untouched at `4`.

**Common Mistake — Creating a 2D grid with `[[0] * cols] * rows`:** `* rows` repeats references to the exact same inner list object instead of allocating separate row lists.

```python
# Avoid:
grid = [[0] * 3] * 3
grid[0][0] = 1
print(grid)  # [[1, 0, 0], [1, 0, 0], [1, 0, 0]]! All 3 rows are the SAME list!
# Use:
grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 1
print(grid)  # [[1, 0, 0], [0, 0, 0], [0, 0, 0]]
```

**Quick Check (Active Recall):**

1. If `grid = [[0] * 2] * 2; grid[0][1] = 5`, what is `grid[1][1]`? — (A) 0 | (B) 5 | (C) None | (D) IndexError\
   *Answer:* **B** — Both rows reference the exact same inner list, so changing row 0 changes row 1 too.
2. When is `a.copy()` sufficient without `copy.deepcopy()`? — (A) Never | (B) When all elements inside `a` are immutable (e.g., list of ints/strings) | (C) Only for dictionaries | (D) When `a` has nested lists\
   *Answer:* **B** — If all elements are immutable, sharing element references is completely safe and faster.

**Graduated Coding Practice:**

* **\[Easy\] Safe 2D Grid Builder:** Read `rows cols r c val` on one line. Create an independent `rows x cols` zero grid, set `grid[r][c] = val`, and print each row space-separated. *(Input: Five integers `rows cols r c val`. Output: `rows` lines of space-separated integers. Constraints: 1 <= rows, cols <= 10.)*
  * Sample 1: Input `2 3 0 1 9` -> Output `0 9 0 / 0 0 0`
  * Sample 2: Input `2 2 1 1 5` -> Output `0 0 / 0 5`
  * *Hints:* Use `[[0] * cols for _ in range(rows)]`.

  ```python
  
  ```

rows, cols, r, c, val = map(int, input().split()) grid = \[\[0\] \* cols for \_ in range(rows)\] grid\[r\]\[c\] = val for row in grid: print(" ".join(map(str, row)))

````
- **[Medium] Isolated Config Clone:** Given base config `base = {"env": "prod", "ports": [80, 443]}`, read an integer port `p`, deep-copy `base` into `staging`, change `staging["env"] = "staging"` and append `p` to `staging["ports"]`. Print `base["ports"]` and `staging["ports"]` on separate lines. *(Input: One integer `p`. Output: Two lines showing unchanged `base` ports and updated `staging` ports. Constraints: 1024 <= p <= 65535.)*
- Sample 1: Input `8080` -> Output `[80, 443] / [80, 443, 8080]`
- Sample 2: Input `3000` -> Output `[80, 443] / [80, 443, 3000]`
- *Hints:* Use `staging = copy.deepcopy(base)`.
```python
import copy
p = int(input())
base = {"env": "prod", "ports": [80, 443]}
staging = copy.deepcopy(base)
staging["env"] = "staging"
staging["ports"].append(p)
print(base["ports"])
print(staging["ports"])
````

* **\[Hard\] Snapshot Undo Stack:** Start with `state = []`. Read `n` commands: `add <x>` appends `x`, `undo` restores the previous list state (if any). Print the final list space-separated (or `EMPTY`). *(Input: Line 1: `n`; next `n` lines: commands. Output: Final list or `EMPTY`. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `4 / add 10 / add 20 / undo / add 30` -> Output `10 30`
  * Sample 2: Input `2 / add 5 / undo` -> Output `EMPTY`
  * *Hints:* Before `add`, push `state.copy()` onto `history`. | On `undo`, if `history`, set `state = history.pop()`.

  ```python
  
  ```

n = int(input()) state = \[\] history = \[\] for \_ in range(n): parts = input().split() if parts\[0\] == "add": history.append(state.copy()) state.append(parts\[1\]) elif parts\[0\] == "undo" and history: state = history.pop() print(" ".join(state) if state else "EMPTY")

````
**Debugging Drill (Predict the Output):** What does this snippet print?
```python
a = [[1], [2]]
b = a[:]
b[0].append(9)
print(a)
````

*Fix & Explanation:* `a[:]` only clones the outer list, so mutating `b[0]` mutates `a[0]` as well.

### PY-3.7: List, Dict & Set Comprehensions

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Write concise, readable list, dict, and set comprehensions—and know when a regular loop is clearer.

**Why It Matters:** A comprehension is an assembly line on one line: take items from an input belt, filter out defects, and transform the winners directly into a new list, set, or dict. *Real-world use:* Cleaning datasets, inverting mappings, flattening 2D lists, and transforming JSON API records concisely.

**Core Concept:** Comprehensions build new collections declaratively: `[expr for x in iter if cond]` (list), `{expr for x in iter}` (set), and `{k: v for k, v in iter}` (dict). They are faster than manual `.append()` loops in CPython. Rule of thumb: if a comprehension needs more than 2 clauses or becomes hard to read at a glance, use a normal `for` loop instead.

**Visual Trace Spec (`pipeline-filter-map`):**

* Step 1 — **Input Stream**: `nums = [1, 2, 3, 4, 5]`.
* Step 2 — **Filter `if x % 2 == 0`**: Keeps `2, 4`.
* Step 3 — **Transform `x * x`**: Emits `[4, 16]`.

**Syntax & Code Example:**

```python
nums = [1, 2, 3, 4, 5, 6]
even_squares = [x * x for x in nums if x % 2 == 0]
word_lens = {w: len(w) for w in ["py", "sql", "dsa"]}
unique_mods = {x % 3 for x in nums}
print(even_squares, word_lens, sorted(unique_mods))
```

* Line 2: Filters evens and squares them -> `[4, 16, 36]`.
* Line 3: Dict comprehension maps each word to its length.
* Line 4: Set comprehension collects unique remainders `{0, 1, 2}`.

**Common Mistake — Putting an `if-else` expression at the end instead of before `for`:** A trailing `if` filters elements (no `else`); an `if-else` transforms every element and must sit before `for`.

```python
# Avoid:
res = [x for x in range(5) if x % 2 == 0 else -1]  # SyntaxError!
# Use:
res = [x if x % 2 == 0 else -1 for x in range(5)]
```

**Quick Check (Active Recall):**

1. What does `{x: x**2 for x in range(1, 4)}` evaluate to? — (A) \[1, 4, 9\] | (B) {1: 1, 2: 4, 3: 9} | (C) {1, 4, 9} | (D) {0: 0, 1: 1, 2: 4}\
   *Answer:* **B** — It maps each `x` in `1, 2, 3` to `x**2` in a dictionary.
2. How do you flatten `mat = [[1, 2], [3, 4]]` with a comprehension? — (A) \[x for x in row for row in mat\] | (B) \[x for row in mat for x in row\] | (C) \[row for x in mat\] | (D) flatten(mat)\
   *Answer:* **B** — Nested `for` clauses in a comprehension read in the same left-to-right order as nested `for` loops: outer `for row in mat`, inner `for x in row`.

**Graduated Coding Practice:**

* **\[Easy\] Positive Cubes Filter:** Read space-separated integers and print the cubes of all strictly positive numbers using a list comprehension (or `NONE` if none). *(Input: One line of integers. Output: Space-separated cubes or `NONE`. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `-2 0 1 3` -> Output `1 27`
  * Sample 2: Input `-5 -1 0` -> Output `NONE`
  * *Hints:* `cubes = [x ** 3 for x in nums if x > 0]`.

  ```python
  
  ```

nums = list(map(int, input().split())) cubes = \[x \*\* 3 for x in nums if x > 0\] print(" ".join(map(str, cubes)) if cubes else "NONE")

````
- **[Medium] Invert a One-to-One Dictionary:** Read `n` lines of `key value`, build a dict, invert it using a dict comprehension (`{v: k ...}`), and print sorted `new_key -> new_val` lines. *(Input: Line 1: `n`; next `n` lines: `key value`. Output: Sorted inverted mappings. Constraints: All values are unique.)*
- Sample 1: Input `2 / in India / us USA` -> Output `India -> in / USA -> us`
- Sample 2: Input `1 / py Python` -> Output `Python -> py`
- *Hints:* `inv = {v: k for k, v in d.items()}`.
```python
n = int(input())
d = {}
for _ in range(n):
  k, v = input().split()
  d[k] = v
inv = {v: k for k, v in d.items()}
for k, v in sorted(inv.items()):
  print(f"{k} -> {v}")
````

* **\[Hard\] Matrix Transpose via Nested Comprehension:** Read `r c` on line 1 followed by `r` rows of `c` integers. Compute and print the `c x r` transpose using a comprehension. *(Input: Line 1: `r c`; next `r` lines: `c` integers. Output: `c` lines of `r` integers. Constraints: 1 <= r, c <= 20.)*
  * Sample 1: Input `2 3 / 1 2 3 / 4 5 6` -> Output `1 4 / 2 5 / 3 6`
  * Sample 2: Input `1 2 / 7 8` -> Output `7 / 8`
  * *Hints:* `trans = [[mat[i][j] for i in range(r)] for j in range(c)]` or `list(zip(*mat))`.

  ```python
  
  ```

r, c = map(int, input().split()) mat = \[list(map(int, input().split())) for \_ in range(r)\] trans = \[\[mat\[i\]\[j\] for i in range(r)\] for j in range(c)\] for row in trans: print(" ".join(map(str, row)))

````
**Debugging Drill (Spot & Fix the Bug):** This comprehension was meant to label evens as `'E'` and odds as `'O'`, but raises a `SyntaxError`.
```python
labels = ['E' for x in range(4) if x % 2 == 0 else 'O']
````

*Fix & Explanation:* A conditional `if-else` expression produces a value for every element and must appear BEFORE `for`.

### Section 3 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which of these Python types is mutable? — (A) str | (B) tuple | (C) frozenset | (D) dict *(Ans: **D** — `dict` (along with `list` and `set`) is mutable; `str`, `tuple`, and `frozenset` are immutable.)*
2. What is `type({})` in Python? — (A) set | (B) dict | (C) tuple | (D) NoneType *(Ans: **B** — Empty curly braces `{}` create an empty `dict`; use `set()` for an empty set.)*
3. Why does `grid = [[0]*3]*3` cause bugs when updating `grid[0][0]`? — (A) Lists cannot hold zeros | (B) All 3 rows reference the exact same inner list object | (C) It raises MemoryError | (D) Indexing starts at 1 *(Ans: **B** — Multiplying a list of lists copies the reference to the single inner list rather than creating 3 distinct rows.)*
4. Which operation safely fetches key `'k'` from dict `d` with fallback `0`? — (A) d\['k', 0\] | (B) d.get('k', 0) | (C) d.fetch('k', 0) | (D) d.pop('k') *(Ans: **B** — `d.get('k', 0)` returns `0` if `'k'` is missing without raising `KeyError` or mutating `d`.)*
5. What does `[x*2 for x in [1, 2, 3, 4] if x > 2]` return? — (A) \[2, 4, 6, 8\] | (B) \[6, 8\] | (C) \[3, 4\] | (D) \[4, 6, 8\] *(Ans: **B** — Only `3` and `4` satisfy `x > 2`, and doubling them produces `[6, 8]`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `(42,)` -> Valid 1-element tuple; `set()` -> Creates an empty hash-backed set; `copy.deepcopy(x)` -> Recursively clones nested mutable containers; `sorted(nums)` -> Returns a new sorted list without mutating `nums`
* *Lego Code-Block Puzzle:* Order the blocks to build a word frequency dictionary using `.get()`. (Correct block order: `[1, 0, 3, 2]`)

**Mini-Project — Student Gradebook & Frequency Analytics Engine:** Build an in-memory gradebook storing student records as dicts of score lists, computing per-student averages, letter-grade distributions, and deep-copied grade-curve simulations.

* Store students in a dictionary mapping student name to a list of numeric scores.
* Compute averages using comprehensions and rank students by `(-avg, name)` tuples.
* Use a `set` to detect duplicate student enrollments and a `dict` frequency counter for grade distribution (`A/B/C/D/F`).
* Simulate a +5 point curve on a `copy.deepcopy()` snapshot without mutating the original gradebook.

## Section 4: Functions, Scope, Modules & Type Hints

*Basic Certification Tier · Level 2–3 — Core to Intermediate · Medium · \~125 mins*

### PY-4.1: Defining Functions, Parameters, Return Values & Docstrings

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Decompose logic into reusable, well-documented functions that return clean values (including multiple tuple values).

**Why It Matters:** A function is a kitchen appliance like a blender: you feed ingredients in (parameters), it performs a focused job, and it hands back a finished smoothie (`return` value) instead of splashing everything onto the screen. *Real-world use:* Modular software breaks complex apps into small, testable single-responsibility functions.

**Core Concept:** Define functions with `def name(params):`. If a function reaches the end without a `return` statement, it implicitly returns `None`. Returning multiple values (`return low, high`) returns a tuple that callers can unpack directly. Prefer **pure functions** (return a value, avoid hidden side effects) for easy testing.

**Visual Trace Spec (`call-stack-frames`):**

* Step 1 — **Call `min_max([4, 1, 9])`**: New stack frame pushed with `nums -> [4, 1, 9]`.
* Step 2 — **Return `(1, 9)`**: Frame popped; tuple `(1, 9)` returned to caller.
* Step 3 — **Unpack `lo, hi`**: Caller binds `lo = 1`, `hi = 9`.

**Syntax & Code Example:**

```python
def min_max(nums):
    """Return (minimum, maximum) tuple for a non-empty sequence."""
    return min(nums), max(nums)

lo, hi = min_max([14, 3, 27, 8])
print(f"min={lo}, max={hi}")
```

* Line 1: Defines `min_max` taking one parameter `nums`.
* Line 2: Docstring explains the contract.
* Line 3: Returns a 2-tuple `(min(nums), max(nums))`.
* Line 5: Caller unpacks the returned tuple into `lo` and `hi`.

**Common Mistake — Using `print()` inside a function instead of `return`:** `print()` only displays text on stdout; callers need `return` to reuse the computed result.

```python
# Avoid:
def add(a, b):
    print(a + b)  # Returns None!
total = add(2, 3) + 10  # TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
# Use:
def add(a, b):
    return a + b
total = add(2, 3) + 10
```

**Quick Check (Active Recall):**

1. What does `def greet(name): f"Hi {name}"` return when called? — (A) "Hi ..." | (B) None | (C) SyntaxError | (D) True\
   *Answer:* **B** — Without an explicit `return` statement, a function always returns `None`.
2. What type is returned by `return a, b, c`? — (A) list | (B) tuple | (C) set | (D) dict\
   *Answer:* **B** — Comma-separated return expressions are automatically packed into a `tuple`.

**Graduated Coding Practice:**

* **\[Easy\] Rectangle Stats Function:** Write `rect_stats(w, h)` that returns `(area, perimeter)`. Read `w h` and print `<area> <perimeter>`. *(Input: Two integers `w h`. Output: `area perimeter`. Constraints: 1 <= w, h <= 10^4.)*
  * Sample 1: Input `4 5` -> Output `20 18`
  * Sample 2: Input `10 2` -> Output `20 24`
  * *Hints:* `return w * h, 2 * (w + h)`.

  ```python
  
  ```

def rect_stats(w, h): return w \* h, 2 \* (w + h)

w, h = map(int, input().split()) a, p = rect_stats(w, h) print(a, p)

````
- **[Medium] Clamp Helper Function:** Write `clamp(val, low, high)` that restricts `val` to the inclusive range `[low, high]`. Read `val low high` and print the clamped value. *(Input: Three integers `val low high`. Output: Clamped integer. Constraints: low <= high.)*
- Sample 1: Input `150 0 100` -> Output `100`
- Sample 2: Input `-5 0 100` -> Output `0`
- *Hints:* `return max(low, min(val, high))`.
```python
def clamp(val, low, high):
  return max(low, min(val, high))

v, lo, hi = map(int, input().split())
print(clamp(v, lo, hi))
````

* **\[Hard\] Summary Statistics Function:** Write `summarize(nums)` returning `(count, total, mean, median)` for a non-empty list of floats. Read space-separated numbers and print `count=<c> total=<t:.2f> mean=<m:.2f> median=<med:.2f>`. *(Input: Space-separated numbers. Output: Formatted summary line. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `1 2 3 4` -> Output `count=4 total=10.00 mean=2.50 median=2.50`
  * Sample 2: Input `10 2 6` -> Output `count=3 total=18.00 mean=6.00 median=6.00`
  * *Hints:* Sort a copy `s = sorted(nums)`. | If `n % 2 == 1`: `s[n // 2]`, else `(s[n // 2 - 1] + s[n // 2]) / 2`.

  ```python
  
  ```

def summarize(nums): s = sorted(nums) n = len(s) total = sum(s) mean = total / n mid = n // 2 median = s\[mid\] if n % 2 == 1 else (s\[mid - 1\] + s\[mid\]) / 2 return n, total, mean, median

vals = list(map(float, input().split())) c, t, m, med = summarize(vals) print(f"count={c} total={t:.2f} mean={m:.2f} median={med:.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** This function should return `True` if any item is negative, else `False`, but stops checking after the very first element!
```python
def has_negative(nums):
  for x in nums:
      if x < 0:
          return True
      else:
          return False
````

*Fix & Explanation:* Putting `return False` inside the `else` exited the function on the first non-negative item. Return `False` only after the loop finishes.

### PY-4.2: Default Arguments, Mutable Default Trap, `*args` & `**kwargs`

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Design flexible function signatures with default parameters, `*args`, and `**kwargs` while avoiding the mutable default argument bug.

**Why It Matters:** Default arguments are factory presets—but putting a mutable list as a default is like sharing one public whiteboard across every customer who forgets to bring their own notebook. *Real-world use:* Wrapper functions, decorators, logging helpers, and configurable API clients all rely on default args, `*args`, and `**kwargs`.

**Core Concept:** Python evaluates default argument values **once at function definition time (`def`)**, NOT on every call! Therefore, `def add(item, bag=[]):` shares the same `bag` list across calls. Always use `bag=None` and initialize `if bag is None: bag = []`. `*args` collects extra positional arguments into a `tuple`; `**kwargs` collects extra keyword arguments into a `dict`.

**Visual Trace Spec (`function-defaults-memory`):**

* Step 1 — **At `def` Time**: `def f(x, bag=None)` stores `None` in `f.__defaults__`.
* Step 2 — **Call 1 `f('a')`**: `bag is None` -> allocates fresh `list` L1 -> `['a']`.
* Step 3 — **Call 2 `f('b')`**: `bag is None` -> allocates fresh `list` L2 -> `['b']` (no leak!).

**Syntax & Code Example:**

```python
def add_item(item, cart=None):
    if cart is None:
        cart = []
    cart.append(item)
    return cart

def log_event(level, *tags, **meta):
    return f"[{level}] tags={tags} meta={meta}"

print(add_item("book"), add_item("pen"))
print(log_event("INFO", "auth", "web", user="raj", code=200))
```

* Line 1: Uses `None` sentinel instead of `cart=[]`.
* Line 2: Creates a brand-new list on every call when omitted.
* Line 7: `*tags` captures `('auth', 'web')`; `**meta` captures `{'user': 'raj', 'code': 200}`.
* Line 10: Two separate `add_item` calls return independent lists `['book']` and `['pen']`.

**Common Mistake — Using a mutable list `[]` as a default parameter:** The default `[]` is created once when `def` executes and reused across every call that omits `logs`.

```python
# Avoid:
def append_log(msg, logs=[]):
    logs.append(msg)
    return logs
print(append_log("a"), append_log("b"))  # ['a', 'b'] ['a', 'b']!
# Use:
def append_log(msg, logs=None):
    if logs is None:
        logs = []
    logs.append(msg)
    return logs
```

**Quick Check (Active Recall):**

1. Inside `def f(*args, **kwargs):`, what are the types of `args` and `kwargs`? — (A) list and dict | (B) tuple and dict | (C) tuple and set | (D) list and list\
   *Answer:* **B** — `*args` is always a `tuple`, and `**kwargs` is always a `dict`.
2. When are default parameter values evaluated in Python? — (A) Every time the function is called | (B) Once, when the `def` statement executes | (C) Only when the default is mutated | (D) At program exit\
   *Answer:* **B** — Defaults are evaluated once at `def` time and stored on the function object.

**Graduated Coding Practice:**

* **\[Easy\] Flexible Average with `*args`:** Write `avg(*nums)` that returns `0.0` if no numbers are passed, else the mean. Read space-separated floats, unpack them into `avg(*vals)`, and print rounded to 2 decimals. *(Input: One line of floats (possibly empty). Output: Mean formatted to 2 decimals. Constraints: 0 <= count <= 1000.)*
  * Sample 1: Input `10 20 30` -> Output `20.00`
  * Sample 2: Input `5` -> Output `5.00`
  * *Hints:* `return sum(nums) / len(nums) if nums else 0.0`.

  ```python
  
  ```

def avg(\*nums): return sum(nums) / len(nums) if nums else 0.0

vals = list(map(float, input().split())) print(f"{avg(\*vals):.2f}")

````
- **[Medium] Query String Builder with `**kwargs`:** Write `build_url(base, **params)` that appends `?k1=v1&k2=v2` with keys sorted alphabetically (or returns `base` unchanged if no params). Read `base` on line 1 and `n` lines of `k v`, then print the URL. *(Input: Line 1: `base`; Line 2: `n`; next `n` lines: `k v`. Output: Formatted URL string. Constraints: 0 <= n <= 20.)*
- Sample 1: Input `https://api.cv/search / 2 / q python / page 1` -> Output `https://api.cv/search?page=1&q=python`
- Sample 2: Input `https://api.cv/health / 0` -> Output `https://api.cv/health`
- *Hints:* If `not params: return base`. | Join `f"{k}={params[k]}"` for `k in sorted(params)` with `'&'`.
```python
def build_url(base, **params):
  if not params:
      return base
  qs = "&".join(f"{k}={params[k]}" for k in sorted(params))
  return f"{base}?{qs}"

base = input().strip()
n = int(input())
p = {}
for _ in range(n):
  k, v = input().split()
  p[k] = v
print(build_url(base, **p))
````

* **\[Hard\] Safe Tag Accumulator:** Write `add_tags(*new_tags, existing=None)` that safely initializes an empty list when `existing is None`, appends only tags not already present, and returns the list. Read two lines of space-separated tags, call `add_tags` independently on each line, and print both lists. *(Input: Two lines of space-separated tags. Output: Two printed lists (completely independent). Constraints: No state leakage between calls.)*
  * Sample 1: Input `py c py / sql py` -> Output `['py', 'c'] / ['sql', 'py']`
  * Sample 2: Input `a a / b` -> Output `['a'] / ['b']`
  * *Hints:* Initialize `if existing is None: existing = []`. | Check `if t not in existing: existing.append(t)`.

  ```python
  
  ```

def add_tags(\*new_tags, existing=None): if existing is None: existing = \[\] for t in new_tags: if t not in existing: existing.append(t) return existing

l1 = input().split() l2 = input().split() print(add_tags(\*l1)) print(add_tags(\*l2))

````
**Debugging Drill (Predict the Output):** What does this buggy mutable-default snippet print?
```python
def push(x, arr=[]):
  arr.append(x)
  return arr
print(push(1))
print(push(2))
````

*Fix & Explanation:* Both calls mutate the exact same default list created at `def` time.

### PY-4.3: Scope & the LEGB Resolution Rule

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Trace variable name lookup across Local, Enclosing, Global, and Built-in (LEGB) scopes and use `nonlocal` cleanly.

**Why It Matters:** Python looks up a variable name like you search for your keys: first in your pocket (Local), then in the room you're in (Enclosing), then in your house (Global), and finally at the hardware store (Built-in). *Real-world use:* Closures, stateful factory functions, and avoiding accidental `UnboundLocalError` bugs depend on mastering LEGB.

**Core Concept:** Python resolves names in **LEGB** order: **L**ocal (inside current function) -> **E**nclosing (outer nested function) -> **G**lobal (module level) -> **B**uilt-in (`len`, `sum`). Assigning to a name anywhere in a function marks it Local for the entire function body—even before the assignment line—unless declared `global` or `nonlocal`.

**Visual Trace Spec (`scope-chain-frames`):**

* Step 1 — **Outer `make_counter()`**: Creates enclosing variable `count = 0` and returns `inc`.
* Step 2 — **Call `c()` #1**: `nonlocal count` binds to enclosing `count`, updates `0 -> 1`.
* Step 3 — **Call `c()` #2**: Updates same closure cell `1 -> 2`.

**Syntax & Code Example:**

```python
def make_counter(start=0):
    count = start
    def inc(step=1):
        nonlocal count
        count += step
        return count
    return inc

c = make_counter(10)
print(c(), c(5))
```

* Line 2: Enclosing variable `count` lives in `make_counter`'s closure cell.
* Line 4: `nonlocal count` allows `inc` to rebind `count`.
* Line 9: Creates a counter starting at 10.
* Line 10: Prints `11 16`.

**Common Mistake — Triggering `UnboundLocalError` by reading then assigning a global variable:** Because `total = ...` appears inside `bump`, Python treats `total` as Local throughout `bump`, so reading `total` on the right fails before it is assigned.

```python
# Avoid:
total = 10
def bump():
    total = total + 1  # UnboundLocalError!
    return total
# Use:
def bump(total):
    return total + 1  # Prefer passing & returning over `global`
```

**Quick Check (Active Recall):**

1. In what order does Python search for a variable name? — (A) Global -> Local -> Enclosing -> Built-in | (B) Local -> Enclosing -> Global -> Built-in | (C) Built-in -> Global -> Local -> Enclosing | (D) Local -> Global -> Enclosing -> Built-in\
   *Answer:* **B** — Python always searches Local, then Enclosing, then Global, then Built-in (LEGB).
2. Why should `global` generally be avoided in favor of parameters and return values? — (A) `global` is removed in Python 3.12 | (B) Hidden shared global state makes functions harder to test and debug | (C) `global` only works on strings | (D) It slows down loops by 100x\
   *Answer:* **B** — Explicit inputs and outputs make functions predictable, thread-safe, and easy to unit test.

**Graduated Coding Practice:**

* **\[Easy\] Multiplier Closure Factory:** Write `make_multiplier(k)` returning a function that multiplies its input by `k`. Read `k` and `x` on one line and print the result. *(Input: Two integers `k x`. Output: Integer `k * x`. Constraints: -10^4 <= k, x <= 10^4.)*
  * Sample 1: Input `3 7` -> Output `21`
  * Sample 2: Input `-2 5` -> Output `-10`
  * *Hints:* `def mul(n): return k * n` then `return mul`.

  ```python
  
  ```

def make_multiplier(k): def mul(n): return k \* n return mul

k, x = map(int, input().split()) fn = make_multiplier(k) print(fn(x))

````
- **[Medium] Running Total Closure with `nonlocal`:** Write `make_accumulator()` returning `add(x)` that maintains a running sum via `nonlocal` and returns the updated sum. Read space-separated integers and print the running sums space-separated. *(Input: One line of integers. Output: Space-separated prefix sums. Constraints: 1 <= len <= 1000.)*
- Sample 1: Input `2 5 3` -> Output `2 7 10`
- Sample 2: Input `10 -4 6` -> Output `10 6 12`
- *Hints:* Initialize `total = 0` in outer function; declare `nonlocal total` in inner.
```python
def make_accumulator():
  total = 0
  def add(x):
      nonlocal total
      total += x
      return total
  return add

acc = make_accumulator()
nums = list(map(int, input().split()))
print(" ".join(str(acc(x)) for x in nums))
````

* **\[Hard\] Rate-Limited Call Counter Closure:** Write `make_limiter(limit)` returning a function `try_call()` that returns `'ALLOWED'` for the first `limit` calls and `'BLOCKED'` thereafter. Read `limit calls` on one line and print the space-separated outcomes. *(Input: Two integers `limit calls`. Output: Space-separated `ALLOWED`/`BLOCKED` tokens. Constraints: 0 <= limit <= 50, 1 <= calls <= 50.)*
  * Sample 1: Input `2 4` -> Output `ALLOWED ALLOWED BLOCKED BLOCKED`
  * Sample 2: Input `0 2` -> Output `BLOCKED BLOCKED`
  * *Hints:* Track `used = 0`; if `used < limit`: increment and return `'ALLOWED'`.

  ```python
  
  ```

def make_limiter(limit): used = 0 def try_call(): nonlocal used if used < limit: used += 1 return "ALLOWED" return "BLOCKED" return try_call

lim, n = map(int, input().split()) check = make_limiter(lim) print(" ".join(check() for \_ in range(n)))

````
**Debugging Drill (Spot & Fix the Bug):** This nested counter raises `UnboundLocalError: cannot access local variable 'n'`.
```python
def make_id():
  n = 0
  def nxt():
      n += 1
      return n
  return nxt
````

*Fix & Explanation:* Rebinding `n += 1` inside `nxt` marks `n` as local unless `nonlocal n` tells Python to bind to the enclosing `n`.

### PY-4.4: Lambda Functions & Higher-Order Built-ins (`sorted`, `map`, `filter`)

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Use concise `lambda` key functions with `sorted()`, `min()`, `max()`, `map()`, and `filter()`.

**Why It Matters:** A `lambda` is a disposable sticky-note function—perfect for a one-line sorting rule like `key=lambda user: user['age']` without cluttering your file with a formal `def`. *Real-world use:* Custom sorting of API records, ranking search hits, and transforming data pipelines use `key=lambda ...` everywhere.

**Core Concept:** `lambda params: expression` creates an anonymous single-expression function. Its best home in idiomatic Python is as a `key=` callback in `sorted()`, `min()`, and `max()`. `map(fn, iter)` and `filter(fn, iter)` return lazy iterators; when a simple comprehension is clearer, PEP 8 prefers the comprehension over complex lambdas.

**Visual Trace Spec (`sort-key-projection`):**

* Step 1 — **Input Records**: `[('c', 3), ('py', 1), ('sql', 2)]`.
* Step 2 — **Apply `key=lambda x: x[1]`**: Projects keys `3, 1, 2`.
* Step 3 — **Sorted Output**: `[('py', 1), ('sql', 2), ('c', 3)]`.

**Syntax & Code Example:**

```python
items = [("mouse", 499), ("monitor", 12500), ("cable", 199)]
by_price = sorted(items, key=lambda x: x[1])
cheapest = min(items, key=lambda x: x[1])
print(by_price)
print("Cheapest:", cheapest[0])
```

* Line 1: List of `(product, price)` tuples.
* Line 2: Sorts ascending by tuple index `1` (price).
* Line 3: `min()` finds the item with the smallest price.

**Common Mistake — Assigning a `lambda` to a variable instead of using `def` (PEP 8 E731):** Named functions should use `def` so stack traces show the real name instead of `<lambda>`.

```python
# Avoid:
square = lambda x: x * x  # Loses function name in tracebacks!
# Use:
def square(x):
    return x * x
```

**Quick Check (Active Recall):**

1. What does `sorted(["kiwi", "apple", "fig"], key=lambda w: len(w))` return? — (A) \['apple', 'fig', 'kiwi'\] | (B) \['fig', 'kiwi', 'apple'\] | (C) \['apple', 'kiwi', 'fig'\] | (D) \[3, 4, 5\]\
   *Answer:* **B** — Sorted by string length: `'fig'` (3), `'kiwi'` (4), `'apple'` (5).
2. What does `map(int, ['1', '2'])` return directly in Python 3? — (A) A list `[1, 2]` | (B) A lazy `map` iterator | (C) A tuple `(1, 2)` | (D) An integer\
   *Answer:* **B** — In Python 3, `map()` and `filter()` return lazy iterators; wrap in `list()` if you need a list.

**Graduated Coding Practice:**

* **\[Easy\] Sort Words by Length Then Alphabetically:** Read space-separated words and print them sorted by ascending length, breaking ties alphabetically. *(Input: One line of words. Output: Sorted space-separated words. Constraints: 1 <= count <= 200.)*
  * Sample 1: Input `banana fig apple kiwi` -> Output `fig kiwi apple banana`
  * Sample 2: Input `cat bat ant` -> Output `ant bat cat`
  * *Hints:* Tuple key `(len(w), w)` handles primary and tie-break order.

  ```python
  
  ```

words = input().split() print(" ".join(sorted(words, key=lambda w: (len(w), w))))

````
- **[Medium] Filter & Transform with `filter` and `map`:** Read space-separated integers. Using `filter` and `map` (or comprehension), keep only numbers divisible by 5 and divide each by 5. Print space-separated (or `NONE`). *(Input: One line of integers. Output: Transformed integers or `NONE`. Constraints: 1 <= len <= 10^4.)*
- Sample 1: Input `10 3 25 7 5` -> Output `2 5 1`
- Sample 2: Input `1 2 3` -> Output `NONE`
- *Hints:* `res = list(map(lambda x: x // 5, filter(lambda x: x % 5 == 0, nums)))`.
```python
nums = list(map(int, input().split()))
res = list(map(lambda x: x // 5, filter(lambda x: x % 5 == 0, nums)))
print(" ".join(map(str, res)) if res else "NONE")
````

* **\[Hard\] Top-K Most Frequent Words:** Read integer `k` on line 1 and space-separated words on line 2. Print the `k` most frequent words (tie-break alphabetically) separated by spaces. *(Input: Line 1: `k`; Line 2: words. Output: `k` space-separated words. Constraints: 1 <= k <= unique words.)*
  * Sample 1: Input `2 / py c py sql c py` -> Output `py c`
  * Sample 2: Input `2 / b a c a b` -> Output `a b`
  * *Hints:* Count with a dict, then `sorted(freq.keys(), key=lambda w: (-freq[w], w))[:k]`.

  ```python
  
  ```

k = int(input()) words = input().split() freq = {} for w in words: freq\[w\] = freq.get(w, 0) + 1 top_k = sorted(freq.keys(), key=lambda w: (-freq\[w\], w))\[:k\] print(" ".join(top_k))

````
**Debugging Drill (Spot & Fix the Bug):** This code prints `<map object at 0x...>` instead of `[2, 4, 6]`.
```python
nums = [1, 2, 3]
doubled = map(lambda x: x * 2, nums)
print(doubled)
````

*Fix & Explanation:* `map()` returns a lazy iterator in Python 3; wrap it in `list()` to materialize and print the elements.

### PY-4.5: Recursion, Call Stack Visualization & Memoization

**Difficulty:** Medium | **Duration:** 20 min | **Objective:** Design base-case-safe recursive functions, trace the Python call stack, and eliminate exponential recomputation with `@lru_cache`.

**Why It Matters:** Recursion is like opening nested Russian dolls until you hit the smallest solid doll (the base case), then closing each doll back up while combining the answers. *Real-world use:* Traversing folder trees, parsing nested JSON, divide-and-conquer sorting, and dynamic programming all rely on recursion.

**Core Concept:** Every recursive function needs (1) a **base case** that stops recursion and (2) a **recursive step** that moves strictly closer to the base case. Python enforces a default recursion depth limit (\~1000 frames) and raises `RecursionError` if exceeded (Python does NOT perform tail-call optimization). For overlapping subproblems like Fibonacci, `@functools.lru_cache` memoizes results automatically in $O(n)$.

**Visual Trace Spec (`recursion-call-stack`):**

* Step 1 — **Push `fact(3)`**: Waits for `3 * fact(2)`.
* Step 2 — **Push `fact(2)` -> `fact(1)`**: `fact(1)` hits base case, returns `1`.
* Step 3 — **Unwind Stack**: `fact(2)` returns `2`; `fact(3)` returns `6`.

**Syntax & Code Example:**

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(10), fib(35))
```

* Line 3: `@lru_cache` caches each `fib(n)` result so it's computed only once.
* Line 5: Base case stops recursion for `0` and `1`.
* Line 7: Recursive relation combines smaller subproblems.
* Line 9: Computes `fib(35) = 9227465` instantaneously in $O(n)$.

**Common Mistake — Missing or unreachable base case causing `RecursionError`:** Without a stopping base case, stack frames keep piling up until Python hits `sys.getrecursionlimit()`.

```python
# Avoid:
def countdown(n):
    print(n)
    countdown(n - 1)  # Never stops! RecursionError
# Use:
def countdown(n):
    if n <= 0:
        return
    print(n)
    countdown(n - 1)
```

**Quick Check (Active Recall):**

1. Does CPython automatically optimize tail recursion into a loop? — (A) Yes, always | (B) No, deep recursion still hits `RecursionError` (\~1000 frames) | (C) Only with `lambda` | (D) Only in Pyodide\
   *Answer:* **B** — CPython intentionally omits tail-call optimization to preserve full tracebacks; use iteration for very deep chains.
2. What does `@lru_cache` change about naive recursive `fib(n)`? — (A) Removes the need for a base case | (B) Reduces time complexity from $O(2^n)$ to $O(n)$ | (C) Converts recursion to multithreading | (D) Limits `n` to 10\
   *Answer:* **B** — Memoizing each `fib(k)` ensures every value from `0` to `n` is computed at most once.

**Graduated Coding Practice:**

* **\[Easy\] Recursive Factorial:** Write recursive `factorial(n)` and print `n!` for an input integer `n`. *(Input: One integer `n`. Output: Integer `n!`. Constraints: 0 <= n <= 20.)*
  * Sample 1: Input `5` -> Output `120`
  * Sample 2: Input `0` -> Output `1`
  * *Hints:* Base case: `if n <= 1: return 1`.

  ```python
  
  ```

def factorial(n): if n <= 1: return 1 return n \* factorial(n - 1)

print(factorial(int(input())))

````
- **[Medium] Fast Recursive Power (Exponentiation by Squaring):** Write recursive `fast_pow(base, exp)` in $O(\log \text{exp})$ time. Read `base exp` and print `base ** exp`. *(Input: Two integers `base exp`. Output: Integer power. Constraints: 0 <= exp <= 60.)*
- Sample 1: Input `2 10` -> Output `1024`
- Sample 2: Input `3 0` -> Output `1`
- *Hints:* Compute `half = fast_pow(base, exp // 2)`. | Return `half * half` if even, else `half * half * base`.
```python
def fast_pow(base, exp):
  if exp == 0:
      return 1
  half = fast_pow(base, exp // 2)
  return half * half if exp % 2 == 0 else half * half * base

b, e = map(int, input().split())
print(fast_pow(b, e))
````

* **\[Hard\] Recursive Nested List Sum:** Read a Python nested list literal (e.g., `[1, [2, [3, 4]], 5]`) using `ast.literal_eval` and write a recursive function `deep_sum(obj)` to return the sum of all integers at any nesting depth. *(Input: One line nested list literal of integers. Output: Total integer sum. Constraints: Nesting depth <= 50.)*
  * Sample 1: Input `[1, [2, [3, 4]], 5]` -> Output `15`
  * Sample 2: Input `[[], [10], [[-2, 2]]]` -> Output `10`
  * *Hints:* Use `isinstance(item, list)` to decide whether to recurse or add directly.

  ```python
  
  ```

import ast

def deep_sum(obj): total = 0 for x in obj: if isinstance(x, list): total += deep_sum(x) else: total += x return total

data = ast.literal_eval(input().strip()) print(deep_sum(data))

````
**Debugging Drill (Spot & Fix the Bug):** This recursive `sum_to(n)` crashes with `TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'`.
```python
def sum_to(n):
  if n == 0:
      return 0
  n + sum_to(n - 1)
````

*Fix & Explanation:* Forgetting the `return` keyword on the recursive line caused the call to return `None`.

### PY-4.6: Type Hints & Self-Documenting Python APIs

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Annotate function signatures and variables using modern Python 3.10+ type hints (`list[int]`, `dict[str, float]`, `T | None`).

**Why It Matters:** Type hints are lane markings on a highway: Python doesn't slam on the brakes if you cross them at runtime, but your IDE and static checkers (`mypy`/`pyright`) warn you instantly before a crash happens. *Real-world use:* FastAPI request validation, large engineering codebases, and IDE autocomplete rely heavily on modern Python type hints.

**Core Concept:** Annotate parameters and return types as `def scale(vals: list[float], factor: float = 1.0) -> list[float]:`. Since Python 3.10+, use built-in generics (`list[int]`, `dict[str, int]`, `tuple[int, int]`) and union pipe syntax (`int | None` instead of `Optional[int]`). Type hints are stored in `__annotations__` and checked statically by tools like `mypy`—Python does NOT enforce them at runtime.

**Visual Trace Spec (`type-contract-flow`):**

* Step 1 — **Inspect Signature**: `find_user(users: dict[int, str], uid: int) -> str | None`.
* Step 2 — **Static Check**: Checker verifies caller handles `None` before calling `.upper()`.
* Step 3 — **Runtime Execution**: Zero runtime overhead; annotations live in `find_user.__annotations__`.

**Syntax & Code Example:**

```python
def find_user(users: dict[int, str], uid: int) -> str | None:
    return users.get(uid)

directory: dict[int, str] = {101: "Asha", 102: "Raj"}
name = find_user(directory, 101)
print(name.upper() if name is not None else "NOT_FOUND")
```

* Line 1: Declares dict parameter, int ID, and `str | None` return type.
* Line 4: Variable annotation specifies `dict[int, str]`.
* Line 6: Guards `name is not None` before calling `.upper()`.

**Common Mistake — Assuming Python enforces type hints at runtime:** Type hints are for static checkers and IDEs; add explicit `isinstance()` validation if untrusted runtime inputs need enforcement.

```python
# Avoid:
def double(n: int) -> int:
    return n * 2
print(double("hi"))  # Runs at runtime and prints 'hihi'!
# Use:
def double(n: int) -> int:
    if not isinstance(n, int):
        raise TypeError("Expected int")
    return n * 2
```

**Quick Check (Active Recall):**

1. In Python 3.10+, what is the modern shorthand for `Optional[str]`? — (A) str? | (B) str | None | (C) Maybe\[str\] | (D) None | Any\
   *Answer:* **B** — PEP 604 introduced `X | None` as the clean union syntax replacing `Optional[X]`.
2. Where does Python store a function's type hints at runtime? — (A) `fn.__types__` | (B) `fn.__annotations__` | (C) `fn.__hints__` | (D) They are deleted completely\
   *Answer:* **B** — Function annotations are stored as a dict in `fn.__annotations__`.

**Graduated Coding Practice:**

* **\[Easy\] Typed Average Function:** Write `mean_score(scores: list[int]) -> float` returning `0.0` for an empty list, else the average. Read space-separated ints and print formatted to 2 decimals. *(Input: Space-separated integers. Output: Float average with 2 decimals. Constraints: Include full type annotations.)*
  * Sample 1: Input `80 90 100` -> Output `90.00`
  * Sample 2: Input `50 75` -> Output `62.50`
  * *Hints:* `return sum(scores) / len(scores) if scores else 0.0`.

  ```python
  
  ```

def mean_score(scores: list\[int\]) -> float: return sum(scores) / len(scores) if scores else 0.0

vals = list(map(int, input().split())) print(f"{mean_score(vals):.2f}")

````
- **[Medium] Safe Lookup Returning `int | None`:** Write `first_even(nums: list[int]) -> int | None` returning the first even number or `None`. Read space-separated ints and print the result or `NONE`. *(Input: One line of integers. Output: First even integer or `NONE`. Constraints: Annotate return as `int | None`.)*
- Sample 1: Input `1 3 8 4` -> Output `8`
- Sample 2: Input `1 3 5` -> Output `NONE`
- *Hints:* Always check `res is not None` because `0` is falsy!
```python
def first_even(nums: list[int]) -> int | None:
  for x in nums:
      if x % 2 == 0:
          return x
  return None

res = first_even(list(map(int, input().split())))
print(res if res is not None else "NONE")
````

* **\[Hard\] Typed Frequency Filter:** Write `above_threshold(counts: dict[str, int], min_val: int) -> list[str]` returning sorted keys whose count `>= min_val`. Read `min_val` on line 1 and `n` lines of `word count`, then print matching words space-separated (or `NONE`). *(Input: Line 1: `min_val`; Line 2: `n`; next `n` lines: `word count`. Output: Sorted matching words or `NONE`. Constraints: Include complete type annotations.)*
  * Sample 1: Input `3 / 3 / py 5 / c 2 / sql 3` -> Output `py sql`
  * Sample 2: Input `10 / 2 / py 5 / sql 3` -> Output `NONE`
  * *Hints:* `return sorted(k for k, v in counts.items() if v >= min_val)`.

  ```python
  
  ```

def above_threshold(counts: dict\[str, int\], min_val: int) -> list\[str\]: return sorted(k for k, v in counts.items() if v >= min_val)

min_v = int(input()) n = int(input()) data: dict\[str, int\] = {} for \_ in range(n): k, v = input().split() data\[k\] = int(v) res = above_threshold(data, min_v) print(" ".join(res) if res else "NONE")

````
**Debugging Drill (Spot & Fix the Bug):** This function returns `int | None`, and when `0` is found it mistakenly prints `Missing`!
```python
def find_zero(nums: list[int]) -> int | None:
  return 0 if 0 in nums else None

val = find_zero([5, 0, 2])
print(val if val else "Missing")
````

*Fix & Explanation:* `0` is falsy in Python, so `if val:` fails for `0`. Always check `val is not None` for `T | None` values.

### PY-4.7: Modules, `__name__ == '__main__'` & Standard Library Essentials

**Difficulty:** Medium | **Duration:** 20 min | **Objective:** Organize reusable modules with `if __name__ == '__main__':` and leverage `collections`, `math`, `datetime`, and `random`.

**Why It Matters:** Python's 'batteries-included' standard library is a full workshop of battle-tested tools—why build a hammer from scratch when `collections.Counter`, `math`, and `datetime` are already on the pegboard? *Real-world use:* Every real Python project splits code across modules and relies on `collections.Counter`, `defaultdict`, `datetime`, and `math`.

**Core Concept:** Any `.py` file is a module. When run directly (`python app.py`), Python sets `__name__ = "__main__"`; when imported by another file, `__name__` is the module's filename. Guarding script code inside `if __name__ == "__main__":` prevents side effects during imports or unit tests. Essential stdlib tools: `collections.Counter` (instant frequency maps), `collections.defaultdict`, `math` (`gcd`, `isqrt`, `isclose`), and `datetime.date`.

**Visual Trace Spec (`module-import-lifecycle`):**

* Step 1 — **Direct Run**: `__name__ == '__main__'` -> runs `main()`.
* Step 2 — **Imported by Test**: `__name__ == 'utils'` -> defines functions only, skips `main()`.
* Step 3 — **Stdlib Usage**: `Counter(words).most_common(2)` returns top pairs in 1 line.

**Syntax & Code Example:**

```python
from collections import Counter
import math

def top_word(text: str) -> tuple[str, int]:
    return Counter(text.lower().split()).most_common(1)[0]

if __name__ == "__main__":
    print(top_word("code viz code python"))
    print(math.isclose(0.1 + 0.2, 0.3))
```

* Line 1: Imports `Counter` from the standard library.
* Line 5: Counts words and fetches the #1 `(word, count)` tuple.
* Line 7: Main guard keeps `top_word` safely importable.
* Line 9: `math.isclose(0.1 + 0.2, 0.3)` returns `True` safely.

**Common Mistake — Naming your own script `random.py` or `math.py`:** Python searches the current directory first, so naming a file after a stdlib module shadows the real module.

```python
# Avoid:
# Saving your file as random.py
import random
random.randint(1, 10)  # AttributeError: partially initialized module 'random'
# Use:
# Name your file dice_roller.py instead
import random
print(random.randint(1, 10))
```

**Quick Check (Active Recall):**

1. When `helper.py` is imported by `main.py`, what is `__name__` inside `helper.py`? — (A) "**main**" | (B) "helper" | (C) "main" | (D) None\
   *Answer:* **B** — An imported module's `__name__` is its module name (`"helper"`), so its `if __name__ == "__main__":` block does not run.
2. Why is `math.isclose(0.1 + 0.2, 0.3)` better than `0.1 + 0.2 == 0.3`? — (A) `==` doesn't work on floats | (B) Binary float rounding makes `0.1 + 0.2` equal `0.30000000000000004` | (C) `isclose` converts floats to ints | (D) `isclose` is faster\
   *Answer:* **B** — Floating-point representation introduces tiny rounding errors; `math.isclose()` checks within tolerance.

**Graduated Coding Practice:**

* **\[Easy\] Counter Mode Finder:** Read space-separated integers and print the most frequent integer (tie-break by smallest integer) using `collections.Counter`. *(Input: One line of integers. Output: Single integer mode. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `3 1 2 1 3 1` -> Output `1`
  * Sample 2: Input `5 2 5 2` -> Output `2`
  * *Hints:* `c = Counter(nums)` then `min(c, key=lambda k: (-c[k], k))`.

  ```python
  
  ```

from collections import Counter nums = list(map(int, input().split())) c = Counter(nums) print(min(c, key=lambda k: (-c\[k\], k)))

````
- **[Medium] Days Between Two ISO Dates:** Read two dates in `YYYY-MM-DD` format on separate lines and print the absolute number of days between them using `datetime.date.fromisoformat`. *(Input: Two ISO date lines. Output: Non-negative integer day count. Constraints: Valid Gregorian dates.)*
- Sample 1: Input `2026-01-01 / 2026-01-31` -> Output `30`
- Sample 2: Input `2026-12-31 / 2026-12-01` -> Output `30`
- *Hints:* Subtracting two `date` objects yields a `timedelta` with `.days`.
```python
from datetime import date
d1 = date.fromisoformat(input().strip())
d2 = date.fromisoformat(input().strip())
print(abs((d2 - d1).days))
````

* **\[Hard\] Group Students by Department (`defaultdict`):** Read `n` lines of `<dept> <student>`. Use `collections.defaultdict(list)` to group students by department, then print departments sorted alphabetically with sorted student lists as `<dept>: <s1>, <s2>`. *(Input: Line 1: `n`; next `n` lines: `dept student`. Output: One line per department. Constraints: 1 <= n <= 200.)*
  * Sample 1: Input `3 / CS Raj / AI Asha / CS Dev` -> Output `AI: Asha / CS: Dev, Raj`
  * Sample 2: Input `1 / ECE Kavi` -> Output `ECE: Kavi`
  * *Hints:* `groups = defaultdict(list)` avoids manual key initialization.

  ```python
  
  ```

from collections import defaultdict n = int(input()) groups = defaultdict(list) for \_ in range(n): dept, student = input().split() groups\[dept\].append(student) for dept in sorted(groups): print(f"{dept}: {', '.join(sorted(groups\[dept\]))}")

````
**Debugging Drill (Spot & Fix the Bug):** This float check prints `NOT EQUAL` even though mathematically `0.1 + 0.2 == 0.3`.
```python
if 0.1 + 0.2 == 0.3:
  print("EQUAL")
else:
  print("NOT EQUAL")
````

*Fix & Explanation:* Binary floating-point representation makes `0.1 + 0.2` equal `0.30000000000000004`; use `math.isclose()`.

### Section 4 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why is `def f(x, items=[]):` considered a bug in Python? — (A) SyntaxError | (B) The default list is created once at `def` time and shared across calls | (C) Lists cannot be passed to functions | (D) It always returns `None` *(Ans: **B** — Default arguments are evaluated once at function definition, so mutating `items` leaks into future calls.)*
2. Which keyword lets an inner function rebind a variable from its enclosing function? — (A) global | (B) nonlocal | (C) outer | (D) static *(Ans: **B** — `nonlocal` binds to the nearest enclosing function scope.)*
3. What does `sorted(["bb", "a", "ccc"], key=lambda s: -len(s))` return? — (A) \['a', 'bb', 'ccc'\] | (B) \['ccc', 'bb', 'a'\] | (C) \[-3, -2, -1\] | (D) TypeError *(Ans: **B** — Negating `len(s)` sorts longest strings first.)*
4. What happens when `def greet(name: str) -> str:` is called with `greet(123)` at runtime? — (A) Python automatically raises TypeError | (B) Python runs it without enforcing the type hint | (C) Python converts `123` to `'123'` | (D) SyntaxError *(Ans: **B** — Python type hints are checked statically by external tools and are not enforced at runtime.)*
5. Why do Python modules use `if __name__ == '__main__':`? — (A) To speed up loops | (B) To run script entry-point code only when executed directly, not when imported | (C) To define global constants | (D) To enable recursion *(Ans: **B** — When imported, `__name__` is the module name rather than `'__main__'`, preventing unwanted execution on import.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `*args` -> Collects extra positional arguments into a tuple; `nonlocal` -> Allows rebinding a variable in an enclosing closure; `@lru_cache` -> Memoizes recursive calls automatically; `int | None` -> Modern Python 3.10+ optional type hint
* *Lego Code-Block Puzzle:* Assemble the blocks to create a safe function that appends an item to a fresh list by default. (Correct block order: `[1, 3, 0, 2]`)

**Mini-Project — Modular Text Statistics & Password Toolkit:** Create a cleanly structured, type-annotated Python module (`toolkit.py`) with word-frequency analytics (`Counter`), password strength scoring, and an `if __name__ == '__main__':` CLI.

* Annotate every function with Python 3.10+ type hints (`list[str]`, `dict[str, int]`, `str | None`).
* Use `collections.Counter` to report top-5 words and `math` / `string` for entropy/character-class checks.
* Avoid mutable default arguments and global mutable state.
* Guard the CLI entry point inside `if __name__ == '__main__':` so all functions are cleanly importable.

## Section 5: Error Handling, File I/O, JSON & Unit Testing

*Basic Certification Tier · Level 3 — Intermediate · Medium · \~115 mins*

### PY-5.1: Exception Handling (`try`, `except`, `else`, `finally`)

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Catch specific exceptions cleanly using `try`/`except`/`else`/`finally` without swallowing unexpected bugs.

**Why It Matters:** Exception handling is a safety net under a trapeze artist: you place it specifically where a fall can happen (like parsing user input or opening a file), rather than wrapping the whole circus tent. *Real-world use:* Network timeouts, missing files, invalid JSON payloads, and malformed user inputs are all handled gracefully via exceptions.

**Core Concept:** Wrap only the risky statement inside `try:`. Catch specific exception classes (`except ValueError as err:` or `except (ValueError, ZeroDivisionError):`), never a bare `except:`. Code in `else:` runs ONLY if `try:` succeeded with no exception. Code in `finally:` ALWAYS runs (for cleanup), whether an exception occurred or not.

**Visual Trace Spec (`exception-flow-trace`):**

* Step 1 — **Enter `try`**: `int('abc')` raises `ValueError`.
* Step 2 — **Match `except ValueError`**: Catches error, skips `else:`, prints friendly message.
* Step 3 — **Run `finally`**: Executes cleanup unconditionally.

**Syntax & Code Example:**

```python
def safe_divide(a_str: str, b_str: str) -> str:
    try:
        result = float(a_str) / float(b_str)
    except ValueError:
        return "ERROR: Non-numeric input"
    except ZeroDivisionError:
        return "ERROR: Division by zero"
    else:
        return f"{result:.2f}"

print(safe_divide("10", "4"))
print(safe_divide("10", "0"))
```

* Line 3: Risky parsing and division sit inside `try`.
* Line 4: Handles non-numeric strings specifically.
* Line 6: Handles zero denominator specifically.
* Line 8: `else` runs only when `try` succeeds cleanly.

**Common Mistake — Using a bare `except:` that silently hides bugs and `KeyboardInterrupt`:** A bare `except:` catches `SystemExit`, `KeyboardInterrupt`, and `NameError`, turning real bugs into silent data corruption.

```python
# Avoid:
try:
    val = int(user_in)
except:  # Catches EVERYTHING, even typos & Ctrl+C!
    val = 0
# Use:
try:
    val = int(user_in)
except ValueError:
    val = 0
```

**Quick Check (Active Recall):**

1. When does the `else:` block of a `try`/`except`/`else` statement execute? — (A) When an exception is raised | (B) Only when the `try` block finishes with NO exception | (C) Always, like `finally` | (D) Never\
   *Answer:* **B** — `else:` executes strictly when `try:` completes without raising an exception.
2. If you catch `(KeyError, ValueError) as e`, what happens if `ZeroDivisionError` occurs? — (A) It is silently ignored | (B) It propagates upward uncaught by that handler | (C) It converts into a `ValueError` | (D) It jumps to `else:`\
   *Answer:* **B** — Only exceptions matching the listed classes (or their subclasses) are caught; others propagate up the call stack.

**Graduated Coding Practice:**

* **\[Easy\] Safe Integer Parser:** Read a line of text. Try converting it to `int`; print `OK: <val>` on success, or `INVALID` on `ValueError`. *(Input: One line string. Output: `OK: <val>` or `INVALID`. Constraints: Catch `ValueError` specifically.)*
  * Sample 1: Input `42` -> Output `OK: 42`
  * Sample 2: Input `42.5` -> Output `INVALID`
  * *Hints:* Wrap `val = int(raw)` in `try:` and catch `ValueError`.

  ```python
  
  ```

raw = input().strip() try: val = int(raw) except ValueError: print("INVALID") else: print(f"OK: {val}")

````
- **[Medium] Resilient Batch Sum:** Read space-separated tokens (some valid integers, some garbage words). Sum only the valid integers using `try`/`except ValueError` and print `<sum> <skipped_count>`. *(Input: One line of mixed tokens. Output: `total skipped`. Constraints: 1 <= tokens <= 1000.)*
- Sample 1: Input `10 abc 20 -5 xyz` -> Output `25 2`
- Sample 2: Input `foo bar` -> Output `0 2`
- *Hints:* Loop over `tokens`, try `total += int(tok)`, increment `skipped` in `except ValueError:`.
```python
tokens = input().split()
total = 0
skipped = 0
for tok in tokens:
  try:
      total += int(tok)
  except ValueError:
      skipped += 1
print(total, skipped)
````

* **\[Hard\] Safe Nested Dictionary Lookup:** Given `data = {"a": {"b": [10, 20, 30]}}`, read `k1 k2 idx` on one line and print `data[k1][k2][int(idx)]`. Catch `KeyError` -> print `KEY_ERR`, `ValueError` -> `VAL_ERR`, `IndexError` -> `IDX_ERR`. *(Input: Three space-separated tokens `k1 k2 idx`. Output: Integer value or specific error code. Constraints: Distinguish all 3 exception classes.)*
  * Sample 1: Input `a b 1` -> Output `20`
  * Sample 2: Input `a b 9` -> Output `IDX_ERR`
  * *Hints:* Use separate `except KeyError:`, `except ValueError:`, `except IndexError:` blocks.

  ```python
  
  ```

data = {"a": {"b": \[10, 20, 30\]}} k1, k2, idx_s = input().split() try: val = data\[k1\]\[k2\]\[int(idx_s)\] except KeyError: print("KEY_ERR") except ValueError: print("VAL_ERR") except IndexError: print("IDX_ERR") else: print(val)

````
**Debugging Drill (Spot & Fix the Bug):** Why does `ZeroDivisionError` get caught by the first block instead of printing `Zero!`?
```python
try:
  x = 1 / 0
except Exception:
  print("Generic")
except ZeroDivisionError:
  print("Zero!")
````

*Fix & Explanation:* `ZeroDivisionError` is a subclass of `Exception`, so placing `except Exception:` first shadows every specific handler below it.

### PY-5.2: Raising Custom Exceptions & Defensive Validation

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Validate preconditions by raising meaningful built-in or custom domain exceptions.

**Why It Matters:** Instead of quietly returning `-1` when a bank withdrawal exceeds the balance, raising `InsufficientFundsError` sounds a clear, typed alarm that callers cannot accidentally ignore. *Real-world use:* Payment gateways, API validators, and domain libraries define custom exception subclasses so callers can react differently to business errors vs. system crashes.

**Core Concept:** Use `raise ValueError("amount must be positive")` to enforce invariants early ('fail fast'). Define domain-specific exceptions by subclassing `Exception`: `class InsufficientFundsError(Exception): pass`. When translating a low-level error into a domain error, chain them with `raise DomainError(...) from err` to preserve the root traceback.

**Visual Trace Spec (`exception-hierarchy-tree`):**

* Step 1 — **Validate Input**: `withdraw(balance=100, amt=250)` checks `amt > balance`.
* Step 2 — **Raise Domain Error**: Raises `InsufficientFundsError('Short by 150')`.
* Step 3 — **Caller Handles**: `except InsufficientFundsError as e:` displays clean alert.

**Syntax & Code Example:**

```python
class InsufficientFundsError(Exception):
    pass

def withdraw(balance: float, amount: float) -> float:
    if amount <= 0:
        raise ValueError("Amount must be positive")
    if amount > balance:
        raise InsufficientFundsError(f"Need {amount}, have {balance}")
    return balance - amount

try:
    print(withdraw(100.0, 150.0))
except InsufficientFundsError as err:
    print("DECLINED:", err)
```

* Line 1: Defines custom exception inheriting from `Exception`.
* Line 5: Guards invalid negative/zero amount with `ValueError`.
* Line 7: Guards overdraft with domain-specific `InsufficientFundsError`.
* Line 13: Caller catches the exact domain error and prints its message.

**Common Mistake — Inheriting custom exceptions from `BaseException` instead of `Exception`:** `BaseException` is reserved for interpreter exits (`SystemExit`, `KeyboardInterrupt`); user exceptions must inherit from `Exception`.

```python
# Avoid:
class MyError(BaseException):  # Wrong! Escapes `except Exception:`
    pass
# Use:
class MyError(Exception):
    pass
```

**Quick Check (Active Recall):**

1. Which class should all custom application exceptions inherit from? — (A) object | (B) BaseException | (C) Exception | (D) Error\
   *Answer:* **C** — Custom exceptions should inherit from `Exception` (or a specific subclass like `ValueError`).
2. Why use `raise ConfigError('Bad port') from err` instead of `raise ConfigError('Bad port')`? — (A) It suppresses the error | (B) It preserves the original underlying exception in the traceback | (C) It retries automatically | (D) It prints nothing\
   *Answer:* **B** — `from err` explicitly chains the root cause so debugging shows both the domain error and original cause.

**Graduated Coding Practice:**

* **\[Easy\] Age Validator with `ValueError`:** Write `validate_age(age: int) -> int` that raises `ValueError("Age out of range")` if `age < 0 or age > 120`, else returns `age`. Read an integer and print `VALID <age>` or `ERROR: <msg>`. *(Input: One integer `age`. Output: `VALID <age>` or `ERROR: Age out of range`. Constraints: Raise `ValueError` inside `validate_age`.)*
  * Sample 1: Input `21` -> Output `VALID 21`
  * Sample 2: Input `150` -> Output `ERROR: Age out of range`
  * *Hints:* `if not (0 <= age <= 120): raise ValueError("Age out of range")`.

  ```python
  
  ```

def validate_age(age: int) -> int: if not (0 <= age <= 120): raise ValueError("Age out of range") return age

try: a = validate_age(int(input())) print(f"VALID {a}") except ValueError as e: print(f"ERROR: {e}")

````
- **[Medium] Custom `WeakPasswordError`:** Define `class WeakPasswordError(Exception): pass`. Write `check_password(pw: str)` that raises `WeakPasswordError` if `len(pw) < 8` or it lacks a digit. Read a password and print `STRONG` or `WEAK`. *(Input: One line password string. Output: `STRONG` or `WEAK`. Constraints: Use custom exception class.)*
- Sample 1: Input `CodeViz2026` -> Output `STRONG`
- Sample 2: Input `short1` -> Output `WEAK`
- *Hints:* Check `any(ch.isdigit() for ch in pw)`.
```python
class WeakPasswordError(Exception):
  pass

def check_password(pw: str) -> None:
  if len(pw) < 8 or not any(ch.isdigit() for ch in pw):
      raise WeakPasswordError("Password too weak")

try:
  check_password(input().strip())
  print("STRONG")
except WeakPasswordError:
  print("WEAK")
````

* **\[Hard\] Bank Account Transfer Validator:** Define `OverdraftError(Exception)`. Write `transfer(src_bal: int, dst_bal: int, amt: int) -> tuple[int, int]` raising `ValueError` if `amt <= 0` and `OverdraftError` if `amt > src_bal`. Read `src dst amt` and print `<new_src> <new_dst>`, `BAD_AMOUNT`, or `OVERDRAFT`. *(Input: Three integers `src dst amt`. Output: Updated balances or error code. Constraints: Use both `ValueError` and `OverdraftError`.)*
  * Sample 1: Input `500 200 150` -> Output `350 350`
  * Sample 2: Input `100 200 150` -> Output `OVERDRAFT`
  * *Hints:* Check `amt <= 0` before `amt > src`.

  ```python
  
  ```

class OverdraftError(Exception): pass

def transfer(src: int, dst: int, amt: int) -> tuple\[int, int\]: if amt <= 0: raise ValueError("Non-positive transfer") if amt > src: raise OverdraftError("Insufficient funds") return src - amt, dst + amt

s, d, a = map(int, input().split()) try: ns, nd = transfer(s, d, a) print(ns, nd) except ValueError: print("BAD_AMOUNT") except OverdraftError: print("OVERDRAFT")

````
**Debugging Drill (Spot & Fix the Bug):** This code creates an exception object instead of raising it, so execution never stops!
```python
def set_port(p):
  if p < 1:
      ValueError("Invalid port")
  return p
````

*Fix & Explanation:* Calling `ValueError(...)` without `raise` merely instantiates and discards the exception object.

### PY-5.3: Text File I/O with Context Managers (`with open`) & `pathlib`

**Difficulty:** Easy–Medium | **Duration:** 18 min | **Objective:** Read, write, and append UTF-8 text files safely using `with open(...)` context managers and `pathlib.Path`.

**Why It Matters:** A `with open(...)` context manager is an automatic hotel door closer: even if an exception fires halfway through reading a file, Python closes the file descriptor cleanly on exit. *Real-world use:* Log analyzers, config loaders, static site generators, and data exporters all rely on UTF-8 file I/O and `pathlib`.

**Core Concept:** Always open files with `with open(path, mode, encoding="utf-8") as f:` so `.close()` is guaranteed automatically. Common modes: `'r'` (read), `'w'` (overwrite/create), `'a'` (append). Stream large files line-by-line (`for line in f:`) in $O(1)$ memory instead of `.read()`. `pathlib.Path` provides cross-platform path joining (`Path("data") / "notes.txt"`) and `.read_text()`/`.write_text()` helpers.

**Visual Trace Spec (`file-stream-lifecycle`):**

* Step 1 — **`__enter__`**: Opens `notes.txt` in `'w'` mode with `encoding='utf-8'`.
* Step 2 — **Write Lines**: Buffers and writes UTF-8 lines to disk.
* Step 3 — **`__exit__`**: Flushes buffer and closes OS file handle automatically.

**Syntax & Code Example:**

```python
from pathlib import Path

p = Path("demo_notes.txt")
with p.open("w", encoding="utf-8") as f:
    f.write("Line 1: Python\nLine 2: CodeViz\n")

with p.open("r", encoding="utf-8") as f:
    for idx, line in enumerate(f, start=1):
        print(f"{idx}: {line.strip()}")
```

* Line 3: Creates a cross-platform `Path` object.
* Line 4: Opens file for writing with explicit `utf-8` encoding inside `with`.
* Line 7: Re-opens for reading and streams line by line without loading the entire file into RAM.

**Common Mistake — Using `'w'` mode when you meant `'a'` (append), wiping existing data:** Opening a file in `'w'` mode immediately truncates any existing file to 0 bytes.

```python
# Avoid:
with open("log.txt", "w", encoding="utf-8") as f:
    f.write("New event\n")  # Truncates previous logs!
# Use:
with open("log.txt", "a", encoding="utf-8") as f:
    f.write("New event\n")  # Preserves previous logs
```

**Quick Check (Active Recall):**

1. Why is `for line in f:` preferred over `f.readlines()` for a 2 GB log file? — (A) `readlines()` is deprecated | (B) `for line in f:` streams one line at a time in O(1) memory instead of loading 2 GB into RAM | (C) `readlines()` skips blank lines | (D) They use identical memory\
   *Answer:* **B** — Iterating directly over the file object streams lazily without allocating a huge list of all lines.
2. What happens if an exception occurs inside a `with open(...) as f:` block? — (A) The file stays leaked open | (B) Python still closes `f` automatically before propagating the exception | (C) The exception is silently ignored | (D) The file is deleted\
   *Answer:* **B** — The context manager's `__exit__` always runs and closes the file even when an exception occurs.

**Graduated Coding Practice:**

* **\[Easy\] In-Memory Stream Line Counter (`io.StringIO`):** Write `count_non_empty(stream)` that reads a file-like text stream line by line and returns the count of non-blank lines. Test it with `io.StringIO` on `n` input lines. *(Input: Line 1: `n`; next `n` lines of text. Output: Integer count of non-empty lines. Constraints: 0 <= n <= 100.)*
  * Sample 1: Input `3 / hello /     / world` -> Output `2`
  * Sample 2: Input `2 /  / 	` -> Output `0`
  * *Hints:* `return sum(1 for line in stream if line.strip())`.

  ```python
  
  ```

import io

def count_non_empty(stream) -> int: return sum(1 for line in stream if line.strip())

n = int(input()) buf = io.StringIO("\\n".join(input() for \_ in range(n))) print(count_non_empty(buf))

````
- **[Medium] Log Level Filter Writer:** Write `filter_errors(in_stream, out_stream)` that copies only lines starting with `ERROR:` from `in_stream` to `out_stream` (trimmed). Read `n` log lines and print the filtered output (or `NONE`). *(Input: Line 1: `n`; next `n` log lines. Output: Filtered `ERROR:` lines or `NONE`. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `3 / INFO: ok / ERROR: disk full / WARN: slow` -> Output `ERROR: disk full`
- Sample 2: Input `2 / INFO: start / INFO: stop` -> Output `NONE`
- *Hints:* Check `line.startswith("ERROR:")` and call `out_stream.write(line.strip() + "\n")`.
```python
import io

def filter_errors(in_stream, out_stream) -> None:
  for line in in_stream:
      clean = line.strip()
      if clean.startswith("ERROR:"):
          out_stream.write(clean + "\n")

n = int(input())
src = io.StringIO("\n".join(input() for _ in range(n)))
dst = io.StringIO()
filter_errors(src, dst)
res = dst.getvalue().strip()
print(res if res else "NONE")
````

* **\[Hard\] Pathlib Extension Counter:** Read `n` file paths (e.g., `src/app.py`, `README.md`, `Makefile`). Using `pathlib.Path(p).suffix.lower()`, count files per extension (use `'no_ext'` when suffix is empty) and print sorted `<ext>: <count>` lines. *(Input: Line 1: `n`; next `n` file path lines. Output: Sorted `<ext>: <count>` lines. Constraints: 1 <= n <= 200.)*
  * Sample 1: Input `3 / src/a.py / src/b.PY / Makefile` -> Output `.py: 2 / no_ext: 1`
  * Sample 2: Input `2 / doc.md / data.json` -> Output `.json: 1 / .md: 1`
  * *Hints:* `ext = Path(line).suffix.lower() or 'no_ext'`.

  ```python
  
  ```

from pathlib import Path n = int(input()) counts: dict\[str, int\] = {} for \_ in range(n): ext = Path(input().strip()).suffix.lower() or "no_ext" counts\[ext\] = counts.get(ext, 0) + 1 for ext in sorted(counts): print(f"{ext}: {counts\[ext\]}")

````
**Debugging Drill (Spot & Fix the Bug):** This code tries to read `f` a second time, but the second print outputs an empty string!
```python
import io
f = io.StringIO("hello")
print(f.read())
print(f.read())
````

*Fix & Explanation:* After the first `.read()`, the file cursor is at EOF; call `f.seek(0)` (or save the read string) to read again.

### PY-5.4: Structured Data: CSV & JSON/JSONL Processing

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Serialize and parse structured data reliably with Python's `csv.DictReader`, `json`, and streaming JSON Lines (JSONL).

**Why It Matters:** CSV is a flat spreadsheet table, JSON is a nested tree of dicts and lists, and JSONL (one JSON object per line) is a conveyor belt of structured records you can stream without loading the whole file. *Real-world use:* REST APIs exchange JSON, spreadsheets export CSV, and ML training datasets & telemetry logs use JSONL.

**Core Concept:** Use `csv.DictReader` instead of naive `line.split(',')` because real CSV fields can contain quoted commas! Use `json.loads()`/`json.dumps()` for strings and `json.load()`/`json.dump()` for files (pass `indent=2` for human-readable output). In **JSONL** (`.jsonl`), each line is an independent JSON document—ideal for append-only logs and large datasets.

**Visual Trace Spec (`serialization-bridge`):**

* Step 1 — **Python Dict**: `{'id': 1, 'ok': True, 'note': None}`.
* Step 2 — **`json.dumps()`**: `'{"id": 1, "ok": true, "note": null}'` (`True->true`, `None->null`).
* Step 3 — **`json.loads()`**: Restores native Python `dict` with `True` and `None`.

**Syntax & Code Example:**

```python
import json

record = {"user": "Asha", "score": 95, "passed": True}
payload = json.dumps(record, sort_keys=True)
restored = json.loads(payload)
print(payload)
print(restored["user"], restored["passed"])
```

* Line 3: Native Python dictionary.
* Line 4: Serializes to deterministic JSON string (`True` -> `true`).
* Line 5: Deserializes JSON back into a Python dictionary.

**Common Mistake — Parsing CSV with `line.split(',')` instead of `csv.reader`/`DictReader`:** Simple `.split(',')` splits inside quoted strings, corrupting addresses, names, and notes containing commas.

```python
# Avoid:
row = '"Coimbatore, TN",100'
print(row.split(','))  # ['"Coimbatore', ' TN"', '100'] — broken!
# Use:
import csv, io
row = '"Coimbatore, TN",100'
print(next(csv.reader(io.StringIO(row))))  # ['Coimbatore, TN', '100']
```

**Quick Check (Active Recall):**

1. How does `json.dumps({'x': None, 'ok': False})` format `None` and `False`? — (A) `None` and `False` | (B) `null` and `false` | (C) `nil` and `0` | (D) Raises TypeError\
   *Answer:* **B** — JSON uses lowercase `null`, `true`, and `false`.
2. What is the difference between `json.loads()` and `json.load()`? — (A) `loads` parses a JSON string; `load` reads from a file-like object | (B) `load` is faster | (C) `loads` returns a list only | (D) No difference\
   *Answer:* **A** — The `s` in `loads`/`dumps` stands for **string**.

**Graduated Coding Practice:**

* **\[Easy\] JSON Total Expense Calculator:** Read a JSON array of objects `[{"item": "...", "cost": 10.5}, ...]` on one line and print the sum of all `cost` values rounded to 2 decimal places. *(Input: One line JSON array. Output: Total cost to 2 decimals. Constraints: Valid JSON array of >= 0 objects.)*
  * Sample 1: Input `[{"item":"pen","cost":10.5},{"item":"book","cost":49.5}]` -> Output `60.00`
  * Sample 2: Input `[]` -> Output `0.00`
  * *Hints:* `total = sum(x["cost"] for x in items)`.

  ```python
  
  ```

import json items = json.loads(input()) total = sum(x\["cost"\] for x in items) print(f"{total:.2f}")

````
- **[Medium] CSV `DictReader` Category Totals:** Read `n` lines of CSV (line 1 is header `category,amount`). Using `csv.DictReader`, sum amounts per category and print sorted `<category>: <total:.2f>` lines. *(Input: Line 1: `n`; next `n` CSV lines (including header). Output: Sorted category totals. Constraints: 2 <= n <= 100.)*
- Sample 1: Input `4 / category,amount / Food,120.5 / Travel,80 / Food,29.5` -> Output `Food: 150.00 / Travel: 80.00`
- Sample 2: Input `2 / category,amount / Books,50` -> Output `Books: 50.00`
- *Hints:* `reader = csv.DictReader(io.StringIO(raw))`.
```python
import csv, io
n = int(input())
raw = "\n".join(input() for _ in range(n))
totals: dict[str, float] = {}
for row in csv.DictReader(io.StringIO(raw)):
  cat = row["category"]
  totals[cat] = totals.get(cat, 0.0) + float(row["amount"])
for cat in sorted(totals):
  print(f"{cat}: {totals[cat]:.2f}")
````

* **\[Hard\] Resilient JSONL Stream Aggregator:** Read `n` lines of JSONL where valid lines look like `{"status": 200, "ms": 45}` (some lines may be corrupt JSON). Ignore corrupt lines via `json.JSONDecodeError`, and print `<valid_count> <avg_ms:.1f>` (avg `0.0` if 0 valid). *(Input: Line 1: `n`; next `n` JSONL lines. Output: `valid_count avg_ms`. Constraints: 1 <= n <= 200.)*
  * Sample 1: Input `3 / {"status":200,"ms":40} / {bad json / {"status":200,"ms":60}` -> Output `2 50.0`
  * Sample 2: Input `1 / not-json` -> Output `0 0.0`
  * *Hints:* Catch `json.JSONDecodeError` on each `json.loads(line)`.

  ```python
  
  ```

import json n = int(input()) valid = 0 total_ms = 0.0 for \_ in range(n): try: obj = json.loads(input()) total_ms += float(obj\["ms"\]) valid += 1 except (json.JSONDecodeError, KeyError, ValueError): continue avg = total_ms / valid if valid else 0.0 print(f"{valid} {avg:.1f}")

````
**Debugging Drill (Spot & Fix the Bug):** This code crashes with `TypeError: Object of type set is not JSON serializable`.
```python
import json
data = {"tags": {"py", "sql"}}
print(json.dumps(data))
````

*Fix & Explanation:* JSON supports arrays (`list`), not Python `set`s. Convert sets to `list` or `sorted(...)` before calling `json.dumps()`.

### PY-5.5: Clean Debugging Mindset: Tracebacks, `repr()`, `assert` & Logging

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Diagnose bugs systematically by reading Python tracebacks bottom-up, inspecting values with `repr()`, and using `logging`.

**Why It Matters:** Guessing at a bug by changing random lines is like fixing a car blindfolded; reading a traceback bottom-up and inspecting `repr(val)` turns on the garage floodlights. *Real-world use:* Production backend services replace ad-hoc `print()` calls with structured `logging` levels (`DEBUG`, `INFO`, `WARNING`, `ERROR`).

**Core Concept:** Read Python tracebacks **from bottom to top**: the bottom line names the exact exception type and message; the frame above shows the exact file and line. Use `repr(s)` to expose hidden characters (`'hello\r\n'` vs `'hello'`). Use `assert condition, "msg"` for internal developer invariants (NOT user-input security checks, since `python -O` strips assertions!). Use `logging` instead of `print()` in real apps so log verbosity can be toggled.

**Visual Trace Spec (`traceback-anatomy`):**

* Step 1 — **Bottom Line**: `KeyError: 'price'` -> exact error type & offending key.
* Step 2 — **Innermost Frame**: `File 'billing.py', line 14, in calc_tax` -> exact crash line.
* Step 3 — **Inspect `repr()`**: `repr(key)` reveals `'price '` with a hidden trailing space!

**Syntax & Code Example:**

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s:%(message)s")
raw_key = "price "
logging.info("Inspecting key=%r", raw_key)
clean_key = raw_key.strip()
assert clean_key == "price", f"Unexpected key: {clean_key!r}"
logging.info("Normalized key=%r", clean_key)
```

* Line 3: Configures standard logging format and minimum level.
* Line 5: `%r` formats using `repr()`, exposing the trailing space in `'price '`.
* Line 7: `assert` verifies internal invariant after normalization.

**Common Mistake — Using `assert` to validate untrusted user or authentication input:** Running Python with the `-O` optimization flag removes all `assert` statements completely; use explicit `if ...: raise` for security and input checks.

```python
# Avoid:
def delete_db(is_admin: bool):
    assert is_admin, "Forbidden"  # Stripped when run with `python -O`!
# Use:
def delete_db(is_admin: bool):
    if not is_admin:
        raise PermissionError("Forbidden")
```

**Quick Check (Active Recall):**

1. Why is `print(repr(s))` helpful when `s == "ok"` unexpectedly evaluates to `False`? — (A) It converts `s` to an int | (B) It reveals invisible whitespace like `'ok\n'` or `'ok '` | (C) It trims whitespace automatically | (D) It fixes encoding errors\
   *Answer:* **B** — `repr()` displays quotes and escape sequences (`\n`, `\t`, trailing spaces) clearly.
2. Where should you look FIRST when reading a Python traceback? — (A) The very top line | (B) The very bottom line (exception type & message) | (C) Line 1 of your file | (D) Randomly in the middle\
   *Answer:* **B** — The bottom line gives the exact exception class and message, and the frame right above it points to the failing line.

**Graduated Coding Practice:**

* **\[Easy\] Hidden Whitespace Detector:** Read a string `s` (do NOT strip yet). Print `CLEAN` if `s == s.strip()`, else print `DIRTY: <repr(s)>`. *(Input: One line string `s`. Output: `CLEAN` or `DIRTY: <repr>`. Constraints: Use `repr(s)`.)*
  * Sample 1: Input `hello` -> Output `CLEAN`
  * Sample 2: Input ` hello` -> Output `DIRTY: '  hello '`
  * *Hints:* Compare `s == s.strip()`.

  ```python
  
  ```

s = input() print("CLEAN" if s == s.strip() else f"DIRTY: {s!r}")

````
- **[Medium] Log Severity Filter:** Given severity order `DEBUG=10, INFO=20, WARNING=30, ERROR=40, CRITICAL=50`, read `min_level` on line 1 and `n` lines of `<LEVEL> <message>`. Print only lines whose severity `>= min_level` (or `NONE`). *(Input: Line 1: `min_level`; Line 2: `n`; next `n` log lines. Output: Qualifying log lines or `NONE`. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `WARNING / 3 / INFO started / WARNING low mem / ERROR crash` -> Output `WARNING low mem / ERROR crash`
- Sample 2: Input `ERROR / 1 / DEBUG x=1` -> Output `NONE`
- *Hints:* Split each line with `line.split(maxsplit=1)`.
```python
LEVELS = {"DEBUG": 10, "INFO": 20, "WARNING": 30, "ERROR": 40, "CRITICAL": 50}
min_lvl = LEVELS[input().strip()]
n = int(input())
out = []
for _ in range(n):
  line = input().strip()
  lvl = line.split(maxsplit=1)[0]
  if LEVELS.get(lvl, 0) >= min_lvl:
      out.append(line)
print("\n".join(out) if out else "NONE")
````

* **\[Hard\] Invariant-Checked Binary Search:** Write `binary_search(arr: list[int], target: int) -> int` that validates `arr` is sorted (raising `ValueError("Unsorted input")` if not) and returns the index of `target` or `-1`. Read `target` on line 1 and ints on line 2; print index, `-1`, or `UNSORTED`. *(Input: Line 1: `target`; Line 2: space-separated ints. Output: Index, `-1`, or `UNSORTED`. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `7 / 1 3 5 7 9` -> Output `3`
  * Sample 2: Input `5 / 9 2 5` -> Output `UNSORTED`
  * *Hints:* Check `all(arr[i] <= arr[i+1] for i in range(len(arr) - 1))`.

  ```python
  
  ```

def binary_search(arr: list\[int\], target: int) -> int: if any(arr\[i\] > arr\[i + 1\] for i in range(len(arr) - 1)): raise ValueError("Unsorted input") lo, hi = 0, len(arr) - 1 while lo <= hi: mid = (lo + hi) // 2 if arr\[mid\] == target: return mid if arr\[mid\] < target: lo = mid + 1 else: hi = mid - 1 return -1

t = int(input()) nums = list(map(int, input().split())) try: print(binary_search(nums, t)) except ValueError: print("UNSORTED")

````
**Debugging Drill (Spot & Fix the Bug):** Why does this `assert` ALWAYS pass even when `x = -10`?
```python
x = -10
assert (x > 0, "x must be positive")
print("Passed!")
````

*Fix & Explanation:* Wrapping an `assert` in parentheses creates a non-empty 2-tuple `(False, 'msg')`, which is always truthy!

### PY-5.6: Automated Unit Testing with `unittest` & `pytest`

**Difficulty:** Medium | **Duration:** 20 min | **Objective:** Write repeatable unit tests covering normal cases, edge cases, and expected exceptions using `unittest` and `pytest` patterns.

**Why It Matters:** Manual testing is checking your brakes once before a road trip; automated unit tests are dashboard sensors that verify every critical function in milliseconds after every code change. *Real-world use:* CI/CD pipelines run `pytest` or `unittest` suites automatically on every pull request to prevent regressions.

**Core Concept:** Structure each test with **Arrange – Act – Assert (AAA)**. Python's built-in `unittest.TestCase` provides `assertEqual`, `assertAlmostEqual`, and `with self.assertRaises(ValueError):`. Industry-favorite `pytest` uses plain `def test_...(): assert ...` functions and `with pytest.raises(ValueError):`. Always test happy paths, boundary values (`0`, empty list), and error paths.

**Visual Trace Spec (`test-runner-matrix`):**

* Step 1 — **Happy Path**: `apply_discount(100, 10) == 90.0` -> PASS.
* Step 2 — **Boundary Case**: `apply_discount(100, 0) == 100.0` -> PASS.
* Step 3 — **Error Path**: `with assertRaises(ValueError): apply_discount(100, 150)` -> PASS.

**Syntax & Code Example:**

```python
import unittest

def apply_discount(price: float, pct: float) -> float:
    if not (0 <= pct <= 100):
        raise ValueError("Discount must be 0..100")
    return round(price * (1 - pct / 100), 2)

class TestDiscount(unittest.TestCase):
    def test_valid(self):
        self.assertEqual(apply_discount(200.0, 25), 150.0)
    def test_invalid_pct(self):
        with self.assertRaises(ValueError):
            apply_discount(200.0, 120)

if __name__ == "__main__":
    unittest.main(exit=False)
```

* Line 3: Pure, testable target function with explicit validation.
* Line 9: Tests normal happy-path calculation.
* Line 11: `assertRaises(ValueError)` verifies that invalid percentages raise as promised.

**Common Mistake — Forgetting to prefix test methods with `test_`:** Both `unittest` and `pytest` discover tests strictly by the `test_` naming prefix.

```python
# Avoid:
class TestMath(unittest.TestCase):
    def check_add(self):  # Silently skipped by test runner!
        self.assertEqual(1 + 1, 3)
# Use:
class TestMath(unittest.TestCase):
    def test_add(self):
        self.assertEqual(1 + 1, 2)
```

**Quick Check (Active Recall):**

1. Why should unit tests avoid calling `input()` or relying on external live APIs? — (A) Python forbids it | (B) Tests must be fast, deterministic, and runnable unattended in CI | (C) `unittest` only tests integers | (D) It causes SyntaxError\
   *Answer:* **B** — Deterministic, isolated tests run in milliseconds anywhere without flaking or hanging on user prompts.
2. Which `unittest` assertion should you use for floating-point results like `0.1 + 0.2`? — (A) `assertEqual` | (B) `assertAlmostEqual` | (C) `assertIs` | (D) `assertTrue`\
   *Answer:* **B** — `assertAlmostEqual(a, b, places=7)` handles binary floating-point rounding cleanly.

**Graduated Coding Practice:**

* **\[Easy\] Write a Mini Test Harness:** Write `is_even(n: int) -> bool` and a `run_tests()` function that asserts `is_even(4) is True`, `is_even(3) is False`, `is_even(0) is True`, and `is_even(-2) is True`, then prints `ALL TESTS PASSED`. *(Input: No input. Output: `ALL TESTS PASSED`. Constraints: Cover positive, odd, zero, and negative cases.)*
  * Sample 1: Input `(none)` -> Output `ALL TESTS PASSED`
  * Sample 2: Input `(no stdin)` -> Output `ALL TESTS PASSED`
  * *Hints:* `return n % 2 == 0`.

  ```python
  
  ```

def is_even(n: int) -> bool: return n % 2 == 0

def run_tests() -> None: assert is_even(4) is True assert is_even(3) is False assert is_even(0) is True assert is_even(-2) is True print("ALL TESTS PASSED")

run_tests()

````
- **[Medium] Unit Testing Exceptions (`unittest`):** Write `parse_positive(s: str) -> int` raising `ValueError` for non-integers or values `<= 0`. Write a `unittest.TestCase` testing valid `'7'`, zero `'0'`, and `'abc'`, run the suite via `unittest.TextTestRunner`, and print `OK` if `result.wasSuccessful()`. *(Input: No input. Output: `OK`. Constraints: Use `unittest.TestCase` and `assertRaises(ValueError)`.)*
- Sample 1: Input `(none)` -> Output `OK`
- Sample 2: Input `(no stdin)` -> Output `OK`
- *Hints:* Use `with self.assertRaises(ValueError):` for both `'0'` and `'abc'`.
```python
import io, unittest

def parse_positive(s: str) -> int:
  val = int(s)
  if val <= 0:
      raise ValueError("Must be positive")
  return val

class TestParse(unittest.TestCase):
  def test_valid(self):
      self.assertEqual(parse_positive("7"), 7)
  def test_invalid(self):
      with self.assertRaises(ValueError):
          parse_positive("0")
      with self.assertRaises(ValueError):
          parse_positive("abc")

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestParse)
res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
print("OK" if res.wasSuccessful() else "FAIL")
````

* **\[Hard\] Table-Driven Test Runner:** Write `grade(score: int) -> str` (`>=90:A`, `>=75:B`, `>=50:C`, else `F`; raise `ValueError` outside `0..100`). Run a table-driven list of `(input_score, expected_grade)` test cases `(100,'A'), (90,'A'), (89,'B'), (75,'B'), (50,'C'), (49,'F'), (0,'F')` and print `PASSED <count>/<total>`. *(Input: No input. Output: `PASSED 7/7`. Constraints: Test all boundary transitions.)*
  * Sample 1: Input `(none)` -> Output `PASSED 7/7`
  * Sample 2: Input `(no stdin)` -> Output `PASSED 7/7`
  * *Hints:* Loop `for sc, exp in cases:` and increment `passed` when `grade(sc) == exp`.

  ```python
  
  ```

def grade(score: int) -> str: if not (0 <= score <= 100): raise ValueError("Out of range") if score >= 90: return "A" if score >= 75: return "B" if score >= 50: return "C" return "F"

cases = \[(100, "A"), (90, "A"), (89, "B"), (75, "B"), (50, "C"), (49, "F"), (0, "F")\] passed = sum(1 for sc, exp in cases if grade(sc) == exp) print(f"PASSED {passed}/{len(cases)}")

````
**Debugging Drill (Spot & Fix the Bug):** This `unittest` test never detects a bug because `assertRaises` wasn't used as a context manager around the call!
```python
import unittest
class T(unittest.TestCase):
  def test_div(self):
      self.assertRaises(ZeroDivisionError, 1 / 0)
````

*Fix & Explanation:* Passing `1 / 0` directly evaluates it BEFORE `assertRaises` is even called, crashing the test instead of catching it.

### Section 5 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why should you avoid a bare `except:` block? — (A) It is slower than `if` | (B) It catches `KeyboardInterrupt`, `SystemExit`, and unintended programming bugs silently | (C) It only catches `ValueError` | (D) It is a SyntaxError in Python 3 *(Ans: **B** — Always catch specific exception classes like `ValueError` or `KeyError`.)*
2. Which file open mode appends new lines without erasing existing file content? — (A) 'r' | (B) 'w' | (C) 'a' | (D) 'x' *(Ans: **C** — `'a'` opens for appending at the end of the file, preserving existing content.)*
3. Why is `csv.DictReader` safer than `line.split(',')`? — (A) It handles quoted fields containing commas and maps columns by header name | (B) It converts all strings to integers automatically | (C) It compresses the CSV | (D) It removes duplicate rows *(Ans: **A** — `csv.DictReader` properly parses RFC 4180 quoted commas and returns keyed dicts.)*
4. Why shouldn't `assert` be used to enforce authentication or user-input validation? — (A) `assert` cannot compare strings | (B) `python -O` strips all `assert` statements at runtime | (C) `assert` only works inside `unittest` | (D) `assert` slows down loops *(Ans: **B** — Assertions are disabled under `-O`; use explicit `if ...: raise` for production validation.)*
5. How do `unittest` and `pytest` automatically discover test functions/methods? — (A) Any function inside `main()` | (B) Names starting with `test_` | (C) Functions with docstrings | (D) Alphabetical order *(Ans: **B** — Both frameworks look for functions/methods prefixed with `test_`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `with open(...) as f:` -> Guarantees file closure even on exceptions; `json.loads(s)` -> Parses a JSON string into Python objects; `repr(x)` -> Exposes hidden characters like trailing spaces or `\n`; `assertRaises(ValueError)` -> Verifies that invalid input raises `ValueError`
* *Lego Code-Block Puzzle:* Assemble the blocks to safely read and parse a JSON file with `pathlib` and error handling. (Correct block order: `[3, 1, 0, 2]`)

**Mini-Project — Persistent Task & Log File Manager (JSONL + Unit Tests):** Build a JSONL-backed CLI task manager with `pathlib` persistence, custom validation exceptions, `logging` diagnostics, and a `unittest` test suite.

* Store each task as one JSON object per line in `tasks.jsonl` using `with open(..., encoding='utf-8')`.
* Handle missing files and corrupt JSONL lines gracefully without crashing.
* Raise custom `TaskNotFoundError` and `ValueError` for invalid IDs or empty titles.
* Include a `unittest.TestCase` file verifying add, complete, corrupt-line recovery, and error paths.

## Track 2: Python Programming — Basic Certification Assessment (Sections 1–5)

*Passing Score: 80% · Time Limit: 35 mins*

* **PY-Q01 (Sec 1):** After `a = [1, 2]; b = a; a = [9]`, what is `b`? — (A) \[9\] | (B) \[1, 2\] | (C) None | (D) \[1, 2, 9\] *(Ans: **B** — Reassigning `a` rebinds only `a`; `b` still references `[1, 2]`.)*
* **PY-Q02 (Sec 1):** What does `-7 // 2` evaluate to in Python 3? — (A) -3 | (B) -3.5 | (C) -4 | (D) 3 *(Ans: **C** — Python floor division rounds toward negative infinity (`-3.5 -> -4`).)*
* **PY-Q03 (Sec 1):** What is `bool("False")` in Python? — (A) False | (B) True | (C) None | (D) ValueError *(Ans: **B** — Any non-empty string is truthy.)*
* **PY-Q04 (Sec 2):** Why does `if status == 200 or 201:` evaluate `True` even when `status == 500`? — (A) `201` is non-zero and always truthy | (B) `==` cannot compare ints | (C) `or` adds 200 and 201 | (D) SyntaxError *(Ans: **A** — It parses as `(status == 200) or (201)`; write `status in (200, 201)` instead.)*
* **PY-Q05 (Sec 2):** When does a `for` loop's `else:` block run? — (A) Only on empty iterables | (B) Whenever the loop exits via `break` | (C) Whenever the loop completes without hitting `break` | (D) Never *(Ans: **C** — Loop `else` runs if and only if no `break` terminated the loop.)*
* **PY-Q06 (Sec 2):** In Python 3.10+ `match-case`, what does `case ["set", k, v]:` do on `["set", "theme", "dark"]`? — (A) Raises TypeError | (B) Matches and binds `k='theme'`, `v='dark'` | (C) Requires a `break` statement | (D) Matches any 2-element list *(Ans: **B** — Sequence patterns match structure and bind capture variables in one step.)*
* **PY-Q07 (Sec 3):** What does `nums = [3, 1, 2]; res = nums.sort()` store in `res`? — (A) \[1, 2, 3\] | (B) \[3, 1, 2\] | (C) None | (D) True *(Ans: **C** — `list.sort()` mutates in place and returns `None`.)*
* **PY-Q08 (Sec 3):** Which syntax creates a valid 1-element tuple? — (A) (5) | (B) (5,) | (C) \[5,\] | (D) {5} *(Ans: **B** — A trailing comma `(5,)` is required for a 1-element tuple.)*
* **PY-Q09 (Sec 3):** After `m = [[0] * 2] * 2; m[0][0] = 7`, what is `m[1][0]`? — (A) 0 | (B) 7 | (C) None | (D) IndexError *(Ans: **B** — `* 2` duplicates references to the same inner list; use `[[0] * 2 for _ in range(2)]`.)*
* **PY-Q10 (Sec 4):** Why is `def f(x, bag=[]):` a classic Python pitfall? — (A) Lists cannot be default args | (B) The default list is created once at `def` time and shared across calls | (C) It raises `UnboundLocalError` | (D) It creates a shallow copy every call *(Ans: **B** — Use `bag=None` and initialize `if bag is None: bag = []` inside the function.)*
* **PY-Q11 (Sec 4):** What is Python's scope resolution order? — (A) Global -> Local -> Enclosing -> Built-in | (B) Local -> Enclosing -> Global -> Built-in | (C) Local -> Global -> Built-in -> Enclosing | (D) Built-in -> Global -> Enclosing -> Local *(Ans: **B** — Python resolves names in LEGB order: Local, Enclosing, Global, Built-in.)*
* **PY-Q12 (Sec 4):** What is `__name__` inside `utils.py` when another file runs `import utils`? — (A) "**main**" | (B) "utils" | (C) "**init**" | (D) None *(Ans: **B** — Only the top-level executed script has `__name__ == '__main__'`.)*
* **PY-Q13 (Sec 5):** Which block in `try`/`except`/`else`/`finally` runs ONLY when no exception occurred? — (A) `except` | (B) `else` | (C) `finally` | (D) `try` only *(Ans: **B** — `else:` runs strictly when `try:` succeeds without raising.)*
* **PY-Q14 (Sec 5):** Why is `with open(path, 'r', encoding='utf-8') as f:` best practice? — (A) It parses JSON automatically | (B) It guarantees the file is closed even if an exception occurs and avoids encoding mismatches | (C) It makes files read-only permanently | (D) It disables `FileNotFoundError` *(Ans: **B** — Context managers guarantee cleanup and explicit UTF-8 prevents cross-platform encoding bugs.)*
* **PY-Q15 (Sec 5):** How do you verify in `unittest` that calling `parse(-1)` raises `ValueError`? — (A) `self.assertEqual(parse(-1), ValueError)` | (B) `with self.assertRaises(ValueError): parse(-1)` | (C) `assert parse(-1) == ValueError` | (D) `try: parse(-1)` *(Ans: **B** — `with self.assertRaises(ValueError):` passes only if `ValueError` is raised inside the block.)*

## Mid-Course Capstone: Personal Expense Tracker CLI (JSON-Backed & Tested)

*Unlocks: Python Programming — Foundation / Basic Certification · Est. Time: 150 mins*

Build a production-clean, modular Personal Expense Tracker CLI that persists expenses to JSON/JSONL, generates monthly category analytics, exports CSV reports, validates all inputs with custom exceptions, and ships with an automated `unittest` suite.

**Project Files & Architecture:**

* models.py — Type-annotated expense validation (`ExpenseValidationError`, amount/date/category checks)
* storage.py — Safe `pathlib` + `with open(..., encoding='utf-8')` JSON persistence & CSV export (`csv.DictWriter`)
* analytics.py — Pure functions for category totals, monthly summaries, top-K expenses (`Counter` & `sorted` with `lambda`)
* cli.py — `match-case` command router guarded by `if __name__ == '__main__':`
* test_tracker.py — Automated `unittest` suite covering happy paths, boundaries, corrupt-file recovery, and exceptions

**Core Requirements:**

* Commands: `add <date> <category> <amount> <note>`, `list`, `summary`, `top <k>`, `export <csv_path>`, `quit`.
* Validate ISO dates (`datetime.date.fromisoformat`) and positive amounts, raising custom exceptions on invalid input.
* Persist records atomically in UTF-8 JSON and recover cleanly if the storage file does not yet exist.
* Full Python 3.10+ type annotations (`list[dict[str, object]]`, `dict[str, float]`, `float | None`) with zero mutable default bugs.
* At least 8 passing unit tests covering calculation accuracy, CSV export, and `assertRaises` error cases.

| Grading Criterion | Weight |
| :--- | :---: |
| Clean Modular Architecture, Type Hints & PEP 8 Compliance | 20% |
| Data Structures, Analytics Accuracy & Pure Functions | 25% |
| Safe UTF-8 JSON/CSV File I/O & Context Managers | 20% |
| Defensive Error Handling & Custom Exceptions | 15% |
| Automated Unit Test Coverage (`unittest`) | 20% |

## Plain-Language Glossary (Sections 1–5)

| Term | Definition | First Seen |
| :--- | :--- | :---: |
| **`**kwargs`** | Packs arbitrary extra keyword arguments into a `dict`. | `PY-4.2` |
| **`*args`** | Packs arbitrary extra positional arguments into a `tuple`. | `PY-4.2` |
| **`__name__ == '__main__'` Guard** | Ensures CLI/demo code runs only when the file is executed directly, not when imported. | `PY-4.7` |
| **`append()` vs `extend()`** | `append(x)` adds `x` as a single element; `extend(it)` appends every element from iterable `it`. | `PY-3.2` |
| **`assertRaises` / `pytest.raises`** | Context manager that passes ONLY if the block raises the specified exception type. | `PY-5.6` |
| **`break`** | Immediately terminates the innermost enclosing loop. | `PY-2.5` |
| **`collections.Counter`** | Dict subclass that counts hashable items automatically and supports `.most_common(k)`. | `PY-4.7` |
| **`continue`** | Skips the rest of the current iteration and starts the next iteration. | `PY-2.5` |
| **`csv.DictReader`** | Parses each CSV row into a dictionary keyed by header column names, respecting quotes and escapes. | `PY-5.4` |
| **`dict.get(key, default)`** | Returns the value for `key` if present, or `default` without raising `KeyError`. | `PY-3.5` |
| **`enumerate()`** | Built-in that yields `(index, item)` tuples while iterating. | `PY-2.3` |
| **`finally` Block** | Cleanup block guaranteed to run regardless of whether `try` succeeded or raised an exception. | `PY-5.1` |
| **`frozenset`** | An immutable version of `set` that can itself be a dict key or element of another set. | `PY-3.4` |
| **`logging` Module** | Standard library framework with severity levels (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`). | `PY-5.5` |
| **`math.isclose()`** | Compares two floats safely within relative/absolute tolerance instead of fragile `==`. | `PY-4.7` |
| **`nonlocal`** | Declares that a name inside a nested function refers to a variable in the nearest enclosing function scope. | `PY-4.3` |
| **`pass`** | A null no-op statement used as a syntactic placeholder. | `PY-2.5` |
| **`pathlib.Path`** | Modern object-oriented standard library API for cross-platform filesystem paths. | `PY-5.3` |
| **`repr()`** | Returns an unambiguous developer representation exposing quotes, tabs, and trailing newlines. | `PY-5.5` |
| **`sort()` vs `sorted()`** | `list.sort()` sorts in place and returns `None`; `sorted(it)` returns a brand-new sorted list. | `PY-3.2` |
| **`str.join()`** | Concatenates an iterable of strings in $O(n)$ total time using the receiver string as separator. | `PY-3.1` |
| **`zip()`** | Built-in that pairs elements from multiple iterables side by side. | `PY-2.3` |
| **Aliasing** | Two or more names referencing the exact same mutable object in memory. | `PY-3.6` |
| **Arbitrary-Precision Integer** | Python's `int` grows dynamically in memory so it never overflows fixed 32- or 64-bit limits. | `PY-1.3` |
| **Arrange-Act-Assert (AAA)** | Three-part test structure: set up inputs, invoke target function, assert expected outcome. | `PY-5.6` |
| **Base Case** | The terminating condition that returns directly without making another recursive call. | `PY-4.5` |
| **Bytecode** | An intermediate, platform-independent instruction set generated from Python source code before execution. | `PY-1.1` |
| **Call Stack Frame** | Memory frame holding a function call's local variables and return address. | `PY-4.5` |
| **Chained Comparison** | Writing `a < b < c` as a clean equivalent to `(a < b) and (b < c)`. | `PY-1.5` |
| **Closure** | An inner function that remembers and accesses variables from its enclosing scope after the outer function returns. | `PY-4.3` |
| **Conditional Expression in Comprehension** | Filter goes at the right (`if cond`); value transform goes at the left (`a if cond else b`). | `PY-3.7` |
| **Context Manager (`with`)** | Automatically runs setup (`__enter__`) and guaranteed cleanup (`__exit__`, e.g., closing a file). | `PY-5.3` |
| **Custom Exception** | A user-defined class inheriting from `Exception` that represents a specific domain failure. | `PY-5.2` |
| **Deep Copy (`copy.deepcopy`)** | Recursively duplicates the container and every nested object inside it. | `PY-3.6` |
| **Dict Comprehension** | Builds a dictionary via `{k_expr: v_expr for item in iterable}`. | `PY-3.7` |
| \*\*Dict Merge (\` | \`)\*\* | Creates a new dict combining two dicts, with right-hand keys overriding left-hand keys. |
| **Docstring** | A triple-quoted string literal documenting a module, class, or function, stored in `__doc__`. | `PY-1.6` |
| **Dynamic Typing** | Types belong to objects at runtime, not to variable names, so a name can be rebound to any type. | `PY-1.2` |
| **EAFP** | 'Easier to Ask Forgiveness than Permission'—idiomatic Python style that tries an operation and catches specific exceptions. | `PY-5.1` |
| **Euclidean Algorithm** | Repeatedly replacing `(a, b)` with `(b, a % b)` until `b == 0` to find the greatest common divisor. | `PY-2.6` |
| **Exception** | An object raised at runtime when an error interrupts normal control flow (e.g., `ValueError`, `KeyError`). | `PY-5.1` |
| **Exception Chaining (`raise ... from e`)** | Links a newly raised exception to its original underlying cause in the traceback. | `PY-5.2` |
| **f-String** | A formatted string literal prefixed with `f` that evaluates `{}` expressions inline. | `PY-1.4` |
| **Fail Fast** | Validating inputs at function entry and raising immediately rather than letting corrupt data propagate. | `PY-5.2` |
| **Floating-Point Precision** | Binary representation of decimals can introduce tiny rounding errors like `0.30000000000000004`. | `PY-1.3` |
| **Floor Division (`//`)** | Divides and rounds down toward negative infinity. | `PY-1.5` |
| **Format Specifier** | Formatting rules after `:` inside `{}` (e.g., `,.2f` for comma-separated 2-decimal floats). | `PY-1.4` |
| **Guard (`if` in `case`)** | An extra boolean condition attached to a `case` pattern. | `PY-2.2` |
| **Guard Clause** | An early conditional check that handles edge cases upfront to avoid deep nesting. | `PY-2.1` |
| **Hash Lookup ($O(1)$)** | Constant-time average membership check using the element's hash value. | `PY-3.4` |
| **Hashable** | An immutable object whose hash never changes, allowing it to serve as a dict key or set member. | `PY-3.3` |
| **Higher-Order Function** | A function that accepts another function as an argument or returns one. | `PY-4.4` |
| **Identity (`id()`)** | A unique integer representing an object's identity in memory during its lifetime. | `PY-1.2` |
| **Immutability** | An object whose contents cannot be modified after creation; operations produce new objects. | `PY-3.1` |
| **Implicit `None` Return** | Any Python function that omits `return` automatically returns `None`. | `PY-4.1` |
| **In-Place Mutation** | Modifying the existing list object directly (returning `None`) rather than creating a new list. | `PY-3.2` |
| **Indentation Block** | A group of statements indented by the same number of spaces under a header ending in a colon (`:`). | `PY-1.1` |
| **Infinite Loop** | A loop whose termination condition never becomes falsy. | `PY-2.4` |
| **Iterable** | Any Python object capable of returning its members one at a time in a `for` loop. | `PY-2.3` |
| **JSON Serialization (`json.dumps`)** | Converting Python dicts/lists/primitives into a valid UTF-8 JSON string. | `PY-5.4` |
| **JSONL (JSON Lines)** | A newline-delimited format where every line is a standalone JSON object for $O(1)$-memory streaming. | `PY-5.4` |
| **Key Function (`key=`)** | A callable applied to each item to produce its comparison key during sorting or `min`/`max`. | `PY-4.4` |
| **Key-Value Mapping** | Associating unique hashable keys with arbitrary values in a hash table. | `PY-3.5` |
| **Keyword Argument (`sep`/`end`)** | Named parameters passed to `print()` to customize item separators and line endings. | `PY-1.4` |
| **Lambda Function** | An anonymous, single-expression inline function written as `lambda x: expr`. | `PY-4.4` |
| **LEGB Rule** | Python's four-level name lookup order: Local, Enclosing, Global, Built-in. | `PY-4.3` |
| **List Comprehension** | Compact syntax `[transform(x) for x in iterable if predicate(x)]` that builds a new list. | `PY-3.7` |
| **Loop `else` Clause** | A block after `for`/`while` that executes only when the loop completes without `break`. | `PY-2.4` |
| **Loop Invariant** | A property that holds true before and after every iteration of a loop. | `PY-2.6` |
| **Memoization (`@lru_cache`)** | Caching function return values by arguments to avoid repeating identical recursive calls. | `PY-4.5` |
| **Mutable Default Trap** | Using `[]` or `{}` as a default parameter causes state to leak across separate calls. | `PY-4.2` |
| **NoneType** | The type of the singleton `None`, representing 'no value' or 'not set'. | `PY-1.3` |
| **Object Binding** | Associating a variable name (reference) with an object in memory without copying the object. | `PY-1.2` |
| **Parameter vs. Argument** | A parameter is the variable in `def`; an argument is the actual value passed at the call site. | `PY-4.1` |
| **Pattern Matching (`match-case`)** | Branching construct that matches both values and data shapes without fall-through. | `PY-2.2` |
| **PEP 8** | Python Enhancement Proposal 8—the official style guide for readable Python code. | `PY-1.6` |
| **Pure Function** | A function whose output depends solely on its inputs with no hidden external side effects. | `PY-4.1` |
| **Pyodide** | A WebAssembly port of CPython that runs real Python 3 code directly inside the browser sandbox. | `PY-1.1` |
| **Regression Test** | An automated test added after fixing a bug so that exact bug can never silently return. | `PY-5.6` |
| **Self-Documenting f-String (`f"{x=}"`)** | Prints both the expression name and its evaluated value for rapid debugging. | `PY-1.6` |
| **Sentinel Value** | A special input value (like `-1` or `"quit"`) that signals a loop to stop. | `PY-2.4` |
| **Set Algebra** | Union (\` | `), intersection (`&`), difference (`-`), and symmetric difference (`^\`). |
| **Shallow Copy** | Copies the outer container only; inner nested references remain shared. | `PY-3.6` |
| **Short-Circuit Evaluation** | Stopping evaluation of `and`/`or` as soon as the outcome is guaranteed. | `PY-1.5` |
| **Singleton Tuple** | A 1-element tuple written with a mandatory trailing comma like `(x,)`. | `PY-3.3` |
| **Slicing (`[start:stop:step]`)** | Extracting a subsequence from `start` up to (excluding) `stop`, advancing by `step`. | `PY-3.1` |
| **Square-Root Bound** | Checking divisors only while `d * d <= n` because any factor above $\sqrt{n}$ pairs with one below $\sqrt{n}$. | `PY-2.6` |
| **Starred Unpacking (`*rest`)** | Captures zero or more remaining items into a list during assignment unpacking. | `PY-3.3` |
| **Static Type Checker** | External tool (like `mypy` or `pyright`) that catches type mismatches before running code. | `PY-4.6` |
| **Ternary Expression** | A one-line conditional expression: `a if condition else b`. | `PY-2.1` |
| **Traceback** | The call-stack report printed on an uncaught exception, read bottom-up from the failure site. | `PY-5.5` |
| **Truthiness** | How non-boolean values evaluate to `True` or `False` in conditions (e.g., empty containers are falsy). | `PY-2.1` |
| **Type Annotation / Hint** | Metadata declaring expected parameter, variable, and return types for static analysis and IDE tooling. | `PY-4.6` |
| \*\*Union Type (\`X | None\`)\*\* | Indicates a value may be type `X` or `None` (modern equivalent of `Optional[X]`). |
| **UTF-8 Encoding** | Universal text encoding that prevents platform-specific `UnicodeDecodeError` bugs. | `PY-5.3` |
| **Wildcard Pattern (`_`)** | Matches anything without binding a variable; used as the default fallback case. | `PY-2.2` |