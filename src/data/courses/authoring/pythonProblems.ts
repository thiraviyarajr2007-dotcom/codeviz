import type { CodingProblem } from '../../curriculumTypes';

/**
 * Coding problems for src/data/courses/authoring/pythonAdditions.ts (9 lessons -> py-p41..py-p49).
 * Lesson mapping:
 *   python-add-01 -> py-p41
 *   python-add-02 -> py-p42
 *   python-add-03 -> py-p43
 *   python-add-04 -> py-p44
 *   python-add-05 -> py-p45
 *   python-add-06 -> py-p46
 *   python-add-07 -> py-p47
 *   python-add-08 -> py-p48
 *   python-add-09 -> py-p49
 */
export const PYTHON_ADDITION_PROBLEMS: CodingProblem[] = [
  {
    id: 'py-p41',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m1',
    title: 'Take Next N Items from an Iterator',
    difficulty: 'Easy',
    concepts: ['iter()', 'next()', 'StopIteration', 'One-pass state'],
    statement:
      'Write `take_n(it, n)` that pulls up to `n` items from an existing iterator `it` and returns them in a list without resetting `it`. If `it` exhausts early, stop cleanly without raising `StopIteration`.',
    inputDescription: 'An iterator `it` and a non-negative integer `n`.',
    outputDescription: 'A list of at most `n` items consumed from `it`.',
    constraints: ['`n >= 0`', 'Do not convert the entire iterator to a list first', 'Preserve remaining items in `it` for later calls'],
    samples: [
      {
        input: 'it = iter([4, 7, 9, 11]); take_n(it, 2), list(it)',
        output: '([4, 7], [9, 11])',
        explanation: 'Pulling 2 items advances the cursor past 4 and 7, leaving 9 and 11.',
      },
      {
        input: 'it = iter([5]); take_n(it, 3)',
        output: '[5]',
        explanation: 'The second `next(it)` hits `StopIteration`, which is handled cleanly.',
      },
    ],
    starterCode:
      'def take_n(it, n):\n    # Pull at most n items from iterator it\n    pass\n',
    hints: [
      'Loop `n` times and call `next(it)` inside a `try ... except StopIteration:` block.',
      'Alternatively, use `next(it, sentinel)` with a unique `object()` sentinel.',
    ],
    expectedSteps: [
      'Initialize an empty result list.',
      'Loop `n` times, calling `next(it)` on each step.',
      'Break out of the loop if `StopIteration` is raised, then return the list.',
    ],
    visualWalkthrough: [
      '`it = iter([4, 7, 9, 11])` starts before index 0.',
      'Step 1: `next(it)` yields `4` -> `out = [4]`.',
      'Step 2: `next(it)` yields `7` -> `out = [4, 7]`; `it` still holds `[9, 11]`.',
    ],
    referenceSolution:
      'def take_n(it, n):\n    out = []\n    for _ in range(n):\n        try:\n            out.append(next(it))\n        except StopIteration:\n            break\n    return out',
    edgeCases: [
      '`n == 0` returns `[]` without advancing `it`.',
      'An already-exhausted iterator returns `[]`.',
    ],
    completionCriteria: 'Passes partial consumption and early-exhaustion samples.',
  },
  {
    id: 'py-p42',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m1',
    title: 'Positive Fahrenheit Generator',
    difficulty: 'Easy',
    concepts: ['Generator functions', 'yield', 'Lazy filtering'],
    statement:
      'Write a generator function `positive_fahrenheit(readings)` that iterates over Celsius numbers in `readings`, skips values `<= 0`, and yields `c * 9 / 5 + 32` for each positive value.',
    inputDescription: 'An iterable of numeric Celsius readings.',
    outputDescription: 'A generator yielding converted Fahrenheit floats.',
    constraints: ['Must use `yield` (not return a full list)', 'Skip any reading `<= 0`'],
    samples: [
      {
        input: 'list(positive_fahrenheit([-2, 0, 10, 20]))',
        output: '[50.0, 68.0]',
        explanation: '-2 and 0 are skipped; 10 -> 50.0 and 20 -> 68.0.',
      },
      {
        input: 'list(positive_fahrenheit([]))',
        output: '[]',
        explanation: 'Empty input produces an exhausted generator.',
      },
    ],
    starterCode:
      'def positive_fahrenheit(readings):\n    # Yield c * 9 / 5 + 32 for each c > 0\n    pass\n',
    hints: [
      'Iterate `for c in readings:` and `if c <= 0: continue`.',
      'Use `yield c * 9 / 5 + 32`.',
    ],
    expectedSteps: [
      'Iterate over `readings` lazily.',
      'Skip non-positive values.',
      'Yield converted Fahrenheit values one at a time.',
    ],
    visualWalkthrough: [
      'Call `g = positive_fahrenheit([-2, 10, 20])` — body has not run yet.',
      'First `next(g)` skips `-2` and pauses at `yield 50.0`.',
      'Second `next(g)` resumes and pauses at `yield 68.0`.',
    ],
    referenceSolution:
      'def positive_fahrenheit(readings):\n    for c in readings:\n        if c <= 0:\n            continue\n        yield c * 9 / 5 + 32',
    edgeCases: [
      '`0` must be excluded (`c <= 0`).',
      'Calling the function without iterating should not consume `readings`.',
    ],
    completionCriteria: 'Generator yields expected Fahrenheit values lazily.',
  },
  {
    id: 'py-p43',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m1',
    title: 'First Positive Square in a Lazy Pipeline',
    difficulty: 'Easy',
    concepts: ['Generator expressions', 'next() default', 'Early exit'],
    statement:
      'Write `first_positive_square(nums)` using a generator expression so it returns the square of the first strictly positive number in `nums`, or `None` if no positive number exists, without squaring later elements.',
    inputDescription: 'An iterable of integers `nums`.',
    outputDescription: 'Integer square of the first positive element, or `None`.',
    constraints: ['Use a generator expression with `next(..., None)`', 'Do not build an intermediate list'],
    samples: [
      {
        input: 'first_positive_square([-3, 0, 4, 9])',
        output: '16',
        explanation: '-3 and 0 are skipped; 4 is the first positive number, so 16 is returned immediately.',
      },
      {
        input: 'first_positive_square([-5, -1, 0])',
        output: 'None',
        explanation: 'No element satisfies `n > 0`, so `next(..., None)` returns `None`.',
      },
    ],
    starterCode:
      'def first_positive_square(nums):\n    # Return the first n*n where n > 0, or None\n    pass\n',
    hints: [
      'Create `squares = (n * n for n in nums if n > 0)`.',
      'Return `next(squares, None)`.',
    ],
    expectedSteps: [
      'Construct a lazy generator expression filtering `n > 0`.',
      'Pull only one item with `next(squares, None)`.',
    ],
    visualWalkthrough: [
      '`-3` fails `n > 0`; `0` fails `n > 0`.',
      '`4` passes `n > 0` -> yields `16`; `9` is never pulled.',
    ],
    referenceSolution:
      'def first_positive_square(nums):\n    squares = (n * n for n in nums if n > 0)\n    return next(squares, None)',
    edgeCases: [
      'Empty iterable returns `None`.',
      'Works on single-pass iterators without exhausting items after the match.',
    ],
    completionCriteria: 'Returns first positive square or `None` lazily.',
  },
  {
    id: 'py-p44',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m2',
    title: 'Traceable Call Counter Decorator',
    difficulty: 'Medium',
    concepts: ['Decorators', 'Closures', 'Wrapper return value'],
    statement:
      'Write a decorator `count_calls(fn)` that wraps a single-argument function `fn`, tracks how many times it has been called on `wrapper.calls`, and returns `fn(x)` unchanged.',
    inputDescription: 'A callable `fn` taking one positional argument.',
    outputDescription: 'A wrapper function with attribute `.calls` initialized to `0` and incremented on every call.',
    constraints: ['Must return the wrapped function’s return value', 'Initialize `wrapper.calls = 0` at decoration time'],
    samples: [
      {
        input: '@count_calls\ndef double(x): return x * 2\n[double(3), double(5), double.calls]',
        output: '[6, 10, 2]',
        explanation: 'Each invocation increments `double.calls` and forwards the return value.',
      },
      {
        input: '@count_calls\ndef echo(x): return x\necho.calls',
        output: '0',
        explanation: 'Before any call, `.calls` is 0.',
      },
    ],
    starterCode:
      'def count_calls(fn):\n    def wrapper(x):\n        # TODO: increment wrapper.calls and return fn(x)\n        pass\n    wrapper.calls = 0\n    return wrapper\n',
    hints: [
      'Increment `wrapper.calls += 1` inside `wrapper` before returning `fn(x)`.',
      'Never forget `return fn(x)`, otherwise the decorated function returns `None`.',
    ],
    expectedSteps: [
      'Define `wrapper(x)` closing over `fn`.',
      'Set `wrapper.calls = 0` before returning `wrapper`.',
      'On each call, increment `wrapper.calls` and return `fn(x)`.',
    ],
    visualWalkthrough: [
      'At `@count_calls`, `double` is rebound to `wrapper`; `double.calls == 0`.',
      '`double(3)` increments `calls` to 1 and returns `6`.',
      '`double(5)` increments `calls` to 2 and returns `10`.',
    ],
    referenceSolution:
      'def count_calls(fn):\n    def wrapper(x):\n        wrapper.calls += 1\n        return fn(x)\n    wrapper.calls = 0\n    return wrapper',
    edgeCases: [
      'If `fn(x)` returns `0` or `None`, `wrapper` still increments `calls` and returns that exact value.',
    ],
    completionCriteria: 'Wrapper preserves return values and accurately counts calls.',
  },
  {
    id: 'py-p45',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m2',
    title: 'Parameterized Repeat Decorator with @wraps',
    difficulty: 'Medium',
    concepts: ['Decorator factories', '*args / **kwargs', 'functools.wraps'],
    statement:
      'Implement a parameterized decorator `repeat(times)` that runs the decorated function `times` times per call, forwards arbitrary `*args, **kwargs`, preserves metadata with `@wraps(fn)`, and returns the last call’s result.',
    inputDescription: 'Integer `times >= 1` passed to `repeat(times)`.',
    outputDescription: 'A decorator that returns a metadata-preserving wrapper.',
    constraints: ['Use `from functools import wraps`', 'Forward `*args, **kwargs`', 'Preserve `fn.__name__`'],
    samples: [
      {
        input: '@repeat(3)\ndef add_one(n): return n + 1\nadd_one(4), add_one.__name__',
        output: '(5, "add_one")',
        explanation: '`add_one(4)` runs 3 times and returns the last result `5`; `@wraps` keeps `__name__ == "add_one"`.',
      },
      {
        input: 'log = []\n@repeat(2)\ndef push(v, tag="ok"): log.append((v, tag)); return len(log)\npush(9, tag="x")',
        output: '2',
        explanation: 'Keyword arguments are forwarded on every repetition.',
      },
    ],
    starterCode:
      'from functools import wraps\n\ndef repeat(times):\n    # Return a decorator that calls fn(*args, **kwargs) `times` times\n    pass\n',
    hints: [
      'You need three nested functions: `repeat(times)` -> `decorate(fn)` -> `wrapper(*args, **kwargs)`.',
      'Put `@wraps(fn)` directly above `def wrapper(*args, **kwargs):`.',
    ],
    expectedSteps: [
      'Define `decorate(fn)` inside `repeat(times)`.',
      'Decorate `wrapper(*args, **kwargs)` with `@wraps(fn)`.',
      'Loop `times` times, storing `result = fn(*args, **kwargs)`, and return `result`.',
    ],
    visualWalkthrough: [
      '`repeat(2)` binds `times=2` and returns `decorate`.',
      '`decorate(fn)` binds `fn` and returns `wrapper` with copied metadata.',
      'Calling `wrapper(9, tag="x")` forwards both positional and keyword args twice.',
    ],
    referenceSolution:
      'from functools import wraps\n\ndef repeat(times):\n    def decorate(fn):\n        @wraps(fn)\n        def wrapper(*args, **kwargs):\n            result = None\n            for _ in range(times):\n                result = fn(*args, **kwargs)\n            return result\n        return wrapper\n    return decorate',
    edgeCases: [
      '`times == 0` returns `None` without calling `fn`.',
      'Functions with keyword-only arguments still work via `**kwargs`.',
    ],
    completionCriteria: 'Metadata is preserved and both positional and keyword args work.',
  },
  {
    id: 'py-p46',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m2',
    title: 'Exception-Safe Timing Recorder Decorator',
    difficulty: 'Medium',
    concepts: ['try/finally', 'perf_counter', 'Exception propagation'],
    statement:
      'Write `record_timing(log)` — a decorator factory taking a list `log` — so that every call appends `(fn.__name__, elapsed_seconds)` to `log` in a `finally` block, returning `fn`’s value on success and letting any exception propagate untouched.',
    inputDescription: 'A mutable list `log` to record `(name, elapsed)` tuples.',
    outputDescription: 'Decorator that records elapsed time on both normal return and exception paths.',
    constraints: ['Use `time.perf_counter` and `functools.wraps`', 'Do NOT catch/swallow exceptions'],
    samples: [
      {
        input: 'log = []\n@record_timing(log)\ndef div(a, b): return a / b\ndiv(10, 2), len(log), log[0][0]',
        output: '(5.0, 1, "div")',
        explanation: 'Normal call returns `5.0` and records `("div", elapsed)` in `log`.',
      },
      {
        input: 'log = []\n@record_timing(log)\ndef div(a, b): return a / b\n# calling div(1, 0) raises ZeroDivisionError, and len(log) becomes 1',
        output: 'ZeroDivisionError raised; len(log) == 1',
        explanation: '`finally` runs before `ZeroDivisionError` propagates.',
      },
    ],
    starterCode:
      'from functools import wraps\nfrom time import perf_counter\n\ndef record_timing(log):\n    def decorate(fn):\n        @wraps(fn)\n        def wrapper(*args, **kwargs):\n            # TODO: measure with perf_counter and append in finally\n            pass\n        return wrapper\n    return decorate\n',
    hints: [
      'Capture `start = perf_counter()` before `try:`.',
      'Inside `try:`, `return fn(*args, **kwargs)`. Inside `finally:`, `log.append((fn.__name__, perf_counter() - start))`.',
    ],
    expectedSteps: [
      'Record `start = perf_counter()`.',
      'Execute `return fn(*args, **kwargs)` inside `try`.',
      'Append `(fn.__name__, perf_counter() - start)` inside `finally`.',
    ],
    visualWalkthrough: [
      '`div(10, 2)` computes `5.0`, pauses return, runs `finally` to append to `log`, then returns `5.0`.',
      '`div(1, 0)` raises `ZeroDivisionError`, runs `finally` to append to `log`, then propagates `ZeroDivisionError`.',
    ],
    referenceSolution:
      'from functools import wraps\nfrom time import perf_counter\n\ndef record_timing(log):\n    def decorate(fn):\n        @wraps(fn)\n        def wrapper(*args, **kwargs):\n            start = perf_counter()\n            try:\n                return fn(*args, **kwargs)\n            finally:\n                log.append((fn.__name__, perf_counter() - start))\n        return wrapper\n    return decorate',
    edgeCases: [
      'Elapsed time is always `>= 0.0` because `perf_counter()` is monotonic.',
      'Original exception type and message are preserved.',
    ],
    completionCriteria: 'Records timing on both normal and raised paths without swallowing exceptions.',
  },
  {
    id: 'py-p47',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m3',
    title: 'Validate and Stream JSONL Events',
    difficulty: 'Medium',
    concepts: ['json.loads', 'Generators', 'bool vs int', 'math.isfinite'],
    statement:
      'Write a generator `valid_events(lines)` that reads JSON Lines strings and yields `(category, float(amount))` only for lines that decode to a `dict` with a non-empty string `category` (stripped) and a finite numeric `amount` (excluding `bool`). Skip blank, malformed, or invalid lines.',
    inputDescription: 'An iterable of strings `lines`.',
    outputDescription: 'Generator yielding `(str, float)` tuples.',
    constraints: ['Skip `json.JSONDecodeError` lines', 'Reject `bool` amounts (`isinstance(amount, bool)`)', 'Reject `NaN` / `inf` with `math.isfinite`'],
    samples: [
      {
        input: 'list(valid_events([\'{"category":" food ","amount":3}\', "{bad", \'{"category":"x","amount":true}\']))',
        output: '[("food", 3.0)]',
        explanation: 'Line 1 is trimmed and converted; line 2 fails JSON parse; line 3 is rejected because `bool` is an `int` subclass.',
      },
      {
        input: 'list(valid_events(["", \'{"category":"","amount":5}\', \'{"category":"a","amount":NaN}\']))',
        output: '[]',
        explanation: 'Blank lines, blank categories, and non-finite numbers are all skipped.',
      },
    ],
    starterCode:
      'import json\nimport math\n\ndef valid_events(lines):\n    # Yield (category.strip(), float(amount)) for valid JSON object lines\n    pass\n',
    hints: [
      'Check `if not line.strip(): continue`, then parse in `try: event = json.loads(line) except json.JSONDecodeError: continue`.',
      'Check `isinstance(event, dict)`, `isinstance(cat, str) and cat.strip()`, and `isinstance(amt, (int, float)) and not isinstance(amt, bool) and math.isfinite(amt)`.',
    ],
    expectedSteps: [
      'Skip blank lines and catch `JSONDecodeError`.',
      'Ensure decoded value is a `dict`.',
      'Validate non-empty `category` and finite non-bool `amount`, then `yield`.',
    ],
    visualWalkthrough: [
      '`\'{"category":" food ","amount":3}\'` -> passes all gates -> yields `("food", 3.0)`.',
      '`"{bad"` -> `JSONDecodeError` -> skipped.',
      '`"amount":true` -> `isinstance(True, bool)` is `True` -> skipped.',
    ],
    referenceSolution:
      'import json\nimport math\n\ndef valid_events(lines):\n    for line in lines:\n        if not line.strip():\n            continue\n        try:\n            event = json.loads(line)\n        except json.JSONDecodeError:\n            continue\n        if not isinstance(event, dict):\n            continue\n        category = event.get("category")\n        amount = event.get("amount")\n        if (\n            isinstance(category, str)\n            and category.strip()\n            and isinstance(amount, (int, float))\n            and not isinstance(amount, bool)\n            and math.isfinite(amount)\n        ):\n            yield category.strip(), float(amount)',
    edgeCases: [
      'JSON arrays like `"[1, 2]"` decode cleanly but are not `dict`, so they must be skipped.',
      'Negative finite numbers like `-2.5` are valid measurements.',
    ],
    completionCriteria: 'Filters out malformed JSON, non-dicts, booleans, and non-finite numbers.',
  },
  {
    id: 'py-p48',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m3',
    title: 'Aggregate Event Stream by Category',
    difficulty: 'Medium',
    concepts: ['dict.setdefault', 'Streaming aggregation', 'Single-pass fold'],
    statement:
      'Write `summarize_events(events)` that consumes a single-pass iterable of `(category, amount)` tuples and returns a `dict` mapping each `category` to `{"count": int, "total": float}`.',
    inputDescription: 'Iterable of `(category: str, amount: float)` pairs.',
    outputDescription: 'Dictionary `{category: {"count": count, "total": total}}`.',
    constraints: ['Consume `events` in a single pass', 'Initialize missing categories safely with `setdefault`'],
    samples: [
      {
        input: 'summarize_events(iter([("food", 3.0), ("transit", 4.0), ("food", 2.5)]))',
        output: '{"food": {"count": 2, "total": 5.5}, "transit": {"count": 1, "total": 4.0}}',
        explanation: 'Each category maintains its own independent counter and float sum.',
      },
      {
        input: 'summarize_events([])',
        output: '{}',
        explanation: 'Empty stream produces an empty dictionary.',
      },
    ],
    starterCode:
      'def summarize_events(events):\n    # Fold (category, amount) pairs into {category: {"count": ..., "total": ...}}\n    pass\n',
    hints: [
      'Use `row = summary.setdefault(category, {"count": 0, "total": 0.0})`.',
      'Update `row["count"] += 1` and `row["total"] += amount`.',
    ],
    expectedSteps: [
      'Initialize `summary = {}`.',
      'For each `(category, amount)`, get or create its row with `setdefault`.',
      'Increment `count` and add `amount` to `total`, then return `summary`.',
    ],
    visualWalkthrough: [
      '`("food", 3.0)` -> `summary["food"] = {"count": 1, "total": 3.0}`.',
      '`("transit", 4.0)` -> `summary["transit"] = {"count": 1, "total": 4.0}`.',
      '`("food", 2.5)` -> `summary["food"] = {"count": 2, "total": 5.5}`.',
    ],
    referenceSolution:
      'def summarize_events(events):\n    summary = {}\n    for category, amount in events:\n        row = summary.setdefault(category, {"count": 0, "total": 0.0})\n        row["count"] += 1\n        row["total"] += amount\n    return summary',
    edgeCases: [
      'Each `setdefault` must create a fresh dict (never share one default dict across keys).',
      'Works when `events` is a one-pass generator.',
    ],
    completionCriteria: 'Produces exact per-category count and total in one pass.',
  },
  {
    id: 'py-p49',
    courseSlug: 'python',
    sectionId: 'py-sec-8',
    moduleId: 'python-add-m3',
    title: 'Capstone · Deterministic JSONL Summary Pipeline',
    difficulty: 'Medium',
    concepts: ['json.dumps(sort_keys=True)', 'Pipeline composition', 'Edge-case testing'],
    statement:
      'Combine `valid_events` and `summarize_events` into `pipeline_json(lines)` that ingests JSONL `lines`, aggregates valid events by category, and returns a deterministic JSON string with `sort_keys=True`.',
    inputDescription: 'An iterable of JSONL strings `lines`.',
    outputDescription: 'A JSON string produced with `json.dumps(summary, sort_keys=True)`.',
    constraints: ['Ignore blank, malformed, boolean-amount, and non-finite records', 'Sort keys in JSON output for deterministic comparison'],
    samples: [
      {
        input: 'pipeline_json([\'{"category":"transit","amount":4}\', "{bad", \'{"category":"food","amount":3}\', \'{"category":"food","amount":2.5}\', \'{"category":"x","amount":true}\'])',
        output: '\'{"food": {"count": 2, "total": 5.5}, "transit": {"count": 1, "total": 4.0}}\'',
        explanation: 'Only the 3 valid records contribute; `"food"` appears before `"transit"` because `sort_keys=True`.',
      },
      {
        input: 'pipeline_json([])',
        output: '\'{}\'',
        explanation: 'Empty input serializes as `"{}"`.',
      },
    ],
    starterCode:
      'import json\nimport math\n\ndef pipeline_json(lines):\n    # Stream valid events, summarize by category, and serialize with sort_keys=True\n    pass\n',
    hints: [
      'Reuse the `valid_events(lines)` generator and `summarize_events(...)` accumulator.',
      'Return `json.dumps(summarize_events(valid_events(lines)), sort_keys=True)`.',
    ],
    expectedSteps: [
      'Validate and stream `(category, float(amount))` from `lines`.',
      'Fold into `{category: {"count", "total"}}`.',
      'Serialize with `json.dumps(..., sort_keys=True)`.',
    ],
    visualWalkthrough: [
      'Input 5 lines -> `valid_events` yields 3 tuples.',
      '`summarize_events` produces `{"transit": ..., "food": ...}`.',
      '`json.dumps(..., sort_keys=True)` emits `{"food": ..., "transit": ...}`.',
    ],
    referenceSolution:
      'import json\nimport math\n\ndef valid_events(lines):\n    for line in lines:\n        if not line.strip():\n            continue\n        try:\n            event = json.loads(line)\n        except json.JSONDecodeError:\n            continue\n        if not isinstance(event, dict):\n            continue\n        category = event.get("category")\n        amount = event.get("amount")\n        if (\n            isinstance(category, str)\n            and category.strip()\n            and isinstance(amount, (int, float))\n            and not isinstance(amount, bool)\n            and math.isfinite(amount)\n        ):\n            yield category.strip(), float(amount)\n\ndef summarize_events(events):\n    summary = {}\n    for category, amount in events:\n        row = summary.setdefault(category, {"count": 0, "total": 0.0})\n        row["count"] += 1\n        row["total"] += amount\n    return summary\n\ndef pipeline_json(lines):\n    return json.dumps(summarize_events(valid_events(lines)), sort_keys=True)',
    edgeCases: [
      'All-invalid lines return `"{}"`.',
      'Insertion order of categories in `lines` does not change output order.',
    ],
    completionCriteria: 'End-to-end JSONL pipeline produces deterministic JSON output.',
  },
];
