import React, { useState } from 'react';
import type { SqlDetectivePayload } from '../../types/arena';
import { SQL_SANDBOX_SCHEMA, resetSqlDatabase, runSqlQuery, type SqlTableResult } from '../../lib/sqlRunner';
import { validateSqlTableOutput } from '../../engine/arenaEngine';

interface SqlDetectiveGameProps {
  payload: SqlDetectivePayload;
  onActionCorrect: () => void;
  onActionWrong: (explanation: string) => void;
  onWin: (details: { attempts: number }) => void;
}

export const SqlDetectiveGame: React.FC<SqlDetectiveGameProps> = ({
  payload,
  onActionCorrect,
  onActionWrong,
  onWin,
}) => {
  const [sql, setSql] = useState(payload.mission.starterSql);
  const [running, setRunning] = useState(false);
  const [statusLabel, setStatusLabel] = useState<string | null>(null);
  const [table, setTable] = useState<SqlTableResult | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [attempts, setAttempts] = useState(0);

  const visibleTables = SQL_SANDBOX_SCHEMA.filter((t) =>
    payload.mission.allowedTables.includes(t.name),
  );

  const handleExecute = async () => {
    setRunning(true);
    setFeedback(null);
    setAttempts((a) => a + 1);
    setStatusLabel('Loading SQLite WASM...');

    try {
      await resetSqlDatabase();
      const res = await runSqlQuery(sql, {
        onStatusChange: (s) => setStatusLabel(s === 'loading' ? 'Loading SQLite WASM...' : 'Running query...'),
      });
      setStatusLabel(null);

      if (res.status !== 'success') {
        const err = res.error || 'SQL execution failed.';
        setFeedback({ ok: false, message: err });
        onActionWrong(err);
        return;
      }

      const lastTable = res.tables[res.tables.length - 1];
      if (!lastTable) {
        const err = 'Query returned no result table. Ensure you end with a SELECT query.';
        setFeedback({ ok: false, message: err });
        onActionWrong(err);
        return;
      }

      setTable(lastTable);
      const check = validateSqlTableOutput(
        lastTable.columns,
        lastTable.rows,
        payload.validation.expectedColumns,
        payload.validation.expectedRows,
        payload.validation.orderSensitive,
      );

      if (!check.ok) {
        const msg = check.reason ?? 'Query result did not match expected investigation records.';
        setFeedback({ ok: false, message: msg });
        onActionWrong(msg);
        return;
      }

      onActionCorrect();
      setFeedback({ ok: true, message: payload.successMessage });
      onWin({ attempts: attempts + 1 });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to execute SQL query.';
      setFeedback({ ok: false, message: msg });
      setStatusLabel(null);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-4 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">database</span>
            Case Briefing
          </div>
          <p className="mt-2 text-sm text-on-surface">{payload.mission.story}</p>
          <div className="mt-3 rounded-xl border border-primary/25 bg-primary/10 p-3 text-xs font-medium text-on-surface">
            <strong>Objective:</strong> {payload.mission.objective}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">table_chart</span>
            Evidence Tables (SQLite WASM)
          </div>
          <div className="mt-2 space-y-2">
            {visibleTables.map((tbl) => (
              <div key={tbl.name} className="rounded-xl border border-outline-variant bg-surface-container p-3">
                <div className="font-mono text-xs font-bold text-on-surface">{tbl.name}</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {tbl.columns.map((col) => (
                    <span
                      key={col}
                      className="rounded bg-surface-container-lowest px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                    >
                      {col}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="arena-sql-editor" className="text-sm font-bold text-on-surface">
            SQL Investigation Editor
          </label>
          <button
            type="button"
            onClick={() => {
              setSql(payload.mission.starterSql);
              setFeedback(null);
            }}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-outline-variant px-2.5 py-1 text-xs font-semibold text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">restart_alt</span> Reset SQL
          </button>
        </div>

        <textarea
          id="arena-sql-editor"
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          rows={7}
          spellCheck={false}
          className="w-full rounded-xl border border-outline-variant bg-surface-container p-3 font-mono text-xs text-on-surface focus:border-primary focus:outline-none sm:text-sm"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExecute}
            disabled={running || !sql.trim()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">play_arrow</span>
            {running ? 'Running Query...' : 'Execute & Submit Evidence'}
          </button>
          {statusLabel && <span className="text-xs text-on-surface-variant">{statusLabel}</span>}
        </div>

        {feedback && (
          <div
            role="status"
            className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
              feedback.ok
                ? 'border-emerald-500/30 bg-emerald-500/10 text-on-surface'
                : 'border-amber-500/40 bg-amber-500/10 text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined mt-0.5 text-[16px] shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true">info</span>
            <span>{feedback.message}</span>
          </div>
        )}

        {table && (
          <div className="overflow-x-auto rounded-xl border border-outline-variant">
            <table className="min-w-full divide-y divide-outline-variant text-left text-xs">
              <thead className="bg-surface-container">
                <tr>
                  {table.columns.map((col) => (
                    <th key={col} className="px-3 py-2 font-mono font-bold text-on-surface">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant bg-surface-container-lowest">
                {table.rows.length === 0 ? (
                  <tr>
                    <td colSpan={table.columns.length} className="px-3 py-3 text-center text-on-surface-variant">
                      0 rows returned
                    </td>
                  </tr>
                ) : (
                  table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 font-mono text-on-surface">
                          {cell === null ? 'NULL' : String(cell)}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
