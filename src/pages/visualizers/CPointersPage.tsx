import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

interface CStep {
  line: number;
  stack: { name: string; addr: string; val: string; isPointer?: boolean }[];
  heap: { addr: string; label: string; values: string[]; freed?: boolean }[];
  note: string;
}

const C_STEPS: CStep[] = [
  {
    line: 2,
    stack: [{ name: 'x', addr: '0x7FFF5FBFF8A0', val: '10' }],
    heap: [],
    note: 'Allocate int x on the stack at 0x7FFF5FBFF8A0 with value 10.',
  },
  {
    line: 3,
    stack: [
      { name: 'x', addr: '0x7FFF5FBFF8A0', val: '10' },
      { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
    ],
    heap: [],
    note: 'Pointer p stores the address of x (&x = 0x7FFF5FBFF8A0).',
  },
  {
    line: 4,
    stack: [
      { name: 'x', addr: '0x7FFF5FBFF8A0', val: '25' },
      { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
    ],
    heap: [],
    note: 'Dereference *p = 25 writes 25 directly into 0x7FFF5FBFF8A0 (x is now 25).',
  },
  {
    line: 5,
    stack: [
      { name: 'x', addr: '0x7FFF5FBFF8A0', val: '25' },
      { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
      { name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001A04000', isPointer: true },
    ],
    heap: [{ addr: '0x600001A04000', label: '12 bytes (3 × int)', values: ['?', '?', '?'] }],
    note: 'malloc(3 * sizeof(int)) reserves 12 bytes on the heap at 0x600001A04000.',
  },
  {
    line: 6,
    stack: [
      { name: 'x', addr: '0x7FFF5FBFF8A0', val: '25' },
      { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
      { name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001A04000', isPointer: true },
    ],
    heap: [{ addr: '0x600001A04000', label: '12 bytes (3 × int)', values: ['7', '14', '21'] }],
    note: 'Populate heap elements arr[0]=7, arr[1]=14, arr[2]=21 via pointer arithmetic.',
  },
  {
    line: 7,
    stack: [
      { name: 'x', addr: '0x7FFF5FBFF8A0', val: '25' },
      { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
      { name: 'arr', addr: '0x7FFF5FBFF890', val: 'NULL (0x0)', isPointer: true },
    ],
    heap: [{ addr: '0x600001A04000', label: 'Freed Heap Block', values: ['freed', 'freed', 'freed'], freed: true }],
    note: 'free(arr); arr = NULL; releases the heap allocation and prevents a dangling pointer.',
  },
];

export const CPointersPage: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const step = C_STEPS[stepIndex];
  const codeLines = [
    'int main(void) {',
    '  int x = 10;',
    '  int *p = &x;',
    '  *p = 25;',
    '  int *arr = malloc(3 * sizeof(int));',
    '  arr[0] = 7; arr[1] = 14; arr[2] = 21;',
    '  free(arr); arr = NULL;',
    '}',
  ];

  return (
    <VisualizerShell
      title="C Pointers & Dynamic Memory Allocation"
      trackLabel="C Programming"
      filename="pointers_heap.c"
      stepIndex={stepIndex}
      totalSteps={C_STEPS.length}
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-caps font-label-caps text-primary-ink uppercase">Stack Frame (main)</span>
            <span className="text-xs font-mono text-outline">High → Low</span>
          </div>
          <div className="space-y-2.5">
            {step.stack.map((slot) => (
              <div
                key={slot.name}
                className={`p-3 rounded-xl border ${
                  slot.isPointer
                    ? 'bg-secondary-fixed/50 border-secondary/40 depth-cell-active'
                    : 'bg-surface-container-low border-outline-variant depth-cell'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="font-bold text-on-surface">{slot.name}</span>
                  <span className="text-secondary-ink">{slot.addr}</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant font-mono text-sm font-semibold text-primary-ink">
                  {slot.val}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-caps font-label-caps text-secondary-ink uppercase">Heap Segment</span>
            <span className="text-xs font-mono text-outline">malloc / free</span>
          </div>
          {step.heap.length === 0 ? (
            <div className="p-8 rounded-xl border border-dashed border-outline-variant text-center text-xs text-on-surface-variant">
              No heap blocks allocated yet.
            </div>
          ) : (
            step.heap.map((blk) => (
              <div
                key={blk.addr}
                className={`p-4 rounded-xl border ${
                  blk.freed
                    ? 'bg-error-container/40 border-error/40 opacity-75 depth-cell'
                    : 'bg-secondary-fixed/40 border-secondary depth-cell-active'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="font-semibold text-secondary-ink">{blk.addr}</span>
                  <span className="text-on-surface-variant">{blk.label}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {blk.values.map((v, i) => (
                    <div
                      key={i}
                      className="p-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-center font-mono text-xs font-semibold"
                    >
                      {v}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </VisualizerShell>
  );
};
