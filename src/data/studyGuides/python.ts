import type { StudyGuide } from './types';

export const PYTHON_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'python',
  title: 'Python Complete Study Guide',
  summary:
    'Quick revision sheet covering core Python syntax, functions, OOP, iterators/generators, decorators, and defensive JSON/numeric checks.',
  sections: [
    {
      heading: 'Core Syntax & Built-In Collections Cheat-Sheet',
      bullets: [
        'Variables bind names to objects; wrap text in quotes (`"CodeViz"`) so Python does not treat words as variable names.',
        'Use `=` for assignment and `==` for equality; repeat full comparisons (`x == 1 or x == 2`), never `x == 1 or 2`.',
        '`range(1, n)` stops at `n - 1`—use `range(1, n + 1)` when `n` itself must be included.',
        'Lists (`[]`) keep insertion order and can be mutated; tuples (`()`) are fixed; dicts (`{k: v}`) give fast key lookups; sets (`set()`) store unique items.',
      ],
      codeSnippet: `nums = [10, 20, 30]
squares = [x * x for x in nums if x > 10]  # [400, 900]
counts = {"apples": 2, "bananas": 5}
for name, qty in counts.items():
    print(f"{name}: {qty}")`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-7', 'py-1', 'py-11', 'py-15', 'py-17'],
    },
    {
      heading: 'Functions, Scope & Safe File Handling',
      bullets: [
        'A function without an explicit `return` statement implicitly returns `None`.',
        'Prefer returning a new list or value instead of mutating a caller’s list in place unless mutation is explicitly expected.',
        'Import only the names you need (`from math import isclose`) rather than wildcard imports (`from math import *`).',
        'Always open files with a `with open(...) as f:` context manager so the file closes automatically even if an exception occurs.',
      ],
      codeSnippet: `def read_nonempty_lines(path: str) -> list[str]:
    with open(path, "r", encoding="utf-8") as f:
        return [line.strip() for line in f if line.strip()]`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-9', 'py-3', 'py-20', 'py-21'],
    },
    {
      heading: 'Object-Oriented Basics (`class`, `__init__`, `self`)',
      bullets: [
        'By convention, an ordinary instance method names its first parameter `self`; Python passes the object calling the method into that first parameter.',
        'Assign per-object data inside `__init__` on `self` (for example, `self.balance = balance`), not as a shared class-level attribute.',
        'Keep methods focused: validate inputs early and raise a clear `ValueError` instead of leaving an object in a broken state.',
      ],
      codeSnippet: `class Wallet:
    def __init__(self, balance: float) -> None:
        if balance < 0:
            raise ValueError("balance cannot be negative")
        self.balance = balance

    def spend(self, amount: float) -> float:
        self.balance -= amount
        return self.balance`,
      codeLanguage: 'python',
      relatedLessonIds: ['py-24', 'py-25'],
    },
    {
      heading: 'Iterators, Generators & Lazy Evaluation',
      steps: [
        'An **Iterable** (like a `list` or `str`) can hand out a fresh **Iterator** each time you call `iter(obj)`.',
        'An **Iterator** is a one-pass cursor moving monotonically forward via `next(it)` until `StopIteration`; once exhausted, it stays empty.',
        'A **Generator** uses `yield` to pause its local state and produce one item per `next()` call (**Lazy Evaluation**), saving memory on large streams.',
        'Never return a generator tied to a file opened inside `with open(...)`: consume it inside the `with` block or accept an open iterable.',
      ],
      codeSnippet: `def stream_positive(values):
    for v in values:
        if v > 0:
            yield v`,
      codeLanguage: 'python',
      relatedLessonIds: ['python-add-01', 'python-add-02', 'python-add-03'],
    },
    {
      heading: 'Decorators, Closures & Observability',
      bullets: [
        'A **Decorator** (`@name`) receives a **Callable** and returns a callable with extra behaviour; a function-based decorator often uses a **Closure** to remember the wrapped function.',
        'Forward `*args, **kwargs` and `return` the inner call’s result—forgetting `return` silently turns every decorated call into `None`.',
        'Use `@functools.wraps(fn)` on the wrapper so introspection tools still see the original function’s `__name__` and docstring.',
        'For **Observability** (timing/logging), use `try ... finally` so metrics still record on errors without swallowing exceptions.',
      ],
      codeSnippet: `import functools, time

def timed(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            elapsed = time.perf_counter() - start
            print(f"{fn.__name__} took {elapsed:.4f}s")
    return wrapper`,
      codeLanguage: 'python',
      relatedLessonIds: ['python-add-04', 'python-add-05', 'python-add-06'],
    },
    {
      heading: 'Common Pitfalls & Defensive JSON / Numeric Checks',
      bullets: [
        'Never mix `int` and `str` with `+`; convert explicitly (`str(1)`) or use f-strings.',
        'Never write bare `except:`; catch specific exceptions like `ValueError` or `json.JSONDecodeError` so typos and `KeyboardInterrupt` are not hidden.',
        'Do not use list comprehensions for side effects like `[print(x) for x in items]`—that builds a throwaway list of `None`s.',
        'In **JSONL** pipelines and adversarial input checks: `isinstance(True, int)` is `True` in Python, so reject `bool` explicitly (`not isinstance(v, bool)`), reject non-finite floats (`math.isfinite(v)`), and compare floats with `math.isclose`.',
      ],
      relatedLessonIds: ['py-4', 'py-19', 'python-add-07', 'python-add-08', 'python-add-09'],
    },
  ],
};
