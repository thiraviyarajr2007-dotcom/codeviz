import type { StudyGuide } from './types';

export const DSA_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'dsa',
  title: 'DSA Linear Complete Study Guide',
  summary:
    'Pattern recognition cheat sheet, time & space complexity table, worked examples, pitfalls, and 3 visualizer-linked drills for arrays, binary search, sorting, stacks, queues, linked lists, prefix sums, and monotonic deques.',
  sections: [
    {
      heading: 'Pattern Recognition Cheat Sheet',
      bullets: [
        '**Prefix Sum**: Repeated inclusive range sums `[l, r]` or subarray-sum-equals-`k` with negative numbers (`O(n)` build, `O(1)` query).',
        '**Two Pointers**: Sorted pairs, Container With Most Water, 3-way partition, or linked-list reversal/middle node (`O(n)` time, `O(1)` space).',
        '**Sliding Window**: Longest/shortest contiguous subarray or substring with a monotonic constraint (positive sums, unique chars).',
        '**Binary Search**: Sorted arrays, first/last occurrence bounds, rotated sorted arrays, or minimizing/maximizing a monotonic answer (`O(log n)`).',
        '**Monotonic Stack / Deque**: Next Greater Element, stock span, or fixed-width rolling window maximum (`O(n)` amortized).',
      ],
      relatedLessonIds: ['dsa-6', 'dsa-1', 'dsa-linear-add-01', 'dsa-linear-add-03'],
    },
    {
      heading: 'Time & Space Complexity Quick Table',
      bullets: [
        'Array index access: `O(1)` time | Dynamic array append: `O(1)` amortized (`O(n)` worst-case resize) | Insert/delete middle: `O(n)`.',
        'Singly Linked List head insert/delete: `O(1)` time | Search by value: `O(n)` | Iterative reversal: `O(n)` time, `O(1)` space.',
        'Stack (`push`/`pop`/`top`) & Queue (`append`/`popleft` on `deque`): `O(1)` time.',
        'Binary Search: `O(log n)` time, `O(1)` iterative space.',
        'Bubble / Selection / Insertion Sort: `O(n²)` worst-case, `O(1)` space | Merge Sort: `O(n log n)` time, `O(n)` space.',
      ],
      relatedLessonIds: ['dsa-6', 'dsa-2', 'dsa-3', 'dsa-7', 'dsa-linear-add-02'],
    },
    {
      heading: 'Binary Search Variants & Termination Invariants',
      steps: [
        'Use `mid = lo + (hi - lo) // 2` with inclusive bounds `while lo <= hi:` when searching for an exact match or bound.',
        'Worked Example: Searching `target = 0` in `[4,5,6,7,0,1,2]` finds left half `[4..7]` sorted, proves `0` is outside `[4..7]`, and moves `lo = mid + 1`.',
        'Common Pitfall: Setting `lo = mid` instead of `lo = mid + 1` with `while lo <= hi:` causes an infinite loop on a 1-element interval.',
      ],
      codeSnippet: `def search_range(nums, target):
    def bound(find_first):
        lo, hi, ans = 0, len(nums) - 1, -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if nums[mid] == target:
                ans = mid
                if find_first: hi = mid - 1
                else: lo = mid + 1
            elif nums[mid] < target: lo = mid + 1
            else: hi = mid - 1
        return ans
    return [bound(True), bound(False)]`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-1'],
    },
    {
      heading: 'Sorting, Partitioning & Linked List Rewiring',
      bullets: [
        'Dutch National Flag (3-way partition): maintain `[0..low-1]=0`, `[low..mid-1]=1`, `[high+1..]=2`. Never advance `mid` after swapping with `high`!',
        'Bubble Sort is **stable** when swapping strictly on `arr[j] > arr[j + 1]`.',
        'Worked Example: Iterative linked-list reversal saves `nxt = curr.next` *before* writing `curr.next = prev`.',
        'Common Pitfall: Reassigning `curr.next = prev` before saving `nxt` loses the rest of the list permanently.',
      ],
      codeSnippet: `prev, curr = None, head
while curr is not None:
    nxt = curr.next
    curr.next = prev
    prev, curr = curr, nxt
return prev`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-2', 'dsa-7'],
    },
    {
      heading: 'Monotonic Stack, Deque & Window Invariants',
      steps: [
        'Store *indices* (not raw values) inside a monotonic deque so expiration checks (`dq[0] <= i - k`) are exact.',
        'Worked Example: For `next_greater([2, 1, 2, 4, 3])`, arriving `4` pops both smaller `2`s and assigns `4` in one pass (`O(n)`).',
        'Common Pitfall: Using strict `dq[0] < i - k` retains one expired index outside `[i - k + 1, i]`.',
      ],
      codeSnippet: `ans = [-1] * len(nums)
stack = []
for i, x in enumerate(nums):
    while stack and x > nums[stack[-1]]:
        ans[stack.pop()] = x
    stack.append(i)`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-3', 'dsa-linear-add-03', 'dsa-linear-add-04', 'dsa-linear-add-05', 'dsa-linear-add-06'],
    },
    {
      heading: '3 Hands-On Visualizer Pattern Drills',
      bullets: [
        '1. **Bubble Sort Stability & Swaps** (`/visualize/bubble-sort`): Enter a custom array with duplicates and step through pass-by-pass swaps to verify the largest element locks at the right end after pass 1.',
        '2. **Stack, Queue & Linked List Pointer Lab** (`/visualize/stack-queue-linked-list`): Compare LIFO `pop` vs FIFO `dequeue` and step through linked-list pointer updates without losing `head`.',
        '3. **Monotonic Deque & Window Extrema** (`/visualize/computed-traces`): Trace sliding-window expiration (`i - k`) and dominated-candidate eviction on mixed positive/negative sequences.',
      ],
      relatedLessonIds: ['dsa-2', 'dsa-3', 'dsa-7', 'dsa-linear-add-03'],
    },
  ],
};
