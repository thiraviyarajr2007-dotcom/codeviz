import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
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

export function buildBubbleSortSteps(initial: number[]): SortStep[] {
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
        const left = arr[j];
        const right = arr[j + 1];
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
          note: `Swap! ${left} > ${right}, so they trade places.`,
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

/** Validate a shared ?input= value with the same rules as the custom form. */
export function parseBubbleSortInputParam(raw: string | null): number[] | null {
  if (!raw || raw.length > 64) return null;
  const entries = raw.trim().split(/\s*,\s*|\s+/);
  if (entries.some(entry => !/^\d+$/.test(entry))) return null;
  const parsed = entries.map(Number);
  if (parsed.length < 2 || parsed.length > 8 || parsed.some((n) => !Number.isInteger(n) || n < 1 || n > 99)) {
    return null;
  }
  return parsed;
}

function parseSpeedParam(raw: string | null): number {
  const n = Number(raw);
  return n === 0.5 || n === 1 || n === 1.5 || n === 2 ? n : 1;
}

export const BubbleSortPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sharedInput = parseBubbleSortInputParam(searchParams.get('input'));
  const sharedStep = Number(searchParams.get('step'));
  const sharedSpeed = parseSpeedParam(searchParams.get('speed'));

  const matchingPreset = sharedInput
    ? Object.entries(PRESETS).find(([, arr]) => arr.join(',') === sharedInput.join(','))?.[0]
    : undefined;

  const [presetKey, setPresetKey] = useState<string>(matchingPreset ?? 'Classic [5, 1, 4, 2, 8]');
  const [customArray, setCustomArray] = useState<number[] | null>(
    sharedInput && !matchingPreset ? sharedInput : null
  );
  const [customInput, setCustomInput] = useState(sharedInput ? sharedInput.join(', ') : '5, 1, 4, 2, 8');
  const [inputError, setInputError] = useState(
    searchParams.has('input') && !sharedInput ? 'Shared input was invalid and ignored. Enter 2 to 8 integers between 1 and 99.' : ''
  );
  const [stepIndex, setStepIndex] = useState(Number.isInteger(sharedStep) && sharedStep > 0 ? sharedStep : 0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(sharedSpeed);

  const activeInput = customArray ?? PRESETS[presetKey];
  const steps = useMemo(() => buildBubbleSortSteps(activeInput), [activeInput]);
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];
  const maxVal = Math.max(...step.array, 1);

  const shareTimer = useRef<number>();
  useEffect(() => () => window.clearTimeout(shareTimer.current), []);

  const writeShareParams = (input: number[], stepIdx: number, nextSpeed = speed) => {
    window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => {
      setSearchParams(params => {
        const next = new URLSearchParams(params);
        next.set('input', input.join(','));
        next.set('step', String(stepIdx));
        if (nextSpeed !== 1) next.set('speed', String(nextSpeed));
        else next.delete('speed');
        return next;
      }, { replace: true });
    }, 150);
  };

  const handleStepChange = (idx: number) => {
    setStepIndex(idx);
    writeShareParams(activeInput, idx);
  };

  const applyCustomArray = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseBubbleSortInputParam(customInput);
    if (!parsed) {
      setInputError('Enter 2 to 8 integers between 1 and 99.');
      return;
    }
    setInputError('');
    setPlaying(false);
    setCustomArray(parsed);
    setStepIndex(0);
    writeShareParams(parsed, 0);
  };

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
      onStepChange={handleStepChange}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
        writeShareParams(activeInput, 0);
      }}
      onSpeedChange={(nextSpeed) => {
        setSpeed(nextSpeed);
        writeShareParams(activeInput, safeIdx, nextSpeed);
      }}
      codeLines={codeLines}
      activeLine={step.line}
      explanation={step.note}
      modeLabel="Input-Driven Simulation"
      wrapCode
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select input array preset"
            value={customArray ? '__custom__' : presetKey}
            onChange={(e) => {
              if (e.target.value === '__custom__') return;
              setPlaying(false);
              setCustomArray(null);
              setInputError('');
              setPresetKey(e.target.value);
              setCustomInput(PRESETS[e.target.value].join(', '));
              setStepIndex(0);
              writeShareParams(PRESETS[e.target.value], 0);
            }}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-medium py-1 px-2.5"
          >
            {Object.keys(PRESETS).map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
            {customArray && <option value="__custom__">Custom [{customArray.join(', ')}]</option>}
          </select>
          <form onSubmit={applyCustomArray} className="flex items-center gap-1.5">
            <input
              type="text"
              aria-label="Custom array values"
              aria-invalid={!!inputError}
              aria-describedby={inputError ? "array-error" : undefined}
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. 8, 3, 5, 1"
              className="w-32 sm:w-36 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-mono py-1 px-2"
            />
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold hover:bg-secondary-fixed-dim/70 active:scale-[0.97] transition-transform duration-100"
            >
              Apply
            </button>
          </form>
          {inputError && <span id="array-error" role="alert" className="text-[11px] text-error font-medium">{inputError}</span>}
        </div>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
            Bar Visualization
          </span>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary-ink font-semibold tabular-nums">
              Comparisons: {step.comparisons}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-secondary-ink font-semibold tabular-nums">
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
                  className={`w-full rounded-t-lg ${playing ? 'transition-all duration-200' : 'transition-none'} ${
                    isSorted
                      ? 'bg-emerald-500 depth-cell'
                      : isComparing && step.swapped
                      ? 'bg-secondary-container depth-cell-active'
                      : isComparing
                      ? 'bg-primary-container depth-cell-active'
                      : 'bg-outline-variant depth-cell'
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
