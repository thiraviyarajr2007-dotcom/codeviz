import type { QuizQuestion } from '../../curriculumTypes';
import { DSA_NONLINEAR_EXTRA_QUIZZES } from './dsaNonlinearExtraMaterials';

/**
 * Practice quiz questions for dsaNonlinearAdditions.ts (6 lessons x 2 = 12 questions: dsa-nonlin-q1..dsa-nonlin-q12).
 */
export const DSA_NONLINEAR_ADDITION_QUIZZES: QuizQuestion[] = [
  // dsa-nonlinear-add-1: From BST Ordering to Height and Balance
  {
    id: 'dsa-nonlin-q1',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m1',
    topic: 'BST Height & Insertion Order',
    prompt: 'What shape results from inserting sorted keys 1, 2, 3, 4 into an unbalanced BST?',
    codeSnippet: 'for k in [1, 2, 3, 4]:\n    root = bst_insert(root, k)',
    options: [
      'A perfectly balanced tree of height 2',
      'A right-skewed chain of height 3 (O(n) lookup)',
      'A complete binary heap',
      'A tree with 1 leaf and height 1',
    ],
    correctIndex: 1,
    explanation: 'Each sorted key is larger than all prior keys, appending to the rightmost child and degrading height to n - 1.',
  },
  {
    id: 'dsa-nonlin-q2',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m1',
    topic: 'BST Search Cost',
    prompt: 'In any valid BST of height h, what is the asymptotic worst-case lookup time?',
    codeSnippet: 'while node is not None:\n    if key == node.key: return True\n    node = node.left if key < node.key else node.right',
    options: ['O(1)', 'O(h)', 'O(n log n)', 'O(2^h)'],
    correctIndex: 1,
    explanation: 'Lookup follows a single root-to-leaf path, whose maximum length is the tree height h.',
  },

  // dsa-nonlinear-add-2: AVL Balance Factors and Single Rotations
  {
    id: 'dsa-nonlin-q3',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m1',
    topic: 'AVL Balance Factor',
    prompt: 'Which balance factors `height(left) - height(right)` are valid for every node in an AVL tree?',
    codeSnippet: 'balance = height(node.left) - height(node.right)',
    options: ['Only 0', '{-1, 0, +1}', '{-2, -1, 0, +1, +2}', 'Any non-negative integer'],
    correctIndex: 1,
    explanation: 'AVL trees require |height(left) - height(right)| <= 1 at every node; +/-2 triggers a rotation.',
  },
  {
    id: 'dsa-nonlin-q4',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m1',
    topic: 'Subtree Reattachment in Rotation',
    prompt: 'During `rotate_right(root)` where `pivot = root.left`, what happens to `pivot.right`?',
    codeSnippet: 'pivot = root.left\nroot.left = pivot.right\npivot.right = root',
    options: [
      'It is deleted',
      'It becomes `root.left`, preserving in-order key ordering',
      'It becomes `pivot.left`',
      'It becomes the new root',
    ],
    correctIndex: 1,
    explanation: 'Keys in pivot.right are > pivot and < root, so attaching them as root.left preserves the BST invariant.',
  },

  // dsa-nonlinear-add-3: AVL Insertions: Double Rotations and Edge Cases
  {
    id: 'dsa-nonlin-q5',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m1',
    topic: 'AVL Height Update Order',
    prompt: 'After rotating `pivot` above `root`, in what order must heights be recomputed?',
    codeSnippet: 'update_height(root)\nupdate_height(pivot)',
    options: [
      'pivot first, then root',
      'root (the demoted child) first, then pivot (the new parent)',
      'Order does not matter',
      'Neither node needs a height update',
    ],
    correctIndex: 1,
    explanation: 'pivot’s height depends on root’s updated height, so the demoted node must be updated before the promoted node.',
  },
  {
    id: 'dsa-nonlin-q6',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m1',
    topic: 'Right-Left Double Rotation',
    prompt: 'Which rotation sequence repairs a right-left (RL) imbalance at node X?',
    codeSnippet: '// X has balance -2, and key < X.right.key',
    options: [
      'Single left rotation at X',
      'Right rotation at X.right, followed by left rotation at X',
      'Left rotation at X.right, followed by right rotation at X',
      'Single right rotation at X',
    ],
    correctIndex: 1,
    explanation: 'Right-rotating X.right converts the RL zig-zag into an RR shape, which a left rotation at X then balances.',
  },

  // dsa-nonlinear-add-4: Disjoint Sets: Find and Union
  {
    id: 'dsa-nonlin-q7',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m2',
    topic: 'Union by Representative',
    prompt: 'Why must `union(a, b)` connect `find(a)` and `find(b)` rather than setting `parent[a] = b` directly?',
    codeSnippet: 'ra, rb = self.find(a), self.find(b)\nif ra != rb:\n    self.parent[rb] = ra',
    options: [
      'Setting parent[a] = b can detach a from its existing component and split the tree',
      'find(a) is slower than parent[a]',
      'parent[a] is read-only',
      'union only works on sorted pairs',
    ],
    correctIndex: 0,
    explanation: 'Attaching a non-root node directly to b would orphan or split a’s subtree from its current root.',
  },
  {
    id: 'dsa-nonlin-q8',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m2',
    topic: 'Path Compression Effect',
    prompt: 'What does path compression inside `find(x)` do?',
    codeSnippet: 'if self.parent[x] != x:\n    self.parent[x] = self.find(self.parent[x])\nreturn self.parent[x]',
    options: [
      'Deletes nodes along the path',
      'Rewires every visited node along the path to point directly to the component root',
      'Sorts the parent array',
      'Halves the number of components',
    ],
    correctIndex: 1,
    explanation: 'Flattening parent pointers directly to the root makes subsequent find calls on those nodes O(1).',
  },

  // dsa-nonlinear-add-5: Segment Trees for Range Sums
  {
    id: 'dsa-nonlin-q9',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m2',
    topic: 'Half-Open Disjoint Check',
    prompt: 'For half-open intervals `[lo, hi)` and `[ql, qh)`, why is the disjoint check `qh <= lo or hi <= ql` (with `<=`)?',
    codeSnippet: 'if qh <= lo or hi <= ql:\n    return 0',
    options: [
      'Because touching intervals like [0, 2) and [2, 4) share no elements',
      'Because < would skip the root node',
      'To include index qh in the sum',
      'To prevent integer overflow',
    ],
    correctIndex: 0,
    explanation: 'In half-open notation, [0, 2) ends before index 2 and [2, 4) starts at index 2, so they are completely disjoint.',
  },
  {
    id: 'dsa-nonlin-q10',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m2',
    topic: 'Segment Tree Point Update',
    prompt: 'How many nodes are updated during a single point update in a segment tree over n elements?',
    codeSnippet: 'self.tree[node] = self.tree[2 * node] + self.tree[2 * node + 1]',
    options: ['All 4n nodes', 'O(log n) nodes along one root-to-leaf path', 'Only 1 leaf node', 'O(n) nodes'],
    correctIndex: 1,
    explanation: 'A point update modifies one leaf and recomputes only its O(log n) ancestors up to the root.',
  },

  // dsa-nonlinear-add-6: Mini-Project: Offline Connectivity by Time Window
  {
    id: 'dsa-nonlin-q11',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m2',
    topic: 'Rollback DSU History',
    prompt: 'In `offline_connectivity`, what does `dsu.rollback(snapshot)` restore when returning from a segment-tree DFS node?',
    codeSnippet: 'snap = len(dsu.history)\n...\ndsu.rollback(snap)',
    options: [
      'Only the last single edge',
      'All parent and size mutations recorded since `snap`, undoing this node’s unions before visiting sibling branches',
      'Only the query answers',
      'Nothing; it clears the whole DSU',
    ],
    correctIndex: 1,
    explanation: 'Rewinding the history stack back to `snap` cleanly removes edges active in this time interval before exploring other time slots.',
  },
  {
    id: 'dsa-nonlin-q12',
    courseSlug: 'dsa-nonlinear',
    moduleId: 'dsa-nonlinear-add-m2',
    topic: 'Offline vs Online Connectivity',
    prompt: 'What assumption must hold to use the segment-tree-over-time + rollback DSU pattern?',
    codeSnippet: 'def offline_connectivity(n, num_slots, edge_intervals, queries):',
    options: [
      'All edges must be active for the entire timeline',
      'All edge active intervals and queries must be known in advance (offline)',
      'The graph must be a tree',
      'Queries must be answered in O(1) without DSU',
    ],
    correctIndex: 1,
    explanation: 'Because the segment tree is built over all edge intervals beforehand, this is an offline algorithm.',
  },
  ...DSA_NONLINEAR_EXTRA_QUIZZES,
];
