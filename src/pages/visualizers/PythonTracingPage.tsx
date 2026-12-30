import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';
import { PYTHON_EXAMPLES } from '../../data/courses/python/traceExamples';

export const PythonTracingPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const selected = params.get('example') ?? 'loop';
  const exampleId = Object.prototype.hasOwnProperty.call(PYTHON_EXAMPLES, selected) ? selected : 'loop';
  return <PythonPlayer key={exampleId} exampleId={exampleId} selectExample={id => setParams({ example: id })} />;
};

function PythonPlayer({ exampleId, selectExample }: { exampleId: string; selectExample: (id: string) => void }) {
  const example = PYTHON_EXAMPLES[exampleId];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const step = example.steps[index];
  return (
    <VisualizerShell
      title="Python Variable Tracing & Loops" trackLabel="Python Programming" filename={example.filename}
      stepIndex={index} totalSteps={example.steps.length} playing={playing} speed={speed}
      onStepChange={setIndex} onTogglePlay={() => setPlaying(p => !p)}
      onReset={() => { setPlaying(false); setIndex(0); }} onSpeedChange={setSpeed}
      codeLines={example.lines} activeLine={step.activeLine} explanation={step.note}
      extraControls={
        <label className="flex flex-wrap items-center gap-2 text-sm font-medium">
          Example
          <select value={exampleId} onChange={e => selectExample(e.target.value)} className="min-h-11 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-sm">
            {Object.entries(PYTHON_EXAMPLES).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
          </select>
        </label>
      }
    >
      <div className="space-y-5">
        <h2 className="text-xl font-semibold tracking-tight">{step.label}</h2>
        {step.lists?.map((list, objectIndex) => (
          <section key={objectIndex} className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 shadow-sm">
            <h3 className="flex flex-wrap items-center gap-2 text-sm font-semibold">
              {list.names.map(name => <code key={name} className="rounded bg-secondary-fixed px-2 py-1 text-on-secondary-fixed">{name}</code>)}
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
        {step.calls && <section aria-label="Function call frames" className="space-y-2">
          <h3 className="text-sm font-semibold">Call stack · oldest first</h3>
          {step.calls.length === 0 && <p className="text-sm">All frames returned</p>}
          {step.calls.map(({ n, pending, calculation }) => <div key={n} className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest p-3 ${pending ? '' : 'border-l-4 border-l-primary'}`}>
            <code>tiles(n={n})</code><span className="text-sm">{pending ? `Waiting for ${pending}` : calculation ?? 'Active frame'}</span>
          </div>)}
        </section>}
        {Object.keys(step.state).length > 0 && <dl className="grid grid-cols-2 gap-2">
          {Object.entries(step.state).map(([key, value]) => <div key={key} className="rounded-lg border border-outline-variant bg-surface-container-lowest p-3">
            <dt className="font-mono text-sm text-on-surface-variant">{key}</dt><dd className="font-mono text-xl font-semibold">{value}</dd>
          </div>)}
        </dl>}
        <div className="rounded-xl bg-inverse-surface p-4 text-inverse-on-surface">
          <h3 className="mb-1 text-xs font-semibold">Standard output</h3>
          <code className="text-sm">{step.output ?? 'No output yet'}</code>
        </div>
      </div>
    </VisualizerShell>
  );
}
