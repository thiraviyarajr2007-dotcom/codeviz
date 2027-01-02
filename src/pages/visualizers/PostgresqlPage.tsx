import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';

type PgMode = 'mvcc' | 'btree' | 'isolation' | 'explain';
type IsolationLevel = 'READ COMMITTED' | 'REPEATABLE READ' | 'SERIALIZABLE';
type PlanStrategy = 'seq' | 'composite';

interface MvccTuple {
  version: string;
  balance: string;
  xmin: string;
  xmax: string;
  visibleToB: string;
  isVisibleNow: boolean;
}

interface MvccStep {
  line: number;
  txA: string;
  txB: string;
  snapshotLabel: string;
  tuples: MvccTuple[];
  note: string;
}

const MVCC_STEPS: MvccStep[] = [
  {
    line: 1,
    txA: 'BEGIN; -- xid = 101',
    txB: 'Idle (no active snapshot)',
    snapshotLabel: 'Initial Committed State',
    tuples: [
      {
        version: 'v1',
        balance: '$500',
        xmin: '95 (committed)',
        xmax: '∞',
        visibleToB: 'Committed ($500)',
        isVisibleNow: true,
      },
    ],
    note: 'Tuple v1 (balance = $500) was committed by xid 95 and is the current row version.',
  },
  {
    line: 2,
    txA: 'UPDATE accounts SET balance = 350 WHERE id = 1; -- uncommitted',
    txB: 'BEGIN; SELECT balance FROM accounts WHERE id = 1; -- snapshot xid=102',
    snapshotLabel: 'Tx B Snapshot (xid=102, before Tx A commits)',
    tuples: [
      {
        version: 'v1',
        balance: '$500',
        xmin: '95 (committed)',
        xmax: '101 (uncommitted)',
        visibleToB: 'Yes ($500)',
        isVisibleNow: true,
      },
      {
        version: 'v2',
        balance: '$350',
        xmin: '101 (uncommitted)',
        xmax: '∞',
        visibleToB: 'No (xid 101 uncommitted)',
        isVisibleNow: false,
      },
    ],
    note: 'PostgreSQL MVCC writes new tuple v2 without blocking Tx B. Under Tx B’s snapshot, only v1 ($500) is visible.',
  },
  {
    line: 3,
    txA: 'COMMIT; -- xid 101 committed',
    txB: 'SELECT balance FROM accounts WHERE id = 1; -- new READ COMMITTED stmt',
    snapshotLabel: 'Tx B New Statement Snapshot (READ COMMITTED after Tx A commit)',
    tuples: [
      {
        version: 'v1',
        balance: '$500',
        xmin: '95 (committed)',
        xmax: '101 (committed)',
        visibleToB: 'No (superseded by v2)',
        isVisibleNow: false,
      },
      {
        version: 'v2',
        balance: '$350',
        xmin: '101 (committed)',
        xmax: '∞',
        visibleToB: 'Yes ($350)',
        isVisibleNow: true,
      },
    ],
    note: 'Once Tx A commits, a new READ COMMITTED SELECT in Tx B takes a fresh statement snapshot and sees only v2 ($350), while v1 is superseded.',
  },
];

const BTREE_STEPS = [
  {
    line: 1,
    activeNode: 'root' as const,
    note: 'Index Scan starts at B-Tree Root Page [25 | 60]. Target key = 42.',
  },
  {
    line: 2,
    activeNode: 'mid' as const,
    note: 'Since 25 <= 42 < 60, follow the middle child pointer to Leaf Page [25 | 38 | 42 | 51].',
  },
  {
    line: 3,
    activeNode: 'leaf' as const,
    note: 'Found key 42 in Leaf Page! Follow TID (Page 3, Slot 7) directly to the heap tuple.',
  },
];

function getIsolationSteps(level: IsolationLevel) {
  const isReadCommitted = level === 'READ COMMITTED';
  const isSerializable = level === 'SERIALIZABLE';
  return [
    {
      line: 1,
      txA: 'BEGIN; -- xid=201',
      txB: `BEGIN ISOLATION LEVEL ${level}; -- xid=202`,
      txBRead1: '$500',
      txBRead2: 'Pending',
      conflict: 'None',
      note: `Tx B starts under ${level}. First SELECT reads committed tuple v1 ($500).`,
    },
    {
      line: 2,
      txA: 'UPDATE accounts SET balance = 350 WHERE id = 1; COMMIT;',
      txB: 'Waiting before second SELECT / concurrent write...',
      txBRead1: '$500',
      txBRead2: 'Pending',
      conflict: 'None (Tx A committed v2)',
      note: 'Tx A commits balance = $350 (v2). Whether Tx B sees v2 depends on its isolation level.',
    },
    {
      line: 3,
      txA: 'Committed (v2 = $350)',
      txB: isSerializable
        ? 'UPDATE accounts SET balance = balance - 50 WHERE id = 1;'
        : 'SELECT balance FROM accounts WHERE id = 1; -- 2nd read in same tx',
      txBRead1: '$500',
      txBRead2: isReadCommitted ? '$350 (Non-repeatable read!)' : '$500 (Transaction snapshot)',
      conflict: isSerializable
        ? 'ERROR: could not serialize access due to concurrent update (SQLSTATE 40001)'
        : isReadCommitted
          ? 'Allowed: statement-level snapshot sees v2'
          : 'Prevented: transaction-level snapshot keeps v1',
      note: isReadCommitted
        ? 'READ COMMITTED takes a new snapshot per statement, so the 2nd SELECT returns $350 (a non-repeatable read).'
        : level === 'REPEATABLE READ'
          ? 'REPEATABLE READ reuses Tx B’s transaction-start snapshot, so both reads return $500 consistently.'
          : 'SERIALIZABLE tracks SIRead locks and aborts Tx B with SQLSTATE 40001 if a concurrent write creates a serialization anomaly.',
    },
  ];
}

function getExplainSteps(strategy: PlanStrategy) {
  if (strategy === 'seq') {
    return [
      {
        line: 1,
        activeNode: 'plan' as const,
        nodes: [
          { title: 'Sort (cost=1420.50..1435.10 rows=5840)', detail: 'Sort Key: created_at DESC · Method: quicksort Memory: 412kB' },
          { title: 'Seq Scan on enrollments (cost=0.00..1180.00 rows=5840)', detail: "Filter: (course_slug = 'python' AND created_at >= '2026-01-01') · Rows Removed by Filter: 44160" },
        ],
        note: 'Without a matching index, PostgreSQL reads all 50,000 heap rows sequentially and discards 44,160 non-matching rows.',
      },
      {
        line: 2,
        activeNode: 'scan' as const,
        nodes: [
          { title: 'Seq Scan on enrollments (actual time=0.04..18.42 rows=5840)', detail: 'Buffers: shared hit=680 · High I/O because every heap page is scanned' },
        ],
        note: 'Estimated vs actual rows match (5840), but scanning 680 shared buffers is expensive for selective queries.',
      },
    ];
  }
  return [
    {
      line: 1,
      activeNode: 'plan' as const,
      nodes: [
        { title: 'Index Scan Backward using idx_enroll_course_created (cost=0.42..184.20 rows=5840)', detail: "Index Cond: ((course_slug = 'python') AND (created_at >= '2026-01-01'))" },
      ],
      note: 'Composite B-Tree index on (course_slug, created_at) matches equality first and range second, eliminating both the Seq Scan and Sort.',
    },
    {
      line: 2,
      activeNode: 'scan' as const,
      nodes: [
        { title: 'Index Scan Backward (actual time=0.02..2.15 rows=5840)', detail: 'Buffers: shared hit=48 · ~8.5x faster illustrative plan cost (184.20 vs 1435.10)' },
      ],
      note: 'Because (course_slug, created_at) is already ordered by created_at within each course_slug, PostgreSQL reads keys in reverse order with zero Sort step.',
    },
  ];
}

function isPgMode(val: string | null): val is PgMode {
  return val === 'mvcc' || val === 'btree' || val === 'isolation' || val === 'explain';
}

export const PostgresqlPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const modeParam = searchParams.get('mode');
  const [localMode, setLocalMode] = useState<PgMode>('mvcc');
  const mode: PgMode = isPgMode(modeParam) ? modeParam : localMode;

  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [isolationLevel, setIsolationLevel] = useState<IsolationLevel>('READ COMMITTED');
  const [planStrategy, setPlanStrategy] = useState<PlanStrategy>('composite');

  const selectMode = (nextMode: PgMode) => {
    setPlaying(false);
    setLocalMode(nextMode);
    setStepIndex(0);
    const next = new URLSearchParams(searchParams);
    next.set('mode', nextMode);
    setSearchParams(next, { replace: true });
  };

  const isolationSteps = getIsolationSteps(isolationLevel);
  const explainSteps = getExplainSteps(planStrategy);

  const totalSteps =
    mode === 'mvcc'
      ? MVCC_STEPS.length
      : mode === 'btree'
        ? BTREE_STEPS.length
        : mode === 'isolation'
          ? isolationSteps.length
          : explainSteps.length;
  const safeIdx = Math.min(stepIndex, totalSteps - 1);

  const codeLines =
    mode === 'mvcc'
      ? [
          'BEGIN; -- Tx A (xid=101)',
          'UPDATE accounts SET balance = 350 WHERE id = 1;',
          'COMMIT; -- Tx B new READ COMMITTED SELECT sees v2 ($350)',
        ]
      : mode === 'btree'
        ? [
            'CREATE INDEX idx_score ON students(score);',
            'EXPLAIN ANALYZE SELECT * FROM students WHERE score = 42;',
            '-- Index Scan using idx_score (TID Page 3, Slot 7)',
          ]
        : mode === 'isolation'
          ? [
              `BEGIN ISOLATION LEVEL ${isolationLevel};`,
              'SELECT balance FROM accounts WHERE id = 1; -- 1st read ($500)',
              isolationLevel === 'SERIALIZABLE'
                ? 'UPDATE accounts SET balance = balance - 50 WHERE id = 1; -- 40001?'
                : 'SELECT balance FROM accounts WHERE id = 1; -- 2nd read after Tx A',
            ]
          : planStrategy === 'seq'
            ? [
                '-- No composite index available',
                "EXPLAIN ANALYZE SELECT * FROM enrollments WHERE course_slug = 'python' AND created_at >= '2026-01-01' ORDER BY created_at DESC;",
              ]
            : [
                'CREATE INDEX idx_enroll_course_created ON enrollments(course_slug, created_at);',
                "EXPLAIN ANALYZE SELECT * FROM enrollments WHERE course_slug = 'python' AND created_at >= '2026-01-01' ORDER BY created_at DESC;",
              ];

  const mvccStep = MVCC_STEPS[Math.min(safeIdx, MVCC_STEPS.length - 1)];
  const btreeStep = BTREE_STEPS[Math.min(safeIdx, BTREE_STEPS.length - 1)];
  const isoStep = isolationSteps[Math.min(safeIdx, isolationSteps.length - 1)];
  const explainStep = explainSteps[Math.min(safeIdx, explainSteps.length - 1)];

  const activeLine =
    mode === 'mvcc'
      ? mvccStep.line
      : mode === 'btree'
        ? btreeStep.line
        : mode === 'isolation'
          ? isoStep.line
          : explainStep.line;

  const explanation =
    mode === 'mvcc'
      ? mvccStep.note
      : mode === 'btree'
        ? btreeStep.note
        : mode === 'isolation'
          ? isoStep.note
          : explainStep.note;

  const filename =
    mode === 'mvcc'
      ? 'mvcc_tx.sql'
      : mode === 'btree'
        ? 'btree_index.sql'
        : mode === 'isolation'
          ? 'isolation_levels.sql'
          : 'explain_analyze.sql';

  return (
    <VisualizerShell
      wrapCode
      title="PostgreSQL Transactions & B-Tree Indexes"
      trackLabel="PostgreSQL Internals"
      filename={filename}
      stepIndex={safeIdx}
      totalSteps={totalSteps}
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
      activeLine={activeLine}
      explanation={explanation}
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 bg-surface-container p-1 rounded-lg">
            {(
              [
                ['mvcc', 'MVCC Transactions'],
                ['btree', 'B-Tree Index'],
                ['isolation', 'Isolation Levels'],
                ['explain', 'EXPLAIN ANALYZE'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => selectMode(id)}
                className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                  mode === id
                    ? 'bg-surface-container-lowest text-primary-ink shadow-sm'
                    : 'text-on-surface-variant'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'isolation' && (
            <select
              aria-label="Select PostgreSQL isolation level"
              value={isolationLevel}
              onChange={(e) => {
                setPlaying(false);
                setIsolationLevel(e.target.value as IsolationLevel);
                setStepIndex(0);
              }}
              className="rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-medium py-1 px-2.5"
            >
              <option value="READ COMMITTED">READ COMMITTED</option>
              <option value="REPEATABLE READ">REPEATABLE READ</option>
              <option value="SERIALIZABLE">SERIALIZABLE</option>
            </select>
          )}

          {mode === 'explain' && (
            <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setPlanStrategy('seq');
                  setStepIndex(0);
                }}
                className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                  planStrategy === 'seq' ? 'bg-surface-container-lowest text-error shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                Seq Scan
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setPlanStrategy('composite');
                  setStepIndex(0);
                }}
                className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                  planStrategy === 'composite' ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
                }`}
              >
                Composite Index Scan
              </button>
            </div>
          )}
        </div>
      }
    >
      {mode === 'mvcc' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-primary-fixed/40 border border-primary-fixed-dim depth-cell">
              <div className="text-xs font-semibold text-primary-ink uppercase">Transaction A (Writer)</div>
              <div className="font-mono text-xs text-on-surface mt-1">{mvccStep.txA}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-secondary-fixed/40 border border-secondary/30 depth-cell">
              <div className="text-xs font-semibold text-secondary-ink uppercase">Transaction B (Reader)</div>
              <div className="font-mono text-xs text-on-surface mt-1">{mvccStep.txB}</div>
            </div>
          </div>

          <div className="border border-outline-variant rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-surface-container-low text-xs font-semibold text-on-surface flex flex-wrap items-center justify-between gap-2">
              <span>Heap Page Tuple Versions (accounts)</span>
              <span className="font-mono text-[11px] text-primary-ink">{mvccStep.snapshotLabel}</span>
            </div>
            <div tabIndex={0} role="region" aria-label="PostgreSQL table rows" className="overflow-x-auto">
              <table className="w-full bg-white text-xs font-mono dark:bg-[#111827]">
                <thead className="border-b border-outline-variant text-on-surface-variant">
                  <tr>
                    <th className="px-3 py-2 text-left">Tuple</th>
                    <th className="px-3 py-2 text-left">Balance</th>
                    <th className="px-3 py-2 text-left">xmin</th>
                    <th className="px-3 py-2 text-left">xmax</th>
                    <th className="px-3 py-2 text-left">Visible to Tx B</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/50">
                  {mvccStep.tuples.map((t) => (
                    <tr
                      key={t.version}
                      className={t.isVisibleNow ? 'bg-emerald-50/70 dark:bg-emerald-950/30' : 'bg-surface-container-low/40 opacity-80'}
                    >
                      <td className="px-3 py-2 font-bold text-primary-ink">{t.version}</td>
                      <td className="px-3 py-2 font-semibold">{t.balance}</td>
                      <td className="px-3 py-2">{t.xmin}</td>
                      <td className="px-3 py-2">{t.xmax}</td>
                      <td
                        className={`px-3 py-2 font-semibold ${
                          t.isVisibleNow ? 'text-emerald-800 dark:text-emerald-300' : 'text-on-surface-variant'
                        }`}
                      >
                        {t.visibleToB}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : mode === 'btree' ? (
        <div className="space-y-4">
          <div tabIndex={0} role="region" aria-label="PostgreSQL B-Tree index diagram" className="overflow-x-auto bg-surface-container-low rounded-xl border border-outline-variant p-4">
            <svg
              viewBox="0 0 560 220"
              className="w-full min-w-[440px] h-auto"
              role="img"
              aria-label="PostgreSQL B-Tree index lookup diagram"
            >
              <line x1="235" y1="54" x2="95" y2="112" stroke="#D9E2EF" strokeWidth="2" />
              <line
                x1="280"
                y1="54"
                x2="280"
                y2="112"
                stroke={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '#6D28D9' : '#D9E2EF'}
                strokeWidth={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '2.5' : '2'}
              />
              <line x1="325" y1="54" x2="465" y2="112" stroke="#D9E2EF" strokeWidth="2" />

              {btreeStep.activeNode === 'leaf' && (
                <line x1="280" y1="152" x2="280" y2="178" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />
              )}

              <rect
                x="185"
                y="14"
                width="190"
                height="40"
                rx="10"
                fill={btreeStep.activeNode === 'root' ? '#dbe1ff' : '#ffffff'}
                stroke={btreeStep.activeNode === 'root' ? '#1D4ED8' : '#D9E2EF'}
                strokeWidth={btreeStep.activeNode === 'root' ? '2.5' : '1.5'}
              />
              <text x="280" y="39" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
                Root Page: [ 25 | 60 ]
              </text>

              <rect x="20" y="112" width="150" height="40" rx="10" fill="#ffffff" stroke="#D9E2EF" strokeWidth="1.5" />
              <text x="95" y="137" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#434655">
                [ 4 | 12 | 19 ]
              </text>

              <rect
                x="190"
                y="112"
                width="180"
                height="40"
                rx="10"
                fill={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '#eaddff' : '#ffffff'}
                stroke={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '#6D28D9' : '#D9E2EF'}
                strokeWidth={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '2.5' : '1.5'}
              />
              <text x="280" y="137" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
                [ 25 | 38 | 42 | 51 ]
              </text>

              <rect x="390" y="112" width="150" height="40" rx="10" fill="#ffffff" stroke="#D9E2EF" strokeWidth="1.5" />
              <text x="465" y="137" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#434655">
                [ 60 | 74 | 88 ]
              </text>

              {btreeStep.activeNode === 'leaf' && (
                <>
                  <rect x="160" y="178" width="240" height="34" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
                  <text x="280" y="199" textAnchor="middle" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#065f46">
                    TID (Page 3, Slot 7) → score = 42
                  </text>
                </>
              )}
            </svg>
          </div>
          <p className="text-xs text-on-surface-variant">
            Curated client-side PostgreSQL MVCC &amp; B-Tree simulation (not connected to a live PostgreSQL server).
          </p>
        </div>
      ) : mode === 'isolation' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-primary-fixed/40 border border-primary-fixed-dim depth-cell">
              <div className="text-xs font-semibold text-primary-ink uppercase">Tx A (Concurrent Writer)</div>
              <div className="font-mono text-xs text-on-surface mt-1">{isoStep.txA}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-secondary-fixed/40 border border-secondary/30 depth-cell">
              <div className="text-xs font-semibold text-secondary-ink uppercase">Tx B ({isolationLevel})</div>
              <div className="font-mono text-xs text-on-surface mt-1">{isoStep.txB}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl border border-outline-variant bg-surface-container-low">
              <div className="text-on-surface-variant font-semibold">1st SELECT in Tx B</div>
              <div className="font-mono text-sm font-bold text-on-surface mt-1">{isoStep.txBRead1}</div>
            </div>
            <div className="p-3 rounded-xl border border-outline-variant bg-surface-container-low">
              <div className="text-on-surface-variant font-semibold">2nd SELECT in Tx B</div>
              <div className="font-mono text-sm font-bold text-primary-ink mt-1">{isoStep.txBRead2}</div>
            </div>
            <div className="p-3 rounded-xl border border-outline-variant bg-surface-container-low">
              <div className="text-on-surface-variant font-semibold">Isolation Outcome</div>
              <div className="font-mono text-xs font-semibold text-on-surface mt-1">{isoStep.conflict}</div>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant">
            Illustrative isolation-level simulation (not connected to a live PostgreSQL server).
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2.5">
            {explainStep.nodes.map((node, i) => (
              <div
                key={node.title}
                style={{ marginLeft: `${i * 16}px` }}
                className={`p-3.5 rounded-xl border ${
                  planStrategy === 'composite'
                    ? 'bg-primary-fixed/30 border-primary/40'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                <div className="font-mono text-xs font-bold text-on-surface">{node.title}</div>
                <div className="font-mono text-[11px] text-on-surface-variant mt-1">{node.detail}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-on-surface-variant">
            Illustrative EXPLAIN ANALYZE plan comparison on <code className="font-mono">(course_slug, created_at)</code> (simulated estimates).
          </p>
        </div>
      )}
    </VisualizerShell>
  );
};
