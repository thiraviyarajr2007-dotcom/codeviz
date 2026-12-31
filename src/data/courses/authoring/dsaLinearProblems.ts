import type { CodingProblem } from '../../curriculumTypes';
import { DSA_LINEAR_EXTRA_PROBLEMS } from './dsaLinearExtraMaterials';
import { DSA_LINEAR_V2_PROBLEMS } from './dsaLinearExpansionV2';

/**
 * Coding problems for src/data/courses/authoring/dsaLinearAdditions.ts (6 lessons).
 * Lesson mapping:
 *   dsa-linear-add-01 -> dsa-prob-linear-1
 *   dsa-linear-add-02 -> dsa-prob-linear-2
 *   dsa-linear-add-03 -> dsa-prob-linear-3
 *   dsa-linear-add-04 -> dsa-prob-linear-4
 *   dsa-linear-add-05 -> dsa-prob-linear-5
 *   dsa-linear-add-06 -> dsa-prob-linear-6
 */
export const DSA_LINEAR_ADDITION_PROBLEMS: CodingProblem[] = [
  {
    id: 'dsa-prob-linear-1',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'O(1) Inclusive Range Sum with Prefix Array',
    difficulty: 'Easy',
    concepts: ['Prefix sums', 'Leading zero', 'Inclusive range [left, right]'],
    statement:
      'Implement `build_prefix(values)` and `range_sum(prefix, left, right)` to answer inclusive range-sum queries in `O(1)` time. Raise `IndexError` if `left < 0`, `right < left`, or `right + 1 >= len(prefix)`.',
    inputDescription: 'Integer list `values`, and inclusive integer bounds `left`, `right`.',
    outputDescription: 'Prefix list with leading `0`, and integer sum of `values[left..right]`.',
    constraints: ['`O(n)` build time, `O(1)` query time', 'Validate bounds and raise `IndexError` on invalid ranges'],
    samples: [
      {
        input: 'p = build_prefix([4, -2, 7, 3]); range_sum(p, 1, 3)',
        output: '8',
        explanation: '`p = [0, 4, 2, 9, 12]`, so `p[4] - p[1] = 12 - 4 = 8`.',
      },
      {
        input: 'p = build_prefix([4, -2, 7, 3]); range_sum(p, 0, 0)',
        output: '4',
        explanation: 'Leading zero lets `p[1] - p[0] = 4 - 0 = 4` work without a special case.',
      },
    ],
    starterCode:
      'def build_prefix(values):\n    pass\n\ndef range_sum(prefix, left, right):\n    pass\n',
    hints: [
      'Start `prefix = [0]` and append `prefix[-1] + v` for each `v` in `values`.',
      'Return `prefix[right + 1] - prefix[left]` after checking bounds.',
    ],
    expectedSteps: [
      'Build `prefix` with `prefix[0] = 0`.',
      'Validate `0 <= left <= right` and `right + 1 < len(prefix)`.',
      'Return `prefix[right + 1] - prefix[left]`.',
    ],
    visualWalkthrough: [
      '`values = [4, -2, 7, 3]` -> `prefix = [0, 4, 2, 9, 12]`.',
      '`range_sum(p, 1, 3)` = `12 - 4 = 8`.',
    ],
    referenceSolution:
      'def build_prefix(values):\n    prefix = [0]\n    for value in values:\n        prefix.append(prefix[-1] + value)\n    return prefix\n\ndef range_sum(prefix, left, right):\n    if left < 0 or right < left or right + 1 >= len(prefix):\n        raise IndexError("invalid inclusive range")\n    return prefix[right + 1] - prefix[left]',
    edgeCases: [
      'Reversed range `left > right` raises `IndexError`.',
      'Negative values in `values` work identically.',
    ],
    completionCriteria: 'Prefix build and O(1) query pass single-element, full-range, and invalid-range checks.',
  },
  {
    id: 'dsa-prob-linear-2',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'Dynamic IntBuffer with Capacity Doubling',
    difficulty: 'Easy',
    concepts: ['Dynamic array', 'Amortized O(1) append', 'Capacity vs length'],
    statement:
      'Implement `IntBuffer` starting with `capacity = 1` (`data = [None]`) and `length = 0`. On `append(value)`, double `data` capacity when `length == len(data)` before storing `value`, and track `resizes` (number of doublings).',
    inputDescription: 'Sequence of `append(value)` calls.',
    outputDescription: 'Updated `length`, `len(data)` capacity, and `resizes` count.',
    constraints: ['Start with `len(data) == 1` and `resizes == 0`', 'Double capacity (`len(data) * 2`) when full'],
    samples: [
      {
        input: 'b = IntBuffer(); [b.append(x) for x in [5, 8, 2]]; (b.data[:b.length], len(b.data), b.resizes)',
        output: '([5, 8, 2], 4, 2)',
        explanation: 'Appending 5 fits in cap 1; 8 resizes 1->2; 2 resizes 2->4 (2 resizes total).',
      },
      {
        input: 'b = IntBuffer(); b.append(9); (b.length, len(b.data), b.resizes)',
        output: '(1, 1, 0)',
        explanation: 'First append uses the initial slot with zero resizes.',
      },
    ],
    starterCode:
      'class IntBuffer:\n    def __init__(self):\n        self.data = [None]\n        self.length = 0\n        self.resizes = 0\n\n    def append(self, value):\n        pass\n',
    hints: [
      'If `self.length == len(self.data):`, extend `self.data` with `[None] * len(self.data)` and increment `self.resizes`.',
      'Write `self.data[self.length] = value` and increment `self.length`.',
    ],
    expectedSteps: [
      'Check if `self.length == len(self.data)`.',
      'If full, double backing storage and increment `self.resizes`.',
      'Store `value` at `self.length` and increment `self.length`.',
    ],
    visualWalkthrough: [
      '`append(5)`: cap 1 -> `[5]`, len 1, resizes 0.',
      '`append(8)`: cap 1->2 -> `[5, 8]`, len 2, resizes 1.',
      '`append(2)`: cap 2->4 -> `[5, 8, 2, None]`, len 3, resizes 2.',
    ],
    referenceSolution:
      'class IntBuffer:\n    def __init__(self):\n        self.data = [None]\n        self.length = 0\n        self.resizes = 0\n\n    def append(self, value):\n        if self.length == len(self.data):\n            self.data.extend([None] * len(self.data))\n            self.resizes += 1\n        self.data[self.length] = value\n        self.length += 1',
    edgeCases: [
      'Appending `0` or `None` still increments `length`.',
      'Unused slots remain `None` beyond `self.length`.',
    ],
    completionCriteria: 'Capacity doubles geometrically and resize count matches powers of two.',
  },
  {
    id: 'dsa-prob-linear-3',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'Fixed-Window Maximum with Monotonic Deque',
    difficulty: 'Medium',
    concepts: ['Monotonic deque', 'Sliding window maximum', 'O(n) time'],
    statement:
      'Write `window_max(values, k)` returning a list of the maximum of every contiguous window of width `k` in `O(n)` time using `collections.deque`. Raise `ValueError` if `k < 1` or `k > len(values)`.',
    inputDescription: 'List of numbers `values` and integer `k`.',
    outputDescription: 'List of `len(values) - k + 1` window maxima.',
    constraints: ['`O(n)` total time', 'Raise `ValueError` when `not 1 <= k <= len(values)`'],
    samples: [
      {
        input: 'window_max([2, 1, 3, 2], 3)',
        output: '[3, 3]',
        explanation: 'Windows `[2, 1, 3]` and `[1, 3, 2]` both have maximum `3`.',
      },
      {
        input: 'window_max([-8, -3, -6], 2)',
        output: '[-3, -3]',
        explanation: 'Works for all-negative inputs without a `0` sentinel.',
      },
    ],
    starterCode:
      'from collections import deque\n\ndef window_max(values, k):\n    pass\n',
    hints: [
      'Pop front indices `<= i - k`.',
      'Pop back indices `j` where `values[j] <= values[i]`.',
      'Append `i`, and once `i >= k - 1`, append `values[q[0]]` to the result.',
    ],
    expectedSteps: [
      'Validate `1 <= k <= len(values)`.',
      'Expire front indices `<= i - k` and pop dominated back indices `<= values[i]`.',
      'Emit `values[q[0]]` for each `i >= k - 1`.',
    ],
    visualWalkthrough: [
      '`i=0 (2)`: `q=[0]`. `i=1 (1)`: `q=[0, 1]`.',
      '`i=2 (3)`: 3 dominates 1 and 2 -> `q=[2]`, emit `3`.',
      '`i=3 (2)`: `q=[2, 3]`, emit `3`.',
    ],
    referenceSolution:
      'from collections import deque\n\ndef window_max(values, k):\n    if not 1 <= k <= len(values):\n        raise ValueError("k must be in 1..len(values)")\n    candidates = deque()\n    answer = []\n    for i, value in enumerate(values):\n        while candidates and candidates[0] <= i - k:\n            candidates.popleft()\n        while candidates and values[candidates[-1]] <= value:\n            candidates.pop()\n        candidates.append(i)\n        if i >= k - 1:\n            answer.append(values[candidates[0]])\n    return answer',
    edgeCases: [
      '`k == 1` returns a copy of `values`.',
      '`k > len(values)` or `k <= 0` raises `ValueError`.',
    ],
    completionCriteria: 'Runs in O(n) and handles negative values, duplicates, and invalid widths.',
  },
  {
    id: 'dsa-prob-linear-4',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m2',
    title: 'Single-Step Monotonic Queue Push & Expire',
    difficulty: 'Medium',
    concepts: ['Deque invariants', 'Exact expiration (<= i - k)', 'Duplicate replacement'],
    statement:
      'Implement `push_index(q, values, i, k)` to update an existing candidate deque `q` for index `i` and width `k`: expire indices `<= i - k`, remove dominated/equal back indices (`<= values[i]`), append `i`, and return `values[q[0]]`.',
    inputDescription: 'Deque `q` of indices, list `values`, current index `i`, and width `k >= 1`.',
    outputDescription: 'Mutates `q` in place to maintain decreasing values and returns the current front value `values[q[0]]`.',
    constraints: ['Must expire `q[0] <= i - k` (not `<`)', 'Must pop equal values (`<=`) so the newer index wins'],
    samples: [
      {
        input: 'q = deque([0]); push_index(q, [5, 5, 2], 1, 2); list(q)',
        output: '[1]',
        explanation: 'Equal value at index 1 replaces index 0 because index 1 stays in the window longer.',
      },
      {
        input: 'q = deque([0, 1]); push_index(q, [4, 3, 2], 2, 2); list(q)',
        output: '[1, 2]',
        explanation: 'At `i=2, k=2`, index `0 <= 2 - 2` expires from the front, leaving `[1, 2]`.',
      },
    ],
    starterCode:
      'from collections import deque\n\ndef push_index(q, values, i, k):\n    pass\n',
    hints: [
      'First `while q and q[0] <= i - k: q.popleft()`.',
      'Then `while q and values[q[-1]] <= values[i]: q.pop()`, append `i`, and return `values[q[0]]`.',
    ],
    expectedSteps: [
      'Pop expired front indices (`<= i - k`).',
      'Pop back indices with `values[q[-1]] <= values[i]`.',
      'Append `i` and return `values[q[0]]`.',
    ],
    visualWalkthrough: [
      '`[5, 5]`, `i=1, k=2`: `0 <= -1` false; `values[0] <= 5` true -> pop `0`, append `1`.',
      '`q` becomes `[1]` and returns `5`.',
    ],
    referenceSolution:
      'from collections import deque\n\ndef push_index(q, values, i, k):\n    while q and q[0] <= i - k:\n        q.popleft()\n    while q and values[q[-1]] <= values[i]:\n        q.pop()\n    q.append(i)\n    return values[q[0]]',
    edgeCases: [
      'Using `< i - k` instead of `<= i - k` leaves a stale expired index in `q`.',
      'Strictly decreasing inputs grow `q` up to size `k`.',
    ],
    completionCriteria: 'Maintains strictly increasing indices and strictly decreasing values in `q`.',
  },
  {
    id: 'dsa-prob-linear-5',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m2',
    title: 'Validate Rolling-Maximum Boundary Matrix',
    difficulty: 'Easy',
    concepts: ['Boundary testing', 'All-negative inputs', 'Contract validation'],
    statement:
      'Write `verify_window_max(fn)` that tests a candidate `fn(values, k)` against 5 boundary cases (`k=1`, `k=n`, all-negative, strictly decreasing, strictly increasing) and confirms `ValueError` is raised for `k=0` and `k=len(values)+1`. Return `True` if all pass, `False` if any assertion fails.',
    inputDescription: 'A callable `fn(values, k)`.',
    outputDescription: 'Boolean `True` if `fn` passes all boundary checks, else `False`.',
    constraints: ['Test `([-8, -3, -6], 2) == [-3, -3]`', 'Verify `ValueError` on `k=0` and `k > n`'],
    samples: [
      {
        input: 'verify_window_max(window_max)',
        output: 'True',
        explanation: 'Correct `window_max` passes all 5 value cases and both invalid-k checks.',
      },
      {
        input: 'verify_window_max(lambda v, k: [0] * (len(v) - k + 1))',
        output: 'False',
        explanation: 'A dummy function returning zeros fails the value assertions.',
      },
    ],
    starterCode:
      'def verify_window_max(fn):\n    # Return True if fn passes all boundary cases and invalid-k checks, else False\n    pass\n',
    hints: [
      'Check each `(values, k, expected)` tuple; return `False` on any mismatch or unexpected exception.',
      'Call `fn([1, 2, 3], bad_k)` for `bad_k in (0, 4)` inside `try ... except ValueError:`.',
    ],
    expectedSteps: [
      'Run the 5 `(values, k, expected)` boundary cases.',
      'Run `bad_k in (0, 4)` and require `ValueError`.',
      'Return `True` only when every check succeeds.',
    ],
    visualWalkthrough: [
      'Check `([7,2,5], 1)` -> `[7,2,5]`; `([7,2,5], 3)` -> `[7]`.',
      'Check `([-8,-3,-6], 2)` -> `[-3,-3]`; `bad_k=0,4` -> `ValueError`.',
    ],
    referenceSolution:
      'def verify_window_max(fn):\n    cases = [\n        ([7, 2, 5], 1, [7, 2, 5]),\n        ([7, 2, 5], 3, [7]),\n        ([-8, -3, -6], 2, [-3, -3]),\n        ([4, 3, 2, 1], 2, [4, 3, 2]),\n        ([1, 2, 3, 4], 2, [2, 3, 4]),\n    ]\n    try:\n        for values, k, expected in cases:\n            if fn(values, k) != expected:\n                return False\n        for bad_k in (0, 4):\n            try:\n                fn([1, 2, 3], bad_k)\n                return False\n            except ValueError:\n                pass\n    except Exception:\n        return False\n    return True',
    edgeCases: [
      'If `fn` raises an unexpected exception on a valid case, return `False`.',
    ],
    completionCriteria: 'Catches broken implementations while accepting a correct `window_max`.',
  },
  {
    id: 'dsa-prob-linear-6',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m2',
    title: 'Capstone · Rolling Peak Alert Pipeline',
    difficulty: 'Medium',
    concepts: ['Monotonic deque', 'Timestamp validation', 'Right-edge labeling'],
    statement:
      'Implement `rolling_peak_alerts(readings, k, threshold)` where `readings` is a list of `(timestamp, value)` pairs. Raise `ValueError` if `not 1 <= k <= len(readings)` or timestamps are not strictly increasing; otherwise return `[(right_edge_ts, peak)]` for every complete window whose maximum is `>= threshold`.',
    inputDescription: 'List of `(timestamp, value)` pairs, window width `k`, and `threshold`.',
    outputDescription: 'List of `(timestamp, peak)` alerts.',
    constraints: ['Label each window by its right-edge timestamp (`readings[end][0]`)', 'Use `>= threshold`'],
    samples: [
      {
        input: 'rolling_peak_alerts([(10, 2), (20, 1), (30, 3), (40, 2)], 3, 3)',
        output: '[(30, 3), (40, 3)]',
        explanation: 'Both width-3 windows have max 3 (`>= 3`), ending at timestamps 30 and 40.',
      },
      {
        input: 'rolling_peak_alerts([(10, 2), (20, 1), (30, 3)], 2, 5)',
        output: '[]',
        explanation: 'No window reaches threshold 5.',
      },
    ],
    starterCode:
      'from collections import deque\n\ndef rolling_peak_alerts(readings, k, threshold):\n    pass\n',
    hints: [
      'Validate `1 <= k <= len(readings)` and `readings[i][0] > readings[i - 1][0]` for all `i >= 1`.',
      'Compute `peaks = window_max(values, k)`, then pair each `peak` with `readings[end][0]` starting at `end = k - 1`.',
    ],
    expectedSteps: [
      'Validate `k` and strictly increasing timestamps.',
      'Compute rolling maxima with a monotonic deque.',
      'Emit `(readings[end][0], peak)` whenever `peak >= threshold`.',
    ],
    visualWalkthrough: [
      'Window 1: `[(10,2), (20,1), (30,3)]` -> max `3 >= 3` -> `(30, 3)`.',
      'Window 2: `[(20,1), (30,3), (40,2)]` -> max `3 >= 3` -> `(40, 3)`.',
    ],
    referenceSolution:
      'from collections import deque\n\ndef rolling_peak_alerts(readings, k, threshold):\n    if not 1 <= k <= len(readings):\n        raise ValueError("k must be in 1..len(readings)")\n    if any(readings[i][0] <= readings[i - 1][0] for i in range(1, len(readings))):\n        raise ValueError("timestamps must increase")\n    values = [value for _, value in readings]\n    q = deque()\n    alerts = []\n    for i, value in enumerate(values):\n        while q and q[0] <= i - k:\n            q.popleft()\n        while q and values[q[-1]] <= value:\n            q.pop()\n        q.append(i)\n        if i >= k - 1:\n            peak = values[q[0]]\n            if peak >= threshold:\n                alerts.append((readings[i][0], peak))\n    return alerts',
    edgeCases: [
      'Equal consecutive timestamps must raise `ValueError`.',
      'Exact match `peak == threshold` triggers an alert.',
    ],
    completionCriteria: 'Validates timestamps, computes O(n) rolling peaks, and labels right-edge timestamps.',
  },
  ...DSA_LINEAR_EXTRA_PROBLEMS,
  ...DSA_LINEAR_V2_PROBLEMS,
];
