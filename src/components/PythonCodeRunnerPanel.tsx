import React, { useState } from 'react';
import {
  cancelPythonRun,
  runPythonCode,
  type PythonRunResult,
  type PythonRunStatus,
} from '../lib/pythonRunner';
import type { CodingProblemSample } from '../data/curriculumTypes';

export interface PythonCodeRunnerPanelProps {
  code: string;
  samples?: CodingProblemSample[];
  runner?: typeof runPythonCode;
  canceller?: typeof cancelPythonRun;
}

export const PythonCodeRunnerPanel: React.FC<PythonCodeRunnerPanelProps> = ({
  code,
  samples,
  runner = runPythonCode,
  canceller = cancelPythonRun,
}) => {
  const [status, setStatus] = useState<PythonRunStatus>('idle');
  const [result, setResult] = useState<PythonRunResult | null>(null);
  const [ranWithSample, setRanWithSample] = useState(false);

  const isBusy = status === 'loading' || status === 'running';
  const primarySample = samples && samples.length > 0 ? samples[0] : undefined;

  const execute = async (stdin?: string) => {
    if (isBusy) return;
    setRanWithSample(Boolean(stdin !== undefined));
    setStatus('loading');
    const res = await runner(code, {
      stdin,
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
    setRanWithSample(false);
    setStatus('idle');
  };

  const statusLabel = (() => {
    switch (status) {
      case 'loading':
        return 'Loading Python runtime...';
      case 'running':
        return 'Running...';
      case 'success':
        return `Completed in ${result?.durationMs ?? 0}ms`;
      case 'timeout':
        return 'Timed out (5s)';
      case 'cancelled':
        return 'Stopped';
      case 'error':
        return 'Error';
      default:
        return 'Browser Sandbox · Pyodide';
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
            onClick={() => execute(undefined)}
            className="px-3.5 py-2 min-h-[40px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary disabled:opacity-50 active:scale-[0.97] transition-transform duration-100"
          >
            Run Python
          </button>
          {primarySample && primarySample.input && (
            <button
              type="button"
              disabled={isBusy}
              onClick={() => execute(primarySample.input)}
              className="px-3 py-2 min-h-[40px] rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-xs font-semibold hover:bg-surface-container disabled:opacity-50 active:scale-[0.97] transition-transform duration-100"
            >
              Run with Sample Input
            </button>
          )}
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

      {result && (
        <div className="space-y-2">
          <div className="rounded-lg border border-outline-variant bg-surface-container-low p-3 font-mono text-xs text-on-surface overflow-x-auto">
            {result.stdout ? (
              <pre className="whitespace-pre-wrap break-words">{result.stdout}</pre>
            ) : (
              !result.stderr && <span className="text-on-surface-variant">(no output)</span>
            )}
            {result.stderr && (
              <pre
                role="alert"
                className="mt-2 rounded border border-error/30 bg-error-container/70 p-2 text-on-error-container whitespace-pre-wrap break-words"
              >
                {result.stderr}
              </pre>
            )}
            {result.truncated && (
              <p className="mt-2 text-[11px] text-on-surface-variant">
                Output truncated at 64 KB safety limit.
              </p>
            )}
          </div>

          {ranWithSample && primarySample && (
            <div className="rounded-lg border border-outline-variant bg-surface-container p-3 text-xs text-on-surface-variant space-y-1">
              <div className="font-semibold text-on-surface">Expected Sample Output:</div>
              <pre className="font-mono text-on-surface whitespace-pre-wrap">{primarySample.output}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
