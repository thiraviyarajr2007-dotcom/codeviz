import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type TraversalMode = 'bfs' | 'dfs';

interface TreeStep {
  activeId: number | null;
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

// Each frame shows the state after the highlighted statement.
function buildTraversal(mode: TraversalMode): TreeStep[] {
  const steps: TreeStep[] = [];
  const visited: number[] = [];
  const nodes = new Map(TREE_NODES.map(node => [node.id, node]));
  const root = TREE_NODES[0].id;

  if (mode === 'bfs') {
    const queue = [root];
    while (queue.length) {
      const id = queue.shift()!;
      const node = nodes.get(id)!;
      visited.push(id);
      const children = [node.left, node.right].filter((child): child is number => child !== undefined);
      queue.push(...children);
      const action = children.length ? 'Enqueue ' + children.join(' and ') + '.' : 'This leaf has no children.';
      steps.push({
        activeId: id, visited: [...visited], frontier: [...queue], line: 5,
        note: 'Dequeue and visit ' + id + '. ' + action + (queue.length ? '' : ' Queue empty. BFS complete.'),
      });
    }
  } else {
    const stack: number[] = [];
    function visit(id: number, direction: string) {
      const node = nodes.get(id)!;
      stack.push(id);
      visited.push(id);
      steps.push({
        activeId: id, visited: [...visited], frontier: [...stack], line: 3,
        note: direction + id + '. The stack shows the path to this node.',
      });
      if (node.left !== undefined) visit(node.left, 'Visit the left child of ' + id + ': ');
      if (node.right !== undefined) visit(node.right, 'Visit the right child of ' + id + ': ');
      stack.pop();
    }
    visit(root, 'Visit root ');
    steps.push({
      activeId: null, visited, frontier: stack, line: 6,
      note: 'All recursive calls have returned. The stack is empty. Pre-order DFS complete!',
    });
  }
  return steps;
}

const BFS_STEPS = buildTraversal('bfs');
const DFS_STEPS = buildTraversal('dfs');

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
          '  return',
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
