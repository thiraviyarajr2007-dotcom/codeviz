import { LessonVisualSpec, VisualTraceStep } from '../data/curriculumTypes';

/**
 * Shared shape for computed trace simulators.
 *
 * Every simulator step carries a `state` record that TraceEngineViewer renders
 * as labelled state cards. Values may contain newlines (ASCII diagrams); the
 * viewer renders them with whitespace-pre-wrap.
 *
 * Extra structured fields on each step type are ignored by the spec adapter and
 * exist for richer React diagrams (see components/simulators/SimDiagrams.tsx).
 */
export interface SimTraceStep {
  label: string;
  line?: number;
  state: Record<string, string>;
  output?: string;
  note: string;
}

export function toVisualSpec(
  title: string,
  caption: string,
  steps: SimTraceStep[]
): LessonVisualSpec {
  const visualSteps: VisualTraceStep[] = steps.map((s) => ({
    label: s.label,
    activeLine: s.line,
    state: s.state,
    output: s.output,
    note: s.note,
  }));
  return { mode: 'simulation', title, caption, steps: visualSteps };
}

/** Format a number array compactly for state cards. */
export function fmtArray(values: readonly (number | null | undefined)[], empty = '·'): string {
  return `[${values.map((v) => (v === null || v === undefined ? empty : String(v))).join(', ')}]`;
}

/** Join `key:value` pairs for compact state strings. */
export function fmtPairs(pairs: readonly (readonly [string, string | number])[]): string {
  return pairs.map(([k, v]) => `${k}:${v}`).join('  ');
}
