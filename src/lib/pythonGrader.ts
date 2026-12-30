import type { CodingProblemSample } from '../data/curriculumTypes';
import { PYTHON_EXECUTION_TIMEOUT_MS, runPythonCode, type PythonRunOptions, type PythonRunResult } from './pythonRunner';

export interface SampleGradeResult {
  index: number;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  error?: string;
}

export interface PythonGradeSummary {
  passedAll: boolean;
  passedCount: number;
  totalCount: number;
  results: SampleGradeResult[];
}

export type PythonRunnerFn = (code: string, options?: PythonRunOptions) => Promise<PythonRunResult>;

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function isExpressionSample(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed || trimmed === '(none)') return false;
  return /[A-Za-z_][A-Za-z0-9_]*\s*\(/.test(trimmed) || trimmed.includes(';');
}

function buildExpressionHarness(code: string, sampleInput: string): string {
  const parts = sampleInput
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) return code;
  const setup = parts.slice(0, -1).join('\n');
  const last = parts[parts.length - 1];
  const evalLine = last.startsWith('print(') ? last : `print(repr(${last}))`;
  return [code.trimEnd(), setup, evalLine].filter(Boolean).join('\n\n');
}

/**
 * Automatically grade a learner's Python solution against curriculum samples.
 * Supports both function/expression samples and stdin/stdout script samples.
 */
export async function gradePythonProblem(
  code: string,
  samples: CodingProblemSample[],
  runner: PythonRunnerFn = runPythonCode,
  onProgress?: (current: number, total: number, phase: 'loading' | 'running') => void,
): Promise<PythonGradeSummary> {
  const results: SampleGradeResult[] = [];

  for (let i = 0; i < samples.length; i++) {
    const sample = samples[i];
    const expected = normalizeOutput(sample.output);
    const exprMode = isExpressionSample(sample.input);

    onProgress?.(i + 1, samples.length, i === 0 ? 'loading' : 'running');

    const res = exprMode
      ? await runner(buildExpressionHarness(code, sample.input), {
          timeoutMs: PYTHON_EXECUTION_TIMEOUT_MS,
          onStatusChange: (next) => {
            if (next === 'loading' || next === 'running') {
              onProgress?.(i + 1, samples.length, next);
            }
          },
        })
      : await runner(code, {
          stdin: sample.input === '(none)' ? '' : sample.input,
          timeoutMs: PYTHON_EXECUTION_TIMEOUT_MS,
          onStatusChange: (next) => {
            if (next === 'loading' || next === 'running') {
              onProgress?.(i + 1, samples.length, next);
            }
          },
        });

    const actual = normalizeOutput(res.stdout);
    const passed = res.status === 'success' && actual === expected;

    results.push({
      index: i,
      passed,
      input: sample.input,
      expected,
      actual: res.status === 'success' ? actual : normalizeOutput(res.stderr || res.error || actual),
      error: res.status !== 'success' ? (res.error || res.stderr || 'Execution failed') : undefined,
    });
  }

  const passedCount = results.filter((r) => r.passed).length;
  return {
    passedAll: results.length > 0 && passedCount === results.length,
    passedCount,
    totalCount: results.length,
    results,
  };
}
