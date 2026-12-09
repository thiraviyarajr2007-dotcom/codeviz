import React, { useMemo, useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

interface SortStep {
  array: number[];
  comparing: [number, number] | null;
  swapped: boolean;
  sortedFrom: number;
  line: number;
  comparisons: number;
  swaps: number;
  note: string;
}

const PRESETS: Record<string, number[]> = {
  'Classic [5, 1, 4, 2, 8]': [5, 1, 4, 2, 8],
  'Reversed [9, 7, 5, 3, 1]': [9, 7, 5, 3, 1],
  'Nearly Sorted [2, 3, 6, 4, 8]': [2, 3, 6, 4, 8],
};

function buildBubbleSortSteps(initial: number[]): SortStep[] {
  const arr = [...initial];
  const n = arr.length;
  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedFrom: n,
      line: 1,
      comparisons: 0,
      swaps: 0,
      note: `Start Bubble Sort on [${arr.join(', ')}].`,
    },
  ];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapped: false,
        sortedFrom: n - i,
        line: 4,
        comparisons,
        swaps,
        note: `Compare arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}).`,
      });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        steps.push({
          array: [...arr],
          comparing: [j, j + 1],
          swapped: true,
          sortedFrom: n - i,
          line: 5,
          comparisons,
          swaps,
          note: `Swap! ${arr[j + 1]} > ${arr[j]}, so they trade places.`,
        });
      }
    }
  }

  steps.push({
    array: [...arr],
    comparing: null,
    swapped: false,
    sortedFrom: 0,
    line: 6,
    comparisons,
    swaps,
    note: `Sorting complete in ${comparisons} comparisons and ${swaps} swaps.`,
  });

  return steps;
}

export const BubbleSortPage: React.FC = () => {
  const [presetKey, setPresetKey] = useState<string>('Classic [5, 1, 4, 2, 8]');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const steps = useMemo(() => buildBubbleSortSteps(PRESETS[presetKey]), [presetKey]);
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];
  const maxVal = Math.max(...step.array, 1);

  const codeLines = [
    'def bubble_sort(arr):',
    '  for i in range(len(arr) - 1):',
    '    for j in range(len(arr) - 1 - i):',
    '      if arr[j] > arr[j + 1]:',
    '        arr[j], arr[j + 1] = arr[j + 1], arr[j]',
    '  return arr',
  ];

  return (
    <VisualizerShell
      title="Bubble Sort"
      trackLabel="DSA — Linear"
      filename="bubble_sort.py"
      stepIndex={safeIdx}
      totalSteps={steps.length}
      playing={playing}
      speed={speed}
      onStepChange={(idx) => setStepIndex(idx)}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
      }}
      onSpeedChange={setSpeed}
      codeLines={codeLines}
      activeLine={step.line}
      explanation={step.note}
      extraControls={
        <select
          aria-label="Select input array preset"
          value={presetKey}
          onChange={(e) => {
            setPlaying(false);
            setPresetKey(e.target.value);
            setStepIndex(0);
          }}
          className="rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-medium py-1 px-2.5"
        >
          {Object.keys(PRESETS).map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
            Bar Visualization
          </span>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary font-semibold tabular-nums">
              Comparisons: {step.comparisons}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-secondary font-semibold tabular-nums">
              Swaps: {step.swaps}
            </span>
          </div>
        </div>

        <div className="h-60 flex items-end justify-center gap-3 sm:gap-5 px-4 pt-6 pb-2 bg-surface-container-low rounded-xl border border-outline-variant">
          {step.array.map((val, idx) => {
            const isComparing = step.comparing && (step.comparing[0] === idx || step.comparing[1] === idx);
            const isSorted = idx >= step.sortedFrom;
            const heightPct = Math.round((val / maxVal) * 100);

            return (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1 max-w-[64px] h-full justify-end">
                <span className="font-mono text-xs font-bold text-on-surface tabular-nums">{val}</span>
                <div
                  className={`w-full rounded-t-lg transition-all duration-200 ${
                    isSorted
                      ? 'bg-emerald-500'
                      : isComparing && step.swapped
                      ? 'bg-secondary-container'
                      : isComparing
                      ? 'bg-primary-container'
                      : 'bg-outline-variant'
                  }`}
                  style={{ height: `${Math.max(18, heightPct)}%` }}
                />
                <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">[{idx}]</span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-primary-container" /> Comparing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-secondary-container" /> Swapped
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-500" /> Sorted Suffix
          </span>
        </div>
      </div>
    </VisualizerShell>
  );
};
