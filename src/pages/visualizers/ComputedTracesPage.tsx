import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';
import {
  buildMonotonicDequeSteps,
  buildAvlSteps,
  buildSegmentTreeSteps,
  buildDsuSteps,
  buildSqlWindowSteps,
  DEFAULT_WINDOW_ROWS,
} from '../../simulators';
import type {
  MonotonicDequeStep,
  AvlSimStep,
  SegmentTreeStep,
  DsuSimStep,
  SqlWindowStep,
} from '../../simulators';
import {
  DequeDiagram,
  AvlDiagram,
  SegmentTreeDiagram,
  DsuDiagram,
  SqlWindowDiagram,
} from '../../components/simulators/SimDiagrams';

type SimStep = MonotonicDequeStep | AvlSimStep | SegmentTreeStep | DsuSimStep | SqlWindowStep;

interface SimConfig {
  id: string;
  title: string;
  trackLabel: string;
  filename: string;
  modeLabel: string;
  codeLines: string[];
  Diagram: React.FC<{ step: SimStep }>;
}

const DEQUE_INPUT = [1, 3, -1, -3, 5, 3, 6, 7];
const DEQUE_K = 3;
const AVL_VALUES = [30, 20, 10, 40, 50, 25]; // triggers LL + LR rotations
const SEG_ARRAY = [2, 4, 6, 8, 10];
const SEG_OPS = [
  { type: 'query' as const, l: 1, r: 4 },
  { type: 'update' as const, index: 2, value: 20 },
  { type: 'query' as const, l: 0, r: 5 },
];
const DSU_OPS = [
  { type: 'union' as const, a: 0, b: 1 },
  { type: 'union' as const, a: 2, b: 3 },
  { type: 'union' as const, a: 1, b: 2 },
  { type: 'find' as const, a: 3 },
  { type: 'union' as const, a: 0, b: 4 },
  { type: 'find' as const, a: 0 },
];

const SIMS: SimConfig[] = [
  {
    id: 'monotonic-deque',
    title: 'Sliding Window Maximum',
    trackLabel: 'DSA — Sliding Window',
    filename: 'sliding_window.py',
    modeLabel: 'Computed Trace',
    codeLines: [
      'def max_sliding(arr, k):',
      '  dq = deque()          # candidate indices',
      '  out = []',
      '  for i, v in enumerate(arr):',
      '    if dq and dq[0] < i - k + 1: dq.popleft()',
      '    while dq and arr[dq[-1]] <= v: dq.pop()',
      '    dq.append(i)',
      '    if i >= k - 1: out.append(arr[dq[0]])',
      '  return out',
    ],
    Diagram: (props) => <DequeDiagram step={props.step as MonotonicDequeStep} />,
  },
  {
    id: 'avl-tree',
    title: 'AVL Tree Rotations',
    trackLabel: 'DSA — Trees',
    filename: 'avl_insert.py',
    modeLabel: 'Computed Trace',
    codeLines: [
      'def insert(node, v):',
      '  if not node: return Node(v)',
      '  node = node.left if v < node.key else node.right',
      '  update_height(node)',
      '  bf = height(node.left) - height(node.right)',
      '  if bf > 1 and bf(child) >= 0: return rotate_right(node)',
      '  if bf > 1: return rotate_right(rotate_left(node.left))',
      '  if bf < -1 and bf(child) <= 0: return rotate_left(node)',
      '  if bf < -1: return rotate_left(rotate_right(node.right))',
      '  return node',
    ],
    Diagram: (props) => <AvlDiagram step={props.step as AvlSimStep} />,
  },
  {
    id: 'segment-tree',
    title: 'Segment Tree Range Sum',
    trackLabel: 'DSA — Trees / Range Queries',
    filename: 'segment_tree.py',
    modeLabel: 'Computed Trace',
    codeLines: [
      'def build(idx, l, r):',
      '  if r - l == 1: tree[idx] = arr[l]',
      '  else: build children; tree[idx] = left + right',
      '',
      'def query(idx, l, r, ql, qr):',
      '  if disjoint: return 0',
      '  if fully covered: return tree[idx]',
      '  return query(left) + query(right)',
      '',
      'def update(idx, l, r, pos, val):',
      '  if leaf: tree[idx] = val',
      '  else: update child; tree[idx] = left + right',
    ],
    Diagram: (props) => <SegmentTreeDiagram step={props.step as SegmentTreeStep} />,
  },
  {
    id: 'disjoint-set',
    title: 'Disjoint Set Union',
    trackLabel: 'DSA — Graphs',
    filename: 'dsu.py',
    modeLabel: 'Computed Trace',
    codeLines: [
      'def find(x):',
      '  if parent[x] != x:',
      '    parent[x] = find(parent[x])  # compress',
      '  return parent[x]',
      '',
      'def union(a, b):',
      '  ra, rb = find(a), find(b)',
      '  if ra == rb: return',
      '  if rank[ra] < rank[rb]: ra, rb = rb, ra',
      '  parent[rb] = ra',
      '  if rank[ra] == rank[rb]: rank[ra] += 1',
    ],
    Diagram: (props) => <DsuDiagram step={props.step as DsuSimStep} />,
  },
  {
    id: 'sql-window',
    title: 'SQL Window Frame',
    trackLabel: 'SQL — Window Functions',
    filename: 'window.sql',
    modeLabel: 'Computed Trace',
    codeLines: [
      'SELECT name, dept, salary,',
      '  ROW_NUMBER() OVER w AS rn,',
      '  SUM(salary) OVER w AS run_sum',
      'FROM employees',
      'WINDOW w AS (',
      '  PARTITION BY dept',
      '  ORDER BY salary',
      '  ROWS BETWEEN UNBOUNDED PRECEDING',
      '           AND CURRENT ROW)',
    ],
    Diagram: (props) => <SqlWindowDiagram step={props.step as SqlWindowStep} />,
  },
];

const SIM_IDS = new Set(SIMS.map((s) => s.id));

function parseIntList(raw: string): number[] | null {
  const parts = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  const nums = parts.map(Number);
  if (nums.some((n) => !Number.isInteger(n))) return null;
  return nums;
}

export const ComputedTracesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const sharedSim = searchParams.get('sim');
  const sharedStep = Number(searchParams.get('step'));

  const [simId, setSimId] = useState<string>(() =>
    sharedSim && SIM_IDS.has(sharedSim) ? sharedSim : SIMS[0].id
  );
  const [stepIndex, setStepIndex] = useState(() =>
    Number.isInteger(sharedStep) && sharedStep > 0 ? sharedStep : 0
  );
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Custom inputs for parameterizable simulators
  const [dequeArr, setDequeArr] = useState<number[]>(DEQUE_INPUT);
  const [dequeK, setDequeK] = useState<number>(DEQUE_K);
  const [dequeArrText, setDequeArrText] = useState(DEQUE_INPUT.join(', '));
  const [dequeKText, setDequeKText] = useState(String(DEQUE_K));

  const [avlVals, setAvlVals] = useState<number[]>(AVL_VALUES);
  const [avlText, setAvlText] = useState(AVL_VALUES.join(', '));

  const [segArr, setSegArr] = useState<number[]>(SEG_ARRAY);
  const [segOps, setSegOps] = useState<typeof SEG_OPS | { type: 'query'; l: number; r: number }[]>(SEG_OPS);
  const [segArrText, setSegArrText] = useState(SEG_ARRAY.join(', '));
  const [segLText, setSegLText] = useState('1');
  const [segRText, setSegRText] = useState('4');

  const [inputError, setInputError] = useState('');

  const sim = SIMS.find((s) => s.id === simId)!;

  const steps: SimStep[] = useMemo(() => {
    switch (simId) {
      case 'monotonic-deque':
        return buildMonotonicDequeSteps(dequeArr, dequeK);
      case 'avl-tree':
        return buildAvlSteps(avlVals);
      case 'segment-tree':
        return buildSegmentTreeSteps(segArr, segOps);
      case 'disjoint-set':
        return buildDsuSteps(5, DSU_OPS);
      case 'sql-window':
      default:
        return buildSqlWindowSteps(DEFAULT_WINDOW_ROWS, 'unbounded');
    }
  }, [simId, dequeArr, dequeK, avlVals, segArr, segOps]);

  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

  const selectSim = (id: string) => {
    setPlaying(false);
    setSimId(id);
    setInputError('');
    setStepIndex(0);
  };

  const applyCustomInput = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError('');

    if (simId === 'avl-tree') {
      const nums = parseIntList(avlText);
      if (!nums || nums.length < 3 || nums.length > 9 || nums.some((n) => n < 1 || n > 99) || new Set(nums).size !== nums.length) {
        setInputError('Enter 3 to 9 unique integers between 1 and 99.');
        return;
      }
      setPlaying(false);
      setAvlVals(nums);
      setStepIndex(0);
    } else if (simId === 'monotonic-deque') {
      const nums = parseIntList(dequeArrText);
      const k = Number(dequeKText.trim());
      if (!nums || nums.length < 3 || nums.length > 10 || nums.some((n) => n < -99 || n > 99)) {
        setInputError('Enter 3 to 10 integers between -99 and 99.');
        return;
      }
      if (!Number.isInteger(k) || k < 1 || k > nums.length) {
        setInputError(`Window size k must be an integer from 1 to ${nums.length}.`);
        return;
      }
      setPlaying(false);
      setDequeArr(nums);
      setDequeK(k);
      setStepIndex(0);
    } else if (simId === 'segment-tree') {
      const nums = parseIntList(segArrText);
      const l = Number(segLText.trim());
      const r = Number(segRText.trim());
      if (!nums || nums.length < 2 || nums.length > 8 || nums.some((n) => n < 0 || n > 99)) {
        setInputError('Enter 2 to 8 integers between 0 and 99.');
        return;
      }
      if (!Number.isInteger(l) || !Number.isInteger(r) || l < 0 || r > nums.length || l >= r) {
        setInputError(`Range [L, R) must satisfy 0 <= L < R <= ${nums.length}.`);
        return;
      }
      setPlaying(false);
      setSegArr(nums);
      setSegOps([{ type: 'query', l, r }]);
      setStepIndex(0);
    }
  };

  const resetCustomInput = () => {
    setPlaying(false);
    setInputError('');
    setStepIndex(0);
    if (simId === 'avl-tree') {
      setAvlVals(AVL_VALUES);
      setAvlText(AVL_VALUES.join(', '));
    } else if (simId === 'monotonic-deque') {
      setDequeArr(DEQUE_INPUT);
      setDequeK(DEQUE_K);
      setDequeArrText(DEQUE_INPUT.join(', '));
      setDequeKText(String(DEQUE_K));
    } else if (simId === 'segment-tree') {
      setSegArr(SEG_ARRAY);
      setSegOps(SEG_OPS);
      setSegArrText(SEG_ARRAY.join(', '));
      setSegLText('1');
      setSegRText('4');
    }
  };

  const Diagram = sim.Diagram;
  const hasCustomInputs = simId === 'avl-tree' || simId === 'monotonic-deque' || simId === 'segment-tree';

  return (
    <VisualizerShell
      title={sim.title}
      trackLabel={sim.trackLabel}
      filename={sim.filename}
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
      codeLines={sim.codeLines}
      activeLine={step.line ?? 1}
      explanation={step.note}
      modeLabel={sim.modeLabel}
      extraControls={
        <div className="flex flex-wrap items-center gap-1.5">
          {SIMS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => selectSim(s.id)}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                s.id === simId
                  ? 'bg-primary-container text-on-primary'
                  : 'border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        {hasCustomInputs && (
          <form
            onSubmit={applyCustomInput}
            className="rounded-xl border border-outline-variant bg-surface-container-low p-3.5 flex flex-wrap items-end gap-3 text-xs"
          >
            {simId === 'avl-tree' && (
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-on-surface-variant">AVL Keys (3–9 unique, 1–99)</span>
                <input
                  type="text"
                  aria-label="AVL custom keys"
                  value={avlText}
                  onChange={(e) => setAvlText(e.target.value)}
                  className="min-h-[36px] w-56 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-mono px-2.5 py-1.5"
                />
              </label>
            )}

            {simId === 'monotonic-deque' && (
              <>
                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-on-surface-variant">Array (3–10 ints, -99..99)</span>
                  <input
                    type="text"
                    aria-label="Deque array values"
                    value={dequeArrText}
                    onChange={(e) => setDequeArrText(e.target.value)}
                    className="min-h-[36px] w-56 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-mono px-2.5 py-1.5"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-on-surface-variant">Window k</span>
                  <input
                    type="number"
                    aria-label="Window size k"
                    value={dequeKText}
                    onChange={(e) => setDequeKText(e.target.value)}
                    className="min-h-[36px] w-16 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-mono px-2.5 py-1.5 text-center"
                  />
                </label>
              </>
            )}

            {simId === 'segment-tree' && (
              <>
                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-on-surface-variant">Array (2–8 ints, 0–99)</span>
                  <input
                    type="text"
                    aria-label="Segment tree array"
                    value={segArrText}
                    onChange={(e) => setSegArrText(e.target.value)}
                    className="min-h-[36px] w-48 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-mono px-2.5 py-1.5"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-on-surface-variant">Query L</span>
                  <input
                    type="number"
                    aria-label="Query L"
                    value={segLText}
                    onChange={(e) => setSegLText(e.target.value)}
                    className="w-14 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-mono px-2 py-1.5 text-center"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-semibold text-on-surface-variant">Query R</span>
                  <input
                    type="number"
                    aria-label="Query R"
                    value={segRText}
                    onChange={(e) => setSegRText(e.target.value)}
                    className="w-14 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-mono px-2 py-1.5 text-center"
                  />
                </label>
              </>
            )}

            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-semibold hover:bg-primary whitespace-nowrap"
              >
                Apply Input
              </button>
              <button
                type="button"
                onClick={resetCustomInput}
                className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-semibold hover:bg-surface-container whitespace-nowrap"
              >
                Reset Input
              </button>
            </div>

            {inputError && (
              <span role="alert" className="w-full text-xs font-medium text-error">
                {inputError}
              </span>
            )}
          </form>
        )}

        <Diagram step={step} />
      </div>
    </VisualizerShell>
  );
};
