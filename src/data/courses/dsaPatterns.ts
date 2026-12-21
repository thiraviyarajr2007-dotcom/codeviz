import type { LessonItem, CodingProblem } from '../curriculumTypes';
export const DSA_PATTERN_LESSONS: LessonItem[] = [
  {
    "id": "dsa-11",
    "courseSlug": "dsa",
    "moduleId": "dsa-m1",
    "sectionId": "dsa-search",
    "title": "Two Pointers: Find a Pair in Sorted Data",
    "durationMinutes": 18,
    "duration": "18 min",
    "type": "Guided Practice",
    "availability": "available",
    "objective": "Move two boundaries to find a target sum without enumerating all pairs.",
    "explanation": "For a sorted array, a sum below the target requires a larger left value. A sum above the target requires a smaller right value. Each move discards pairs that cannot work, giving O(n) time and O(1) auxiliary space. Return distinct indices, not necessarily distinct values.",
    "conceptOneSentence": "Move two boundaries to find a target sum without enumerating all pairs.",
    "whyItMatters": "Reuse information between iterations instead of recomputing overlapping work.",
    "codeLanguage": "python",
    "codeExample": "def pair_sum(a, target):\n    left, right = 0, len(a) - 1\n    while left < right:\n        total = a[left] + a[right]\n        if total == target: return (left, right)\n        if total < target: left += 1\n        else: right -= 1\n    return None",
    "walkthroughSteps": [
      "1 + 9 = 10: move left.",
      "3 + 9 = 12: move right.",
      "3 + 7 = 10: move left.",
      "4 + 7 = 11: return (2, 3)."
    ],
    "visualSpec": {
      "mode": "simulation",
      "title": "Two Pointers: Find a Pair in Sorted Data",
      "caption": "Original curated trace. Practice additional inputs in the scratchpad; code is not executed.",
      "steps": [
        {
          "label": "Boundaries",
          "activeLine": 2,
          "state": { array: '[1, 3, 4, 7, 9]', left: '0', right: '4', sum: '10' },
          "note": "Target 11. Keep distinct indices: left must stay below right."
        },
        {
          "label": "Compare sum",
          "activeLine": 4,
          "state": { array: '[1, 3, 4, 7, 9]', left: '0', right: '4', sum: '10' },
          "note": "a[0] + a[4] = 1 + 9 = 10, which is too small."
        },
        {
          "label": "Move left",
          "activeLine": 6,
          "state": { array: '[1, 3, 4, 7, 9]', left: '1', right: '4', sum: '10' },
          "note": "10 < 11, so move left forward to seek a larger sum."
        },
        {
          "label": "Compare sum",
          "activeLine": 4,
          "state": { array: '[1, 3, 4, 7, 9]', left: '1', right: '4', sum: '12' },
          "note": "a[1] + a[4] = 3 + 9 = 12, which is too large."
        },
        {
          "label": "Move right",
          "activeLine": 7,
          "state": { array: '[1, 3, 4, 7, 9]', left: '1', right: '3', sum: '10' },
          "note": "12 > 11, so move right backward to seek a smaller sum."
        },
        {
          "label": "Compare sum",
          "activeLine": 4,
          "state": { array: '[1, 3, 4, 7, 9]', left: '1', right: '3', sum: '10' },
          "note": "a[1] + a[3] = 3 + 7 = 10, which is too small."
        },
        {
          "label": "Move left",
          "activeLine": 6,
          "state": { array: '[1, 3, 4, 7, 9]', left: '2', right: '3', sum: '10' },
          "note": "10 < 11, so move left forward again."
        },
        {
          "label": "Found",
          "activeLine": 5,
          "state": { array: '[1, 3, 4, 7, 9]', left: '2', right: '3', sum: '11' },
          "output": "(2, 3)",
          "note": "a[2] + a[3] = 4 + 7 = 11. Return indices of the pair. Empty or one-element inputs return None."
        }
      ]
    },
    "commonMistake": {
      "wrongCode": "if total < target: right -= 1",
      "fixedCode": "if total < target: left += 1",
      "explanation": "Decreasing the right value cannot increase a sum that is already too small."
    },
    "quickCheck": {
      "prompt": "For [1, 3, 4, 7, 9] and target 11, the first sum is 10. Which pointer moves?",
      "options": [
        "left moves right",
        "right moves left",
        "both move"
      ],
      "correctIndex": 0,
      "explanation": "Move left to seek a larger sum. Sorted order justifies discarding the current left endpoint."
    },
    "problemIds": [
      "dsa-11-practice"
    ],
    "route": "/workspace?course=dsa&lesson=dsa-11"
  },
  {
    "id": "dsa-12",
    "courseSlug": "dsa",
    "moduleId": "dsa-m1",
    "sectionId": "dsa-search",
    "title": "Sliding Window: Maximum Fixed-Size Sum",
    "durationMinutes": 18,
    "duration": "18 min",
    "type": "Guided Practice",
    "availability": "available",
    "objective": "Reuse the previous window sum by removing one value and adding one value.",
    "explanation": "A window of k consecutive elements shifts one position at a time. Subtract the outgoing element and add the incoming one. After O(k) initialization, each slide costs O(1), so the complete scan costs O(n) time and O(1) auxiliary space. Negative inputs are valid: initialize best to the first actual sum, never zero.",
    "conceptOneSentence": "Reuse the previous window sum by removing one value and adding one value.",
    "whyItMatters": "Reuse information between iterations instead of recomputing overlapping work.",
    "codeLanguage": "python",
    "codeExample": "def max_window_sum(a, k):\n    if k < 1 or k > len(a): raise ValueError(\"invalid window\")\n    total = sum(a[:k])\n    best = total\n    for right in range(k, len(a)):\n        total += a[right] - a[right - k]\n        best = max(best, total)\n    return best",
    "walkthroughSteps": [
      "First window [2, -1] sums to 1.",
      "Slide one: remove 2 and add 3, so 1 - 2 + 3 = 2.",
      "Slide again: remove -1 and add 4, so 2 - (-1) + 4 = 7.",
      "Return max(1, 2, 7) = 7."
    ],
    "visualSpec": {
      "mode": "simulation",
      "title": "Sliding Window: Maximum Fixed-Size Sum",
      "caption": "Original curated trace. Practice additional inputs in the scratchpad; code is not executed.",
      "steps": [
        {
          "label": "First window",
          "activeLine": 4,
          "state": {
            "array": "[2, -1, 3, 4]",
            "window": "[0, 1]",
            "sum": "1",
            "best": "1"
          },
          "note": "k = 2. Initialize from 2 + (-1), not from zero."
        },
        {
          "label": "Slide one",
          "activeLine": 6,
          "state": {
            "array": "[2, -1, 3, 4]",
            "window": "[1, 2]",
            "sum": "2",
            "best": "1"
          },
          "note": "Remove 2 and add 3: 1 - 2 + 3 = 2."
        },
        {
          "label": "Update best",
          "activeLine": 7,
          "state": {
            "array": "[2, -1, 3, 4]",
            "window": "[1, 2]",
            "sum": "2",
            "best": "2"
          },
          "note": "The best sum so far is 2."
        },
        {
          "label": "Final slide",
          "activeLine": 6,
          "state": {
            "array": "[2, -1, 3, 4]",
            "window": "[2, 3]",
            "sum": "7",
            "best": "2"
          },
          "note": "Remove -1 and add 4: 2 - (-1) + 4 = 7."
        },
        {
          "label": "Update best",
          "activeLine": 7,
          "state": {
            "array": "[2, -1, 3, 4]",
            "window": "[2, 3]",
            "sum": "7",
            "best": "7"
          },
          "note": "The final window improves the best sum."
        },
        {
          "label": "Return",
          "activeLine": 8,
          "state": {
            "array": "[2, -1, 3, 4]",
            "window": "[2, 3]",
            "sum": "7",
            "best": "7"
          },
          "output": "7",
          "note": "Each array value enters and leaves the window at most once."
        }
      ]
    },
    "commonMistake": {
      "wrongCode": "best = 0",
      "fixedCode": "best = sum(a[:k])",
      "explanation": "All-negative arrays can have a negative maximum; zero would report a window that never existed."
    },
    "quickCheck": {
      "prompt": "A window sum is 5. The outgoing value is -2 and incoming value is 3. What is the next sum?",
      "options": [
        "6",
        "10",
        "0"
      ],
      "correctIndex": 1,
      "explanation": "5 - (-2) + 3 = 10. Subtracting a negative increases the sum."
    },
    "problemIds": [
      "dsa-12-practice"
    ],
    "route": "/workspace?course=dsa&lesson=dsa-12"
  }
];
export const DSA_PATTERN_PROBLEMS: CodingProblem[] = [
  {
    "id": "dsa-11-practice",
    "courseSlug": "dsa",
    "moduleId": "dsa-m1",
    "sectionId": "dsa-search",
    "title": "Two Pointers: Find a Pair in Sorted Data",
    "difficulty": "Medium",
    "concepts": [
      "Two Pointers: Find a Pair in Sorted Data"
    ],
    "statement": "Move two boundaries to find a target sum without enumerating all pairs.",
    "inputDescription": "Sorted integer array and target sum.",
    "outputDescription": "A pair of distinct indices, or None.",
    "constraints": [
      "Empty and one-element arrays return None.",
      "[5, 5], target 10 returns two distinct indices.",
      "Unsorted input invalidates the pointer-movement proof."
    ],
    "samples": [
      {
        "input": "pair_sum([1, 3, 4, 7, 9], 11)",
        "output": "(2, 3)",
        "explanation": "1 + 9 = 10: move left. 3 + 9 = 12: move right. 3 + 7 = 10: move left. 4 + 7 = 11: return (2, 3)."
      }
    ],
    "starterCode": "def pair_sum(a, target):\n    # Write your solution here\n    pass",
    "hints": [
      "Decreasing the right value cannot increase a sum that is already too small."
    ],
    "expectedSteps": [
      "1 + 9 = 10: move left.",
      "3 + 9 = 12: move right.",
      "3 + 7 = 10: move left.",
      "4 + 7 = 11: return (2, 3)."
    ],
    "visualWalkthrough": [
      "1 + 9 = 10: move left.",
      "3 + 9 = 12: move right.",
      "3 + 7 = 10: move left.",
      "4 + 7 = 11: return (2, 3)."
    ],
    "referenceSolution": "def pair_sum(a, target):\n    left, right = 0, len(a) - 1\n    while left < right:\n        total = a[left] + a[right]\n        if total == target: return (left, right)\n        if total < target: left += 1\n        else: right -= 1\n    return None",
    "edgeCases": [
      "Empty and one-element arrays return None.",
      "[5, 5], target 10 returns two distinct indices.",
      "Unsorted input invalidates the pointer-movement proof."
    ],
    "completionCriteria": "Self-reported after tracing the sample and edge cases; not automatically graded."
  },
  {
    "id": "dsa-12-practice",
    "courseSlug": "dsa",
    "moduleId": "dsa-m1",
    "sectionId": "dsa-search",
    "title": "Sliding Window: Maximum Fixed-Size Sum",
    "difficulty": "Medium",
    "concepts": [
      "Sliding Window: Maximum Fixed-Size Sum"
    ],
    "statement": "Reuse the previous window sum by removing one value and adding one value.",
    "inputDescription": "Integer array and valid window size k.",
    "outputDescription": "Maximum sum of k consecutive elements.",
    "constraints": [
      "Reject k = 0, negative k, or k larger than the input.",
      "k equal to the array length yields one window.",
      "All-negative arrays must not return zero."
    ],
    "samples": [
      {
        "input": "max_window_sum([-5, -2, -3], 2)",
        "output": "-5",
        "explanation": "First window [-5, -2] sums to -7. Remove -5 and add -3: -7 + 5 - 3 = -5. Return max(-7, -5) = -5."
      }
    ],
    "starterCode": "def max_window_sum(a, k):\n    # Write your solution here\n    pass",
    "hints": [
      "All-negative arrays can have a negative maximum; zero would report a window that never existed."
    ],
    "expectedSteps": [
      "First window [-5, -2] sums to -7.",
      "Remove -5 and add -3: -7 + 5 - 3 = -5.",
      "Return max(-7, -5) = -5."
    ],
    "visualWalkthrough": [
      "First window [-5, -2] sums to -7.",
      "Remove -5 and add -3: -7 + 5 - 3 = -5.",
      "Return max(-7, -5) = -5."
    ],
    "referenceSolution": "def max_window_sum(a, k):\n    if k < 1 or k > len(a): raise ValueError(\"invalid window\")\n    total = sum(a[:k])\n    best = total\n    for right in range(k, len(a)):\n        total += a[right] - a[right - k]\n        best = max(best, total)\n    return best",
    "edgeCases": [
      "Reject k = 0, negative k, or k larger than the input.",
      "k equal to the array length yields one window.",
      "All-negative arrays must not return zero."
    ],
    "completionCriteria": "Self-reported after tracing the sample and edge cases; not automatically graded."
  }
];
