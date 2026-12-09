import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

interface PyStep {
  line: number;
  vars: { name: string; value: string; refAddr: string; changed?: boolean }[];
  stdout: string[];
  activeIdx: number | null;
  note: string;
}

const PY_STEPS: PyStep[] = [
  {
    line: 1,
    vars: [{ name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20', changed: true }],
    stdout: [],
    activeIdx: null,
    note: 'Create list object [2, 4, 6, 8] in heap and bind name nums to it.',
  },
  {
    line: 2,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '0', refAddr: '0x100010', changed: true },
    ],
    stdout: [],
    activeIdx: null,
    note: 'Bind total to int object 0.',
  },
  {
    line: 3,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '0', refAddr: '0x100010' },
      { name: 'n', value: '2', refAddr: '0x100030', changed: true },
    ],
    stdout: [],
    activeIdx: 0,
    note: 'Iteration 1: loop variable n binds to nums[0] = 2.',
  },
  {
    line: 4,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '2', refAddr: '0x100030', changed: true },
      { name: 'n', value: '2', refAddr: '0x100030' },
    ],
    stdout: [],
    activeIdx: 0,
    note: 'total = 0 + 2 = 2. total rebinds to int object 2.',
  },
  {
    line: 3,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '2', refAddr: '0x100030' },
      { name: 'n', value: '4', refAddr: '0x100050', changed: true },
    ],
    stdout: [],
    activeIdx: 1,
    note: 'Iteration 2: n binds to nums[1] = 4.',
  },
  {
    line: 4,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '6', refAddr: '0x100070', changed: true },
      { name: 'n', value: '4', refAddr: '0x100050' },
    ],
    stdout: [],
    activeIdx: 1,
    note: 'total = 2 + 4 = 6.',
  },
  {
    line: 3,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '6', refAddr: '0x100070' },
      { name: 'n', value: '6', refAddr: '0x100070', changed: true },
    ],
    stdout: [],
    activeIdx: 2,
    note: 'Iteration 3: n binds to nums[2] = 6.',
  },
  {
    line: 4,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '12', refAddr: '0x1000D0', changed: true },
      { name: 'n', value: '6', refAddr: '0x100070' },
    ],
    stdout: [],
    activeIdx: 2,
    note: 'total = 6 + 6 = 12.',
  },
  {
    line: 3,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '12', refAddr: '0x1000D0' },
      { name: 'n', value: '8', refAddr: '0x100090', changed: true },
    ],
    stdout: [],
    activeIdx: 3,
    note: 'Iteration 4: n binds to nums[3] = 8.',
  },
  {
    line: 4,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '20', refAddr: '0x100150', changed: true },
      { name: 'n', value: '8', refAddr: '0x100090' },
    ],
    stdout: [],
    activeIdx: 3,
    note: 'total = 12 + 8 = 20.',
  },
  {
    line: 5,
    vars: [
      { name: 'nums', value: '[2, 4, 6, 8]', refAddr: '0x104A20' },
      { name: 'total', value: '20', refAddr: '0x100150' },
      { name: 'n', value: '8', refAddr: '0x100090' },
    ],
    stdout: ['Sum = 20'],
    activeIdx: null,
    note: 'Loop finished! Print "Sum = 20" to stdout.',
  },
];

export const PythonTracingPage: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const step = PY_STEPS[stepIndex];
  const codeLines = [
    'nums = [2, 4, 6, 8]',
    'total = 0',
    'for n in nums:',
    '  total += n',
    'print(f"Sum = {total}")',
  ];

  return (
    <VisualizerShell
      title="Python Variable Tracing & Loops"
      trackLabel="Python Programming"
      filename="loop_trace.py"
      stepIndex={stepIndex}
      totalSteps={PY_STEPS.length}
      playing={playing}
      speed={speed}
      onStepChange={setStepIndex}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
      }}
      onSpeedChange={setSpeed}
      codeLines={codeLines}
      activeLine={step.line}
      explanation={step.note}
    >
      <div className="space-y-5">
        <div>
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase block mb-2">
            List Object Elements
          </span>
          <div className="grid grid-cols-4 gap-2">
            {[2, 4, 6, 8].map((val, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border text-center font-mono ${
                  step.activeIdx === idx
                    ? 'bg-primary-fixed border-primary text-primary font-bold'
                    : 'bg-surface-container-low border-outline-variant text-on-surface'
                }`}
              >
                <div className="text-base">{val}</div>
                <div className="text-[11px] opacity-70">[{idx}]</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase block mb-2">
            Stack Frame Variables
          </span>
          <div className="border border-outline-variant rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-container-low text-xs text-on-surface-variant uppercase">
                <tr>
                  <th className="px-4 py-2.5">Name</th>
                  <th className="px-4 py-2.5">Value</th>
                  <th className="px-4 py-2.5">Object ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60 font-mono text-xs">
                {step.vars.map((v) => (
                  <tr key={v.name} className={v.changed ? 'bg-primary-fixed/40' : ''}>
                    <td className="px-4 py-2.5 font-semibold text-on-surface">{v.name}</td>
                    <td className="px-4 py-2.5 text-primary font-semibold">{v.value}</td>
                    <td className="px-4 py-2.5 text-secondary">{v.refAddr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-inverse-surface text-inverse-on-surface font-mono text-xs">
          <div className="text-[10px] uppercase tracking-wider opacity-70 mb-1">stdout</div>
          {step.stdout.length === 0 ? (
            <span className="opacity-50">(waiting for print...)</span>
          ) : (
            step.stdout.map((line, i) => <div key={i}>{line}</div>)
          )}
        </div>
      </div>
    </VisualizerShell>
  );
};
