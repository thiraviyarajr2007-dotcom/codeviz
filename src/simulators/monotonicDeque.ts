import { LessonVisualSpec } from '../data/curriculumTypes';
import { fmtArray, SimTraceStep, toVisualSpec } from './traceSpec';

export interface DequeEntry {
  index: number;
  value: number;
}

export interface MonotonicDequeStep extends SimTraceStep {
  input: number[];
  k: number;
  windowLeft: number; // first index inside the active window, -1 before it fills
  windowRight: number; // right edge index (last element pushed)
  deque: DequeEntry[]; // front -> back; front always holds the window maximum
  result: (number | null)[]; // length n - k + 1, null until computed
  action: 'init' | 'evict' | 'pop-back' | 'push' | 'record' | 'done';
  focusIndex: number | null;
}

/**
 * Sliding-window maximum with a monotonic deque.
 * For each right edge i the deque keeps candidate indices with strictly
 * decreasing values, so its front is always the maximum of the window
 * [i - k + 1, i]. Out-of-window indices can only sit at the front, so a single
 * front check per step is sufficient.
 *
 * Every step snapshots the state AFTER the described action.
 */
export function buildMonotonicDequeSteps(input: number[], k: number): MonotonicDequeStep[] {
  const n = input.length;
  const steps: MonotonicDequeStep[] = [];
  if (k < 1 || k > n) {
    steps.push({
      label: 'Invalid window', line: 1, action: 'done', focusIndex: null,
      input: [...input], k, windowLeft: -1, windowRight: -1,
      deque: [], result: [],
      state: { Input: fmtArray(input), Window: '—', Deque: '[]', 'Deque idx': '[]', Result: '[]', Focus: '—' },
      note: `Window size k=${k} must satisfy 1 <= k <= n=${n}. No windows exist.`,
    });
    return steps;
  }
  const deque: DequeEntry[] = [];
  const result: (number | null)[] = new Array(Math.max(0, n - k + 1)).fill(null);

  const snapshot = (
    label: string,
    line: number,
    note: string,
    action: MonotonicDequeStep['action'],
    focusIndex: number | null,
    windowLeft: number,
    windowRight: number
  ): void => {
    steps.push({
      label,
      line,
      note,
      input: [...input],
      k,
      windowLeft,
      windowRight,
      deque: deque.map((d) => ({ ...d })),
      result: [...result],
      action,
      focusIndex,
      state: {
        Input: fmtArray(input),
        Window: windowLeft >= 0 ? `[${windowLeft}..${windowRight}]` : '—',
        Deque: fmtArray(deque.map((d) => d.value)),
        'Deque idx': fmtArray(deque.map((d) => d.index)),
        Result: fmtArray(result),
        Focus: focusIndex !== null ? `a[${focusIndex}] = ${input[focusIndex]}` : '—',
      },
    });
  };

  snapshot('Init: empty deque', 1,
    `Sliding window size k=${k} over ${fmtArray(input)}. The deque holds candidate indices with strictly decreasing values; its front is always the window maximum.`,
    'init', null, -1, -1);

  for (let i = 0; i < n; i++) {
    const left = Math.max(0, i - k + 1);

    // Evict the index that just fell out of the window (only the front can be stale).
    if (i >= k && deque.length > 0 && deque[0].index === i - k) {
      const evicted = deque.shift()!;
      snapshot(`i=${i}: evict a[${evicted.index}]`, 3,
        `a[${evicted.index}] = ${evicted.value} left the window [${left}..${i}] and sat at the deque front, so it was removed before inserting a[${i}].`,
        'evict', i, left, i);
    }

    // Maintain decreasing order: pop back entries whose value <= a[i].
    while (deque.length > 0 && deque[deque.length - 1].value <= input[i]) {
      const popped = deque.pop()!;
      snapshot(`i=${i}: pop back a[${popped.index}]`, 5,
        `a[${popped.index}] = ${popped.value} <= a[${i}] = ${input[i]}, so a[${popped.index}] can never be the maximum while a[${i}] is in the window. Popped.`,
        'pop-back', i, left, i);
    }

    deque.push({ index: i, value: input[i] });
    snapshot(`i=${i}: push a[${i}]`, 6,
      `a[${i}] = ${input[i]} appended. Deque is now ${fmtArray(deque.map((d) => d.value))} (front -> back, decreasing values).`,
      'push', i, left, i);

    if (i >= k - 1) {
      const max = deque[0].value;
      result[i - k + 1] = max;
      snapshot(`i=${i}: record max`, 7,
        `Window [${left}..${i}] complete. Deque front a[${deque[0].index}] = ${max} is the maximum -> result[${i - k + 1}] = ${max}.`,
        'record', i, left, i);
    }
  }

  snapshot('Done', 8,
    `All windows processed. Sliding maximum of ${fmtArray(input)} with k=${k} is ${fmtArray(result)}. Each element enters and leaves the deque once: O(n) time, O(k) space.`,
    'done', null, n - k, n - 1);

  return steps;
}

export function buildMonotonicDequeSpec(input: number[], k: number): LessonVisualSpec {
  return toVisualSpec(
    'Sliding Window Maximum (Monotonic Deque)',
    `Computed trace: each element is pushed once and popped at most once, giving O(n) time for window size ${k}.`,
    buildMonotonicDequeSteps(input, k)
  );
}
