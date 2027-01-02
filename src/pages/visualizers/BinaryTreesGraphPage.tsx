import React, { useMemo, useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type TraversalMode = 'bfs' | 'dfs' | 'inorder' | 'postorder' | 'graph_bfs' | 'graph_dfs';
type TreePresetKey = 'balanced' | 'left-skewed' | 'right-skewed' | 'mirror' | 'custom';

interface TreeNodeDef {
  id: number;
  x: number;
  y: number;
  left?: number;
  right?: number;
}

interface TreeStep {
  activeId: number | string | null;
  visited: (number | string)[];
  frontier: (number | string)[];
  line: number;
  note: string;
}

const PRESET_VALUES: Record<Exclude<TreePresetKey, 'custom'>, { label: string; values: number[] }> = {
  balanced: { label: 'Balanced BST (Default)', values: [10, 5, 15, 2, 7, 12, 20] },
  'left-skewed': { label: 'Left-Skewed', values: [70, 60, 50, 40, 30, 20, 10] },
  'right-skewed': { label: 'Right-Skewed', values: [10, 20, 30, 40, 50, 60, 70] },
  mirror: { label: 'Mirror Values', values: [50, 75, 25, 90, 60, 40, 10] },
};

function buildTreeNodes(values: number[], preset: TreePresetKey): TreeNodeDef[] {
  const [v0, v1, v2, v3, v4, v5, v6] = values;
  if (preset === 'left-skewed') {
    return [
      { id: v0, x: 315, y: 28, left: v1 },
      { id: v1, x: 275, y: 66, left: v2 },
      { id: v2, x: 235, y: 104, left: v3 },
      { id: v3, x: 195, y: 142, left: v4 },
      { id: v4, x: 155, y: 180, left: v5 },
      { id: v5, x: 115, y: 218, left: v6 },
      { id: v6, x: 75, y: 248 },
    ];
  }
  if (preset === 'right-skewed') {
    return [
      { id: v0, x: 85, y: 28, right: v1 },
      { id: v1, x: 125, y: 66, right: v2 },
      { id: v2, x: 165, y: 104, right: v3 },
      { id: v3, x: 205, y: 142, right: v4 },
      { id: v4, x: 245, y: 180, right: v5 },
      { id: v5, x: 285, y: 218, right: v6 },
      { id: v6, x: 325, y: 248 },
    ];
  }
  return [
    { id: v0, x: 200, y: 36, left: v1, right: v2 },
    { id: v1, x: 110, y: 110, left: v3, right: v4 },
    { id: v2, x: 290, y: 110, left: v5, right: v6 },
    { id: v3, x: 65, y: 185 },
    { id: v4, x: 155, y: 185 },
    { id: v5, x: 245, y: 185 },
    { id: v6, x: 335, y: 185 },
  ];
}

const GRAPH_NODES = [
  { id: 'A', x: 90, y: 125 },
  { id: 'B', x: 195, y: 50 },
  { id: 'C', x: 195, y: 200 },
  { id: 'D', x: 290, y: 125 },
  { id: 'E', x: 360, y: 125 },
] as const;

const GRAPH_EDGES: readonly [string, string][] = [
  ['A', 'B'],
  ['A', 'C'],
  ['B', 'D'],
  ['C', 'D'],
  ['D', 'E'],
];

const GRAPH_ADJ: Record<string, string[]> = {
  A: ['B', 'C'],
  B: ['A', 'D'],
  C: ['A', 'D'],
  D: ['B', 'C', 'E'],
  E: ['D'],
};

function buildGraphTraversal(mode: 'graph_bfs' | 'graph_dfs'): TreeStep[] {
  const steps: TreeStep[] = [];
  if (mode === 'graph_bfs') {
    const visited = new Set<string>(['A']);
    const visitedOrder: string[] = [];
    const queue: string[] = ['A'];
    steps.push({
      activeId: null,
      visited: [],
      frontier: [...queue],
      line: 2,
      note: 'Initialize queue with start node A and mark A visited.',
    });
    while (queue.length > 0) {
      const node = queue.shift()!;
      visitedOrder.push(node);
      const added: string[] = [];
      for (const nxt of GRAPH_ADJ[node]) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
          added.push(nxt);
        }
      }
      steps.push({
        activeId: node,
        visited: [...visitedOrder],
        frontier: [...queue],
        line: 5,
        note: added.length
          ? `Visit ${node}; enqueue unvisited neighbors [${added.join(', ')}] (already-visited cycle neighbors skipped).`
          : `Visit ${node}; all neighbors already visited.` + (queue.length === 0 ? ' Graph BFS complete!' : ''),
      });
    }
    return steps;
  }

  const visited = new Set<string>();
  const visitedOrder: string[] = [];
  const stack: string[] = [];
  function dfs(node: string) {
    visited.add(node);
    visitedOrder.push(node);
    stack.push(node);
    steps.push({
      activeId: node,
      visited: [...visitedOrder],
      frontier: [...stack],
      line: 3,
      note: `Visit ${node} and mark it in visited set to prevent infinite loops on cycles.`,
    });
    for (const nxt of GRAPH_ADJ[node]) {
      if (!visited.has(nxt)) dfs(nxt);
    }
    stack.pop();
  }
  dfs('A');
  steps.push({
    activeId: null,
    visited: visitedOrder,
    frontier: [],
    line: 6,
    note: 'All reachable graph vertices visited cleanly. Graph DFS complete!',
  });
  return steps;
}

// Each frame shows the state after the highlighted statement.
function buildTraversal(mode: TraversalMode, treeNodes: TreeNodeDef[]): TreeStep[] {
  if (mode === 'graph_bfs' || mode === 'graph_dfs') {
    return buildGraphTraversal(mode);
  }
  const steps: TreeStep[] = [];
  const visited: number[] = [];
  const nodes = new Map(treeNodes.map((node) => [node.id, node]));
  const root = treeNodes[0].id;

  if (mode === 'bfs') {
    const queue = [root];
    steps.push({
      activeId: null,
      visited: [],
      frontier: [...queue],
      line: 2,
      note: `Initialize the queue with the root (${root}). No nodes have been visited yet.`,
    });
    while (queue.length) {
      const id = queue.shift()!;
      const node = nodes.get(id)!;
      visited.push(id);
      const children = [node.left, node.right].filter((child): child is number => child !== undefined);
      queue.push(...children);
      const action = children.length ? 'Enqueue ' + children.join(' and ') + '.' : 'This leaf has no children.';
      steps.push({
        activeId: id,
        visited: [...visited],
        frontier: [...queue],
        line: 5,
        note: 'Dequeue and visit ' + id + '. ' + action + (queue.length ? '' : ' Queue empty. BFS complete.'),
      });
    }
  } else {
    const stack: number[] = [];
    function visit(id: number, direction: string) {
      const node = nodes.get(id)!;
      stack.push(id);
      if (mode === 'dfs') {
        visited.push(id);
        steps.push({
          activeId: id,
          visited: [...visited],
          frontier: [...stack],
          line: 3,
          note: direction + id + '. The stack shows the path to this node.',
        });
      }
      if (node.left !== undefined) visit(node.left, 'Visit the left child of ' + id + ': ');
      if (mode === 'inorder') {
        visited.push(id);
        steps.push({
          activeId: id,
          visited: [...visited],
          frontier: [...stack],
          line: 4,
          note: `In-order visit ${id} after exploring its left subtree.`,
        });
      }
      if (node.right !== undefined) visit(node.right, 'Visit the right child of ' + id + ': ');
      if (mode === 'postorder') {
        visited.push(id);
        steps.push({
          activeId: id,
          visited: [...visited],
          frontier: [...stack],
          line: 5,
          note: `Post-order visit ${id} after both children return.`,
        });
      }
      stack.pop();
    }
    visit(root, 'Visit root ');
    steps.push({
      activeId: null,
      visited,
      frontier: stack,
      line: 6,
      note: `All recursive calls have returned. The stack is empty. ${mode === 'inorder' ? 'In-order' : mode === 'postorder' ? 'Post-order' : 'Pre-order'} DFS complete!`,
    });
  }
  return steps;
}

export const BinaryTreesGraphPage: React.FC = () => {
  const [mode, setMode] = useState<TraversalMode>('bfs');
  const [preset, setPreset] = useState<TreePresetKey>('balanced');
  const [values, setValues] = useState<number[]>(PRESET_VALUES.balanced.values);
  const [valuesInput, setValuesInput] = useState(PRESET_VALUES.balanced.values.join(', '));
  const [valuesError, setValuesError] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [predictMode, setPredictMode] = useState(false);
  const [predFeedback, setPredFeedback] = useState<{ correct: boolean; message: string; stepKey: number } | null>(null);
  const [predScore, setPredScore] = useState({ correct: 0, total: 0 });

  const isGraphMode = mode === 'graph_bfs' || mode === 'graph_dfs';
  const treeNodes = useMemo(() => buildTreeNodes(values, preset), [values, preset]);
  const steps = useMemo(() => buildTraversal(mode, treeNodes), [mode, treeNodes]);
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

  const handlePresetChange = (nextPreset: TreePresetKey) => {
    if (nextPreset === 'custom') return;
    setPlaying(false);
    setPreset(nextPreset);
    const nextVals = PRESET_VALUES[nextPreset].values;
    setValues(nextVals);
    setValuesInput(nextVals.join(', '));
    setValuesError('');
    setStepIndex(0);
  };

  const applyCustomValues = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = valuesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number);
    if (
      parts.length !== 7 ||
      parts.some((n) => !Number.isInteger(n) || n < 1 || n > 99) ||
      new Set(parts).size !== 7
    ) {
      setValuesError('Enter 7 unique integers from 1 to 99.');
      return;
    }
    setValuesError('');
    setPlaying(false);
    setPreset('custom');
    setValues(parts);
    setStepIndex(0);
  };

  const codeLines =
    mode === 'bfs'
      ? [
          'def bfs(root):',
          '  q = deque([root])',
          '  while q:',
          '    node = q.popleft()',
          '    visit(node); enqueue_children(node)',
          '  return visited',
        ]
      : mode === 'dfs'
        ? [
            'def dfs_preorder(node):',
            '  if not node: return',
            '  visit(node)',
            '  dfs_preorder(node.left)',
            '  dfs_preorder(node.right)',
            '  return',
          ]
        : mode === 'inorder'
          ? [
              'def dfs_inorder(node):',
              '  if not node: return',
              '  dfs_inorder(node.left)',
              '  visit(node)',
              '  dfs_inorder(node.right)',
              '  return',
            ]
          : mode === 'postorder'
            ? [
                'def dfs_postorder(node):',
                '  if not node: return',
                '  dfs_postorder(node.left)',
                '  dfs_postorder(node.right)',
                '  visit(node)',
                '  return',
              ]
            : mode === 'graph_bfs'
              ? [
                  'def graph_bfs(adj, start):',
                  '  q, visited = deque([start]), {start}',
                  '  while q:',
                  '    node = q.popleft()',
                  '    for nxt in adj[node]: visit_if_new(nxt)',
                  '  return order',
                ]
              : [
                  'def graph_dfs(adj, node, visited):',
                  '  visited.add(node)',
                  '  visit(node)',
                  '  for nxt in adj[node]:',
                  '    if nxt not in visited: graph_dfs(adj, nxt, visited)',
                  '  return',
                ];

  return (
    <VisualizerShell
      title="Binary Trees & Graph Traversal"
      trackLabel="DSA — Non-Linear"
      filename={`${mode}.py`}
      stepIndex={safeIdx}
      totalSteps={steps.length}
      playing={playing}
      speed={speed}
      onStepChange={setStepIndex}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
      }}
      onSpeedChange={setSpeed}
      codeLines={codeLines}
      activeLine={step.line}
      explanation={step.note}
      modeLabel="Input-Driven Simulation"
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-lg">
            {(
              [
                ['bfs', 'BFS (Queue)'],
                ['dfs', 'DFS (Pre-order)'],
                ['inorder', 'DFS (In-order)'],
                ['postorder', 'DFS (Post-order)'],
                ['graph_bfs', 'Graph BFS'],
                ['graph_dfs', 'Graph DFS'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setMode(m);
                  setStepIndex(0);
                }}
                className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                  mode === m ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {!isGraphMode && (
            <>
              <select
                aria-label="Tree Preset"
                value={preset}
                onChange={(e) => handlePresetChange(e.target.value as TreePresetKey)}
                className="min-h-[36px] rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-medium py-1 px-2.5"
              >
                {Object.entries(PRESET_VALUES).map(([key, item]) => (
                  <option key={key} value={key}>{item.label}</option>
                ))}
                {preset === 'custom' && <option value="custom">Custom Values</option>}
              </select>

              <form onSubmit={applyCustomValues} className="flex items-center gap-1.5">
                <input
                  type="text"
                  aria-label="Custom 7 tree node values"
                  aria-invalid={!!valuesError}
                  value={valuesInput}
                  onChange={(e) => setValuesInput(e.target.value)}
                  className="min-h-[36px] w-52 sm:w-64 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-mono py-1 px-2"
                />
                <button
                  type="submit"
                  className="inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-1 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
                >
                  Apply
                </button>
              </form>
              {valuesError && (
                <span role="alert" className="text-xs text-error font-medium">
                  {valuesError}
                </span>
              )}
            </>
          )}
          <button
            type="button"
            aria-pressed={predictMode}
            onClick={() => {
              setPlaying(false);
              setPredictMode((p) => !p);
              setPredFeedback(null);
            }}
            className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
              predictMode
                ? 'bg-secondary-container text-on-secondary border-secondary-container'
                : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container'
            }`}
          >
            Predict Mode
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {predictMode && (() => {
          const nextStep = steps[safeIdx + 1];
          const actual = nextStep?.activeId;
          if (!nextStep || actual === null || actual === undefined) return null;
          const pool = (isGraphMode ? GRAPH_NODES.map((n) => n.id) : treeNodes.map((n) => n.id)) as (string | number)[];
          const distractors = pool.filter((id) => id !== actual && !step.visited.includes(id)).slice(0, 2);
          const candidates = [actual, ...distractors];
          if (candidates.length < 3) {
            for (const id of pool) {
              if (!candidates.includes(id)) candidates.push(id);
              if (candidates.length >= 3) break;
            }
          }
          candidates.sort((a, b) => String(a).localeCompare(String(b)));
          const answered = predFeedback?.stepKey === safeIdx;
          const handleGuess = (val: string | number) => {
            if (answered) return;
            const correct = val === actual;
            setPredScore((prev) => ({ correct: prev.correct + (correct ? 1 : 0), total: prev.total + 1 }));
            setPredFeedback({
              stepKey: safeIdx,
              correct,
              message: `Next visited node is ${actual}. (${nextStep.note})`,
            });
          };
          return (
            <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-on-surface">
                  Predict Next Step: Which node is visited next?
                </p>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-low border border-outline-variant text-[11px] font-mono font-semibold text-on-surface tabular-nums">
                  Prediction: {predScore.correct} / {predScore.total}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {candidates.map((cand) => (
                  <button
                    key={String(cand)}
                    type="button"
                    disabled={answered}
                    onClick={() => handleGuess(cand)}
                    className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-low font-mono text-xs font-semibold text-on-surface hover:bg-surface-container disabled:opacity-50"
                  >
                    Node {cand}
                  </button>
                ))}
              </div>
              {answered && predFeedback && (
                <div className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                  predFeedback.correct
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                }`}>
                  <span><strong>{predFeedback.correct ? 'Correct!' : 'Not quite.'}</strong> {predFeedback.message}</span>
                  <button
                    type="button"
                    onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))}
                    className="font-semibold underline"
                  >
                    Next Step →
                  </button>
                </div>
              )}
            </div>
          );
        })()}
        <div className="bg-surface-container-low rounded-xl border border-outline-variant p-4 flex flex-col items-center gap-2">
          <div className="text-[11px] font-medium text-on-surface-variant">
            {isGraphMode
              ? '5-Node Undirected Graph with Cycle Guard (visited set)'
              : '7-node Binary Tree Simulation (BFS, Pre-order, In-order, Post-order)'}
          </div>
          {isGraphMode ? (
            <svg viewBox="0 0 430 250" className="w-full max-w-[460px] h-auto" role="img" aria-label="Graph traversal diagram">
              {GRAPH_EDGES.map(([u, v]) => {
                const a = GRAPH_NODES.find((n) => n.id === u)!;
                const b = GRAPH_NODES.find((n) => n.id === v)!;
                const edgeActive = step.activeId !== null && (u === step.activeId || v === step.activeId) && (step.visited.includes(u) || step.visited.includes(v));
                return (
                  <line
                    key={`${u}-${v}-${edgeActive ? 'active' : 'idle'}`}
                    data-cv-motion=""
                    pathLength={1}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={edgeActive ? '#2563eb' : '#D9E2EF'}
                    strokeWidth={edgeActive ? '3' : '2.5'}
                    className={edgeActive ? 'cv-edge-draw' : undefined}
                  />
                );
              })}
              {GRAPH_NODES.map((n) => {
                const isActive = step.activeId === n.id;
                const isVisited = step.visited.includes(n.id);
                return (
                  <g
                    key={isActive ? `${n.id}-active` : n.id}
                    data-cv-motion=""
                    className={isActive ? 'cv-node-pulse' : undefined}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="22"
                      fill={isActive ? '#2563eb' : isVisited ? '#dbe1ff' : '#ffffff'}
                      stroke={isActive ? '#1D4ED8' : isVisited ? '#2563eb' : '#737686'}
                      strokeWidth={isActive ? '3' : '1.5'}
                    />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fontSize="14"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      fill={isActive ? '#ffffff' : '#191c1d'}
                    >
                      {n.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            <svg viewBox="0 0 400 268" className="w-full max-w-[460px] h-auto" role="img" aria-label="Binary tree traversal diagram">
              {treeNodes.map((n) => (
                <React.Fragment key={`edges-${n.id}`}>
                  {n.left !== undefined && (() => {
                    const child = treeNodes.find((c) => c.id === n.left)!;
                    const edgeActive = step.activeId === child.id;
                    return (
                      <line
                        key={edgeActive ? `l-${n.id}-${child.id}-act` : `l-${n.id}-${child.id}`}
                        data-cv-motion=""
                        pathLength={1}
                        x1={n.x}
                        y1={n.y}
                        x2={child.x}
                        y2={child.y}
                        stroke={edgeActive ? '#2563eb' : '#D9E2EF'}
                        strokeWidth={edgeActive ? '2.5' : '2'}
                        className={edgeActive ? 'cv-edge-draw' : undefined}
                      />
                    );
                  })()}
                  {n.right !== undefined && (() => {
                    const child = treeNodes.find((c) => c.id === n.right)!;
                    const edgeActive = step.activeId === child.id;
                    return (
                      <line
                        key={edgeActive ? `r-${n.id}-${child.id}-act` : `r-${n.id}-${child.id}`}
                        data-cv-motion=""
                        pathLength={1}
                        x1={n.x}
                        y1={n.y}
                        x2={child.x}
                        y2={child.y}
                        stroke={edgeActive ? '#2563eb' : '#D9E2EF'}
                        strokeWidth={edgeActive ? '2.5' : '2'}
                        className={edgeActive ? 'cv-edge-draw' : undefined}
                      />
                    );
                  })()}
                </React.Fragment>
              ))}

              {treeNodes.map((n) => {
                const isActive = step.activeId === n.id;
                const isVisited = step.visited.includes(n.id);
                return (
                  <g
                    key={isActive ? `${n.id}-active` : n.id}
                    data-cv-motion=""
                    className={isActive ? 'cv-node-pulse' : undefined}
                  >
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="18"
                      fill={isActive ? '#2563eb' : isVisited ? '#dbe1ff' : '#ffffff'}
                      stroke={isActive ? '#1D4ED8' : isVisited ? '#2563eb' : '#737686'}
                      strokeWidth={isActive ? '3' : '1.5'}
                    />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                      fill={isActive ? '#ffffff' : '#191c1d'}
                    >
                      {n.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant">
            <span className="font-semibold text-on-surface-variant uppercase block mb-1">Visited Order</span>
            <span className="font-mono font-semibold text-primary-ink">
              [{step.visited.join(' → ')}]
            </span>
          </div>
          <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant">
            <span className="font-semibold text-on-surface-variant uppercase block mb-1">
              {mode === 'bfs' || mode === 'graph_bfs' ? 'Queue Frontier' : 'Call Stack'}
            </span>
            <span className="font-mono font-semibold text-secondary-ink">
              [{step.frontier.join(', ')}]
            </span>
          </div>
        </div>
      </div>
    </VisualizerShell>
  );
};
