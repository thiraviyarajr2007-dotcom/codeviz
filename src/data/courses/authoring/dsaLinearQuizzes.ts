import type { QuizQuestion } from '../../curriculumTypes';
import { DSA_LINEAR_EXTRA_QUIZZES } from './dsaLinearExtraMaterials';

/**
 * Practice quiz questions for dsaLinearAdditions.ts (6 lessons x 2 = 12 questions: dsa-lin-q1..dsa-lin-q12).
 */
export const DSA_LINEAR_ADDITION_QUIZZES: QuizQuestion[] = [
  // dsa-linear-add-01: Prefix Sums for Repeated Range Queries
  {
    id: 'dsa-lin-q1',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m1',
    topic: 'Prefix Sum Convention',
    prompt: 'Why does `build_prefix` prepend a leading `0` (`prefix = [0]`)?',
    codeSnippet: 'prefix = [0]\nfor v in values:\n    prefix.append(prefix[-1] + v)',
    options: [
      'To make the array 1-indexed for sorting',
      'So inclusive ranges starting at index 0 use the same formula `prefix[right + 1] - prefix[0]` without a special case',
      'To double the space efficiency',
      'Because Python lists cannot be empty',
    ],
    correctIndex: 1,
    explanation: 'With prefix[0] = 0, any inclusive range [0, r] is simply prefix[r + 1] - prefix[0].',
  },
  {
    id: 'dsa-lin-q2',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m1',
    topic: 'Prefix Range Query Cost',
    prompt: 'After building `prefix` for an array of n numbers, what is the time complexity of answering q range-sum queries?',
    codeSnippet: 'return prefix[right + 1] - prefix[left]',
    options: ['O(n * q)', 'O(n + q)', 'O(q log n)', 'O(n^2)'],
    correctIndex: 1,
    explanation: 'Building prefix takes O(n) once, and each of the q queries runs in O(1) time, totaling O(n + q).',
  },

  // dsa-linear-add-02: Dynamic Arrays and Amortized Append
  {
    id: 'dsa-lin-q3',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m1',
    topic: 'Dynamic Array Growth',
    prompt: 'Why does growing capacity by a fixed constant (+1 or +10) instead of doubling lead to O(n^2) total work across n appends?',
    codeSnippet: 'capacity += 1  # copy all existing items on every resize',
    options: [
      'Because Python forbids constant increments',
      'Because copying 1 + 2 + ... + (n - 1) elements sums to Theta(n^2) total copies',
      'Because doubling uses less memory',
      'Because capacity cannot exceed n',
    ],
    correctIndex: 1,
    explanation: 'Linearly spaced resizes trigger Theta(n) copies each time, summing to O(n^2); geometric doubling bounds total copies by < 2n.',
  },
  {
    id: 'dsa-lin-q4',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m1',
    topic: 'Worst-Case vs Amortized Append',
    prompt: 'When capacity doubles from 16 to 32, what is the time cost of that single resizing append?',
    codeSnippet: 'if self.length == len(self.data):\n    self.data.extend([None] * len(self.data))',
    options: [
      'Always O(1) worst-case',
      'O(n) for that single resize step, even though append is O(1) amortized',
      'O(log n)',
      'O(n^2)',
    ],
    correctIndex: 1,
    explanation: 'Amortized O(1) means the average over n appends is constant; an individual append that triggers a resize still copies O(n) elements.',
  },

  // dsa-linear-add-03: Fixed-Window Maximum: Choose a Structure from the Workload
  {
    id: 'dsa-lin-q5',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m1',
    topic: 'Monotonic Deque Complexity',
    prompt: 'Why is the monotonic-deque sliding-window maximum algorithm O(n) total time instead of O(n * k)?',
    codeSnippet: 'while candidates and values[candidates[-1]] <= value:\n    candidates.pop()\ncandidates.append(i)',
    options: [
      'Each index is appended once and popped at most once across the entire pass',
      'The inner while loop runs at most 1 time per step',
      'k is always 1',
      'deque.pop() takes O(n) time',
    ],
    correctIndex: 0,
    explanation: 'Every element enters the deque once and can be removed at most once (from either front or back), giving O(n) total operations.',
  },
  {
    id: 'dsa-lin-q6',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m1',
    topic: 'Dominated Candidates',
    prompt: 'Why can index j be permanently discarded when a newer index i > j arrives with `values[i] >= values[j]`?',
    codeSnippet: 'while candidates and values[candidates[-1]] <= value:\n    candidates.pop()',
    options: [
      'j is smaller/equal AND expires sooner than i, so j can never be the unique maximum of any future window',
      'j is already outside the current window',
      'Only the minimum is needed',
      'deque cannot hold more than 2 items',
    ],
    correctIndex: 0,
    explanation: 'Any future window containing j also contains i, and since values[i] >= values[j], j can never beat i.',
  },

  // dsa-linear-add-04: Monotonic Queue Invariants and Duplicate Values
  {
    id: 'dsa-lin-q7',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m2',
    topic: 'Exact Expiration Boundary',
    prompt: 'Why does `q[0] < i - k` (strict `<` instead of `<=`) cause an off-by-one bug?',
    codeSnippet: 'while q and q[0] <= i - k:\n    q.popleft()',
    options: [
      'It pops too many elements',
      'Index i - k is already outside the width-k window [i - k + 1, i], so `<` keeps one stale expired index',
      'It skips index 0',
      'It reverses the deque',
    ],
    correctIndex: 1,
    explanation: 'A window of k elements ending at i covers indices i - k + 1 through i; index i - k has expired and must be removed.',
  },
  {
    id: 'dsa-lin-q8',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m2',
    topic: 'Deque Space Bound',
    prompt: 'What input pattern causes the monotonic deque to reach its maximum possible size of k entries?',
    codeSnippet: 'values = [9, 7, 5, 3, 1], k = 3',
    options: [
      'Strictly increasing values',
      'Strictly decreasing values',
      'All equal values',
      'Alternating 0 and 1',
    ],
    correctIndex: 1,
    explanation: 'On strictly decreasing input, no back element is ever dominated, so all k indices in the current window remain in the deque.',
  },

  // dsa-linear-add-05: Streaming Rolling Maximum: API and Boundary Tests
  {
    id: 'dsa-lin-q9',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m2',
    topic: 'All-Negative Window Maximum',
    prompt: 'What does `window_max([-8, -3, -6], 2)` return?',
    codeSnippet: 'window_max([-8, -3, -6], 2)',
    options: ['[0, 0]', '[-3, -3]', '[-8, -6]', '[-3]'],
    correctIndex: 1,
    explanation: 'Window [-8, -3] has max -3 and [-3, -6] has max -3; initializing a sentinel to 0 would wrongly hide negative maxima.',
  },
  {
    id: 'dsa-lin-q10',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m2',
    topic: 'Invalid Window Width',
    prompt: 'How should `window_max([1, 2, 3], 0)` or `window_max([1, 2, 3], 4)` behave?',
    codeSnippet: 'if not 1 <= k <= len(values):\n    raise ValueError("k must be in 1..len(values)")',
    options: [
      'Return [] silently',
      'Raise ValueError before processing',
      'Clamp k to 1',
      'Return [None]',
    ],
    correctIndex: 1,
    explanation: 'Validating 1 <= k <= n upfront fails fast with ValueError instead of returning a misleading empty result.',
  },

  // dsa-linear-add-06: Mini-Project: Rolling Peak Alert Pipeline
  {
    id: 'dsa-lin-q11',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m2',
    topic: 'Window Timestamp Labeling',
    prompt: 'For readings `[(10, 2), (20, 1), (30, 3), (40, 2)]` and k = 3, which timestamp labels the first complete window?',
    codeSnippet: 'for end, peak in enumerate(peaks, start=k - 1):\n    alerts.append((readings[end][0], peak))',
    options: ['10 (left edge)', '20 (middle)', '30 (right edge)', '40'],
    correctIndex: 2,
    explanation: 'The first 3-element window completes at index k - 1 = 2, so its right-edge timestamp is 30.',
  },
  {
    id: 'dsa-lin-q12',
    courseSlug: 'dsa',
    moduleId: 'dsa-linear-add-m2',
    topic: 'Threshold Comparison',
    prompt: 'In `rolling_peak_alerts`, if a window peak equals `threshold` (e.g. peak = 3, threshold = 3), is an alert emitted?',
    codeSnippet: 'if peak >= threshold:\n    alerts.append((readings[end][0], peak))',
    options: [
      'No, only strictly greater peaks alert',
      'Yes, because the comparison is `peak >= threshold`',
      'Only on the last window',
      'It raises ValueError',
    ],
    correctIndex: 1,
    explanation: 'Using >= ensures peaks that reach the threshold exactly also trigger an alert.',
  },
  ...DSA_LINEAR_EXTRA_QUIZZES,
];
