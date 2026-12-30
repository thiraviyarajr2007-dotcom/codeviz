import React, { useState } from 'react';
import {
  cancelPythonRun,
  runPythonCode,
  type PythonRunResult,
  type PythonRunStatus,
} from '../lib/pythonRunner';
import { gradePythonProblem, type PythonGradeSummary } from '../lib/pythonGrader';
import type { CodingProblemSample } from '../data/curriculumTypes';

export interface PythonCodeRunnerPanelProps {
  code: string;
  samples?: CodingProblemSample[];
  problemId?: string;
  isVerified?: boolean;
  onVerified?: (problemId: string) => void;
  runner?: typeof runPythonCode;
  canceller?: typeof cancelPythonRun;
  grader?: typeof gradePythonProblem;
}

export const PythonCodeRunnerPanel: React.FC<PythonCodeRunnerPanelProps> = ({
  code,
  samples,
  problemId,
  isVerified = false,
  onVerified,
  runner = runPythonCode,
  canceller = cancelPythonRun,
  grader = gradePythonProblem,
}) => {
  const [status, setStatus] = useState<PythonRunStatus>('idle');
  const [result, setResult] = useState<PythonRunResult | null>(null);
  const [gradeSummary, setGradeSummary] = useState<PythonGradeSummary | null>(null);
  const [lastEvaluatedCode, setLastEvaluatedCode] = useState<string | null>(null);
  const [verifyProgress, setVerifyProgress] = useState<{ current: number; total: number; phase: 'loading' | 'running' } | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [ranWithSample, setRanWithSample] = useState(false);

  const isBusy = status === 'loading' || status === 'running' || verifying;
  const isStale = lastEvaluatedCode !== null && code !== lastEvaluatedCode && !isBusy && Boolean(result || gradeSummary);
  const primarySample = samples && samples.length > 0 ? samples[0] : undefined;

  const execute = async (stdin?: string) => {
    if (isBusy) return;
    const submittedCode = code;
    setGradeSummary(null);
    setVerifyProgress(null);
    setRanWithSample(Boolean(stdin !== undefined));
    setStatus('loading');
    const res = await runner(submittedCode, {
      stdin,
      onStatusChange: (next) => setStatus(next),
    });
    setResult(res);
    setLastEvaluatedCode(submittedCode);
    setStatus(res.status);
  };

  const handleVerify = async () => {
    if (isBusy || !samples || samples.length === 0) return;
    const submittedCode = code;
    setVerifying(true);
    setVerifyProgress({ current: 1, total: samples.length, phase: 'loading' });
    setStatus('loading');
    try {
      const summary = await grader(submittedCode, samples, runner, (current, total, phase) => {
        setVerifyProgress({ current, total, phase });
        setStatus(phase);
      });
      setGradeSummary(summary);
      setLastEvaluatedCode(submittedCode);
      setStatus(summary.passedAll ? 'success' : 'error');
      if (summary.passedAll && problemId && onVerified) {
        onVerified(problemId);
      }
    } finally {
      setVerifying(false);
      setVerifyProgress(null);
    }
  };

  const handleStop = () => {
    canceller();
    setVerifying(false);
    setVerifyProgress(null);
    setStatus('cancelled');
  };

  const handleClear = () => {
    setResult(null);
    setGradeSummary(null);
    setLastEvaluatedCode(null);
    setVerifyProgress(null);
    setRanWithSample(false);
    setStatus('idle');
  };

  const statusLabel = (() => {
    if (verifying) {
      if (verifyProgress?.phase === 'loading') {
        return 'Loading Python runtime (first run ~3s)...';
      }
      if (verifyProgress) {
        return `Checking sample ${verifyProgress.current} / ${verifyProgress.total}...`;
      }
      return 'Verifying samples...';
    }
    if (gradeSummary) {
      return gradeSummary.passedAll
        ? `Verified (${gradeSummary.passedCount}/${gradeSummary.totalCount} samples)`
        : `${gradeSummary.passedCount}/${gradeSummary.totalCount} samples passed`;
    }
    switch (status) {
      case 'loading':
        return 'Loading Python runtime (first run ~3s)...';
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
    if (isVerified || gradeSummary?.passedAll || status === 'success') {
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
            onClick={() => execute(undefined)}
            className="px-3.5 py-2 min-h-[40px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary disabled:opacity-50 active:scale-[0.97] transition-transform duration-100"
          >
            Run Python
          </button>
          {samples && samples.length > 0 && (
            <button
              type="button"
              disabled={isBusy}
              onClick={handleVerify}
              className="px-3.5 py-2 min-h-[40px] rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold hover:opacity-90 disabled:opacity-50 active:scale-[0.97] transition-transform duration-100"
            >
              Verify Solution
            </button>
          )}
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
          {(result || gradeSummary) && !isBusy && (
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
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
              Verified Passed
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

      {gradeSummary && (
        <div className={`space-y-2 rounded-lg border border-outline-variant bg-surface-container-low p-3 text-xs transition-opacity ${isStale ? 'opacity-70' : ''}`}>
          <div className="font-semibold text-on-surface">
            Sample Verification ({gradeSummary.passedCount} / {gradeSummary.totalCount} passed)
          </div>
          <div className="space-y-1.5">
            {gradeSummary.results.map((r) => (
              <div
                key={r.index}
                className={`rounded border p-2 font-mono ${
                  r.passed
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                    : 'border-error/30 bg-error-container/70 text-on-error-container'
                }`}
              >
                <div className="font-semibold">
                  Sample {r.index + 1}: {r.passed ? 'PASS' : 'FAIL'}
                </div>
                {!r.passed && (
                  <div className="mt-1 space-y-0.5 text-[11px]">
                    <div>Expected: {r.expected || '(empty)'}</div>
                    <div>Actual: {r.actual || '(empty)'}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {result && (
        <div className={`space-y-2 transition-opacity ${isStale ? 'opacity-70' : ''}`}>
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
