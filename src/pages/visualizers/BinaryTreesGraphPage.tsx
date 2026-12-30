import React, { useMemo, useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type TraversalMode = 'bfs' | 'dfs';
type TreePresetKey = 'balanced' | 'left-skewed' | 'right-skewed' | 'mirror';

interface TreeNodeDef {
  id: number;
  x: number;
  y: number;
  left?: number;
  right?: number;
}

interface TreeStep {
  activeId: number | null;
  visited: number[];
  frontier: number[];
  line: number;
  note: string;
}

const PRESET_VALUES: Record<TreePresetKey, { label: string; values: number[] }> = {
  balanced: { label: 'Balanced BST (Default)', values: [10, 5, 15, 2, 7, 12, 20] },
  'left-skewed': { label: 'Left-Skewed', values: [40, 30, 50, 20, 35, 45, 10] },
  'right-skewed': { label: 'Right-Skewed', values: [10, 5, 20, 2, 15, 30, 40] },
  mirror: { label: 'Mirror Values', values: [50, 75, 25, 90, 60, 40, 10] },
};

function buildTreeNodes(values: number[]): TreeNodeDef[] {
  const [v0, v1, v2, v3, v4, v5, v6] = values;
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

// Each frame shows the state after the highlighted statement.
function buildTraversal(mode: TraversalMode, treeNodes: TreeNodeDef[]): TreeStep[] {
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
      visited.push(id);
      steps.push({
        activeId: id,
        visited: [...visited],
        frontier: [...stack],
        line: 3,
        note: direction + id + '. The stack shows the path to this node.',
      });
      if (node.left !== undefined) visit(node.left, 'Visit the left child of ' + id + ': ');
      if (node.right !== undefined) visit(node.right, 'Visit the right child of ' + id + ': ');
      stack.pop();
    }
    visit(root, 'Visit root ');
    steps.push({
      activeId: null,
      visited,
      frontier: stack,
      line: 6,
      note: 'All recursive calls have returned. The stack is empty. Pre-order DFS complete!',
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

  const treeNodes = useMemo(() => buildTreeNodes(values), [values]);
  const steps = useMemo(() => buildTraversal(mode, treeNodes), [mode, treeNodes]);
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

  const handlePresetChange = (nextPreset: TreePresetKey) => {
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
      title="Binary Tree Traversal (BFS & DFS)"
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
      modeLabel="Input-Driven Simulation"
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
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

          <select
            aria-label="Tree Preset"
            value={preset}
            onChange={(e) => handlePresetChange(e.target.value as TreePresetKey)}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-medium py-1 px-2.5"
          >
            {Object.entries(PRESET_VALUES).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>

          <form onSubmit={applyCustomValues} className="flex items-center gap-1.5">
            <input
              type="text"
              aria-label="Custom 7 tree node values"
              aria-invalid={!!valuesError}
              value={valuesInput}
              onChange={(e) => setValuesInput(e.target.value)}
              className="w-40 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-mono py-1 px-2"
            />
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold hover:bg-secondary-fixed-dim/70"
            >
              Apply
            </button>
          </form>
          {valuesError && (
            <span role="alert" className="text-xs text-error font-medium">
              {valuesError}
            </span>
          )}
        </div>
      }
    >
      <div className="space-y-5">
        <div className="bg-surface-container-low rounded-xl border border-outline-variant p-4 flex flex-col items-center gap-2">
          <div className="text-[11px] font-medium text-on-surface-variant">
            7-node Binary Tree Simulation (BFS Queue vs Pre-order DFS Stack)
          </div>
          <svg viewBox="0 0 400 225" className="w-full max-w-[460px] h-auto" role="img" aria-label="Binary tree traversal diagram">
            {treeNodes.map((n) => (
              <React.Fragment key={`edges-${n.id}`}>
                {n.left !== undefined && (() => {
                  const child = treeNodes.find((c) => c.id === n.left)!;
                  return <line x1={n.x} y1={n.y} x2={child.x} y2={child.y} stroke="#c3c6d7" strokeWidth="2" />;
                })()}
                {n.right !== undefined && (() => {
                  const child = treeNodes.find((c) => c.id === n.right)!;
                  return <line x1={n.x} y1={n.y} x2={child.x} y2={child.y} stroke="#c3c6d7" strokeWidth="2" />;
                })()}
              </React.Fragment>
            ))}

            {treeNodes.map((n) => {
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
