import type { StudyGuide } from './types';

export const PYTHON_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'python',
  title: 'Python Complete Study Guide (Sections 1–11)',
  summary:
    'Complete 11-section revision sheet with syntax cheat sheets, worked input-to-output examples, common pitfalls, and runnable Pyodide mini-project checkpoints.',
  sections: [
    {
      heading: 'Section 1 — First Programs, Object Binding & Input Conversion',
      bullets: [
        'Quick Syntax: `name = "Aarav"`, `age = int(input())`, `print(f"{name} -> {age + 1}")`.',
        'Variables bind names to typed objects; wrap literal text in quotes (`"CodeViz"`) so Python does not treat words as variable names.',
        'Worked Example: `qty = "4"` -> `int(qty) * 3` converts `"4"` (`str`) to `4` (`int`) and outputs `12` instead of `"444"`.',
        'Common Pitfall: Mixing `str` and `int` with `+` raises `TypeError`; use `f"Age: {age}"` or `str(age)`.',
      ],
      codeSnippet: `name = "Maya"
qty = int("3")
print(f"{name} ordered {qty} items")  # Maya ordered 3 items`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-7', 'py-1', 'py-11'],
    },
    {
      heading: 'Section 2 — Operators, Truthiness & Decisions',
      bullets: [
        'Quick Syntax: `hours = mins // 60`, `rem = mins % 60`, `if cond: ... elif other: ... else: ...`.',
        'Use `=` for assignment and `==` for equality; repeat full comparisons (`x == 1 or x == 2`), never `x == 1 or 2`.',
        'Worked Example: `shipping_fee(150, True)` -> `is_member or subtotal >= 500` short-circuits on `is_member == True` and returns `0`.',
        'Common Pitfall: Ordering a broad `elif subtotal >= 200:` before `if subtotal >= 500:` hides the `500+` tier.',
      ],
      codeSnippet: `mins = 135
hours, rem = mins // 60, mins % 60  # (2, 15)
tier = "free" if (hours >= 2 or rem == 0) else "standard"`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-12', 'py-13', 'py-8'],
    },
    {
      heading: 'Section 3 — Loops, range() & Immutable Strings',
      bullets: [
        'Quick Syntax: `for n in range(step, limit + 1, step):`, `raw.strip().lower().replace(" ", "_")`.',
        '`range(a, b)` stops at `b - 1`; pass `b + 1` when the upper bound must be included.',
        'Worked Example: `raw = "  Aarav Dev  "` -> `.strip().lower().replace(" ", "_")` creates a new string `"aarav_dev"`, leaving `raw` unchanged.',
        'Common Pitfall: Calling `s.upper()` without reassigning does nothing because Python strings are immutable.',
      ],
      codeSnippet: `total = 0
for n in range(3, 10, 3):  # 3, 6, 9
    total += n
print(total)  # 18`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-2', 'py-4', 'py-14', 'py-15'],
    },
    {
      heading: 'Section 4 — Collections & Mini-Project: CLI Expense Aggregator',
      bullets: [
        'Quick Syntax: `seen = set()`, `totals[cat] = round(totals.get(cat, 0.0) + amt, 2)`, `for k, v in totals.items():`.',
        'Lists (`[]`) are ordered and mutable; tuples (`()`) are fixed; sets (`set()`) store unique keys; dicts (`{k: v}`) map keys to values.',
        'Worked Example: `[("food", 12.5), ("bus", 3.0), ("food", 7.25)]` -> `totals.get("food", 0.0)` starts at `0.0`, adds `12.5`, then `7.25` -> `{"food": 19.75, "bus": 3.0}`.',
        'Mini-Project Checkpoint (Pyodide): Build an Expense Aggregator that deduplicates categories in order, sums totals with `dict.get()`, and prints a sorted receipt summary.',
      ],
      codeSnippet: `entries = [("food", 12.5), ("bus", 3.0), ("food", 7.25)]
totals = {}
for cat, amt in entries:
    totals[cat] = round(totals.get(cat, 0.0) + amt, 2)
print(totals)  # {'food': 19.75, 'bus': 3.0}`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-16', 'py-17', 'py-18'],
    },
    {
      heading: 'Section 5 — Functions, Scope & Aliasing vs Copying',
      bullets: [
        'Quick Syntax: `def clamp(v, low=0, high=100): return max(low, min(high, v))`, `new_list = [*old_list, item]`.',
        'A function without an explicit `return` statement implicitly returns `None`.',
        'Worked Example: `b = a; b.append(3)` mutates the shared list visible through `a`, whereas `b = [*a, 3]` creates a new list object leaving `a` untouched.',
        'Common Pitfall: Using a mutable default argument like `def f(items=[]):` shares one list across calls; use `items=None` instead.',
      ],
      codeSnippet: `def append_copy(history, entry):
    return [*history, entry]

orig = ["init"]
updated = append_copy(orig, "save")
print(orig, updated)  # ['init'] ['init', 'save']`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-9', 'py-3', 'py-19'],
    },
    {
      heading: 'Section 6 — Errors, Comprehensions & Mini-Project: Safe CSV/JSONL Parser',
      bullets: [
        'Quick Syntax: `try: ... except ValueError: ...`, `[name.strip() for name, v in pairs if v > 0]`.',
        'Always open files with `with open(path, encoding="utf-8") as f:` so handles close even when exceptions occur.',
        'Worked Example: `parse_int_or_default("abc", -1)` hits `ValueError` inside `int("abc")` and returns `-1` cleanly without crashing.',
        'Mini-Project Checkpoint (Pyodide): Parse raw CSV/JSONL lines, skip malformed rows with targeted `except (ValueError, json.JSONDecodeError):`, and filter positive entries via comprehension.',
      ],
      codeSnippet: `def safe_ints(tokens):
    out = []
    for tok in tokens:
        try:
            out.append(int(tok.strip()))
        except ValueError:
            continue
    return out
print(safe_ints([" 10 ", "bad", "25"]))  # [10, 25]`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-20', 'py-21', 'py-22'],
    },
    {
      heading: 'Section 7 — Object-Oriented Python (class, __init__, self)',
      bullets: [
        'Quick Syntax: `class Box: def __init__(self, value=0): self.value = value`.',
        'Assign per-instance attributes on `self` inside `__init__` so instances never share mutable state accidentally.',
        'Worked Example: `c = CounterBox(5)` binds `c.value = 5`; `c.inc(3)` updates `self.value` to `8` while a second `CounterBox()` stays at `0`.',
        'Common Pitfall: Forgetting `self` as the first parameter of an instance method raises `TypeError` when called on an object.',
      ],
      codeSnippet: `class TaskItem:
    def __init__(self, title, done=False):
        self.title = title
        self.done = done
    def mark_done(self):
        self.done = True
    def summary(self):
        return f"[{'x' if self.done else ' '}] {self.title}"`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-23', 'py-24', 'py-25'],
    },
    {
      heading: 'Section 8 — Recursion, Search & Mini-Project: Recursive Tree/Directory Size',
      bullets: [
        'Quick Syntax: `if not nums: return 0`, `return nums[0] + recursive_sum(nums[1:])`.',
        'Every recursive function needs a reachable **base case** that returns directly and a **recursive step** that shrinks the input.',
        'Worked Example: `recursive_sum([2, 5, 3])` -> `2 + (5 + (3 + 0))` unwinds from the `[] -> 0` base case to `10`.',
        'Mini-Project Checkpoint (Pyodide): Model nested folders as dicts (`{"a.py": 120, "sub": {"b.py": 80}}`) and write a recursive size calculator summing all integer file sizes.',
      ],
      codeSnippet: `def folder_size(node):
    if isinstance(node, int):
        return node
    return sum(folder_size(child) for child in node.values())

tree = {"main.py": 120, "utils": {"helpers.py": 80, "io.py": 50}}
print(folder_size(tree))  # 250`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-10', 'py-5', 'py-6', 'py-26', 'py-27'],
    },
    {
      heading: 'Section 9 — Iterators, Generators & Lazy Pipelines',
      steps: [
        'Quick Syntax: `it = iter(seq)`, `next(it, default)`, `def gen(): yield value`, `(x * x for x in nums if x > 0)`.',
        'An **Iterator** is a one-pass cursor moving forward until `StopIteration`; once exhausted, it stays empty.',
        'Worked Example: `g = running_totals([2, 5, -1])` yields `2` on first `next(g)`, pauses its local `acc`, then yields `7` and `6` on demand.',
        'Common Pitfall: Returning a generator tied to a file opened inside `with open(...)` fails once the `with` block closes the file.',
      ],
      codeSnippet: `def running_totals(nums):
    acc = 0
    for n in nums:
        acc += n
        yield acc
print(list(running_totals([2, 5, -1, 4])))  # [2, 7, 6, 10]`,
      codeLanguage: 'python',
      relatedLessonIds: ['python-add-01', 'python-add-02', 'python-add-03'],
    },
    {
      heading: 'Section 10 — Closures, Decorators & Metadata Preservation',
      bullets: [
        'Quick Syntax: `@functools.wraps(fn)` on `def wrapper(*args, **kwargs): return fn(*args, **kwargs)`.',
        'A **Closure** remembers variables from its enclosing function scope; a **Decorator** wraps a callable without changing its call signature.',
        'Worked Example: `call_counter(add)` sets `wrapper.calls = 0`; each `add(2, 3)` increments `wrapper.calls` and returns `5` while `add.__name__` remains `"add"`.',
        'Common Pitfall: Calling `fn(*args, **kwargs)` inside a wrapper without `return` silently turns every decorated result into `None`.',
      ],
      codeSnippet: `from functools import wraps
def call_counter(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return fn(*args, **kwargs)
    wrapper.calls = 0
    return wrapper`,
      codeLanguage: 'python',
      relatedLessonIds: ['python-add-04', 'python-add-05', 'python-add-06'],
    },
    {
      heading: 'Section 11 — JSONL Validation & Mini-Project: Event Pipeline Validator',
      bullets: [
        'Quick Syntax: `isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)`, `json.dumps(summary, sort_keys=True)`.',
        'In Python, `isinstance(True, int)` is `True`, so numeric validators must explicitly reject `bool` and non-finite `NaN`/`Infinity` values.',
        'Worked Example: `{"category":"x","amount":true}` parses as valid JSON, then fails `not isinstance(amount, bool)` so booleans never corrupt numeric sums.',
        'Mini-Project Checkpoint (Pyodide): Combine a generator validator, per-category aggregator, `math.isclose()` assertions, and deterministic `json.dumps(..., sort_keys=True)` output.',
      ],
      codeSnippet: `import json, math
def is_valid_amount(val):
    return isinstance(val, (int, float)) and not isinstance(val, bool) and math.isfinite(val)

print(is_valid_amount(12.5), is_valid_amount(True))  # True False`,
      codeLanguage: 'python',
      relatedLessonIds: ['python-add-07', 'python-add-08', 'python-add-09'],
    },
  ],
};
