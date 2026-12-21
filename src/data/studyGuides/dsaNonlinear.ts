import type { StudyGuide } from './types';

export const DSA_NONLINEAR_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'dsa-nonlinear',
  title: 'DSA Non-Linear Complete Study Guide',
  summary:
    'Revision sheet for trees, graph traversals, BSTs, AVL rotations, Union-Find (DSU), segment trees, and rollback DSU for offline connectivity.',
  sections: [
    {
      heading: 'Trees, BFS & Graph Shortest Paths',
      bullets: [
        'BFS uses a FIFO queue (`popleft`) to explore unweighted graphs level by level and finds shortest hop counts.',
        'DFS uses recursion or a stack (`pop`) to explore one branch deeply before backtracking.',
        'In Dijkstra’s algorithm for graphs with non-negative edge weights, finalize a node’s shortest distance only when its best entry is *popped* from the min-heap, not when first discovered.',
      ],
      relatedLessonIds: ['dsa-4', 'dsa-8', 'dsa-10', 'dsa-5'],
    },
    {
      heading: 'Binary Search Trees (BST) & Balance',
      bullets: [
        'In a **BST**, every node’s left subtree holds smaller keys and its right subtree holds larger keys, so in-order traversal visits keys in sorted order.',
        'The BST property alone does not bound height: inserting sorted keys `[1, 2, 3, 4]` creates a skewed `O(n)` chain.',
        'Balanced trees keep height `O(log n)` so search, insert, and delete stay fast even on sorted input.',
      ],
      relatedLessonIds: ['dsa-nonlinear-add-1'],
    },
    {
      heading: 'AVL Trees, Balance Factors & Rotations',
      steps: [
        'An **AVL Tree** maintains `balanceFactor = height(left) - height(right)` in `{-1, 0, +1}` at every node.',
        'Four imbalance cases map to four fixes: `LL` -> right rotation, `RR` -> left rotation, `LR` -> left-then-right rotation, `RL` -> right-then-left rotation.',
        'When rotating, reattach the pivot’s inner child (`T2`) as the demoted root’s child so no keys are lost.',
        'Update the demoted node’s height *first*, then the promoted node’s height.',
      ],
      codeSnippet: `def rotate_right(y):
    x = y.left
    T2 = x.right
    x.right = y
    y.left = T2
    y.height = 1 + max(h(y.left), h(y.right))
    x.height = 1 + max(h(x.left), h(x.right))
    return x`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-nonlinear-add-2', 'dsa-nonlinear-add-3'],
    },
    {
      heading: 'Disjoint-Set Union (Union-Find)',
      bullets: [
        '**Union-Find** tracks connected components with `find(x)` (get group root) and `union(a, b)` (merge two groups).',
        'Always connect the *roots* (`ra = find(a)`, `rb = find(b)`), never raw non-root nodes.',
        'Combining **Union by Size/Rank** with **Path Compression** (`parent[x] = find(parent[x])`) gives amortized `O(α(n))` per operation, where **α(n)** ≤ 5 in practice.',
      ],
      codeSnippet: `def find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])
    return parent[x]`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-nonlinear-add-4'],
    },
    {
      heading: 'Segment Trees & Half-Open Intervals `[l, r)`',
      bullets: [
        'A **Segment Tree** stores range summaries (sum, min, max) over an array so both point updates and range queries run in `O(log n)`.',
        'Using **Half-Open Intervals `[start, end)`** makes splitting clean: `[l, mid)` and `[mid, r)` touch with zero overlap.',
        'A query combines only the **Canonical Segment-Tree Nodes** whose intervals lie completely inside `[ql, qr)` without spilling outside.',
      ],
      codeSnippet: `// No-overlap check for half-open [nodeL, nodeR) and [ql, qr):
// disjoint when nodeR <= ql || qr <= nodeL`,
      codeLanguage: 'text',
      relatedLessonIds: ['dsa-nonlinear-add-5'],
    },
    {
      heading: 'Rollback DSU & Non-Linear Pitfalls',
      bullets: [
        '**Rollback DSU** supports undoing temporary `union` calls during segment-tree time-divide-and-conquer for offline connectivity.',
        'Skip path compression in Rollback DSU (only use union by size/rank) and push every parent/size change onto an undo stack so snapshots restore cleanly.',
        'Common pitfalls: forgetting to reattach `T2` during AVL rotation, updating promoted height before demoted height, and using `<` instead of `<=` on half-open interval disjoint checks.',
      ],
      relatedLessonIds: ['dsa-nonlinear-add-6', 'dsa-nonlinear-add-2', 'dsa-nonlinear-add-3', 'dsa-nonlinear-add-5'],
    },
  ],
};
