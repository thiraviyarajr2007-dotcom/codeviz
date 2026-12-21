import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type PgMode = 'mvcc' | 'btree';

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

export const PostgresqlPage: React.FC = () => {
  const [mode, setMode] = useState<PgMode>('mvcc');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const totalSteps = mode === 'mvcc' ? MVCC_STEPS.length : BTREE_STEPS.length;
  const safeIdx = Math.min(stepIndex, totalSteps - 1);

  const codeLines =
    mode === 'mvcc'
      ? [
          'BEGIN; -- Tx A (xid=101)',
          'UPDATE accounts SET balance = 350 WHERE id = 1;',
          'COMMIT; -- Tx B new READ COMMITTED SELECT sees v2 ($350)',
        ]
      : [
          'CREATE INDEX idx_score ON students(score);',
          'EXPLAIN ANALYZE SELECT * FROM students WHERE score = 42;',
          '-- Index Scan using idx_score (TID Page 3, Slot 7)',
        ];

  const mvccStep = MVCC_STEPS[Math.min(safeIdx, MVCC_STEPS.length - 1)];
  const btreeStep = BTREE_STEPS[Math.min(safeIdx, BTREE_STEPS.length - 1)];

  return (
    <VisualizerShell
      title="PostgreSQL Transactions & B-Tree Indexes"
      trackLabel="PostgreSQL Internals"
      filename={mode === 'mvcc' ? 'mvcc_tx.sql' : 'btree_index.sql'}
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
      activeLine={mode === 'mvcc' ? mvccStep.line : btreeStep.line}
      explanation={mode === 'mvcc' ? mvccStep.note : btreeStep.note}
      extraControls={
        <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode('mvcc');
              setStepIndex(0);
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              mode === 'mvcc' ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            MVCC Transactions
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode('btree');
              setStepIndex(0);
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
              mode === 'btree' ? 'bg-surface-container-lowest text-secondary-ink shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            B-Tree Index
          </button>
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
              <table className="w-full text-xs font-mono">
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
                      className={t.isVisibleNow ? 'bg-emerald-50/70' : 'bg-surface-container-low/40 opacity-80'}
                    >
                      <td className="px-3 py-2 font-bold text-primary-ink">{t.version}</td>
                      <td className="px-3 py-2 font-semibold">{t.balance}</td>
                      <td className="px-3 py-2">{t.xmin}</td>
                      <td className="px-3 py-2">{t.xmax}</td>
                      <td
                        className={`px-3 py-2 font-semibold ${
                          t.isVisibleNow ? 'text-emerald-800' : 'text-on-surface-variant'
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
      ) : (
        <div className="space-y-4">
          <div tabIndex={0} role="region" aria-label="PostgreSQL B-Tree index diagram" className="overflow-x-auto bg-surface-container-low rounded-xl border border-outline-variant p-4">
            <svg
              viewBox="0 0 560 220"
              className="w-full min-w-[440px] h-auto"
              role="img"
              aria-label="PostgreSQL B-Tree index lookup diagram"
            >
              {/* Parent-child edges from Root (280, 52) to 3 child leaf pages */}
              <line x1="235" y1="54" x2="95" y2="112" stroke="#c3c6d7" strokeWidth="2" />
              <line
                x1="280"
                y1="54"
                x2="280"
                y2="112"
                stroke={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '#712ae2' : '#c3c6d7'}
                strokeWidth={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '2.5' : '2'}
              />
              <line x1="325" y1="54" x2="465" y2="112" stroke="#c3c6d7" strokeWidth="2" />

              {/* Leaf-to-heap TID edge */}
              {btreeStep.activeNode === 'leaf' && (
                <line x1="280" y1="152" x2="280" y2="178" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />
              )}

              {/* Root Page */}
              <rect
                x="185"
                y="14"
                width="190"
                height="40"
                rx="10"
                fill={btreeStep.activeNode === 'root' ? '#dbe1ff' : '#ffffff'}
                stroke={btreeStep.activeNode === 'root' ? '#004ac6' : '#c3c6d7'}
                strokeWidth={btreeStep.activeNode === 'root' ? '2.5' : '1.5'}
              />
              <text x="280" y="39" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
                Root Page: [ 25 | 60 ]
              </text>

              {/* Left Leaf */}
              <rect x="20" y="112" width="150" height="40" rx="10" fill="#ffffff" stroke="#c3c6d7" strokeWidth="1.5" />
              <text x="95" y="137" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#434655">
                [ 4 | 12 | 19 ]
              </text>

              {/* Middle Leaf (target 42) */}
              <rect
                x="190"
                y="112"
                width="180"
                height="40"
                rx="10"
                fill={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '#eaddff' : '#ffffff'}
                stroke={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '#712ae2' : '#c3c6d7'}
                strokeWidth={btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf' ? '2.5' : '1.5'}
              />
              <text x="280" y="137" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600" fill="#191c1d">
                [ 25 | 38 | 42 | 51 ]
              </text>

              {/* Right Leaf */}
              <rect x="390" y="112" width="150" height="40" rx="10" fill="#ffffff" stroke="#c3c6d7" strokeWidth="1.5" />
              <text x="465" y="137" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#434655">
                [ 60 | 74 | 88 ]
              </text>

              {/* Heap Tuple Target */}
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
      )}
    </VisualizerShell>
  );
};
