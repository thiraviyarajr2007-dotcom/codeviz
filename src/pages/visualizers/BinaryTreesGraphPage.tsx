import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type TraversalMode = 'bfs' | 'dfs';

interface TreeStep {
  activeId: number;
  visited: number[];
  frontier: number[];
  line: number;
  note: string;
}

const TREE_NODES = [
  { id: 10, x: 200, y: 36, left: 5, right: 15 },
  { id: 5, x: 110, y: 110, left: 2, right: 7 },
  { id: 15, x: 290, y: 110, left: 12, right: 20 },
  { id: 2, x: 65, y: 185 },
  { id: 7, x: 155, y: 185 },
  { id: 12, x: 245, y: 185 },
  { id: 20, x: 335, y: 185 },
];

const BFS_STEPS: TreeStep[] = [
  { activeId: 10, visited: [10], frontier: [5, 15], line: 2, note: 'Start BFS at root (10). Enqueue children 5 and 15.' },
  { activeId: 5, visited: [10, 5], frontier: [15, 2, 7], line: 4, note: 'Dequeue 5. Visit 5 and enqueue its children 2 and 7.' },
  { activeId: 15, visited: [10, 5, 15], frontier: [2, 7, 12, 20], line: 4, note: 'Dequeue 15. Visit 15 and enqueue 12 and 20.' },
  { activeId: 2, visited: [10, 5, 15, 2], frontier: [7, 12, 20], line: 5, note: 'Dequeue leaf node 2 (no children).' },
  { activeId: 7, visited: [10, 5, 15, 2, 7], frontier: [12, 20], line: 5, note: 'Dequeue leaf node 7.' },
  { activeId: 12, visited: [10, 5, 15, 2, 7, 12], frontier: [20], line: 5, note: 'Dequeue leaf node 12.' },
  { activeId: 20, visited: [10, 5, 15, 2, 7, 12, 20], frontier: [], line: 6, note: 'Dequeue 20. Queue empty — BFS level-order traversal complete!' },
];

const DFS_STEPS: TreeStep[] = [
  { activeId: 10, visited: [10], frontier: [10], line: 2, note: 'Pre-order DFS visits root 10 first.' },
  { activeId: 5, visited: [10, 5], frontier: [10, 5], line: 3, note: 'Recurse left to node 5.' },
  { activeId: 2, visited: [10, 5, 2], frontier: [10, 5, 2], line: 3, note: 'Recurse left to leaf 2, then backtrack to 5.' },
  { activeId: 7, visited: [10, 5, 2, 7], frontier: [10, 5, 7], line: 4, note: 'Recurse right from 5 to leaf 7, then backtrack to 10.' },
  { activeId: 15, visited: [10, 5, 2, 7, 15], frontier: [10, 15], line: 4, note: 'Recurse right from root 10 to node 15.' },
  { activeId: 12, visited: [10, 5, 2, 7, 15, 12], frontier: [10, 15, 12], line: 3, note: 'Recurse left from 15 to leaf 12.' },
  { activeId: 20, visited: [10, 5, 2, 7, 15, 12, 20], frontier: [10, 15, 20], line: 4, note: 'Recurse right to leaf 20. Pre-order DFS complete!' },
];

export const BinaryTreesGraphPage: React.FC = () => {
  const [mode, setMode] = useState<TraversalMode>('bfs');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const steps = mode === 'bfs' ? BFS_STEPS : DFS_STEPS;
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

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
      : [
          'def dfs_preorder(node):',
          '  if not node: return',
          '  visit(node)',
          '  dfs_preorder(node.left)',
          '  dfs_preorder(node.right)',
        ];

  return (
    <VisualizerShell
      title="Binary Trees & Graph Traversal"
      trackLabel="DSA — Non-Linear"
      filename={`${mode}_traversal.py`}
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
      extraControls={
        <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode('bfs');
              setStepIndex(0);
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              mode === 'bfs' ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            BFS (Queue)
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode('dfs');
              setStepIndex(0);
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              mode === 'dfs' ? 'bg-surface-container-lowest text-secondary-ink shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            DFS (Pre-order)
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="bg-surface-container-low rounded-xl border border-outline-variant p-4 flex flex-col items-center gap-2">
          <div className="text-[11px] font-medium text-on-surface-variant">
            Curated 7-node Binary Tree Simulation (BFS Queue vs Pre-order DFS Stack)
          </div>
          <svg viewBox="0 0 400 225" className="w-full max-w-[460px] h-auto" role="img" aria-label="Binary tree traversal diagram">
            {TREE_NODES.map((n) => (
              <React.Fragment key={`edges-${n.id}`}>
                {n.left !== undefined && (() => {
                  const child = TREE_NODES.find((c) => c.id === n.left)!;
                  return <line x1={n.x} y1={n.y} x2={child.x} y2={child.y} stroke="#c3c6d7" strokeWidth="2" />;
                })()}
                {n.right !== undefined && (() => {
                  const child = TREE_NODES.find((c) => c.id === n.right)!;
                  return <line x1={n.x} y1={n.y} x2={child.x} y2={child.y} stroke="#c3c6d7" strokeWidth="2" />;
                })()}
              </React.Fragment>
            ))}

            {TREE_NODES.map((n) => {
              const isActive = step.activeId === n.id;
              const isVisited = step.visited.includes(n.id);
              return (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="20"
                    fill={isActive ? '#2563eb' : isVisited ? '#dbe1ff' : '#ffffff'}
                    stroke={isActive ? '#004ac6' : isVisited ? '#2563eb' : '#737686'}
                    strokeWidth={isActive ? '3' : '1.5'}
                  />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fontSize="13"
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
              {mode === 'bfs' ? 'Queue Frontier' : 'Call Stack'}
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
