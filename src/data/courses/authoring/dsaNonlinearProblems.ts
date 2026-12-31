import type { CodingProblem } from '../../curriculumTypes';
import { DSA_NONLINEAR_EXTRA_PROBLEMS } from './dsaNonlinearExtraMaterials';
import { DSA_NONLINEAR_V2_PROBLEMS } from './dsaNonlinearExpansionV2';

/**
 * Coding problems for src/data/courses/authoring/dsaNonlinearAdditions.ts (6 lessons).
 * Lesson mapping:
 *   dsa-nonlinear-add-1 -> dsa-prob-nonlinear-1
 *   dsa-nonlinear-add-2 -> dsa-prob-nonlinear-2
 *   dsa-nonlinear-add-3 -> dsa-prob-nonlinear-3
 *   dsa-nonlinear-add-4 -> dsa-prob-nonlinear-4
 *   dsa-nonlinear-add-5 -> dsa-prob-nonlinear-5
 *   dsa-nonlinear-add-6 -> dsa-prob-nonlinear-6
 */
export const DSA_NONLINEAR_ADDITION_PROBLEMS: CodingProblem[] = [
  {
    id: 'dsa-prob-nonlinear-1',
    courseSlug: 'dsa',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: 'Measure BST Height and Search Cost',
    difficulty: 'Easy',
    concepts: ['BST invariant', 'Tree height', 'O(h) lookup'],
    statement:
      'Given a `Node(key, left=None, right=None)` class, write `tree_height(node)` (returning `-1` for `None`, `0` for a leaf) and `search_steps(node, key)` returning `(found: bool, comparisons: int)` for searching `key` in a BST.',
    inputDescription: 'Root `node` (or `None`) and integer `key`.',
    outputDescription: 'Height as an `int`, and `(found, comparisons)` tuple.',
    constraints: ['Empty tree height is `-1`', 'Each visited node counts as 1 comparison'],
    samples: [
      {
        input: 'Skewed 1->2->3->4; tree_height(root), search_steps(root, 4)',
        output: '(3, (True, 4))',
        explanation: 'A 4-node chain has height 3 and requires 4 comparisons to reach 4.',
      },
      {
        input: 'Balanced 2(1, 3(None, 4)); tree_height(root), search_steps(root, 5)',
        output: '(2, (False, 3))',
        explanation: 'Height is 2; searching for 5 visits 2 -> 3 -> 4 (3 comparisons) before hitting None.',
      },
    ],
    starterCode:
      'def tree_height(node):\n    pass\n\ndef search_steps(node, key):\n    pass\n',
    hints: [
      'For `tree_height`, return `-1` when `node is None`, else `1 + max(tree_height(node.left), tree_height(node.right))`.',
      'In `search_steps`, increment `steps` on each non-None node before comparing `key == node.key`.',
    ],
    expectedSteps: [
      'Compute height recursively with `-1` base case.',
      'Walk from root following `key < node.key` (left) or `>` (right).',
      'Count each visited node and return `(True/False, steps)`.',
    ],
    visualWalkthrough: [
      'Skewed `1->2->3->4`: visits 1, 2, 3, 4 -> `(True, 4)`.',
      'Empty tree: `tree_height(None) == -1`, `search_steps(None, 1) == (False, 0)`.',
    ],
    referenceSolution:
      'def tree_height(node):\n    if node is None:\n        return -1\n    return 1 + max(tree_height(node.left), tree_height(node.right))\n\ndef search_steps(node, key):\n    steps = 0\n    while node is not None:\n        steps += 1\n        if key == node.key:\n            return True, steps\n        node = node.left if key < node.key else node.right\n    return False, steps',
    edgeCases: [
      'Single node has height `0`.',
      'Absent key in skewed tree visits all `n` nodes.',
    ],
    completionCriteria: 'Accurately computes height and comparison count for skewed and balanced BSTs.',
  },
  {
    id: 'dsa-prob-nonlinear-2',
    courseSlug: 'dsa',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: 'AVL Single Right Rotation Preserving In-Order',
    difficulty: 'Medium',
    concepts: ['AVL rotation', 'Height update', 'In-order preservation'],
    statement:
      'Implement `rotate_right(root)` on an AVL `Node(key, left=None, right=None, height=0)` so that `pivot = root.left` becomes the new subtree root, `pivot.right` is reattached to `root.left`, and heights are updated bottom-up (`root` before `pivot`).',
    inputDescription: 'Node `root` with non-None `root.left`.',
    outputDescription: 'New subtree root `pivot` with updated heights.',
    constraints: ['Empty child height is `-1`', 'Update `root.height` before `pivot.height`'],
    samples: [
      {
        input: '30 -> left 20 -> left 10; r = rotate_right(n30)',
        output: 'r.key == 20, r.left.key == 10, r.right.key == 30, r.height == 1',
        explanation: 'Right rotation balances `[10, 20, 30]` with root 20 and height 1.',
      },
      {
        input: '30(left 20(left 10, right 25), right 40); r = rotate_right(n30)',
        output: 'r.key == 20, r.right.left.key == 25',
        explanation: 'Former `pivot.right` (25) becomes `30.left`, preserving sorted order.',
      },
    ],
    starterCode:
      'def h(node):\n    return -1 if node is None else node.height\n\ndef update_height(node):\n    node.height = 1 + max(h(node.left), h(node.right))\n\ndef rotate_right(root):\n    pass\n',
    hints: [
      '`pivot = root.left`; `root.left = pivot.right`; `pivot.right = root`.',
      'Call `update_height(root)` before `update_height(pivot)`.',
    ],
    expectedSteps: [
      'Save `pivot = root.left`.',
      'Reattach `pivot.right` as `root.left` and `root` as `pivot.right`.',
      'Update `root.height`, then `pivot.height`, and return `pivot`.',
    ],
    visualWalkthrough: [
      'Before: `30.left = 20`, `20.right = 25`.',
      'After: `20.right = 30`, `30.left = 25`; in-order remains `10, 20, 25, 30, 40`.',
    ],
    referenceSolution:
      'def h(node):\n    return -1 if node is None else node.height\n\ndef update_height(node):\n    node.height = 1 + max(h(node.left), h(node.right))\n\ndef rotate_right(root):\n    pivot = root.left\n    root.left = pivot.right\n    pivot.right = root\n    update_height(root)\n    update_height(pivot)\n    return pivot',
    edgeCases: [
      'Non-empty `pivot.right` must not be dropped during rotation.',
    ],
    completionCriteria: 'Rotates subtrees while preserving sorted in-order keys and accurate heights.',
  },
  {
    id: 'dsa-prob-nonlinear-3',
    courseSlug: 'dsa',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: 'Complete AVL Insert with Single & Double Rotations',
    difficulty: 'Medium',
    concepts: ['AVL insert', 'LL / RR / LR / RL rotations', 'Duplicate keys'],
    statement:
      'Implement `avl_insert(node, key)` using `Node(key)` (initial `height=0`) that inserts `key` (ignoring duplicates), updates heights bottom-up, and repairs LL, RR, LR, and RL imbalances.',
    inputDescription: 'Root `node` (or `None`) and integer `key`.',
    outputDescription: 'Balanced AVL root `Node` after insertion.',
    constraints: ['Ignore duplicate keys', 'All nodes in returned tree must have balance factor in `{-1, 0, 1}`'],
    samples: [
      {
        input: 'Insert 30, 10, 20 into empty tree',
        output: 'root.key == 20, root.left.key == 10, root.right.key == 30',
        explanation: 'Triggers LR double rotation: left-rotate at 10, then right-rotate at 30.',
      },
      {
        input: 'Insert 10, 20, 30, 20',
        output: 'root.key == 20, total nodes == 3',
        explanation: 'RR single rotation balances `[10, 20, 30]`, and duplicate `20` is ignored.',
      },
    ],
    starterCode:
      'class Node:\n    def __init__(self, key):\n        self.key = key\n        self.left = None\n        self.right = None\n        self.height = 0\n\ndef avl_insert(node, key):\n    pass\n',
    hints: [
      'Compute `balance = h(node.left) - h(node.right)`.',
      'If `balance > 1 and key > node.left.key`: `node.left = rotate_left(node.left)`, then `return rotate_right(node)`.',
      'Mirror for `balance < -1 and key < node.right.key`.',
    ],
    expectedSteps: [
      'Standard BST insert; return `node` on duplicate.',
      'Update `node.height` and compute `balance`.',
      'Apply LL, LR, RR, or RL rotation if `|balance| > 1`.',
    ],
    visualWalkthrough: [
      'Insert 30, 10, 20 -> `balance(30) = +2`, `20 > 10` (LR).',
      'Left-rotate `10` -> `30.left = 20`; right-rotate `30` -> root `20(10, 30)`.',
    ],
    referenceSolution:
      'class Node:\n    def __init__(self, key):\n        self.key = key\n        self.left = None\n        self.right = None\n        self.height = 0\n\ndef h(node):\n    return -1 if node is None else node.height\n\ndef update_height(node):\n    node.height = 1 + max(h(node.left), h(node.right))\n\ndef rotate_right(root):\n    pivot = root.left\n    root.left = pivot.right\n    pivot.right = root\n    update_height(root)\n    update_height(pivot)\n    return pivot\n\ndef rotate_left(root):\n    pivot = root.right\n    root.right = pivot.left\n    pivot.left = root\n    update_height(root)\n    update_height(pivot)\n    return pivot\n\ndef avl_insert(node, key):\n    if node is None:\n        return Node(key)\n    if key < node.key:\n        node.left = avl_insert(node.left, key)\n    elif key > node.key:\n        node.right = avl_insert(node.right, key)\n    else:\n        return node\n    update_height(node)\n    balance = h(node.left) - h(node.right)\n    if balance > 1:\n        if key > node.left.key:\n            node.left = rotate_left(node.left)\n        return rotate_right(node)\n    if balance < -1:\n        if key < node.right.key:\n            node.right = rotate_right(node.right)\n        return rotate_left(node)\n    return node',
    edgeCases: [
      'Empty tree returns a single `Node(key)` with `height == 0`.',
      'Duplicate key does not change node count or heights.',
    ],
    completionCriteria: 'Handles LL, RR, LR, RL rotations and duplicate keys cleanly.',
  },
  {
    id: 'dsa-prob-nonlinear-4',
    courseSlug: 'dsa',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m2',
    title: 'Disjoint-Set Union with Path Compression',
    difficulty: 'Medium',
    concepts: ['DSU', 'Union by size', 'Path compression'],
    statement:
      'Implement `DSU(n)` with `find(x)` (path compression), `union(a, b)` (union by size, returning `True` if merged and `False` if already connected), and `connected(a, b)`.',
    inputDescription: 'Integer `n` and sequences of `union(a, b)` / `connected(a, b)` calls.',
    outputDescription: 'Boolean merge/connectivity results and compressed parent links.',
    constraints: ['`0 <= a, b < n`', 'Use both union by size and path compression'],
    samples: [
      {
        input: 'd = DSU(5); d.union(0, 1), d.union(1, 2), d.union(0, 2), d.connected(0, 2), d.connected(0, 3)',
        output: '(True, True, False, True, False)',
        explanation: '`union(0, 2)` returns `False` because 0 and 2 already share a representative.',
      },
      {
        input: 'd = DSU(1); d.connected(0, 0)',
        output: 'True',
        explanation: 'Every element is always connected to itself.',
      },
    ],
    starterCode:
      'class DSU:\n    def __init__(self, n):\n        pass\n\n    def find(self, x):\n        pass\n\n    def union(self, a, b):\n        pass\n\n    def connected(self, a, b):\n        pass\n',
    hints: [
      'In `find(x)`, `if self.parent[x] != x: self.parent[x] = self.find(self.parent[x])`.',
      'In `union(a, b)`, find `ra, rb`; if equal return `False`; swap so `size[ra] >= size[rb]`.',
    ],
    expectedSteps: [
      'Initialize `parent = list(range(n))` and `size = [1] * n`.',
      'Compress paths in `find`.',
      'Attach smaller root to larger root in `union`.',
    ],
    visualWalkthrough: [
      'Initial: `{0} {1} {2} {3} {4}`.',
      '`union(0, 1)` -> `{0,1}`; `union(1, 2)` -> `{0,1,2}`.',
      '`union(0, 2)` sees `find(0) == find(2)` -> returns `False`.',
    ],
    referenceSolution:
      'class DSU:\n    def __init__(self, n):\n        self.parent = list(range(n))\n        self.size = [1] * n\n\n    def find(self, x):\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def union(self, a, b):\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        if self.size[ra] < self.size[rb]:\n            ra, rb = rb, ra\n        self.parent[rb] = ra\n        self.size[ra] += self.size[rb]\n        return True\n\n    def connected(self, a, b):\n        return self.find(a) == self.find(b)',
    edgeCases: [
      '`union(x, x)` returns `False` without modifying `size`.',
    ],
    completionCriteria: 'Path compression and union by size pass connectivity and no-op merge checks.',
  },
  {
    id: 'dsa-prob-nonlinear-5',
    courseSlug: 'dsa',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m2',
    title: 'Segment Tree for Point Updates & Range Sums',
    difficulty: 'Medium',
    concepts: ['Segment tree', 'Half-open intervals [lo, hi)', 'O(log n) update & query'],
    statement:
      'Implement `SegmentTree(values)` supporting `update(idx, val)` (sets `values[idx] = val`) and `query(ql, qh)` returning the sum over half-open interval `[ql, qh)` in `O(log n)` time.',
    inputDescription: 'Non-empty list `values`, point updates `(idx, val)`, and half-open queries `[ql, qh)`.',
    outputDescription: 'Integer sum over `[ql, qh)` (`0` when `ql >= qh` or disjoint).',
    constraints: ['Use half-open intervals `[lo, hi)`', 'Handle empty/disjoint queries by returning `0`'],
    samples: [
      {
        input: 'st = SegmentTree([2, 1, 3, 4]); st.query(1, 3), st.update(2, 5), st.query(1, 3), st.query(0, 4)',
        output: '(4, None, 6, 12)',
        explanation: 'Initially `1 + 3 = 4`; after setting index 2 to 5, `[1, 3)` is `1 + 5 = 6` and `[0, 4)` is `12`.',
      },
      {
        input: 'st = SegmentTree([7]); st.query(0, 1), st.query(1, 1)',
        output: '(7, 0)',
        explanation: 'Single-element tree returns `7` for `[0, 1)` and `0` for empty `[1, 1)`.',
      },
    ],
    starterCode:
      'class SegmentTree:\n    def __init__(self, values):\n        pass\n\n    def update(self, idx, val):\n        pass\n\n    def query(self, ql, qh):\n        pass\n',
    hints: [
      'Allocate `self.tree = [0] * (4 * self.n)` and build recursively on `[0, n)`.',
      'In `_query(node, lo, hi, ql, qh)`: if `qh <= lo or hi <= ql: return 0`; if `ql <= lo and hi <= qh: return self.tree[node]`.',
    ],
    expectedSteps: [
      'Build leaves when `hi - lo == 1` and sum children upward.',
      'In `update`, recurse to the leaf containing `idx` and recompute parent sums.',
      'In `query`, return `0` on disjoint `[ql, qh)`, `tree[node]` on full cover, else split at `mid`.',
    ],
    visualWalkthrough: [
      '`[0, 4)` stores `10`, `[0, 2)` stores `3`, `[2, 4)` stores `7`.',
      '`update(2, 5)` updates leaf `2` -> `[2, 4) = 9` -> `[0, 4) = 12`.',
    ],
    referenceSolution:
      'class SegmentTree:\n    def __init__(self, values):\n        self.n = len(values)\n        self.tree = [0] * (4 * max(1, self.n))\n        if self.n > 0:\n            self._build(1, 0, self.n, values)\n\n    def _build(self, node, lo, hi, values):\n        if hi - lo == 1:\n            self.tree[node] = values[lo]\n            return\n        mid = (lo + hi) // 2\n        self._build(2 * node, lo, mid, values)\n        self._build(2 * node + 1, mid, hi, values)\n        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]\n\n    def update(self, idx, val):\n        self._update(1, 0, self.n, idx, val)\n\n    def _update(self, node, lo, hi, idx, val):\n        if hi - lo == 1:\n            self.tree[node] = val\n            return\n        mid = (lo + hi) // 2\n        if idx < mid:\n            self._update(2 * node, lo, mid, idx, val)\n        else:\n            self._update(2 * node + 1, mid, hi, idx, val)\n        self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]\n\n    def query(self, ql, qh):\n        if self.n == 0 or qh <= ql:\n            return 0\n        return self._query(1, 0, self.n, ql, qh)\n\n    def _query(self, node, lo, hi, ql, qh):\n        if qh <= lo or hi <= ql:\n            return 0\n        if ql <= lo and hi <= qh:\n            return self.tree[node]\n        mid = (lo + hi) // 2\n        return self._query(2 * node, lo, mid, ql, qh) + self._query(2 * node + 1, mid, hi, ql, qh)',
    edgeCases: [
      'Boundary-adjacent `[0, 2)` and `[2, 4)` are disjoint (`qh <= lo` uses `<=`, not `<`).',
      'Empty query `ql >= qh` returns `0`.',
    ],
    completionCriteria: 'Half-open queries and point updates match brute-force sums.',
  },
  {
    id: 'dsa-prob-nonlinear-6',
    courseSlug: 'dsa',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m2',
    title: 'Capstone · Offline Connectivity by Time Window',
    difficulty: 'Medium',
    concepts: ['Segment tree over time', 'Rollback DSU', 'Half-open active intervals'],
    statement:
      'Implement `offline_connectivity(n, num_slots, edge_intervals, queries)` where `edge_intervals` is a list of `(u, v, start, end)` (active on half-open `[start, end)`) and `queries` is a list of `(t, a, b)`. Return a list of booleans indicating whether `a` and `b` are connected at time `t` using a segment tree over `[0, num_slots)` and a rollback DSU.',
    inputDescription: 'Node count `n`, timeline length `num_slots`, `(u, v, start, end)` edges, and `(t, a, b)` queries.',
    outputDescription: 'List of `bool` answers in the same order as `queries`.',
    constraints: ['Do NOT use path compression (use union by size + rollback stack)', 'Ignore empty edge intervals `start >= end`'],
    samples: [
      {
        input: 'offline_connectivity(3, 4, [(0, 1, 0, 3), (1, 2, 1, 4)], [(0, 0, 2), (1, 0, 2), (3, 0, 2)])',
        output: '[False, True, False]',
        explanation: 'At t=0 only (0,1) is active; at t=1 both are active; at t=3 only (1,2) is active.',
      },
      {
        input: 'offline_connectivity(2, 1, [(0, 1, 0, 0)], [(0, 0, 1)])',
        output: '[False]',
        explanation: 'Empty half-open interval `[0, 0)` never activates edge `(0, 1)`.',
      },
    ],
    starterCode:
      'def offline_connectivity(n, num_slots, edge_intervals, queries):\n    # Build a segment tree over [0, num_slots) and traverse with a rollback DSU\n    pass\n',
    hints: [
      'Clip each edge interval to `[max(0, start), min(num_slots, end))` and skip if `start >= end`.',
      'In RollbackDSU, push `(rb, old_parent_rb, ra, old_size_ra)` only when `ra != rb`.',
      'Before recursing left/right, snapshot `len(dsu.history)`, apply node edges, and rollback afterward.',
    ],
    expectedSteps: [
      'Insert each non-empty edge interval into covering segment-tree nodes.',
      'Group queries by leaf time `t`.',
      'DFS the segment tree: snapshot DSU, union node edges, answer leaf queries, then rollback.',
    ],
    visualWalkthrough: [
      'Edge `(0, 1)` on `[0, 3)` covers `[0, 2)` and `[2, 3)`.',
      'At `t=1`, both `(0, 1)` and `(1, 2)` are on the root-to-leaf path -> `connected(0, 2) = True`.',
      'Backtracking pops `(0, 1)` before visiting `t=3` -> `connected(0, 2) = False`.',
    ],
    referenceSolution:
      'class RollbackDSU:\n    def __init__(self, n):\n        self.parent = list(range(n))\n        self.size = [1] * n\n        self.history = []\n\n    def find(self, x):\n        while self.parent[x] != x:\n            x = self.parent[x]\n        return x\n\n    def union(self, a, b):\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return\n        if self.size[ra] < self.size[rb]:\n            ra, rb = rb, ra\n        self.history.append((rb, self.parent[rb], ra, self.size[ra]))\n        self.parent[rb] = ra\n        self.size[ra] += self.size[rb]\n\n    def rollback(self, snapshot):\n        while len(self.history) > snapshot:\n            rb, old_p, ra, old_s = self.history.pop()\n            self.parent[rb] = old_p\n            self.size[ra] = old_s\n\ndef offline_connectivity(n, num_slots, edge_intervals, queries):\n    if num_slots <= 0:\n        return []\n    tree_edges = [[] for _ in range(4 * num_slots)]\n    def add_edge(node, lo, hi, ql, qh, edge):\n        if qh <= lo or hi <= ql:\n            return\n        if ql <= lo and hi <= qh:\n            tree_edges[node].append(edge)\n            return\n        mid = (lo + hi) // 2\n        add_edge(2 * node, lo, mid, ql, qh, edge)\n        add_edge(2 * node + 1, mid, hi, ql, qh, edge)\n    for u, v, s, e in edge_intervals:\n        s2, e2 = max(0, s), min(num_slots, e)\n        if s2 < e2:\n            add_edge(1, 0, num_slots, s2, e2, (u, v))\n    at_time = [[] for _ in range(num_slots)]\n    for idx, (t, a, b) in enumerate(queries):\n        at_time[t].append((idx, a, b))\n    answers = [False] * len(queries)\n    dsu = RollbackDSU(n)\n    def dfs(node, lo, hi):\n        snap = len(dsu.history)\n        for u, v in tree_edges[node]:\n            dsu.union(u, v)\n        if hi - lo == 1:\n            for idx, a, b in at_time[lo]:\n                answers[idx] = dsu.find(a) == dsu.find(b)\n        else:\n            mid = (lo + hi) // 2\n            dfs(2 * node, lo, mid)\n            dfs(2 * node + 1, mid, hi)\n        dsu.rollback(snap)\n    dfs(1, 0, num_slots)\n    return answers',
    edgeCases: [
      'Duplicate unions on the same component must not corrupt `rollback`.',
      'Queries at the same timestamp `t` are all answered in original index order.',
    ],
    completionCriteria: 'Answers all time-window connectivity queries accurately with clean DSU rollback.',
  },
  ...DSA_NONLINEAR_EXTRA_PROBLEMS,
  ...DSA_NONLINEAR_V2_PROBLEMS,
];
