import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type PgMode = 'mvcc' | 'btree';

const MVCC_STEPS = [
  {
    line: 1,
    txA: 'BEGIN; -- xid = 101',
    txB: 'Idle',
    tuples: [{ version: 'v1', balance: '$500', xmin: '95', xmax: '∞', visibleToB: 'Yes' }],
    note: 'Tuple v1 (balance = $500) is committed with xmin = 95.',
  },
  {
    line: 2,
    txA: 'UPDATE accounts SET balance = 350;',
    txB: 'BEGIN; -- snapshot xid = 102',
    tuples: [
      { version: 'v1', balance: '$500', xmin: '95', xmax: '101 (uncommitted)', visibleToB: 'Yes (MVCC Snapshot)' },
      { version: 'v2', balance: '$350', xmin: '101', xmax: '∞', visibleToB: 'No (uncommitted)' },
    ],
    note: 'PostgreSQL MVCC writes new tuple v2 without blocking Tx B. Tx B still reads v1 ($500)!',
  },
  {
    line: 3,
    txA: 'COMMIT; -- xid 101 committed',
    txB: 'SELECT balance FROM accounts;',
    tuples: [
      { version: 'v1', balance: '$500', xmin: '95', xmax: '101 (committed)', visibleToB: 'Yes (READ COMMITTED after next stmt)' },
      { version: 'v2', balance: '$350', xmin: '101 (committed)', xmax: '∞', visibleToB: 'Yes (after commit)' },
    ],
    note: 'Once Tx A commits, new statements in READ COMMITTED see v2 ($350).',
  },
];

const BTREE_STEPS = [
  {
    line: 1,
    activeNode: 'root',
    note: 'Index Scan starts at B-Tree Root Page: keys [25, 60]. Target key = 42.',
  },
  {
    line: 2,
    activeNode: 'mid',
    note: 'Since 25 <= 42 < 60, follow middle pointer to Internal/Leaf Page [25, 38, 42, 51].',
  },
  {
    line: 3,
    activeNode: 'leaf',
    note: 'Found key 42 in Leaf Page! Follow TID (page 3, slot 7) directly to heap tuple.',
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
          'COMMIT; -- Makes v2 visible to new snapshots',
        ]
      : [
          'CREATE INDEX idx_score ON students(score);',
          'EXPLAIN ANALYZE SELECT * FROM students WHERE score = 42;',
          '-- Index Scan using idx_score (3 page reads)',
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
              mode === 'mvcc' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant'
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
              mode === 'btree' ? 'bg-surface-container-lowest text-secondary shadow-sm' : 'text-on-surface-variant'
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
            <div className="p-3.5 rounded-xl bg-primary-fixed/40 border border-primary-fixed-dim">
              <div className="text-xs font-semibold text-primary uppercase">Transaction A (Writer)</div>
              <div className="font-mono text-xs text-on-surface mt-1">{mvccStep.txA}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-secondary-fixed/40 border border-secondary/30">
              <div className="text-xs font-semibold text-secondary uppercase">Transaction B (Reader)</div>
              <div className="font-mono text-xs text-on-surface mt-1">{mvccStep.txB}</div>
            </div>
          </div>

          <div className="border border-outline-variant rounded-xl overflow-hidden">
            <div className="px-4 py-2.5 bg-surface-container-low text-xs font-semibold text-on-surface">
              Heap Page Tuple Versions (accounts)
            </div>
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
                  <tr key={t.version}>
                    <td className="px-3 py-2 font-bold text-primary">{t.version}</td>
                    <td className="px-3 py-2">{t.balance}</td>
                    <td className="px-3 py-2">{t.xmin}</td>
                    <td className="px-3 py-2">{t.xmax}</td>
                    <td className="px-3 py-2 text-secondary">{t.visibleToB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-4 py-4">
            <div
              className={`px-5 py-3 rounded-xl border font-mono text-xs font-semibold ${
                btreeStep.activeNode === 'root'
                  ? 'bg-primary-fixed border-primary text-primary'
                  : 'bg-surface-container-low border-outline-variant'
              }`}
            >
              Root Page: [ 25 | 60 ]
            </div>
            <div className="grid grid-cols-3 gap-3 w-full max-w-lg text-center font-mono text-xs">
              <div className="p-3 rounded-xl border border-outline-variant bg-surface-container-low">
                [ 4 | 12 | 19 ]
              </div>
              <div
                className={`p-3 rounded-xl border font-semibold ${
                  btreeStep.activeNode === 'mid' || btreeStep.activeNode === 'leaf'
                    ? 'bg-secondary-fixed border-secondary text-secondary'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                [ 25 | 38 | <span className="underline">42</span> | 51 ]
              </div>
              <div className="p-3 rounded-xl border border-outline-variant bg-surface-container-low">
                [ 60 | 74 | 88 ]
              </div>
            </div>
            {btreeStep.activeNode === 'leaf' && (
              <div className="px-4 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-mono text-emerald-900 font-semibold">
                TID (Page 3, Slot 7) → Heap Tuple (score = 42)
              </div>
            )}
          </div>
        </div>
      )}
    </VisualizerShell>
  );
};
