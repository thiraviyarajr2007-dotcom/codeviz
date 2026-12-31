import React, { useState } from 'react';
import type { ArenaBugCategory, BugHuntPayload } from '../../types/arena';

interface BugHuntGameProps {
  payload: BugHuntPayload;
  onActionCorrect: () => void;
  onActionWrong: (explanation: string) => void;
  onWin: (details: { attempts: number }) => void;
}

const BUG_CATEGORIES: Array<{ id: ArenaBugCategory; label: string }> = [
  { id: 'syntax', label: 'Syntax Error' },
  { id: 'logical', label: 'Logical Error' },
  { id: 'runtime', label: 'Runtime Error' },
  { id: 'type', label: 'Type Error' },
  { id: 'memory', label: 'Memory Error' },
];

export const BugHuntGame: React.FC<BugHuntGameProps> = ({
  payload,
  onActionCorrect,
  onActionWrong,
  onWin,
}) => {
  const lines = payload.sourceCode.split('\n');
  const primaryBug = payload.bugs[0];

  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ArenaBugCategory | null>(null);
  const [selectedReplacementId, setSelectedReplacementId] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [testResults, setTestResults] = useState<Array<{ id: string; label: string; expected: string; actual: string; passed: boolean }> | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSelectLine = (lineNum: number) => {
    setSelectedLine(lineNum);
    setFeedback(null);
    if (lineNum === primaryBug.line) {
      onActionCorrect();
    }
  };

  const handleRunTests = () => {
    setAttempts((a) => a + 1);
    if (selectedLine !== primaryBug.line) {
      const msg = `Line ${selectedLine ?? '?'} is not the root-cause line. Inspect where the state or loop boundary goes wrong.`;
      setFeedback({ ok: false, message: msg });
      setTestResults(
        payload.testCases.map((tc) => ({
          id: tc.id,
          label: tc.label,
          expected: tc.expected,
          actual: tc.actualBeforeFix,
          passed: false,
        })),
      );
      onActionWrong(msg);
      return;
    }

    if (selectedCategory !== primaryBug.category) {
      const msg = `Right line (${primaryBug.line}), but check the bug category. ${primaryBug.explanation}`;
      setFeedback({ ok: false, message: msg });
      onActionWrong(msg);
      return;
    }

    const chosenPatch = primaryBug.replacements.find((r) => r.id === selectedReplacementId);
    if (!chosenPatch || !chosenPatch.correct) {
      const msg = `That patch does not fix all test cases. ${primaryBug.explanation}`;
      setFeedback({ ok: false, message: msg });
      setTestResults(
        payload.testCases.map((tc) => ({
          id: tc.id,
          label: tc.label,
          expected: tc.expected,
          actual: tc.actualBeforeFix,
          passed: false,
        })),
      );
      onActionWrong(msg);
      return;
    }

    onActionCorrect();
    setTestResults(
      payload.testCases.map((tc) => ({
        id: tc.id,
        label: tc.label,
        expected: tc.expected,
        actual: tc.expected,
        passed: true,
      })),
    );
    setFeedback({ ok: true, message: payload.successMessage });
    onWin({ attempts: attempts + 1 });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-outline-variant pb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
            <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">bug_report</span>
            Step 1: Tap the faulty line ({payload.language.toUpperCase()})
          </div>
          <span className="rounded-full bg-surface-container px-2.5 py-0.5 text-xs font-medium text-on-surface-variant">
            {selectedLine ? `Line ${selectedLine} selected` : 'No line selected'}
          </span>
        </div>

        <div className="mt-3 space-y-1.5 font-mono text-xs sm:text-sm" role="group" aria-label="Interactive source code lines">
          {lines.map((lineText, idx) => {
            const lineNum = idx + 1;
            const isSelected = selectedLine === lineNum;
            const displayCode =
              isSelected && selectedReplacementId
                ? primaryBug.replacements.find((r) => r.id === selectedReplacementId)?.code ?? lineText
                : lineText;
            return (
              <button
                key={lineNum}
                type="button"
                onClick={() => handleSelectLine(lineNum)}
                className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition ${
                  isSelected
                    ? 'border-primary bg-primary/10 text-on-surface'
                    : 'border-outline-variant/60 bg-surface-container text-on-surface hover:border-primary/50'
                }`}
              >
                <span className="w-6 shrink-0 select-none text-right text-xs font-bold text-on-surface-variant">
                  {lineNum}
                </span>
                <code className="overflow-x-auto whitespace-pre">{displayCode}</code>
              </button>
            );
          })}
        </div>

        {testResults && (
          <div className="mt-4 space-y-2 border-t border-outline-variant pt-4">
            <div className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Test Case Execution
            </div>
            {testResults.map((tc) => (
              <div
                key={tc.id}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                  tc.passed
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-on-surface'
                    : 'border-rose-500/30 bg-rose-500/10 text-on-surface'
                }`}
              >
                <span className="flex items-center gap-1.5 font-mono font-semibold">
                  {tc.passed ? (
                    <span className="material-symbols-outlined text-[16px] text-emerald-600 dark:text-emerald-400" aria-hidden="true">check_circle</span>
                  ) : (
                    <span className="material-symbols-outlined text-[16px] text-rose-600 dark:text-rose-400" aria-hidden="true">cancel</span>
                  )}
                  {tc.label}
                </span>
                <span className="text-on-surface-variant">
                  Expected: <strong className="text-on-surface">{tc.expected}</strong> · Actual:{' '}
                  <strong className="text-on-surface">{tc.actual}</strong>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-5">
        <div>
          <h3 className="text-sm font-bold text-on-surface">Step 2: Identify the bug category</h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {BUG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setFeedback(null);
                  }}
                  className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-primary bg-primary text-white'
                      : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary/50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-on-surface">Step 3: Choose the repair patch</h3>
          <div className="mt-2.5 space-y-2">
            {primaryBug.replacements.map((opt) => {
              const active = selectedReplacementId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedReplacementId(opt.id);
                    setFeedback(null);
                  }}
                  className={`block min-h-[44px] w-full rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-primary bg-primary/10 text-on-surface'
                      : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary/50'
                  }`}
                >
                  <div className="text-xs font-semibold">{opt.label}</div>
                  <code className="mt-1 block overflow-x-auto font-mono text-xs text-on-surface-variant">
                    {opt.code}
                  </code>
                </button>
              );
            })}
          </div>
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

        <button
          type="button"
          onClick={handleRunTests}
          disabled={!selectedLine || !selectedCategory || !selectedReplacementId}
          className="mt-auto inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">play_arrow</span>
          Run Tests & Verify Fix
        </button>
      </div>
    </div>
  );
};
