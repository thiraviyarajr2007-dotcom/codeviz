import { CourseModule } from '../../curriculumTypes';

export const DSA_NONLINEAR_ADDITIONS: CourseModule[] = [
  {
    id: 'dsa-nonlinear-add-m1',
    courseSlug: 'dsa-nonlinear',
    title: 'Non-Linear Additions 1: Ordered Trees That Stay Efficient',
    objective: 'Build from binary-tree ordering and logarithmic search to understand balance invariants, rotations, and robust AVL updates.',
    lessons: [
      {
        id: 'dsa-nonlinear-add-1', problemIds: ['dsa-prob-nonlinear-1', 'dsa-nl-ex-05', 'dsa-nl-ex-06'],
        courseSlug: 'dsa-nonlinear',
        moduleId: 'dsa-nonlinear-add-m1',
        title: 'From BST Ordering to Height and Balance',
        durationMinutes: 18,
        duration: '18 min',
        type: 'Guided Practice',
        availability: 'available',
        objective: 'Use the binary-search-tree invariant and tree height to explain when ordered lookup is fast or slow.',
        conceptOneSentence: 'A binary search tree keeps smaller keys left and larger keys right, but lookup is O(h), so only a height near log₂(n) guarantees logarithmic search.',
        whyItMatters: 'Ordered indexes need both key ordering and controlled height: insertion order can turn a nominally efficient tree into a slow chain.',
        explanation: 'For a node with key k, every key in its left subtree is less than k and every key in its right subtree is greater than k. Search follows one root-to-leaf path, making its cost proportional to height h; a skewed tree of n nodes has h = n - 1 when height is measured in edges (a single node has height 0), while a balanced tree has height proportional to log₂(n). Earlier binary-tree and traversal lessons provide the prerequisite; the key new measure is height as a performance constraint.',
        walkthroughSteps: [
          'Insert 1, then 2, then 3, then 4: every new key is greater than the current node, so it becomes the previous maximum’s right child.',
          'Search for 4 in that tree: compare 1, 2, 3, then 4, following four links/comparisons along the right chain.',
          'Search for absent key 5 in the same tree: compare all four keys before reaching an empty child and returning not found.',
          'Compare the path cost with a height-balanced tree: search remains O(h), but keeping h = O(log n) bounds the path logarithmically.'
        ],
        visualSpec: {
          mode: 'static',
          title: 'Insertion order changes search height',
          caption: 'Both trees contain keys 1–4; the second tree reduces the longest root-to-leaf path.',
          headers: ['Shape', 'Root and children', 'Height / worst search'],
          rows: [
            { left: 'Skewed', middle: '1 →right 2 →right 3 →right 4', right: '3 edges (4 nodes); O(n)' },
            { left: 'Balanced', middle: '2; left 1, right 3 with right child 4', right: '2 edges; O(log n)' }
          ]
        },
        codeLanguage: 'python',
        codeExample: 'def contains(node, key):\n    while node is not None:\n        if key == node.key:\n            return True\n        node = node.left if key < node.key else node.right\n    return False',
        commonMistake: {
          wrongCode: '# A BST search is always O(log n).',
          fixedCode: '# Search costs O(h): O(log n) when balanced, O(n) when skewed.',
          explanation: 'The BST ordering rule alone does not constrain height; sorted insertion can produce a one-sided chain.'
        },
        quickCheck: {
          prompt: 'What is the worst-case lookup time in a BST that has become a chain of n nodes?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          correctIndex: 2,
          explanation: 'A lookup can follow every node along the chain, so its path length is proportional to n.'
        }
      },
      {
        id: 'dsa-nonlinear-add-2', problemIds: ['dsa-prob-nonlinear-2', 'dsa-nl-ex-07'],
        courseSlug: 'dsa-nonlinear',
        moduleId: 'dsa-nonlinear-add-m1',
        title: 'AVL Balance Factors and Single Rotations',
        durationMinutes: 22,
        duration: '22 min',
        type: 'Guided Practice',
        availability: 'available',
        objective: 'Recognize AVL imbalance and restore the ordering and height invariants with left or right rotations.',
        conceptOneSentence: 'An AVL tree keeps each node’s left and right subtree heights within one, repairing an insertion imbalance with a rotation that preserves in-order key order.',
        whyItMatters: 'Self-balancing ordered trees preserve predictable lookup, insertion, and deletion even when keys arrive in sorted order.',
        explanation: 'Define balance factor as height(left) − height(right); an AVL node must have a factor of −1, 0, or +1. If inserting 30, 20, 10 makes a left-left chain, a right rotation around 30 makes 20 the root with children 10 and 30. Rotation reconnects subtrees without changing the in-order sequence. The mirror case uses a left rotation for a right-right chain.',
        walkthroughSteps: [
          'Insert 30, then 20, then 10: the links are 30.left = 20 and 20.left = 10.',
          'At 30, left height exceeds right height by 2, a left-left imbalance.',
          'Right-rotate at 30: 20 becomes root; 10 is its left child and 30 its right child.',
          'Verify both properties: the in-order sequence is still 10, 20, 30, and every node now has balance factor in {−1, 0, +1}.'
        ],
        visualSpec: {
          mode: 'simulation',
          title: 'AVL right rotation (left-left case)',
          caption: 'Rotation pivots at 30; keys retain their sorted in-order sequence.',
          steps: [
            { label: 'Before repair', state: { tree: '30\\n└─L 20\\n   └─L 10', balanceAt30: '+2', inorder: '10, 20, 30', links: 'left=10; right=30', balanceAtRoot: '0', heights: 'left=1; right=1', balanceFactors: '0, 0, 0' }, note: 'The left subtree is two levels taller than the empty right subtree.' },
            { label: 'Promote child 20', state: { tree: '20', balanceAt30: '+2', inorder: '10, 20, 30', links: 'left=10; right=30', balanceAtRoot: '0', heights: 'left=1; right=1', balanceFactors: '0, 0, 0' }, note: 'A right rotation makes the old left child the root and the old root its right child.' },
            { label: 'Check invariant', state: { tree: '20(10, 30)', balanceAt30: '+2', inorder: '10, 20, 30', links: 'left=10; right=30', balanceAtRoot: '0', heights: 'left=1; right=1', balanceFactors: '0, 0, 0' }, output: 'AVL valid', note: 'The rotation restores balance without changing the search-tree ordering.' }
          ]
        },
        codeLanguage: 'python',
        codeExample: 'def rotate_right(root):\n    pivot = root.left\n    root.left = pivot.right\n    pivot.right = root\n    update_height(root)\n    update_height(pivot)\n    return pivot',
        commonMistake: {
          wrongCode: 'root.left = pivot\npivot.right = root',
          fixedCode: 'root.left = pivot.right\npivot.right = root',
          explanation: 'The pivot’s former right subtree must be reattached as the old root’s left subtree; omitting it can lose keys or break ordering.'
        },
        quickCheck: {
          prompt: 'After inserting 30, 20, 10 into an AVL tree, which repair restores balance?',
          options: ['Left rotation at 30', 'Right rotation at 30', 'Swap keys 10 and 30', 'Delete 20 and retry'],
          correctIndex: 1,
          explanation: 'The new key lies in the left subtree of the left child, so a single right rotation repairs the left-left case.'
        }
      },
      {
        id: 'dsa-nonlinear-add-3', problemIds: ['dsa-prob-nonlinear-3'],
        courseSlug: 'dsa-nonlinear',
        moduleId: 'dsa-nonlinear-add-m1',
        title: 'AVL Insertions: Double Rotations and Edge Cases',
        durationMinutes: 25,
        duration: '25 min',
        type: 'Guided Practice',
        availability: 'available',
        objective: 'Trace AVL insertion to the root, select single or double rotations, and test duplicate and height-update edge cases.',
        conceptOneSentence: 'AVL insertion repairs the first unbalanced ancestor on the path upward using single left-left or right-right rotations, or double left-right or right-left rotations, while updating child links and heights bottom-up.',
        whyItMatters: 'Real tree implementations fail most often at zig-zag cases or stale height metadata, not at the basic search-tree comparison.',
        explanation: 'After an ordinary BST insertion, walk back toward the root updating heights. For left-right imbalance, first left-rotate the left child, then right-rotate the unbalanced node; right-left is the mirror. A consistent empty-child height convention (for example −1, leaf height 0) makes balance calculations testable. Decide duplicate semantics explicitly; this lesson’s sample ignores duplicates.',
        walkthroughSteps: [
          'Insert 30, then 10, then 20. The new key is in the right subtree of 30’s left child, so node 30 has a left-right zig-zag.',
          'Left-rotate at 10: subtree 20 becomes the left child of 30 and 10 becomes 20’s left child.',
          'Right-rotate at 30: 20 becomes subtree root with children 10 and 30; the in-order sequence remains 10, 20, 30.',
          'Update the demoted nodes’ heights before the promoted node; test an empty tree and a repeated key to confirm the chosen behavior.'
        ],
        visualSpec: {
          mode: 'simulation',
          title: 'Left-right insertion repair',
          caption: 'Double rotation converts a zig-zag into a balanced three-node subtree.',
          steps: [
            { label: 'Before repair', state: { tree: '30\\n└─L 10\\n   └─R 20', pattern: 'LR', inorder: '10, 20, 30', heights: 'left=0; right=0' }, note: 'The heavy path turns left then right.' },
            { label: 'Rotate left at 10', state: { tree: '30\\n└─L 20\\n   └─L 10', pattern: 'LL', inorder: '10, 20, 30', heights: 'left=0; right=0' }, note: 'The left child’s right child moves up, producing a left-left shape.' },
            { label: 'Rotate right at 30', state: { tree: '20\\n├─L 10\\n└─R 30', pattern: 'LR', inorder: '10, 20, 30', heights: 'left=0; right=0' }, output: 'balanced', note: 'The subtree is balanced and the sorted key order is unchanged.' }
          ]
        },
        codeLanguage: 'python',
        codeExample: 'def insert(node, key):\n    if node is None:\n        return Node(key)\n    if key < node.key:\n        node.left = insert(node.left, key)\n    elif key > node.key:\n        node.right = insert(node.right, key)\n    else:\n        return node  # ignore duplicates\n    update_height(node)\n    balance = height(node.left) - height(node.right)\n    if balance > 1 and key > node.left.key:\n        node.left = rotate_left(node.left)\n    if balance > 1:\n        return rotate_right(node)\n    if balance < -1 and key < node.right.key:\n        node.right = rotate_right(node.right)\n    if balance < -1:\n        return rotate_left(node)\n    return node',
        commonMistake: {
          wrongCode: 'update_height(pivot)\nupdate_height(root)',
          fixedCode: 'update_height(root)  # demoted node first\nupdate_height(pivot)  # promoted node second',
          explanation: 'The promoted node’s height depends on the already-updated height of the demoted node; reversing this order can leave stale metadata.'
        },
        quickCheck: {
          prompt: 'Which sequence repairs a left-right imbalance at node 30?',
          options: ['Right-rotate at 30 only', 'Left-rotate at its left child, then right-rotate at 30', 'Left-rotate at 30 only', 'Swap the outer keys'],
          correctIndex: 1,
          explanation: 'The first rotation straightens the zig-zag; the second promotes the middle key to the subtree root.'
        }
      }
    ]
  },
  {
    id: 'dsa-nonlinear-add-m2',
    courseSlug: 'dsa-nonlinear',
    title: 'Non-Linear Additions 2: Connectivity and Range Integration',
    objective: 'Apply disjoint-set connectivity, then combine it with range-query structures in a tested offline connectivity mini-project.',
    lessons: [
      {
        id: 'dsa-nonlinear-add-4', problemIds: ['dsa-prob-nonlinear-4', 'dsa-nl-ex-14'],
        courseSlug: 'dsa-nonlinear',
        moduleId: 'dsa-nonlinear-add-m2',
        title: 'Disjoint Sets: Find and Union',
        durationMinutes: 20,
        duration: '20 min',
        type: 'Guided Practice',
        availability: 'available',
        objective: 'Represent connected components as disjoint sets and implement union by size with path compression.',
        conceptOneSentence: 'A disjoint-set union structure answers component membership with find and combines components with union, using parent links plus balancing heuristics.',
        whyItMatters: 'Connectivity queries arise in network provisioning, image regions, and grouping workflows where edges are added over time.',
        explanation: 'Each element initially represents a singleton component and points to itself. find follows parent links to a representative; union connects representatives only if they differ. Union by size limits tree growth, while path compression shortens future find paths. With both heuristics, operations are amortized near-constant time, often written O(α(n)), where α is an extremely slow-growing function. This structure supports merging components, not arbitrary deletion of edges.',
        walkthroughSteps: [
          'Initialize parent = [0, 1, 2, 3, 4]; each item is its own component.',
          'Union(0, 1) and union(1, 2): find(1) identifies the same representative on the second merge, so the component contains 0, 1, 2.',
          'find(2) follows its parent chain to the representative and compresses the visited links directly to that representative.',
          'Union(0, 2) makes no change because both values already share a representative; this guard prevents a cycle.'
        ],
        visualSpec: {
          mode: 'simulation',
          title: 'Merging and compressing components',
          caption: 'Representative labels can differ by implementation; equality of representatives is the membership test.',
          steps: [
            { label: 'Singletons', state: { parent: '[0, 1, 2, 3, 4]', components: '{0} {1} {2} {3} {4}', sizeAtRoot0: '3', representativeOf2: '0', connected02: 'true' }, note: 'Each item is initially its own root.' },
            { label: 'Union 0 with 1, then 1 with 2', state: { parent: '[0, 0, 0, 3, 4]', components: '{0,1,2} {3} {4}', sizeAtRoot0: '3', representativeOf2: '0', connected02: 'true' }, note: 'Find representatives first; attach the smaller component beneath the larger one.' },
            { label: 'Find 2 (compressed)', state: { parent: '[0, 0, 0, 3, 4]', components: '{0} {1} {2} {3} {4}', sizeAtRoot0: '3', representativeOf2: '0', connected02: 'true' }, output: 'root = 0', note: 'The path is already direct here; longer paths are rewired to the root during find.' }
          ]
        },
        codeLanguage: 'python',
        codeExample: 'class DSU:\n    def __init__(self, n):\n        self.parent = list(range(n))\n        self.size = [1] * n\n\n    def find(self, x):\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def union(self, a, b):\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        if self.size[ra] < self.size[rb]:\n            ra, rb = rb, ra\n        self.parent[rb] = ra\n        self.size[ra] += self.size[rb]\n        return True',
        commonMistake: {
          wrongCode: 'parent[a] = b  # attach arbitrary elements',
          fixedCode: 'ra, rb = find(a), find(b)\nif ra != rb:\n    parent[rb] = ra  # attach roots only',
          explanation: 'Attaching non-roots can split or corrupt the represented components; union must connect the current representatives.'
        },
        quickCheck: {
          prompt: 'What should union(a, b) do when find(a) equals find(b)?',
          options: ['Attach the root to itself repeatedly', 'Return without changing the forest', 'Create a new representative', 'Delete both elements'],
          correctIndex: 1,
          explanation: 'They are already in the same component; a no-op avoids a self-link and reports no merge.'
        }
      },
      {
        id: 'dsa-nonlinear-add-5', problemIds: ['dsa-prob-nonlinear-5'],
        courseSlug: 'dsa-nonlinear',
        moduleId: 'dsa-nonlinear-add-m2',
        title: 'Segment Trees for Range Sums',
        durationMinutes: 24,
        duration: '24 min',
        type: 'Guided Practice',
        availability: 'available',
        objective: 'Build a segment tree for point updates and inclusive range sums, preserving interval boundaries during recursion.',
        conceptOneSentence: 'A segment tree stores aggregates for recursively split array intervals, allowing point updates and range queries in O(log n) time.',
        whyItMatters: 'When values change between range-sum requests, a segment tree avoids rescanning the whole range for every query.',
        explanation: 'Each node represents a half-open interval [lo, hi), which includes lo and excludes hi; leaves represent one array element and each internal sum is the sum of its children. A point update changes one leaf and recomputes ancestors. A query returns a stored sum for fully covered intervals, returns zero for disjoint intervals, and splits partial overlap. Segment trees complement—rather than duplicate—heaps, which retrieve minimum or maximum values but do not answer arbitrary range sums.',
        walkthroughSteps: [
          'For values [2, 1, 3, 4], the root interval [0, 4) stores 10; its child intervals [0, 2) and [2, 4) store 3 and 7.',
          'Query inclusive indices 1 through 2 by converting to half-open [1, 3): take leaf 1 (value 1) and leaf 2 (value 3), giving 4.',
          'Update index 2 from 3 to 5: change its leaf, recompute [2, 4) as 9, then root [0, 4) as 12.',
          'Check edge cases: an empty query returns the identity 0, an out-of-range interval must be rejected or clipped consistently, and a single-element array still has a valid root leaf.'
        ],
        visualSpec: {
          mode: 'static',
          title: 'Segment tree intervals and update path',
          caption: 'Half-open intervals avoid ambiguity at split boundaries; updating index 2 touches only its ancestors.',
          headers: ['Node interval', 'Before update [2]=3', 'After update [2]=5'],
          rows: [
            { left: '[0, 4)', middle: '10', right: '12' },
            { left: '[0, 2)', middle: '3', right: '3' },
            { left: '[2, 4)', middle: '7', right: '9' },
            { left: '[0, 1), [1, 2), [2, 3), [3, 4)', middle: '2, 1, 3, 4', right: '2, 1, 5, 4' }
          ]
        },
        codeLanguage: 'python',
        codeExample: 'def query(node, lo, hi, ql, qh):  # intervals are half-open\n    if qh <= lo or hi <= ql:\n        return 0\n    if ql <= lo and hi <= qh:\n        return tree[node]\n    mid = (lo + hi) // 2\n    return query(2 * node, lo, mid, ql, qh) + query(2 * node + 1, mid, hi, ql, qh)',
        commonMistake: {
          wrongCode: 'if qh < lo or hi < ql:  # treats touching boundaries as overlap',
          fixedCode: 'if qh <= lo or hi <= ql:  # disjoint half-open intervals',
          explanation: 'For half-open intervals, [a,b) and [b,c) do not overlap; using strict inequalities can incorrectly include a boundary-adjacent segment.'
        },
        quickCheck: {
          prompt: 'For a sum segment tree using half-open intervals, what identity should a disjoint query branch return?',
          options: ['1', '0', 'The node interval length', 'Negative infinity'],
          correctIndex: 1,
          explanation: 'Zero is the additive identity, so adding a disjoint segment does not change the sum.'
        }
      },
      {
        id: 'dsa-nonlinear-add-6', problemIds: ['dsa-prob-nonlinear-6'],
        courseSlug: 'dsa-nonlinear',
        moduleId: 'dsa-nonlinear-add-m2',
        title: 'Mini-Project: Offline Connectivity by Time Window',
        durationMinutes: 30,
        duration: '30 min',
        type: 'Guided Practice',
        availability: 'available',
        objective: 'Integrate segment-tree range decomposition with DSU to answer whether two network nodes are connected at specific times while edges are active over given time windows.',
        conceptOneSentence: 'For offline edge-active intervals, a segment tree over time assigns each edge to covered nodes and a rollback DSU answers connectivity at each requested time.',
        whyItMatters: 'Time-varying network questions require combining interval decomposition with connectivity while undoing temporary unions between branches.',
        explanation: 'This applied pattern assumes every edge’s active time interval and all queries are known in advance. Store each edge in the smallest set of segment-tree nodes whose intervals cover its active half-open time range. During a depth-first traversal, snapshot the rollback DSU, apply that node’s edges, answer a leaf-time query, and roll back before exploring its sibling. Ordinary path compression is not used because it makes undo difficult; union by size without compression gives O(log n) find depth. Keep endpoint validation and interval conventions consistent. This is an advanced offline technique, not a substitute for online dynamic-connectivity algorithms.',
        walkthroughSteps: [
          'Model four time slots [0, 4). Edge (0, 1) is active on [0, 3), while edge (1, 2) is active on [1, 4).',
          'Place each edge into segment-tree nodes whose intervals fully cover its active interval; never apply an edge outside its activation window.',
          'At the time 1 leaf, both edges are active, so unions connect 0 to 2; at time 3, only (1, 2) remains, so 0 and 2 are disconnected.',
          'At every recursive node, take a history-size snapshot, apply its edges, answer descendant query leaves, then undo exactly the changes after the snapshot.',
          'Test empty intervals, duplicate unions, a one-slot timeline, and invalid node IDs; a no-op union must also be safely rollback-compatible.'
        ],
        visualSpec: {
          mode: 'simulation',
          title: 'Offline connectivity over four time slots',
          caption: 'Edges are active on half-open ranges; the DFS applies interval edges and rolls them back on return.',
          steps: [
            { label: 'Time 0', state: { activeEdges: '(0,1)', query: 'connected(0,2)', answer: 'false', dsu: '0—1 | 2' }, note: 'Only the first edge is active.' },
            { label: 'Time 1', state: { activeEdges: '(0,1), (1,2)', query: 'connected(0,2)', answer: 'true', dsu: '0—1—2' }, note: 'Both active edges join all three nodes.' },
            { label: 'Time 3', state: { activeEdges: '(1,2)', query: 'connected(0,2)', answer: 'false', dsu: '0 | 1—2' }, note: 'Edge (0,1) expired at the start of slot 3; rollback ensures it is absent here.' }
          ]
        },
        codeLanguage: 'python',
        codeExample: 'def solve(node, lo, hi, dsu):\n    snapshot = len(dsu.history)\n    for a, b in edges_at[node]:\n        dsu.union_without_compression(a, b)\n    if hi - lo == 1:\n        answer_query_at_time(lo, dsu)\n    else:\n        mid = (lo + hi) // 2\n        solve(2 * node, lo, mid, dsu)\n        solve(2 * node + 1, mid, hi, dsu)\n    dsu.rollback(snapshot)',
        commonMistake: {
          wrongCode: 'def find(x):\n    parent[x] = find(parent[x])  # path compression is hard to undo',
          fixedCode: 'def find(x):\n    while parent[x] != x:\n        x = parent[x]\n    return x  # union by size bounds depth; rollback records parent/size changes',
          explanation: 'A rollback structure must restore every mutation. Avoid unlogged path compression, and record successful union changes so snapshots can be undone precisely.'
        },
        quickCheck: {
          prompt: 'Why does the offline time-window mini-project use rollback DSU without path compression?',
          options: ['Compression makes connectivity incorrect', 'Compression mutations are costly to undo unless every pointer rewrite is logged', 'Union by size requires sorted node IDs', 'A segment tree cannot store edges'],
          correctIndex: 1,
          explanation: 'Rollback needs a precise mutation history; union by size alone keeps paths logarithmic and limits logged changes.'
        }
      }
    ]
  }
];
