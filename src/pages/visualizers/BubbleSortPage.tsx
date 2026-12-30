import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';
import { useFlipAnimation } from '../../lib/useFlipAnimation';

type SortAlgo = 'bubble' | 'selection' | 'insertion';

interface SortStep {
  array: number[];
  comparing: [number, number] | null;
  swapped: boolean;
  sortedFrom: number;
  sortedPrefixEnd?: number;
  line: number;
  comparisons: number;
  swaps: number;
  note: string;
}

function parseAlgoParam(raw: string | null): SortAlgo {
  if (raw === 'selection' || raw === 'insertion') return raw;
  return 'bubble';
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

export function buildSelectionSortSteps(initial: number[]): SortStep[] {
  const arr = [...initial];
  const n = arr.length;
  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedFrom: n,
      sortedPrefixEnd: 0,
      line: 1,
      comparisons: 0,
      swaps: 0,
      note: `Start Selection Sort on [${arr.join(', ')}].`,
    },
  ];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [minIdx, j],
        swapped: false,
        sortedFrom: n,
        sortedPrefixEnd: i,
        line: 5,
        comparisons,
        swaps,
        note: `Compare current minimum arr[${minIdx}] (${arr[minIdx]}) with arr[${j}] (${arr[j]}).`,
      });
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      const oldHead = arr[i];
      const nextMin = arr[minIdx];
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;
      steps.push({
        array: [...arr],
        comparing: [i, minIdx],
        swapped: true,
        sortedFrom: n,
        sortedPrefixEnd: i + 1,
        line: 7,
        comparisons,
        swaps,
        note: `Place minimum ${nextMin} at index ${i} (swapped with ${oldHead}).`,
      });
    }
  }

  steps.push({
    array: [...arr],
    comparing: null,
    swapped: false,
    sortedFrom: 0,
    sortedPrefixEnd: n,
    line: 8,
    comparisons,
    swaps,
    note: `Selection Sort complete in ${comparisons} comparisons and ${swaps} swaps.`,
  });
  return steps;
}

export function buildInsertionSortSteps(initial: number[]): SortStep[] {
  const arr = [...initial];
  const n = arr.length;
  const steps: SortStep[] = [
    {
      array: [...arr],
      comparing: null,
      swapped: false,
      sortedFrom: n,
      sortedPrefixEnd: 1,
      line: 1,
      comparisons: 0,
      swaps: 0,
      note: `Start Insertion Sort on [${arr.join(', ')}] with prefix [arr[0]] sorted.`,
    },
  ];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0) {
      comparisons++;
      steps.push({
        array: [...arr],
        comparing: [j - 1, j],
        swapped: false,
        sortedFrom: n,
        sortedPrefixEnd: i,
        line: 4,
        comparisons,
        swaps,
        note: `Compare arr[${j - 1}] (${arr[j - 1]}) with key arr[${j}] (${arr[j]}).`,
      });
      if (arr[j - 1] > arr[j]) {
        const shifted = arr[j - 1];
        const keyVal = arr[j];
        [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
        swaps++;
        steps.push({
          array: [...arr],
          comparing: [j - 1, j],
          swapped: true,
          sortedFrom: n,
          sortedPrefixEnd: i,
          line: 5,
          comparisons,
          swaps,
          note: `Shift ${shifted} right and insert ${keyVal} left to index ${j - 1}.`,
        });
        j--;
      } else {
        break;
      }
    }
  }

  steps.push({
    array: [...arr],
    comparing: null,
    swapped: false,
    sortedFrom: 0,
    sortedPrefixEnd: n,
    line: 7,
    comparisons,
    swaps,
    note: `Insertion Sort complete in ${comparisons} comparisons and ${swaps} shifts/swaps.`,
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

const ALGO_META: Record<SortAlgo, { title: string; filename: string; codeLines: string[] }> = {
  bubble: {
    title: 'Bubble Sort',
    filename: 'bubble_sort.py',
    codeLines: [
      'def bubble_sort(arr):',
      '  for i in range(len(arr) - 1):',
      '    for j in range(len(arr) - 1 - i):',
      '      if arr[j] > arr[j + 1]:',
      '        arr[j], arr[j + 1] = arr[j + 1], arr[j]',
      '  return arr',
    ],
  },
  selection: {
    title: 'Selection Sort',
    filename: 'selection_sort.py',
    codeLines: [
      'def selection_sort(arr):',
      '  for i in range(len(arr) - 1):',
      '    min_idx = i',
      '    for j in range(i + 1, len(arr)):',
      '      if arr[j] < arr[min_idx]: min_idx = j',
      '    if min_idx != i:',
      '      arr[i], arr[min_idx] = arr[min_idx], arr[i]',
      '  return arr',
    ],
  },
  insertion: {
    title: 'Insertion Sort',
    filename: 'insertion_sort.py',
    codeLines: [
      'def insertion_sort(arr):',
      '  for i in range(1, len(arr)):',
      '    j = i',
      '    while j > 0 and arr[j - 1] > arr[j]:',
      '      arr[j - 1], arr[j] = arr[j], arr[j - 1]',
      '      j -= 1',
      '  return arr',
    ],
  },
};

export const BubbleSortPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [algo, setAlgo] = useState<SortAlgo>(() => parseAlgoParam(searchParams.get('algo')));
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
  const steps = useMemo(() => {
    if (algo === 'selection') return buildSelectionSortSteps(activeInput);
    if (algo === 'insertion') return buildInsertionSortSteps(activeInput);
    return buildBubbleSortSteps(activeInput);
  }, [algo, activeInput]);
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];
  const maxVal = Math.max(...step.array, 1);

  const barKeys = useMemo(() => {
    const counts = new Map<number, number>();
    return step.array.map((val) => {
      const occ = (counts.get(val) ?? 0) + 1;
      counts.set(val, occ);
      return `bar-${val}-${occ}`;
    });
  }, [step.array]);

  const setFlipBarRef = useFlipAnimation(barKeys);

  const shareTimer = useRef<number>();
  useEffect(() => () => window.clearTimeout(shareTimer.current), []);

  const writeShareParams = (input: number[], stepIdx: number, nextSpeed = speed, nextAlgo = algo) => {
    window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => {
      setSearchParams(params => {
        const next = new URLSearchParams(params);
        if (nextAlgo === 'bubble') next.delete('algo');
        else next.set('algo', nextAlgo);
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

  const algoMeta = ALGO_META[algo];

  return (
    <VisualizerShell
      title={algoMeta.title}
      trackLabel="DSA — Linear"
      filename={algoMeta.filename}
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
      codeLines={algoMeta.codeLines}
      activeLine={step.line}
      explanation={step.note}
      modeLabel="Input-Driven Simulation"
      wrapCode
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select sorting algorithm"
            value={algo}
            onChange={(e) => {
              const nextAlgo = parseAlgoParam(e.target.value);
              setPlaying(false);
              setAlgo(nextAlgo);
              setStepIndex(0);
              writeShareParams(activeInput, 0, speed, nextAlgo);
            }}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-semibold py-1 px-2.5"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
          </select>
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
              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-semibold hover:bg-surface-container active:scale-[0.97] transition-[background-color,transform] duration-100"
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
          <span className="text-xs font-medium text-on-surface-variant">
            Bar visualization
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
            const barKey = barKeys[idx];
            const isComparing = step.comparing && (step.comparing[0] === idx || step.comparing[1] === idx);
            const isSorted =
              idx >= step.sortedFrom ||
              (step.sortedPrefixEnd !== undefined && idx < step.sortedPrefixEnd);
            const heightPct = Math.round((val / maxVal) * 100);

            return (
              <div
                key={barKey}
                ref={setFlipBarRef(barKey)}
                data-cv-motion=""
                className="flex flex-col items-center gap-2 flex-1 max-w-[64px] h-full justify-end"
              >
                <span className="font-mono text-xs font-bold text-on-surface tabular-nums">{val}</span>
                <div
                  className={`w-full rounded-t-lg cv-step ${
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
            <span className="w-3 h-3 rounded bg-emerald-500" /> Sorted
          </span>
        </div>
      </div>
    </VisualizerShell>
  );
};
