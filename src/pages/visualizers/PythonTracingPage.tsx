import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';
import { CodeEditor } from '../../components/CodeEditor';
import { PYTHON_EXAMPLES } from '../../data/courses/python/traceExamples';
import { tracePythonCode, type LiveTraceStep } from '../../lib/pythonTracer';

const DEFAULT_CUSTOM_CODE = `nums = [2, 4, 6]
total = 0
for n in nums:
    total += n
    print("sum:", total)
`;

const INITIAL_CUSTOM_STEP: LiveTraceStep = {
  activeLine: 1,
  label: 'Ready',
  state: {},
  lists: [],
  output: '',
  note: 'Click "Generate Live Trace" to step through your custom Python code line by line.',
};

function getFriendlyTraceHint(error: string): string | null {
  if (/IndentationError/i.test(error)) {
    return 'Hint: Check leading spaces—blocks after ":" (for/if/def) must be indented consistently.';
  }
  if (/SyntaxError/i.test(error)) {
    return 'Hint: Check for missing colons (:), unmatched quotes, or unclosed parentheses.';
  }
  if (/NameError/i.test(error)) {
    return 'Hint: Make sure every variable is assigned before it is used or printed.';
  }
  return null;
}

export const PythonTracingPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initial = params.get('example');
  const [exampleId, setExampleId] = useState(initial && initial in PYTHON_EXAMPLES ? initial : 'loop');
  const [customMode, setCustomMode] = useState(false);
  const [customCode, setCustomCode] = useState(DEFAULT_CUSTOM_CODE);
  const [customLines, setCustomLines] = useState<string[]>(DEFAULT_CUSTOM_CODE.trimEnd().split('\n'));
  const [customSteps, setCustomSteps] = useState<LiveTraceStep[]>([INITIAL_CUSTOM_STEP]);
  const [traceStatus, setTraceStatus] = useState<'idle' | 'loading' | 'running' | 'ready' | 'error'>('idle');
  const [traceError, setTraceError] = useState('');

  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const example = PYTHON_EXAMPLES[exampleId] ?? PYTHON_EXAMPLES.loop;

  const activeSteps = customMode ? customSteps : example.steps;
  const activeLines = customMode ? customLines : example.lines;
  const safeIndex = Math.min(stepIndex, Math.max(0, activeSteps.length - 1));
  const step = activeSteps[safeIndex];

  function selectExample(next: string) {
    setPlaying(false);
    setCustomMode(false);
    setExampleId(next);
    setStepIndex(0);
    setParams({ example: next }, { replace: true });
  }

  async function handleGenerateLiveTrace() {
    setPlaying(false);
    setTraceError('');
    setStepIndex(0);
    setTraceStatus('loading');
    setCustomSteps([
      {
        activeLine: 1,
        label: 'Tracing...',
        state: {},
        lists: [],
        output: '',
        note: 'Executing your Python code in the browser sandbox...',
      },
    ]);
    const res = await tracePythonCode(customCode, (st) => setTraceStatus(st));
    setCustomLines(res.lines.length > 0 ? res.lines : customCode.split(/\r?\n/));
    setStepIndex(0);
    if (!res.ok || res.steps.length === 0) {
      const msg = res.error || 'No executable lines traced.';
      setCustomSteps([
        {
          activeLine: 1,
          label: 'Trace Error',
          state: {},
          lists: [],
          output: '',
          note: 'Fix the error shown above and click "Generate Live Trace" to re-run.',
        },
      ]);
      setTraceStatus('error');
      setTraceError(msg);
      return;
    }
    setCustomSteps(res.steps);
    setTraceStatus('ready');
    if (res.truncated) setTraceError('Trace capped at 80 steps.');
  }

  return (
    <VisualizerShell
      title="Python Execution & Object Reference Tracer"
      trackLabel="Python Programming"
      filename={customMode ? 'custom_trace.py' : example.filename}
      stepIndex={safeIndex}
      totalSteps={activeSteps.length}
      playing={playing}
      speed={speed}
      onStepChange={setStepIndex}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
      }}
      onSpeedChange={setSpeed}
      codeLines={activeLines}
      activeLine={step.activeLine}
      explanation={step.note}
      modeLabel={customMode ? 'Live Browser Trace (Pyodide)' : 'Curated Interactive Simulation'}
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCustomMode(false);
                setStepIndex(0);
              }}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                !customMode ? 'bg-surface-container-lowest text-primary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Curated Examples
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCustomMode(true);
                setStepIndex(0);
              }}
              className={`cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold ${
                customMode ? 'bg-surface-container-lowest text-secondary-ink shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Custom Code (Live Trace)
            </button>
          </div>
          {!customMode && (
            <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
              Example
              <select
                value={exampleId}
                onChange={(e) => selectExample(e.target.value)}
                className="min-h-11 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-sm"
              >
                {Object.entries(PYTHON_EXAMPLES).map(([key, item]) => (
                  <option key={key} value={key}>{item.label}</option>
                ))}
              </select>
            </label>
          )}
        </div>
      }
    >
      <div className="space-y-5">
        {customMode && (
          <section className="rounded-xl border border-outline-variant bg-surface-container-low p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="custom-python-trace-editor" className="text-xs font-semibold uppercase text-on-surface-variant">
                Your Python Code (max 80 trace steps)
              </label>
              <span role="status" aria-live="polite" className="text-xs font-mono text-primary-ink">
                {traceStatus === 'loading'
                  ? 'Loading Pyodide...'
                  : traceStatus === 'running'
                    ? 'Tracing...'
                    : traceStatus === 'ready'
                      ? `Traced ${customSteps.length} ${customSteps.length === 1 ? 'step' : 'steps'}`
                      : traceStatus === 'error'
                        ? 'Trace error'
                        : 'Ready'}
              </span>
            </div>
            <CodeEditor
              id="custom-python-trace-editor"
              rows={6}
              value={customCode}
              onChange={setCustomCode}
              ariaLabel="Your Python Code (max 80 trace steps)"
              language="python"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={traceStatus === 'loading' || traceStatus === 'running'}
                onClick={handleGenerateLiveTrace}
                className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary disabled:opacity-50"
              >
                Generate Live Trace
              </button>
              {traceError && (
                <div role="alert" className="w-full rounded-lg border border-error/30 bg-error-container/70 px-3 py-2 text-xs text-on-error-container space-y-1">
                  <div className="font-mono font-medium">{traceError}</div>
                  {getFriendlyTraceHint(traceError) && (
                    <div className="text-[11px] opacity-90">{getFriendlyTraceHint(traceError)}</div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        <h2 className="text-xl font-semibold tracking-tight">{step.label}</h2>
        {step.lists?.map((list, objectIndex) => (
          <section key={objectIndex} className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm">
            <h3 className="flex flex-wrap items-center gap-2 text-sm font-semibold">
              {list.names.map((name) => <code key={name} className="rounded bg-secondary-fixed px-2 py-1 text-on-secondary-fixed">{name}</code>)}
              <span>→ List {objectIndex + 1}</span>
            </h3>
            <ol start={0} className="mt-3 flex flex-wrap gap-2">
              {list.values.map((value, i) => (
                <li key={i} className={`min-w-14 rounded-lg border-b-4 p-2 text-center font-mono ${list.cursor === i ? 'bg-primary-fixed border-primary text-on-primary-fixed' : 'bg-surface-container-low border-outline-variant'}`}>
                  <span className="block text-xs">[{i}]</span><strong>{value}</strong>
                  {list.cursor === i && <span className="block text-xs">active</span>}
                </li>
              ))}
            </ol>
          </section>
        ))}
        {'calls' in step && step.calls && (
          <section aria-label="Function call frames" className="space-y-2">
            <h3 className="text-sm font-semibold">Call stack · oldest first</h3>
            {step.calls.length === 0 && <p className="text-sm">All frames returned</p>}
            {step.calls.map(({ n, pending, calculation }) => (
              <div key={n} className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 ${pending ? '' : 'border-l-4 border-l-primary'}`}>
                <code>tiles(n={n})</code><span className="text-sm">{pending ? `Waiting for ${pending}` : calculation ?? 'Active frame'}</span>
              </div>
            ))}
          </section>
        )}
        {(() => {
          const listNames = new Set(step.lists?.flatMap((l) => l.names) ?? []);
          const visibleStateEntries = Object.entries(step.state).filter(
            ([key]) => !customMode || !listNames.has(key)
          );
          if (visibleStateEntries.length === 0) return null;
          const prevState = safeIndex > 0 ? activeSteps[safeIndex - 1]?.state : undefined;
          return (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {visibleStateEntries.map(([key, value]) => {
                const hadBefore = prevState !== undefined && Object.prototype.hasOwnProperty.call(prevState, key);
                const before = hadBefore && prevState ? prevState[key] : undefined;
                const status =
                  prevState === undefined
                    ? 'unchanged'
                    : !hadBefore
                      ? 'added'
                      : before !== value
                        ? 'changed'
                        : 'unchanged';
                return (
                  <div
                    key={key}
                    data-cv-motion=""
                    className={`min-w-0 overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest p-3 ${
                      status !== 'unchanged' ? 'cv-diff-tint border-l-4 border-l-secondary' : ''
                    }`}
                  >
                    <dt className="flex items-center justify-between gap-2 font-mono text-sm text-on-surface-variant">
                      <span className="truncate">{key}</span>
                      {status !== 'unchanged' && (
                        <span className="px-1.5 py-0.5 rounded bg-secondary-fixed text-secondary-ink text-[10px] font-sans font-bold uppercase shrink-0">
                          {status === 'added' ? 'Added' : 'Changed'}
                        </span>
                      )}
                    </dt>
                    <dd
                      key={status !== 'unchanged' ? `${key}-${value}` : key}
                      data-cv-motion=""
                      className={`font-mono text-lg sm:text-xl font-semibold break-all overflow-x-auto max-w-full ${
                        status !== 'unchanged' ? 'cv-diff-enter' : ''
                      }`}
                    >
                      {status === 'changed' && before !== undefined && (
                        <span className="text-xs font-normal text-on-surface-variant mr-1.5">
                          <del>{before}</del> →
                        </span>
                      )}
                      {value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          );
        })()}
        <div className="min-w-0 overflow-hidden rounded-xl bg-inverse-surface p-4 text-inverse-on-surface">
          <div className="text-xs uppercase opacity-75">Printed output</div>
          <pre className="mt-1 font-mono text-sm whitespace-pre-wrap break-all overflow-x-auto max-w-full">
            {step.output || '(nothing printed yet)'}
          </pre>
        </div>
      </div>
    </VisualizerShell>
  );
};
