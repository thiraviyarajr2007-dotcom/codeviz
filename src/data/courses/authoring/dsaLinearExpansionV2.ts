import type { CodingProblem } from '../../curriculumTypes';

/**
 * DSA Linear Expansion V2 (code-split inside `catalog` chunk).
 * Aligned to docs/MASTER_CURRICULUM_PHASE1_BLUEPRINT.md Track 4 (Linear DSA):
 * In-place partitioning, variable sliding window, binary search on answer, and LRU cache design.
 */
export const DSA_LINEAR_V2_PROBLEMS: CodingProblem[] = [
  {
    id: 'dsa-lin-v2-p01',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'V2 Drill: Move Zeroes In-Place (O(1) Space)',
    difficulty: 'Easy',
    concepts: ['Two pointers', 'In-place mutation', 'O(1) extra space'],
    statement:
      'Implement `move_zeroes(nums)` to shift all `0` values to the end of `nums` while preserving the relative order of non-zero elements, modifying `nums` in-place.',
    inputDescription: 'Mutable list of integers `nums`.',
    outputDescription: 'The same list `nums` with all non-zeros packed at the front and zeroes at the end.',
    constraints: ['`O(n)` time', '`O(1)` extra space', 'Preserve relative order of non-zero elements'],
    samples: [
      {
        input: 'move_zeroes([0, 1, 0, 3, 12])',
        output: '[1, 3, 12, 0, 0]',
        explanation: 'Non-zeros stay in order `[1, 3, 12]`; two zeroes move to the end.',
      },
      {
        input: 'move_zeroes([0, 0, 2])',
        output: '[2, 0, 0]',
        explanation: 'Single non-zero `2` swaps to index `0`.',
      },
    ],
    starterCode: 'def move_zeroes(nums):\n    # Write pointer tracks the next non-zero slot\n    pass\n',
    hints: [
      'Keep a `write = 0` pointer and scan `read` across `range(len(nums))`.',
      'Whenever `nums[read] != 0`, swap `nums[write]` and `nums[read]` and increment `write`.',
    ],
    expectedSteps: ['Initialize `write = 0`.', 'Swap non-zero entries into `write`.', 'Return `nums`.'],
    visualWalkthrough: ['`write` partitions `nums[:write]` (non-zeros) from `nums[write:read]` (zeros).'],
    referenceSolution:
      'def move_zeroes(nums):\n    write = 0\n    for read in range(len(nums)):\n        if nums[read] != 0:\n            nums[write], nums[read] = nums[read], nums[write]\n            write += 1\n    return nums',
    edgeCases: ['All-zero list stays unchanged.', 'Empty list returns `[]`.'],
    completionCriteria: 'Moves zeroes in-place in a single pass with O(1) extra space.',
  },
  {
    id: 'dsa-lin-v2-p02',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'V2 Drill: Shortest Subarray With Sum >= Target',
    difficulty: 'Medium',
    concepts: ['Variable sliding window', 'Two pointers', 'O(n) amortized'],
    statement:
      'Given positive integers `nums` and integer `target`, return the length of the smallest contiguous subarray whose sum is `>= target`, or `0` if none exists.',
    inputDescription: 'Positive integer `target` and list of positive integers `nums`.',
    outputDescription: 'Minimum subarray length as an integer (`0` if unreachable).',
    constraints: ['`O(n)` time via expanding/shrinking window', 'All elements in `nums` are positive'],
    samples: [
      {
        input: 'min_subarray_len(7, [2, 3, 1, 2, 4, 3])',
        output: '2',
        explanation: 'Subarray `[4, 3]` has sum `7` and length `2`.',
      },
      {
        input: 'min_subarray_len(11, [1, 1, 1, 1])',
        output: '0',
        explanation: 'Total sum is `4 < 11`, so no valid subarray exists.',
      },
    ],
    starterCode: 'def min_subarray_len(target, nums):\n    pass\n',
    hints: [
      'Expand `right`, adding `nums[right]` to `total`.',
      'While `total >= target`, record `right - left + 1`, subtract `nums[left]`, and increment `left`.',
    ],
    expectedSteps: ['Track `left`, `total`, and `best`.', 'Shrink window from `left` whenever `total >= target`.', 'Return `0` if `best` was never updated.'],
    visualWalkthrough: ['Each index enters and leaves the window at most once -> `O(n)` total work.'],
    referenceSolution:
      'def min_subarray_len(target, nums):\n    left = 0\n    total = 0\n    best = float("inf")\n    for right, val in enumerate(nums):\n        total += val\n        while total >= target:\n            best = min(best, right - left + 1)\n            total -= nums[left]\n            left += 1\n    return 0 if best == float("inf") else best',
    edgeCases: ['Single element `>= target` returns `1`.'],
    completionCriteria: 'Finds shortest qualifying subarray in linear time.',
  },
  {
    id: 'dsa-lin-v2-p03',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'V2 Challenge: Binary Search on Eating Speed',
    difficulty: 'Medium',
    concepts: ['Binary search on answer', 'Monotonic predicate', 'O(n log M)'],
    statement:
      'Given pile sizes `piles` and `hours` available, find the minimum integer eating speed `k >= 1` per hour so all piles are finished within `hours` (each pile takes `ceil(pile / k)` hours).',
    inputDescription: 'Non-empty list of positive ints `piles` and integer `hours >= len(piles)`.',
    outputDescription: 'Minimum feasible integer speed `k`.',
    constraints: ['Use binary search over `[1, max(piles)]`', 'Avoid floating-point rounding bugs'],
    samples: [
      {
        input: 'min_eating_speed([3, 6, 7, 11], 8)',
        output: '4',
        explanation: 'At `k = 4`, hours needed = `1 + 2 + 2 + 3 = 8`.',
      },
      {
        input: 'min_eating_speed([30, 11, 23, 4, 20], 5)',
        output: '30',
        explanation: 'One pile per hour requires speed equal to the largest pile `30`.',
      },
    ],
    starterCode: 'def min_eating_speed(piles, hours):\n    pass\n',
    hints: [
      'Use integer ceiling division: `(p + k - 1) // k`.',
      'If `can_finish(mid)` is true, search left (`hi = mid`); else search right (`lo = mid + 1`).',
    ],
    expectedSteps: ['Set `lo = 1, hi = max(piles)`.', 'Binary search for the smallest `mid` with total hours `<= hours`.', 'Return `lo`.'],
    visualWalkthrough: ['Feasibility is monotonic: `[False, False, ..., True, True]`.'],
    referenceSolution:
      'def min_eating_speed(piles, hours):\n    lo, hi = 1, max(piles)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        needed = sum((p + mid - 1) // mid for p in piles)\n        if needed <= hours:\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo',
    edgeCases: ['Use integer math `(p + mid - 1) // mid` instead of `math.ceil(p / mid)`.'],
    completionCriteria: 'Finds exact minimum speed using binary search on answer space.',
  },
  {
    id: 'dsa-lin-v2-p04',
    courseSlug: 'dsa',
    sectionId: 'dsa-structures',
    moduleId: 'dsa-linear-add-m1',
    title: 'V2 Challenge: O(1) LRU Cache (OrderedDict)',
    difficulty: 'Medium',
    concepts: ['Hash map', 'Doubly linked list order', 'LRU eviction'],
    statement:
      'Implement `LRUCache(capacity)` supporting `get(key)` (returning `-1` if missing, and marking `key` most-recently used) and `put(key, value)` (updating/inserting and evicting the least-recently used key when exceeding `capacity`).',
    inputDescription: 'Positive integer `capacity` and sequence of `get`/`put` operations.',
    outputDescription: 'Return values from `get(key)` calls.',
    constraints: ['`O(1)` average time per `get` and `put`', 'Accessing a key refreshes its recency'],
    samples: [
      {
        input: 'c = LRUCache(2); c.put(1,1); c.put(2,2); c.get(1); c.put(3,3); c.get(2)',
        output: '-1',
        explanation: 'Accessing `1` made `2` the least-recently used, so `put(3,3)` evicted `2`.',
      },
      {
        input: 'c = LRUCache(2); c.put(1,10); c.put(1,20); c.get(1)',
        output: '20',
        explanation: 'Updating existing key overwrites value without evicting.',
      },
    ],
    starterCode:
      'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cap = capacity\n        self.cache = OrderedDict()\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass\n',
    hints: [
      'Use `self.cache.move_to_end(key)` on both `get` hit and `put` update.',
      'When `len(self.cache) > self.cap`, call `self.cache.popitem(last=False)`.',
    ],
    expectedSteps: ['Refresh recency on `get` and `put`.', 'Insert/update value.', 'Evict oldest item if over capacity.'],
    visualWalkthrough: ['Front of `OrderedDict` = LRU (evict target); back = MRU (latest access).'],
    referenceSolution:
      'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.cap = capacity\n        self.cache = OrderedDict()\n\n    def get(self, key):\n        if key not in self.cache:\n            return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n\n    def put(self, key, value):\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.cap:\n            self.cache.popitem(last=False)',
    edgeCases: ['Capacity 1 evicts the previous key on every new distinct key.'],
    completionCriteria: 'Maintains exact LRU eviction order in O(1) per operation.',
  },
];
