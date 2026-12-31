import type { CourseModule } from '../../curriculumTypes';

export const DSA_LINEAR_ADDITIONS: CourseModule[] = [
  {
    id: 'dsa-linear-add-m1',
    courseSlug: 'dsa',
    title: 'Supplement 1: Linear-Sequence Patterns and Cost Models',
    objective: 'Build intermediate skill with cumulative range queries and dynamic-array growth before composing an efficient streaming algorithm.',
    lessons: [
      {
        id: 'dsa-linear-add-01', problemIds: ['dsa-prob-linear-1', 'dsa-lin-ex-01', 'dsa-lin-ex-02'], courseSlug: 'dsa', moduleId: 'dsa-linear-add-m1',
        title: 'Prefix Sums for Repeated Range Queries', durationMinutes: 16, duration: '16 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Answer inclusive contiguous-sum queries in constant time after linear preprocessing.',
        conceptOneSentence: 'A prefix-sum array stores the total before each position, so a range [left, right] sums to prefix[right + 1] - prefix[left].',
        whyItMatters: 'Repeatedly summing slices costs time proportional to each slice; a single prefix build makes dashboards and range reports fast even when queries overlap.',
        explanation: 'Build a prefix array with a leading zero: prefix[0] = 0 and prefix[i + 1] = prefix[i] + values[i]. This convention handles a range beginning at index 0 without a special case. For values [4, -2, 7, 3], prefix is [0, 4, 2, 9, 12]; the inclusive range [1, 3] is prefix[4] - prefix[1] = 12 - 4 = 8. A query is valid only when 0 <= left <= right < len(values).',
        codeLanguage: 'python',
        codeExample: 'def build_prefix(values):\n    prefix = [0]\n    for value in values:\n        prefix.append(prefix[-1] + value)\n    return prefix\n\ndef range_sum(prefix, left, right):\n    if left < 0 or right < left or right + 1 >= len(prefix):\n        raise IndexError("invalid inclusive range")\n    return prefix[right + 1] - prefix[left]\n\n# [4, -2, 7, 3] -> [0, 4, 2, 9, 12]\n# range_sum(prefix, 1, 3) == 8',
        walkthroughSteps: [
          'Start with prefix = [0], the sum of zero elements.',
          'Append cumulative totals for [4, -2, 7, 3], obtaining [0, 4, 2, 9, 12].',
          'For indices 1 through 3, subtract the total before index 1 (4) from the total through index 3 (12), giving 8.',
          'Check a single-element range [2, 2]: prefix[3] - prefix[2] = 9 - 2 = 7; reject empty, reversed, or out-of-bounds ranges under this API.'
        ],
        visualSpec: { mode: 'static', title: 'Prefix table and range extraction', caption: 'The leading zero makes inclusive range sums a consistent difference of two prefix entries.', headers: ['Prefix field', 'Boundary 0', 'Boundary 1 and beyond'], rows: [ { left: 'prefix index', middle: '0', right: '1' }, { left: 'prefix value', middle: '0', right: '4' }, { left: 'values added', middle: '—', right: '4, then -2, then 7, then 3' }, { left: 'range [1, 3]', middle: 'prefix[1] = 4', right: 'prefix[4] - prefix[1] = 12 - 4 = 8' } ] },
        commonMistake: { wrongCode: 'sum(values[left:right + 1])  # repeats work for every query', fixedCode: 'prefix[right + 1] - prefix[left]', explanation: 'A slice sum scans the selected values each time. Prefix subtraction answers a validated query in O(1) after O(n) preprocessing.' },
        quickCheck: { prompt: 'Given prefix = [0, 4, 2, 9, 12], what is the inclusive sum over indices [1, 3]?', options: ['8', '12', '5', '9'], correctIndex: 0, explanation: 'Use prefix[4] - prefix[1] = 12 - 4 = 8.' }
      },
      {
        id: 'dsa-linear-add-02', problemIds: ['dsa-prob-linear-2'], courseSlug: 'dsa', moduleId: 'dsa-linear-add-m1',
        title: 'Dynamic Arrays and Amortized Append', durationMinutes: 17, duration: '17 min',
        type: 'Reading', availability: 'available',
        objective: 'Explain why geometric capacity growth gives amortized constant-time append and identify resize edge cases.',
        conceptOneSentence: 'A dynamic array occasionally copies its elements when full, but doubling capacity bounds total copying across n appends by O(n), making append O(1) amortized.',
        whyItMatters: 'An occasional expensive resize is compatible with fast average append behavior, a distinction needed to choose containers and diagnose latency spikes.',
        explanation: 'For a capacity sequence 1, 2, 4, 8, ... the copies before reaching n elements sum to less than 1 + 2 + 4 + ... + n < 2n. Thus n appends perform O(n) total copying, or O(1) amortized work per append, although one append can still cost O(n). Empty storage needs a nonzero initial capacity before doubling; a fixed-size increment can cause quadratic total copying. This is a model: actual language runtimes may use different growth factors and allocation policies.',
        codeLanguage: 'python',
        codeExample: 'class IntBuffer:\n    def __init__(self):\n        self.data = [None]  # capacity 1\n        self.length = 0\n\n    def append(self, value):\n        if self.length == len(self.data):\n            self.data.extend([None] * len(self.data))\n        self.data[self.length] = value\n        self.length += 1\n\nb = IntBuffer()\nfor x in [5, 8, 2]:\n    b.append(x)\n# capacities: 1 -> 2 -> 4; logical values: [5, 8, 2]',
        walkthroughSteps: [
          'Initially capacity is 1 and length is 0. Appending 5 uses the existing slot: capacity 1, length 1.',
          'Appending 8 finds the buffer full, grows capacity to 2, copies the existing value, then stores 8.',
          'Appending 2 grows capacity from 2 to 4, then stores the value; unused capacity does not count as logical data.',
          'Across many doublings, old capacities copied form a geometric sum; the resize append is individually O(n), while append over a long sequence is O(1) amortized.'
        ],
        visualSpec: { mode: 'simulation', title: 'Capacity growth over three appends', caption: 'Logical length and allocated capacity are different; a resize copies only existing logical elements.', steps: [
          { label: 'Append 5', activeLine: 11, state: { capacity: '1', length: '1', slots: '[5]' }, note: 'The single allocated slot is used without growth.' },
          { label: 'Append 8', activeLine: 8, state: { capacity: '1 → 2', length: '1 → 2', slots: '[5, 8]' }, note: 'Full buffer doubles; the old value is retained and the new value is written.' },
          { label: 'Append 2', activeLine: 8, state: { capacity: '2 → 4', length: '2 → 3', slots: '[5, 8, 2, empty]' }, note: 'Capacity doubles to four; the fourth slot is reserved, not part of the logical sequence.' }
        ] },
        commonMistake: { wrongCode: 'capacity += 1  # copy every existing item on every full append', fixedCode: 'capacity = max(1, capacity * 2)', explanation: 'Growing by one can trigger a copy of 0 + 1 + ... + (n - 1) elements, or O(n²) total work. Geometric growth bounds aggregate copies linearly.' },
        quickCheck: { prompt: 'What is the amortized time per append when a full dynamic array doubles its capacity?', options: ['O(1)', 'O(log n)', 'O(n) for every append', 'O(n²)'], correctIndex: 0, explanation: 'Some appends trigger O(n) copying, but geometric growth limits total copying over n appends to O(n), so amortized cost is O(1).' }
      },
      {
        id: 'dsa-linear-add-03', problemIds: ['dsa-prob-linear-3', 'dsa-lin-ex-04', 'dsa-lin-ex-05'], courseSlug: 'dsa', moduleId: 'dsa-linear-add-m1',
        title: 'Fixed-Window Maximum with a Monotonic Deque', durationMinutes: 19, duration: '19 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Contrast rescanning with a monotonic deque to compute maxima over every fixed-width window in O(n) time.',
        conceptOneSentence: 'For sliding-window maxima, a decreasing deque of candidate indices discards expired and dominated values so each index enters and leaves at most once.',
        whyItMatters: 'Streaming sensors and rolling monitors need each window’s maximum without rescanning all k values at every step.',
        explanation: 'For each new index i, first expire front indices <= i - k, then remove back indices whose values are <= the new value, and append i. Remaining deque values decrease from front to back and all indices are in the current window. The front is the maximum. With values [2, 1, 3, 2] and k = 3, outputs are 3 for [2,1,3] and 3 for [1,3,2]. The deque algorithm is O(n) total and O(k) auxiliary space; k must satisfy 1 <= k <= n.',
        codeLanguage: 'python',
        codeExample: 'from collections import deque\n\ndef window_max(values, k):\n    if not 1 <= k <= len(values):\n        raise ValueError("k must be in 1..len(values)")\n    candidates = deque()  # indices; values decrease front to back\n    answer = []\n    for i, value in enumerate(values):\n        while candidates and candidates[0] <= i - k:\n            candidates.popleft()\n        while candidates and values[candidates[-1]] <= value:\n            candidates.pop()\n        candidates.append(i)\n        if i >= k - 1:\n            answer.append(values[candidates[0]])\n    return answer\n\n# window_max([2, 1, 3, 2], 3) == [3, 3]',
        walkthroughSteps: [
          'At i=0, append index 0 (value 2). At i=1, append index 1 (value 1); candidate values are [2, 1].',
          'At i=2, value 3 dominates both candidates at the back, so remove indices 1 then 0 and append 2; emit 3 for the first complete window.',
          'At i=3, check index 2 at the back: since its value 3 is greater than 2, keep it. Append index 3 and emit front value 3.',
          'For correctness, an index removed from the back can never be a future maximum: the newer value is at least as large and remains in the window longer. Each index is appended once and removed at most once.'
        ],
        visualSpec: { mode: 'simulation', title: 'Candidate deque for window maxima', caption: 'Deque lists indices with their values; remove expired indices from the front and dominated candidates from the back.', steps: [
          { label: 'Read [2, 1]', activeLine: 10, state: { window: '[2, 1]', candidates: '0:2, 1:1', maximum: '2', output: '[3]' }, note: 'Both indices can still become the maximum of a future window.' },
          { label: 'Read 3 at index 2', activeLine: 13, state: { window: '[2, 1, 3]', candidates: '2:3', maximum: '2', output: '[3]' }, note: 'The new 3 dominates values 1 and 2; first complete window maximum is 3.' },
          { label: 'Read 2 at index 3', activeLine: 15, state: { window: '[1, 3, 2]', candidates: '2:3, 3:2', maximum: '2', output: '[3, 3]' }, note: 'Index 2 is still in range (2 > 0); maximum remains 3.' }
        ] },
        commonMistake: { wrongCode: 'while q and values[q[-1]] < value:', fixedCode: 'while q and values[q[-1]] <= value:', explanation: 'Keeping an older equal value is still correct if expiry is handled, but removing it with <= is simpler and keeps the newer equal candidate, which survives longer. The expiration comparison must also be <= i - k.' },
        quickCheck: { prompt: 'For values [2, 1, 3, 2] and k=3, what does the monotonic-deque algorithm return?', options: ['[3, 3]', '[2, 3]', '[3, 2]', '[2, 1, 3, 2]'], correctIndex: 0, explanation: 'The first window [2,1,3] and second [1,3,2] both have maximum 3.' }
      }
    ]
  },
  {
    id: 'dsa-linear-add-m2',
    courseSlug: 'dsa',
    title: 'Supplement 2: Robust Streaming Window Analytics',
    objective: 'Apply monotonic-queue reasoning to build and test a streaming rolling-maximum component with explicit invariants and edge-case behavior.',
    lessons: [
      {
        id: 'dsa-linear-add-04', problemIds: ['dsa-prob-linear-4'], courseSlug: 'dsa', moduleId: 'dsa-linear-add-m2',
        title: 'Monotonic Queue Invariants and Duplicate Values', durationMinutes: 18, duration: '18 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Prove the deque’s ordering and expiration rules, including repeated values and strictly decreasing input.',
        conceptOneSentence: 'A monotonic deque keeps only candidates that could still become a future window maximum, not a copy of the whole window.',
        whyItMatters: 'Correctness depends on why discarded elements are permanently irrelevant; stating the invariant makes off-by-one bugs easier to catch.',
        explanation: 'Store indices in increasing order from front to back and their values in strictly decreasing order when removing <= on insertion. Before emitting at index i, all candidate indices must be greater than i-k. When an equal value arrives, you can discard the older index because the newer equal value expires later. On strictly decreasing input nothing is removed from the back and the deque can reach k entries, which is why O(k) space is necessary. The output starts only at i >= k-1.',
        codeLanguage: 'python',
        codeExample: 'from collections import deque\n\ndef push_index(q, values, i, k):\n    while q and q[0] <= i - k:\n        q.popleft()\n    while q and values[q[-1]] <= values[i]:\n        q.pop()\n    q.append(i)\n\n# Equal values: [5, 5], k=2 -> after i=1, q=[1], max=5\n# Decreasing values: [4, 3, 2], k=2 -> q at i=1 is [0, 1]',
        walkthroughSteps: [
          'With values [5, 5] and k=2, insert index 0; at index 1 remove index 0 from the back because its value is equal, then append 1. The maximum remains 5.',
          'With [4, 3, 2], k=2, index 1 does not dominate index 0, so deque indices are [0, 1]; at index 2, expire index 0 because 0 <= 2 - 2.',
          'A window ending at i contains indices from i-k+1 through i. Therefore an index is expired exactly when index <= i-k.',
          'Debugging check: after each update, assert increasing indices, no expired front, and strictly decreasing candidate values.'
        ],
        visualSpec: { mode: 'simulation', title: 'Equal-value replacement and exact expiration', caption: 'Index i-k is outside the window ending at i; equality removal favors the later duplicate.', steps: [
          { label: 'First 5', activeLine: 7, state: { input: '5 at index 0', deque: '[0:5]', window: '[0..0]', i: '2', k: '2', expiredThrough: '0' }, note: 'The first candidate is the current maximum.' },
          { label: 'Equal 5 arrives', activeLine: 9, state: { input: '5 at index 1', deque: '[1:5]', window: '[0..1]', i: '2', k: '2', expiredThrough: '0' }, note: 'The older equal candidate is removed because index 1 remains valid longer.' },
          { label: 'Window advances', activeLine: 5, state: { input: '5 at index 0', deque: '[1:5]', window: '[0..0]', i: '2', k: '2', expiredThrough: '0' }, note: 'Index 0 is outside [1, 2]; index 1 remains the front maximum.' }
        ] },
        commonMistake: { wrongCode: 'if q[0] < i - k: q.popleft()', fixedCode: 'while q and q[0] <= i - k: q.popleft()', explanation: 'Index i-k is already outside a width-k window ending at i. A strict comparison retains one stale index and can report a maximum that is no longer in the window.' },
        quickCheck: { prompt: 'For a window of width 3 ending at index i=5, which candidate indices have expired?', options: ['Indices <= 2', 'Indices < 2', 'Indices >= 3', 'Only index 5'], correctIndex: 0, explanation: 'The current window is indices 3, 4, and 5. Everything at index 2 or earlier has expired.' }
      },
      {
        id: 'dsa-linear-add-05', problemIds: ['dsa-prob-linear-5'], courseSlug: 'dsa', moduleId: 'dsa-linear-add-m2',
        title: 'Streaming Rolling Maximum: API and Boundary Tests', durationMinutes: 20, duration: '20 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Wrap the deque algorithm in a clear batch API and use edge-case inputs to expose boundary and state errors.',
        conceptOneSentence: 'A reliable sequence algorithm specifies valid input constraints, result timing, and behavior for empty, singleton, and invalid cases.',
        whyItMatters: 'Many algorithm failures are not in the main loop but in assumptions about k, duplicate values, negative readings, or when the first result is available.',
        explanation: 'For a batch input, define k as a positive integer no larger than n and return n-k+1 maxima. For k=1 every input is returned; for k=n there is one result. Negative values must not be compared against a zero sentinel. Empty input has no valid k under this contract and is rejected. Tests should include strictly increasing, strictly decreasing, all-equal, all-negative, and invalid widths. The earlier “Fixed-Window Maximum” lesson supplies the complete window_max implementation.',
        codeLanguage: 'python',
        codeExample: 'cases = [\n    ([7, 2, 5], 1, [7, 2, 5]),\n    ([7, 2, 5], 3, [7]),\n    ([-8, -3, -6], 2, [-3, -3]),\n    ([4, 3, 2, 1], 2, [4, 3, 2]),\n    ([1, 2, 3, 4], 2, [2, 3, 4]),\n]\nfor values, k, expected in cases:\n    assert window_max(values, k) == expected\nfor bad_k in (0, 4):\n    try:\n        window_max([1, 2, 3], bad_k)\n    except ValueError:\n        pass\n    else:\n        raise AssertionError("invalid width accepted")',
        walkthroughSteps: [
          'For k=1, each arrival completes a window immediately; [7,2,5] produces [7,2,5].',
          'For k=n=3, only the final iteration emits; maximum of [7,2,5] is 7.',
          'For [-8,-3,-6] with k=2, outputs are -3 and -3; initializing a best value to zero would be incorrect.',
          'For k=0 or k>n, validate before processing and raise ValueError rather than returning a misleading empty list.',
          'Debug the output count: exactly n-k+1 values should be emitted for every valid input.'
        ],
        visualSpec: { mode: 'static', title: 'Boundary-test matrix', caption: 'Expected result lengths and values expose width validation, negative-value, and monotone-input mistakes.', headers: ['Input', 'Width k', 'Expected maxima and count'], rows: [
          { left: '[7, 2, 5]', middle: '1', right: '[7, 2, 5] · 3' },
          { left: '[7, 2, 5]', middle: '3', right: '[7] · 1' },
          { left: '[-8, -3, -6]', middle: '2', right: '[-3, -3] · 2' },
          { left: '[4, 3, 2, 1]', middle: '2', right: '[4, 3, 2] · 3' },
          { left: '[1, 2, 3, 4]', middle: '2', right: '[2, 3, 4] · 3' }
        ] },
        commonMistake: { wrongCode: 'best = 0  # then update only when value > best', fixedCode: 'best = values[0]  # or read the deque front for each complete window', explanation: 'Zero is not a valid neutral maximum when every reading is negative. Derive maxima from actual window values and test all-negative input.' },
        quickCheck: { prompt: 'For n=8 values and valid window width k=3, how many maxima must be returned?', options: ['5', '6', '8', '24'], correctIndex: 1, explanation: 'The windows start at 0 through n-k, giving n-k+1 = 8-3+1 = 6 results.' }
      },
      {
        id: 'dsa-linear-add-06', problemIds: ['dsa-prob-linear-6'], courseSlug: 'dsa', moduleId: 'dsa-linear-add-m2',
        title: 'Mini-Project: Rolling Peak Alert Pipeline', durationMinutes: 24, duration: '24 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Integrate streaming window maxima with timestamped telemetry, threshold alerts, and a reference-based test for correctness.',
        conceptOneSentence: 'A rolling alert pipeline pairs each completed fixed-width window maximum with the timestamp at its right edge and compares it against a threshold.',
        whyItMatters: 'Monitoring systems need timely peak detection while preserving the meaning of each window and handling late or malformed records explicitly.',
        explanation: 'This mini-project consumes already ordered (timestamp, value) readings and reports (right_edge_timestamp, maximum) for each complete window. The timestamp at index i labels the window ending at i. The function rejects invalid k and non-increasing timestamps; it does not reorder or deduplicate input. Threshold alerts are derived from emitted maxima, so no partial-window alert is produced. A brute-force reference, computing max(values[start:start + k]) for each window, is intentionally slower and serves as a test oracle for small fixtures.',
        codeLanguage: 'python',
        codeExample: 'def rolling_peak_alerts(readings, k, threshold):\n    if not 1 <= k <= len(readings):\n        raise ValueError("k must be in 1..len(readings)")\n    if any(readings[i][0] <= readings[i - 1][0]\n           for i in range(1, len(readings))):\n        raise ValueError("timestamps must increase")\n    values = [value for _, value in readings]\n    peaks = window_max(values, k)\n    alerts = []\n    for end, peak in enumerate(peaks, start=k - 1):\n        if peak >= threshold:\n            alerts.append((readings[end][0], peak))\n    return alerts\n\nreadings = [(10, 2), (20, 1), (30, 3), (40, 2)]\nassert rolling_peak_alerts(readings, 3, 3) == [(30, 3), (40, 3)]',
        walkthroughSteps: [
          'Validate k and strictly increasing timestamps before computing windows; malformed ordering fails clearly instead of silently changing window meaning.',
          'Extract values [2,1,3,2]. With k=3, window maxima are [3,3], whose right-edge indices are 2 and 3.',
          'Pair maxima with timestamps 30 and 40. Since both are >= threshold 3, return [(30,3), (40,3)].',
          'For a test oracle, compute max(values[start:start+k]) for every start on small fixtures and compare with window_max; test a peak exactly at threshold and a stream with no alerts.',
          'The deque solution uses O(n) time per batch and O(k) auxiliary space. A truly unbounded stream can reuse this invariant while expiring indices as each reading arrives.'
        ],
        visualSpec: { mode: 'simulation', title: 'Telemetry window to threshold alert', caption: 'Each emitted maximum is labeled by the timestamp at the right edge of its complete window.', steps: [
          { label: 'First full window', activeLine: 12, state: { readings: '(10,2), (20,1), (30,3)', window: '[2,1,3]', maximum: '3', endTimestamp: '30', threshold: '3', alerts: '[(30, 3), (40, 3)]' }, output: '(30, 3)', note: 'The first complete window ends at reading index 2, timestamp 30.' },
          { label: 'Slide one reading', activeLine: 12, state: { readings: '(20,1), (30,3), (40,2)', window: '[1,3,2]', maximum: '3', endTimestamp: '40', threshold: '3', alerts: '[(30, 3), (40, 3)]' }, output: '(40, 3)', note: 'Value 3 remains the maximum in the next window.' },
          { label: 'Apply threshold', activeLine: 11, state: { readings: '(10,2), (20,1), (30,3)', window: '[2,1,3]', maximum: '3', endTimestamp: '30', threshold: '3', alerts: '[(30, 3), (40, 3)]' }, note: 'The comparison is >=, so values exactly equal to the threshold alert.' }
        ] },
        commonMistake: { wrongCode: 'alerts.append((readings[start][0], peak))', fixedCode: 'end = start + k - 1\nalerts.append((readings[end][0], peak))', explanation: 'A window maximum belongs to the complete window ending at index start+k-1, not to its first reading. Labeling the start timestamp shifts every reported alert.' },
        quickCheck: { prompt: 'For [(10,2), (20,1), (30,3), (40,2)] with k=3 and threshold 3, which alert list is correct?', options: ['[(30, 3), (40, 3)]', '[(10, 3), (20, 3)]', '[(30, 2), (40, 2)]', '[]'], correctIndex: 0, explanation: 'Both windows have maximum 3 and are labeled by their right-edge timestamps, 30 and 40; >= includes an exact threshold match.' }
      }
    ]
  }
];
