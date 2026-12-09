import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { useAppState } from '../state/AppContext';

interface SearchStep {
  line: number;
  low: number;
  mid: number;
  high: number;
  foundIdx: number | null;
  done: boolean;
  note: string;
}

const SEARCH_ARRAY = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];

function generateBinarySearchSteps(arr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];
  let low = 0;
  let high = arr.length - 1;
  steps.push({
    line: 2,
    low,
    mid: Math.floor((low + high) / 2),
    high,
    foundIdx: null,
    done: false,
    note: `Initialize low = 0, high = ${high}. Searching for target = ${target}.`,
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({
      line: 4,
      low,
      mid,
      high,
      foundIdx: null,
      done: false,
      note: `Compute mid = (${low} + ${high}) // 2 = ${mid}. arr[${mid}] is ${arr[mid]}.`,
    });
    if (arr[mid] === target) {
      steps.push({
        line: 6,
        low,
        mid,
        high,
        foundIdx: mid,
        done: true,
        note: `Match! arr[${mid}] == ${target}. Return index ${mid}.`,
      });
      return steps;
    } else if (arr[mid] < target) {
      low = mid + 1;
      steps.push({
        line: 8,
        low,
        mid,
        high,
        foundIdx: null,
        done: false,
        note: `arr[${mid}] (${arr[mid]}) < ${target}, so move low = mid + 1 = ${low}.`,
      });
    } else {
      high = mid - 1;
      steps.push({
        line: 9,
        low,
        mid,
        high,
        foundIdx: null,
        done: false,
        note: `arr[${mid}] (${arr[mid]}) > ${target}, so move high = mid - 1 = ${high}.`,
      });
    }
  }

  steps.push({
    line: 10,
    low,
    mid: -1,
    high,
    foundIdx: null,
    done: true,
    note: `low (${low}) > high (${high}). Target ${target} is not in the array; return -1.`,
  });
  return steps;
}

interface LessonWorkspacePageProps {
  forceMobile?: boolean;
}

export const LessonWorkspacePage: React.FC<LessonWorkspacePageProps> = ({ forceMobile = false }) => {
  const { state, toggleLessonComplete } = useAppState();
  const [target, setTarget] = useState(23);
  const [stepIdx, setStepIdx] = useState(0);
  const [mobileTab, setMobileTab] = useState<'canvas' | 'code' | 'notes'>('canvas');

  const steps = useMemo(() => generateBinarySearchSteps(SEARCH_ARRAY, target), [target]);
  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const step = steps[safeIdx];

  const isCompleted = state.completedLessons.includes('dsa-1');

  const codeLines = [
    'def binary_search(arr, target):',
    '  low, high = 0, len(arr) - 1',
    '  while low <= high:',
    '    mid = (low + high) // 2',
    '    if arr[mid] == target:',
    '      return mid',
    '    elif arr[mid] < target:',
    '      low = mid + 1',
    '    else: high = mid - 1',
    '  return -1',
  ];

  const handleTargetChange = (newTarget: number) => {
    setTarget(newTarget);
    setStepIdx(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Workspace Header */}
      <header className="sticky top-0 z-30 glass-chrome border-b border-outline-variant/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo to="/dashboard" size="sm" />
            <span className="text-outline-variant hidden sm:inline">/</span>
            <span className="text-xs font-semibold text-primary hidden sm:inline">DSA — Linear</span>
            <h1 className="text-sm font-semibold text-on-surface truncate">
              Array &amp; Binary Search (Python)
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleLessonComplete('dsa-1')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                isCompleted
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isCompleted ? 'check_circle' : 'radio_button_unchecked'}
              </span>
              <span className="hidden sm:inline">{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
            <Link
              to="/practice"
              className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
            >
              Quiz
            </Link>
          </div>
        </div>
      </header>

      <main
        className={`flex-1 w-full mx-auto px-4 py-5 space-y-4 ${
          forceMobile ? 'max-w-[440px]' : 'max-w-[1440px] sm:px-6'
        }`}
      >
        {/* Stepper & Target Bar */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-on-surface-variant">Target:</span>
            {[23, 12, 56, 40].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => handleTargetChange(val)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                  target === val
                    ? 'bg-primary-fixed border-primary text-primary'
                    : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                }`}
              >
                {val}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
              disabled={safeIdx === 0}
              aria-label="Previous Step"
              className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant disabled:opacity-40 hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]">skip_previous</span>
            </button>
            <span className="font-mono text-xs font-semibold text-primary tabular-nums px-2">
              Step {safeIdx + 1} / {steps.length}
            </span>
            <button
              type="button"
              onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
              disabled={safeIdx >= steps.length - 1}
              aria-label="Next Step"
              className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg bg-primary-container text-on-primary disabled:opacity-40 hover:bg-primary"
            >
              <span className="material-symbols-outlined text-[18px]">skip_next</span>
            </button>
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              aria-label="Reset"
              className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]">replay</span>
            </button>
          </div>
        </div>

        {/* Mobile Segmented Tabs (shown on mobile or forceMobile) */}
        <div className={forceMobile ? 'flex' : 'flex md:hidden'}>
          <div className="w-full grid grid-cols-3 gap-1 p-1 rounded-xl bg-surface-container border border-outline-variant">
            {(['canvas', 'code', 'notes'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setMobileTab(t)}
                className={`py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  mobileTab === t
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Split Workspace */}
        <div className={`grid gap-5 ${forceMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'}`}>
          {/* Code Pane */}
          <section
            className={`${forceMobile ? (mobileTab === 'code' ? 'block' : 'hidden') : mobileTab === 'code' ? 'block md:col-span-5' : 'hidden md:block md:col-span-5'} bg-surface-container-lowest border border-outline-variant rounded-xl p-5`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
                binary_search.py
              </span>
              <span className="font-mono text-xs text-primary">Line {step.line}</span>
            </div>
            <pre className="font-code-base text-code-base leading-relaxed overflow-x-auto bg-surface-container-low p-3 rounded-lg">
              <code className="block space-y-0.5">
                {codeLines.map((line, i) => {
                  const num = i + 1;
                  const active = num === step.line;
                  return (
                    <div
                      key={num}
                      className={`px-2 py-0.5 rounded ${
                        active
                          ? 'bg-primary-fixed text-on-primary-fixed font-semibold border-l-[3px] border-primary-container'
                          : 'text-on-surface'
                      }`}
                    >
                      <span className="text-outline select-none mr-3 tabular-nums">{num}</span>
                      <span>{line}</span>
                    </div>
                  );
                })}
              </code>
            </pre>
          </section>

          {/* Canvas Pane */}
          <section
            className={`${forceMobile ? (mobileTab === 'canvas' ? 'block' : 'hidden') : mobileTab === 'canvas' ? 'block md:col-span-7' : 'hidden md:block md:col-span-7'} bg-surface-container-lowest border border-outline-variant rounded-xl p-5 space-y-5`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
                Array &amp; Pointer Canvas
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant font-mono text-xs tabular-nums">
                  low = {step.low}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-mono text-xs tabular-nums">
                  mid = {step.mid >= 0 ? step.mid : '—'}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant font-mono text-xs tabular-nums">
                  high = {step.high}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {SEARCH_ARRAY.map((val, idx) => {
                const inRange = idx >= step.low && idx <= step.high;
                const isMid = idx === step.mid;
                const isFound = step.foundIdx === idx;
                const tag = [
                  idx === step.low ? 'L' : '',
                  isMid ? 'M' : '',
                  idx === step.high ? 'H' : '',
                ]
                  .filter(Boolean)
                  .join('/');

                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-lg border transition-all ${
                      isFound
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold'
                        : isMid
                        ? 'bg-secondary-fixed border-secondary text-on-secondary-fixed-variant font-semibold'
                        : inRange
                        ? 'bg-surface-container-lowest border-outline-variant text-on-surface'
                        : 'bg-surface-container-low border-outline-variant/40 text-outline opacity-50'
                    }`}
                  >
                    <span className="font-mono text-sm font-semibold tabular-nums">{val}</span>
                    <span className="font-mono text-[11px] opacity-75 tabular-nums">[{idx}]</span>
                    <span className="text-[11px] font-bold text-primary mt-1 h-4">{tag}</span>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-lg bg-primary-fixed/40 border border-primary-fixed-dim text-xs sm:text-sm text-on-primary-fixed">
              {step.note}
            </div>
          </section>

          {/* Notes Pane (visible on mobile notes tab or below on desktop) */}
          <section
            className={`${forceMobile ? (mobileTab === 'notes' ? 'block' : 'hidden') : mobileTab === 'notes' ? 'block md:col-span-12' : 'hidden md:block md:col-span-12'} bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
          >
            <div className="space-y-1">
              <h2 className="font-title-sm text-title-sm text-on-surface">Key Takeaway: Logarithmic Halving</h2>
              <p className="text-sm text-on-surface-variant">
                Every comparison eliminates half of the remaining search interval, giving O(log n) worst-case time complexity.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link to="/visualize/bubble-sort" className="px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold hover:bg-surface-container-low">
                Next: Bubble Sort →
              </Link>
              {!forceMobile && (
                <Link to="/workspace/mobile" className="px-3.5 py-2 rounded-lg bg-surface-container-low text-xs font-medium text-on-surface-variant hover:text-on-surface">
                  Mobile View
                </Link>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
