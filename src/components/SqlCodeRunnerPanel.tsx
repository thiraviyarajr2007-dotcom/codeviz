import React, { useState } from 'react';
import {
  SQL_SANDBOX_SCHEMA,
  cancelSqlRun,
  resetSqlDatabase,
  runSqlQuery,
  type SqlRunResult,
  type SqlRunStatus,
} from '../lib/sqlRunner';

export interface SqlCodeRunnerPanelProps {
  sql: string;
  runner?: typeof runSqlQuery;
  resetter?: typeof resetSqlDatabase;
  canceller?: typeof cancelSqlRun;
}

export const SqlCodeRunnerPanel: React.FC<SqlCodeRunnerPanelProps> = ({
  sql,
  runner = runSqlQuery,
  resetter = resetSqlDatabase,
  canceller = cancelSqlRun,
}) => {
  const [status, setStatus] = useState<SqlRunStatus>('idle');
  const [result, setResult] = useState<SqlRunResult | null>(null);
  const [showSchema, setShowSchema] = useState(false);

  const isBusy = status === 'loading' || status === 'running';

  const handleRun = async () => {
    if (isBusy) return;
    setStatus('loading');
    const res = await runner(sql, {
      onStatusChange: (next) => setStatus(next),
    });
    setResult(res);
    setStatus(res.status);
  };

  const handleResetDb = async () => {
    if (isBusy) return;
    setStatus('loading');
    const res = await resetter({
      onStatusChange: (next) => setStatus(next),
    });
    setResult(res);
    setStatus(res.status);
  };

  const handleStop = () => {
    canceller();
    setStatus('cancelled');
  };

  const handleClear = () => {
    setResult(null);
    setStatus('idle');
  };

  const totalRows = result?.tables.reduce((sum, t) => sum + t.rows.length, 0) ?? 0;

  const statusLabel = (() => {
    switch (status) {
      case 'loading':
        return 'Loading SQL engine...';
      case 'running':
        return 'Running...';
      case 'success':
        if (result && result.tables.length === 0) {
          return `Executed (${result.rowsAffected} rows affected) in ${result.durationMs}ms`;
        }
        return `${totalRows} ${totalRows === 1 ? 'row' : 'rows'} in ${result?.durationMs ?? 0}ms`;
      case 'timeout':
        return 'Timed out';
      case 'cancelled':
        return 'Stopped';
      case 'error':
        return 'SQL Error';
      default:
        return 'Browser SQL Sandbox · SQLite WASM';
    }
  })();

  const chipTone = (() => {
    switch (status) {
      case 'success':
        return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
      case 'error':
      case 'timeout':
        return 'bg-error-container text-on-error-container border-error/30';
      case 'loading':
      case 'running':
        return 'bg-secondary-fixed text-on-secondary-fixed-variant border-secondary/30';
      default:
        return 'bg-surface-container text-on-surface-variant border-outline-variant';
    }
  })();

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isBusy}
            onClick={handleRun}
            className="px-3.5 py-2 min-h-[40px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary disabled:opacity-50 active:scale-[0.97] transition-transform duration-100"
          >
            Run SQL
          </button>
          <button
            type="button"
            disabled={isBusy}
            onClick={handleResetDb}
            className="px-3 py-2 min-h-[40px] rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-xs font-semibold hover:bg-surface-container disabled:opacity-50"
          >
            Reset DB
          </button>
          <button
            type="button"
            aria-expanded={showSchema}
            onClick={() => setShowSchema((v) => !v)}
            className="px-3 py-2 min-h-[40px] rounded-lg border border-outline-variant text-on-surface-variant text-xs font-semibold hover:bg-surface-container-low hover:text-on-surface"
          >
            Tables Schema
          </button>
          {isBusy && (
            <button
              type="button"
              onClick={handleStop}
              className="px-3 py-2 min-h-[40px] rounded-lg border border-error/40 bg-error-container text-on-error-container text-xs font-semibold hover:opacity-90"
            >
              Stop
            </button>
          )}
          {result && !isBusy && (
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-2 min-h-[40px] rounded-lg border border-outline-variant text-on-surface-variant text-xs font-medium hover:bg-surface-container-low"
            >
              Clear Output
            </button>
          )}
        </div>

        <span
          role="status"
          aria-live="polite"
          className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold tabular-nums ${chipTone}`}
        >
          {statusLabel}
        </span>
      </div>

      {showSchema && (
        <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 space-y-2">
          <div className="text-xs font-semibold text-on-surface">Pre-seeded Practice Tables</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SQL_SANDBOX_SCHEMA.map((table) => (
              <div key={table.name} className="rounded-md border border-outline-variant bg-surface-container-lowest p-2 text-xs">
                <div className="font-mono font-semibold text-primary-ink">{table.name}</div>
                <div className="font-mono text-[11px] text-on-surface-variant mt-0.5">
                  {table.columns.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-3">
          {result.error && (
            <pre
              role="alert"
              className="rounded-lg border border-error/30 bg-error-container/80 p-3 font-mono text-xs text-on-error-container whitespace-pre-wrap break-words"
            >
              {result.error}
            </pre>
          )}

          {result.tables.map((table, idx) => (
            <div key={idx} className="overflow-x-auto rounded-lg border border-outline-variant bg-surface-container-low">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container">
                    {table.columns.map((col) => (
                      <th key={col} className="px-3 py-2 font-mono font-semibold text-on-surface whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/60">
                  {table.rows.length === 0 ? (
                    <tr>
                      <td colSpan={Math.max(1, table.columns.length)} className="px-3 py-2.5 text-on-surface-variant italic">
                        (0 rows returned)
                      </td>
                    </tr>
                  ) : (
                    table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-surface-container/50">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-2 font-mono text-on-surface whitespace-nowrap">
                            {cell === null ? (
                              <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant italic">
                                NULL
                              </span>
                            ) : (
                              String(cell)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ))}

          {!result.error && result.tables.length === 0 && (
            <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 text-xs text-on-surface-variant">
              Statement executed ({result.rowsAffected} rows affected).
            </div>
          )}
        </div>
      )}
    </div>
  );
};
