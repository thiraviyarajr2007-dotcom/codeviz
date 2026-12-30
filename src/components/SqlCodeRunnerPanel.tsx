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
  problemId?: string;
  referenceSolution?: string;
  isVerified?: boolean;
  onVerified?: (problemId: string) => void;
  runner?: typeof runSqlQuery;
  resetter?: typeof resetSqlDatabase;
  canceller?: typeof cancelSqlRun;
}

function isStandardRunnableSql(referenceSolution?: string): boolean {
  if (!referenceSolution) return false;
  const upper = referenceSolution.toUpperCase();
  if (upper.includes('DO $$') || upper.includes('BEGIN;') || upper.includes('EXPLAIN') || upper.includes('CREATE INDEX')) {
    return false;
  }
  return true;
}

function normalizeTables(res: SqlRunResult): string {
  return JSON.stringify(
    res.tables.map((t) => ({
      columns: t.columns.map((c) => c.toLowerCase()),
      rows: t.rows,
    })),
  );
}

export const SqlCodeRunnerPanel: React.FC<SqlCodeRunnerPanelProps> = ({
  sql,
  problemId,
  referenceSolution,
  isVerified = false,
  onVerified,
  runner = runSqlQuery,
  resetter = resetSqlDatabase,
  canceller = cancelSqlRun,
}) => {
  const [status, setStatus] = useState<SqlRunStatus>('idle');
  const [result, setResult] = useState<SqlRunResult | null>(null);
  const [verifyFeedback, setVerifyFeedback] = useState<{ passed: boolean; message: string } | null>(null);
  const [lastEvaluatedSql, setLastEvaluatedSql] = useState<string | null>(null);
  const [showSchema, setShowSchema] = useState(false);

  const isBusy = status === 'loading' || status === 'running';
  const isStale = lastEvaluatedSql !== null && sql !== lastEvaluatedSql && !isBusy && Boolean(result || verifyFeedback);
  const canVerify = isStandardRunnableSql(referenceSolution);

  const handleRun = async () => {
    if (isBusy) return;
    const submittedSql = sql;
    setVerifyFeedback(null);
    setStatus('loading');
    const res = await runner(submittedSql, {
      onStatusChange: (next) => setStatus(next),
    });
    setResult(res);
    setLastEvaluatedSql(submittedSql);
    setStatus(res.status);
  };

  const handleVerifyQuery = async () => {
    if (isBusy || !referenceSolution || !canVerify) return;
    const submittedSql = sql;
    setVerifyFeedback(null);
    setStatus('loading');

    await resetter({ onStatusChange: (next) => setStatus(next) });
    const userRes = await runner(submittedSql, { onStatusChange: (next) => setStatus(next) });
    setResult(userRes);
    setLastEvaluatedSql(submittedSql);

    if (userRes.status !== 'success') {
      setStatus(userRes.status);
      setVerifyFeedback({
        passed: false,
        message: userRes.error || 'Query failed to execute.',
      });
      return;
    }

    await resetter({ onStatusChange: (next) => setStatus(next) });
    const refRes = await runner(referenceSolution, { onStatusChange: (next) => setStatus(next) });
    setStatus(userRes.status);

    if (refRes.status !== 'success') {
      setVerifyFeedback({
        passed: false,
        message: 'Reference query could not be compared in SQLite WASM.',
      });
      return;
    }

    const matched = normalizeTables(userRes) === normalizeTables(refRes);
    if (matched) {
      setVerifyFeedback({
        passed: true,
        message: 'Query output matches expected result!',
      });
      if (problemId && onVerified) onVerified(problemId);
    } else {
      setVerifyFeedback({
        passed: false,
        message: `Mismatch: your query returned ${userRes.tables[0]?.rows.length ?? 0} rows, expected ${refRes.tables[0]?.rows.length ?? 0} rows with matching columns.`,
      });
    }
  };

  const handleResetDb = async () => {
    if (isBusy) return;
    setVerifyFeedback(null);
    setLastEvaluatedSql(null);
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
    setVerifyFeedback(null);
    setLastEvaluatedSql(null);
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
    if (isVerified || verifyFeedback?.passed || status === 'success') {
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    }
    switch (status) {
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
          {canVerify ? (
            <button
              type="button"
              disabled={isBusy}
              onClick={handleVerifyQuery}
              className="px-3.5 py-2 min-h-[40px] rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold hover:opacity-90 disabled:opacity-50 active:scale-[0.97] transition-transform duration-100"
            >
              Verify Query
            </button>
          ) : referenceSolution ? (
            <span className="px-2.5 py-1 rounded-full border border-outline-variant bg-surface-container text-[11px] font-semibold text-on-surface-variant">
              Guided PostgreSQL Walkthrough
            </span>
          ) : null}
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
          {(result || verifyFeedback) && !isBusy && (
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-2 min-h-[40px] rounded-lg border border-outline-variant text-on-surface-variant text-xs font-medium hover:bg-surface-container-low"
            >
              Clear Output
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isStale && (
            <span
              role="status"
              className="px-2.5 py-1 rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-200 text-[11px] font-semibold"
            >
              Code changed — run or verify again
            </span>
          )}
          {isVerified && (
            <span className="cv-verified-badge inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength={1} className="cv-check-draw" d="M2 6.5l2.5 2.5L10 3.5" />
              </svg>
              <span>Verified Passed</span>
            </span>
          )}
          <span
            role="status"
            aria-live="polite"
            className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold tabular-nums ${chipTone}`}
          >
            {statusLabel}
          </span>
        </div>
      </div>

      {isStale ? (
        <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 text-xs text-on-surface-variant space-y-2">
          <div>
            Not run for current code — click <strong>Run SQL</strong> or <strong>Verify Query</strong> to evaluate your edits.
          </div>
          {(verifyFeedback || result) && (
            <details className="pt-1 border-t border-outline-variant/60">
              <summary className="cursor-pointer select-none font-semibold text-on-surface-variant hover:text-on-surface">
                View previous run output
              </summary>
              <div className="mt-2 opacity-75 text-[11px] font-mono">
                {verifyFeedback ? verifyFeedback.message : result?.error ? result.error : `Previous query returned ${totalRows} row(s).`}
              </div>
            </details>
          )}
        </div>
      ) : (
        verifyFeedback && (
          <div
            role={verifyFeedback.passed ? 'status' : 'alert'}
            className={`rounded-lg border p-3 text-xs font-semibold ${
              verifyFeedback.passed
                ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                : 'border-error/30 bg-error-container/80 text-on-error-container'
            }`}
          >
            {verifyFeedback.message}
          </div>
        )
      )}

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

      {!isStale && result && (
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
