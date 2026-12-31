import type { CodingProblem } from '../../curriculumTypes';

/**
 * DSA Non-Linear Expansion V2 (code-split inside `catalog` chunk).
 * Aligned to docs/MASTER_CURRICULUM_PHASE1_BLUEPRINT.md Track 5 (Non-Linear DSA):
 * Trie prefix search, Kahn's topological sort, Bellman-Ford edge relaxation, and 1D DP tabulation.
 */
export const DSA_NONLINEAR_V2_PROBLEMS: CodingProblem[] = [
  {
    id: 'dsa-nl-v2-p01',
    courseSlug: 'dsa-nonlinear',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: 'V2 Drill: Prefix Trie Insert & StartsWith',
    difficulty: 'Medium',
    concepts: ['Trie', 'Prefix tree', 'O(L) lookup'],
    statement:
      'Implement a `Trie` class with `insert(word)`, `search(word)` (exact match), and `starts_with(prefix)` using nested Python dictionaries and an end-of-word marker.',
    inputDescription: 'Lowercase ASCII strings for `word` and `prefix`.',
    outputDescription: 'Booleans for `search` and `starts_with`.',
    constraints: ['`O(len(word))` per operation', 'Distinguish complete words from prefixes'],
    samples: [
      {
        input: 't = Trie(); t.insert("code"); t.search("cod"), t.starts_with("cod")',
        output: '(False, True)',
        explanation: '`"cod"` is a prefix of `"code"`, not a complete inserted word.',
      },
      {
        input: 't = Trie(); t.insert("code"); t.insert("cod"); t.search("cod")',
        output: 'True',
        explanation: 'After inserting `"cod"`, its node is marked as end-of-word.',
      },
    ],
    starterCode:
      'class Trie:\n    def __init__(self):\n        self.root = {}\n\n    def insert(self, word):\n        pass\n\n    def search(self, word):\n        pass\n\n    def starts_with(self, prefix):\n        pass\n',
    hints: [
      'Use `node = node.setdefault(ch, {})` when inserting characters.',
      'Mark completion with `node["#"] = True`, and check `"#" in node` inside `search`.',
    ],
    expectedSteps: ['Walk/create character edges on `insert`.', 'Set end marker `"#"`.', 'Traverse edges in `search` and `starts_with`.'],
    visualWalkthrough: ['Shared prefixes reuse the exact same dictionary path from `self.root`.'],
    referenceSolution:
      'class Trie:\n    def __init__(self):\n        self.root = {}\n\n    def insert(self, word):\n        node = self.root\n        for ch in word:\n            node = node.setdefault(ch, {})\n        node["#"] = True\n\n    def search(self, word):\n        node = self.root\n        for ch in word:\n            if ch not in node:\n                return False\n            node = node[ch]\n        return "#" in node\n\n    def starts_with(self, prefix):\n        node = self.root\n        for ch in prefix:\n            if ch not in node:\n                return False\n            node = node[ch]\n        return True',
    edgeCases: ['Empty string `""` works cleanly as a prefix and as an inserted word.'],
    completionCriteria: 'Accurately separates prefix matches from complete-word matches.',
  },
  {
    id: 'dsa-nl-v2-p02',
    courseSlug: 'dsa-nonlinear',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: "V2 Drill: Kahn's Topological Sort (Cycle Check)",
    difficulty: 'Medium',
    concepts: ['DAG', 'In-degree', 'BFS topological sort'],
    statement:
      'Given `n` tasks labeled `0..n-1` and prerequisite pairs `(u, v)` meaning `u` must come before `v`, return a valid topological ordering using Kahn\'s algorithm, or `[]` if a cycle prevents completion.',
    inputDescription: 'Integer `n` and list of directed edges `edges`.',
    outputDescription: 'List of `n` task indices in valid order, or `[]` on cycle.',
    constraints: ['`O(V + E)` time and space', 'Return `[]` when fewer than `n` nodes are popped'],
    samples: [
      {
        input: 'topo_order(3, [(0, 1), (1, 2)])',
        output: '[0, 1, 2]',
        explanation: 'Only `0` starts with in-degree `0`, unlocking `1`, then `2`.',
      },
      {
        input: 'topo_order(2, [(0, 1), (1, 0)])',
        output: '[]',
        explanation: 'Both nodes have in-degree `1`, so the queue starts empty (cycle).',
      },
    ],
    starterCode: 'from collections import deque\n\ndef topo_order(n, edges):\n    pass\n',
    hints: [
      'Track `indeg = [0] * n` and adjacency list `adj`.',
      'Push all nodes with `indeg[i] == 0` into a queue and decrement neighbor in-degrees as you pop.',
    ],
    expectedSteps: ['Build `adj` and `indeg`.', 'BFS from zero-indegree nodes.', 'Return `order` if `len(order) == n` else `[]`.'],
    visualWalkthrough: ['A node is emitted only once every prerequisite pointing into it is already emitted.'],
    referenceSolution:
      'from collections import deque\n\ndef topo_order(n, edges):\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for u, v in edges:\n        adj[u].append(v)\n        indeg[v] += 1\n    q = deque(i for i in range(n) if indeg[i] == 0)\n    order = []\n    while q:\n        u = q.popleft()\n        order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return order if len(order) == n else []',
    edgeCases: ['Disconnected nodes with in-degree 0 are included automatically.'],
    completionCriteria: 'Returns valid topological order for DAGs and `[]` for cyclic graphs.',
  },
  {
    id: 'dsa-nl-v2-p03',
    courseSlug: 'dsa-nonlinear',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: 'V2 Challenge: Bellman-Ford Shortest Paths',
    difficulty: 'Medium',
    concepts: ['Weighted graph', 'Negative edges', 'Edge relaxation'],
    statement:
      'Compute shortest distances from `src` to all `n` nodes given directed weighted edges `(u, v, w)` (weights may be negative). Return `None` if a reachable negative-weight cycle exists.',
    inputDescription: 'Integer `n`, list of `(u, v, w)` edges, and integer `src`.',
    outputDescription: 'List of distances from `src` (`float("inf")` if unreachable), or `None` on negative cycle.',
    constraints: ['`O(V * E)` time', 'Relax all edges `n - 1` times, then check pass `n`'],
    samples: [
      {
        input: 'bellman_ford(3, [(0,1,4), (0,2,5), (2,1,-2)], 0)',
        output: '[0, 3, 5]',
        explanation: 'Path `0 -> 2 -> 1` costs `5 + (-2) = 3 < 4`.',
      },
      {
        input: 'bellman_ford(2, [(0,1,1), (1,0,-2)], 0)',
        output: 'None',
        explanation: 'Cycle `0 -> 1 -> 0` has negative total weight `-1`.',
      },
    ],
    starterCode: 'def bellman_ford(n, edges, src):\n    pass\n',
    hints: [
      'Initialize `dist = [float("inf")] * n; dist[src] = 0`.',
      'After `n - 1` relaxation rounds, if any reachable edge `(u, v, w)` still relaxes `dist[v]`, return `None`.',
    ],
    expectedSteps: ['Initialize distances.', 'Relax every edge `n - 1` times.', 'Run one extra cycle-detection pass.'],
    visualWalkthrough: ['Each pass extends guaranteed shortest paths by up to one more edge.'],
    referenceSolution:
      'def bellman_ford(n, edges, src):\n    dist = [float("inf")] * n\n    dist[src] = 0\n    for _ in range(n - 1):\n        for u, v, w in edges:\n            if dist[u] != float("inf") and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n    for u, v, w in edges:\n        if dist[u] != float("inf") and dist[u] + w < dist[v]:\n            return None\n    return dist',
    edgeCases: ['Unreachable negative cycles do not satisfy `dist[u] != float("inf")`.'],
    completionCriteria: 'Handles negative edge weights and detects reachable negative cycles.',
  },
  {
    id: 'dsa-nl-v2-p04',
    courseSlug: 'dsa-nonlinear',
    sectionId: 'dsa-networks',
    moduleId: 'dsa-nonlinear-add-m1',
    title: 'V2 Challenge: House Robber (1D DP O(1) Space)',
    difficulty: 'Medium',
    concepts: ['Dynamic programming', 'State transition', 'Space optimization'],
    statement:
      'Given non-negative integers `nums` representing values in adjacent houses, return the maximum sum you can collect without taking two adjacent elements.',
    inputDescription: 'List of non-negative integers `nums`.',
    outputDescription: 'Maximum non-adjacent sum as an integer.',
    constraints: ['`O(n)` time', '`O(1)` extra space using rolling variables'],
    samples: [
      {
        input: 'rob([2, 7, 9, 3, 1])',
        output: '12',
        explanation: 'Choose `2 + 9 + 1 = 12`.',
      },
      {
        input: 'rob([1, 2, 3, 1])',
        output: '4',
        explanation: 'Choose `1 + 3 = 4`.',
      },
    ],
    starterCode: 'def rob(nums):\n    pass\n',
    hints: [
      'Recurrence: `best[i] = max(best[i - 1], best[i - 2] + nums[i])`.',
      'Track only `prev2, prev1 = 0, 0` and roll forward.',
    ],
    expectedSteps: ['Initialize `prev2 = prev1 = 0`.', 'Update `prev2, prev1 = prev1, max(prev1, prev2 + x)`.', 'Return `prev1`.'],
    visualWalkthrough: ['At each house, decide: skip (`prev1`) or take (`prev2 + x`).'],
    referenceSolution:
      'def rob(nums):\n    prev2, prev1 = 0, 0\n    for x in nums:\n        prev2, prev1 = prev1, max(prev1, prev2 + x)\n    return prev1',
    edgeCases: ['Empty list returns `0`; single element returns `nums[0]`.'],
    completionCriteria: 'Computes optimal non-adjacent sum in O(n) time and O(1) space.',
  },
];
