import type { StudyGuide } from './types';

export const DSA_NONLINEAR_STUDY_GUIDE: StudyGuide = {
  trackSlug: 'dsa-nonlinear',
  title: 'DSA Non-Linear Complete Study Guide',
  summary:
    'Traversal & graph algorithm decision matrix, worked examples, common pitfalls, and 3 visualizer-linked checkpoints for trees, BSTs, AVL rotations, heaps, BFS/DFS, topological sort, Dijkstra, DSU, and segment trees.',
  sections: [
    {
      heading: 'Traversal & Graph Algorithm Cheat Sheet',
      bullets: [
        '**Preorder** (`node, L, R`): serialize/copy a tree. **Inorder** (`L, node, R`): sorted keys of a BST. **Postorder** (`L, R, node`): delete/compute heights & diameter. **Level-order (BFS)**: shortest hops / zigzag layers.',
        '**BFS**: unweighted shortest paths. **DFS**: connected components / grid flood-fill / recursion. **Topological Sort**: DAG scheduling & cycle detection.',
        '**Dijkstra**: non-negative weighted shortest paths (`O((V+E) log V)`). **Union-Find (DSU)**: dynamic connected components (`O(α(n))`). **Segment Tree**: range queries + point updates (`O(log n)`).',
      ],
      relatedLessonIds: ['dsa-4', 'dsa-8', 'dsa-10', 'dsa-5'],
    },
    {
      heading: 'BST Validation, Inorder & AVL Balance',
      steps: [
        'Worked Example: Validating root `5` with right child `4` and left-of-4 `3`: pass bounds `(low, high)` down (`5` gives right child `(5, +inf)`), immediately catching `3 <= 5`.',
        'An **AVL Tree** maintains `balanceFactor = height(left) - height(right)` in `{-1, 0, +1}` with `LL -> R`, `RR -> L`, `LR -> L+R`, `RL -> R+L`.',
        'Common Pitfall: Validating only `node.left.key < node.key < node.right.key` misses deep ancestor violations.',
      ],
      codeSnippet: `def check(node, low, high):
    if node is None: return True
    if not (low < node.key < high): return False
    return check(node.left, low, node.key) and check(node.right, node.key, high)`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-nonlinear-add-1', 'dsa-nonlinear-add-2', 'dsa-nonlinear-add-3'],
    },
    {
      heading: 'Heaps & Priority Queues',
      bullets: [
        'Use a **min-heap of size `k`** to find the `k`-th largest element in `O(n log k)` time and `O(k)` space.',
        'Worked Example: On `[3, 2, 1, 5, 6, 4]` with `k=2`, pushing and popping extras leaves `[5, 6]` with root `heap[0] == 5`.',
        'Common Pitfall: Using a max-heap when you only need top-`k` wastes `O(n)` extra space instead of `O(k)`.',
      ],
      codeSnippet: `heap = []
for x in nums:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
return heap[0]`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-5'],
    },
    {
      heading: 'Graphs: BFS, Topological Sort & Dijkstra',
      bullets: [
        'Worked Example: Kahn’s BFS tracks `indegree[v]`; if `done < num_courses` after the queue empties, a directed cycle exists.',
        'Common Pitfall 1 (BFS): Marking `visited` on pop instead of **on enqueue** causes duplicate queue blowup.',
        'Common Pitfall 2 (Dijkstra): Negative edge weights break the greedy assumption that popped distances are final.',
      ],
      codeSnippet: `if nxt not in seen:
    seen.add(nxt)          # mark ON enqueue
    q.append((nxt, d + 1))`,
      codeLanguage: 'python',
      relatedLessonIds: ['dsa-8', 'dsa-10', 'dsa-5'],
    },
    {
      heading: 'Disjoint-Set Union (DSU) & Segment Trees',
      bullets: [
        'Always union the *roots* (`find(a)`, `find(b)`), never raw non-root nodes.',
        'Combine **Union by Rank/Size** with **Path Compression** for `O(α(n))` amortized operations.',
        'In **Rollback DSU** (offline connectivity), skip path compression so every union modifies one parent pointer and unwinds cleanly.',
        'Use half-open intervals `[nodeL, nodeR)` in Segment Trees so disjoint checks are cleanly `nodeR <= ql or qr <= nodeL`.',
      ],
      relatedLessonIds: ['dsa-nonlinear-add-4', 'dsa-nonlinear-add-5', 'dsa-nonlinear-add-6'],
    },
    {
      heading: '3 Hands-On Visual Exploration Checkpoints',
      bullets: [
        '1. **BST & Graph Traversal Lab** (`/visualize/binary-trees-graph-traversal`): Switch between Balanced, Left-Skewed, and Right-Skewed trees and compare BFS queue vs DFS stack order.',
        '2. **AVL Rotation & Balance Factor Lab** (`/visualize/computed-traces`): Step through LL/RR/LR/RL rotations and verify in-order keys stay sorted.',
        '3. **Segment Tree & Disjoint Set Trace Lab** (`/visualize/computed-traces`): Trace half-open range queries and path-compressed `find()` calls.',
      ],
      relatedLessonIds: ['dsa-4', 'dsa-nonlinear-add-2', 'dsa-nonlinear-add-4', 'dsa-nonlinear-add-5'],
    },
  ],
};
