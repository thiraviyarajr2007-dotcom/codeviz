import type { StudyGuide } from './types';

export const DSA_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'dsa',
  title: 'DSA Linear Complete Study Guide',
  summary:
    'Revision guide for time/space complexity, binary search, two pointers, prefix sums, amortized dynamic arrays, monotonic deques, and linear structures.',
  sections: [
    {
      heading: 'Complexity & Asymptotic Growth Cheat-Sheet',
      bullets: [
        'To find worst-case growth, consider the input that makes the algorithm do the most work, such as an *absent* target or another adversarial case, not a lucky best-case hit.',
        '`O(1)` = constant time (a prefix query; expected hash lookup); `O(log n)` = halving each step (binary search); `O(n)` = single scan; `O(n log n)` = efficient sorting; `O(n²)` = nested loops.',
        'Drop constant factors and lower-order terms when comparing Big-O growth rates.',
      ],
      relatedLessonIds: ['dsa-6', 'dsa-linear-add-02'],
    },
    {
      heading: 'Binary Search & Two Pointers',
      steps: [
        'Binary search requires a sorted array or monotonic predicate.',
        'With inclusive bounds `[lo, hi]`, always exclude the rejected midpoint (`lo = mid + 1` or `hi = mid - 1`) so a 1-element interval never loops forever.',
        'Two pointers scan from opposite ends (`left < right`) or at different speeds (`slow`, `fast`) to turn `O(n²)` pair searches into `O(n)`.',
      ],
      codeSnippet: `lo, hi = 0, len(nums) - 1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-1', 'dsa-2'],
    },
    {
      heading: 'Prefix Sums for `O(1)` Range Queries',
      bullets: [
        'Build a **Prefix Sum** array `prefix` of length `n + 1` with `prefix[0] = 0` and `prefix[i + 1] = prefix[i] + nums[i]`.',
        'Any contiguous sum over `[left, right]` is answered in `O(1)` via `prefix[right + 1] - prefix[left]`, avoiding repeated `O(n)` slice scans.',
        'Validate `0 <= left <= right < n` before indexing.',
      ],
      codeSnippet: `prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
range_sum = prefix[right + 1] - prefix[left]`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-linear-add-01'],
    },
    {
      heading: 'Amortized Analysis & Dynamic Arrays',
      bullets: [
        'Growing capacity by `+1` on each append copies `0 + 1 + ... + (n - 1)` items (`O(n²)` total).',
        '**Geometric Growth** (doubling capacity `2x`) means occasional resize copies are paid for by many `O(1)` appends, giving `O(1)` **Amortized** cost per append.',
        'Total elements copied across `n` appends from capacity `1` stays strictly below `2n`.',
      ],
      relatedLessonIds: ['dsa-linear-add-02'],
    },
    {
      heading: 'Monotonic Deque & Sliding-Window Extrema',
      steps: [
        'Store *indices* (not raw values) in a **Monotonic Deque** so you can tell when the front index expires outside `[i - k + 1, i]`.',
        'Before pushing index `i`, pop from the back while `nums[dq[-1]] <= nums[i]`—older smaller-or-equal elements are dominated and can never win a future window.',
        'Pop from the front if `dq[0] <= i - k` (index `i - k` is already outside a width-`k` window ending at `i`).',
        'Once `i >= k - 1`, `nums[dq[0]]` is the window maximum for the window ending at `i`.',
      ],
      codeSnippet: `from collections import deque
dq = deque()
for i, x in enumerate(nums):
    while dq and dq[0] <= i - k:
        dq.popleft()
    while dq and nums[dq[-1]] <= x:
        dq.pop()
    dq.append(i)
    if i >= k - 1:
        out.append(nums[dq[0]])`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-linear-add-03', 'dsa-linear-add-04', 'dsa-linear-add-05', 'dsa-linear-add-06'],
    },
    {
      heading: 'Queues, Linked Lists, Hash Tables & Linear Pitfalls',
      bullets: [
        'Queue vs. Stack: a queue removes the oldest item from the left (`popleft`); popping from the right turns it into a stack.',
        'Linked list head insertion: set `new_node.next = head` *before* `head = new_node`, or you lose the old list.',
        'Hash table buckets: compare keys inside the bucket instead of overwriting on a hash collision.',
        'All-negative sliding windows: never initialize a window maximum to `0`—derive it from actual window values.',
      ],
      relatedLessonIds: ['dsa-3', 'dsa-7', 'dsa-9', 'dsa-linear-add-04', 'dsa-linear-add-05'],
    },
  ],
};
