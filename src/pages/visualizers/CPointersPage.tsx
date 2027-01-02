import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';

export type CScenarioId = 'stack-heap' | 'aliasing' | 'null-guard' | 'dangling' | 'array-arith';

interface CStep {
  line: number;
  stack: { name: string; addr: string; val: string; isPointer?: boolean }[];
  heap: { addr: string; label: string; values: string[]; freed?: boolean; hazard?: boolean }[];
  note: string;
}

interface CScenarioDef {
  id: CScenarioId;
  label: string;
  filename: string;
  build: (val: number) => { codeLines: string[]; steps: CStep[] };
}

const SCENARIOS: Record<CScenarioId, CScenarioDef> = {
  'stack-heap': {
    id: 'stack-heap',
    label: '1. Stack & Heap Allocation (malloc / free)',
    filename: 'pointers_heap.c',
    build: (val) => ({
      codeLines: [
        'int main(void) {',
        '  int x = 10;',
        '  int *p = &x;',
        `  *p = ${val};`,
        '  int *arr = malloc(3 * sizeof(int));',
        `  arr[0] = 7; arr[1] = 14; arr[2] = ${val === 25 ? 21 : val};`,
        '  free(arr); arr = NULL;',
        '}',
      ],
      steps: [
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
            { name: 'x', addr: '0x7FFF5FBFF8A0', val: String(val) },
            { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
          ],
          heap: [],
          note: `Dereference *p = ${val} writes ${val} directly into 0x7FFF5FBFF8A0 (x is now ${val}).`,
        },
        {
          line: 5,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8A0', val: String(val) },
            { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
            { name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001A04000', isPointer: true },
          ],
          heap: [{ addr: '0x600001A04000', label: '12 bytes (3 × int)', values: ['?', '?', '?'] }],
          note: 'malloc(3 * sizeof(int)) reserves 12 bytes on the heap at 0x600001A04000.',
        },
        {
          line: 6,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8A0', val: String(val) },
            { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
            { name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001A04000', isPointer: true },
          ],
          heap: [{ addr: '0x600001A04000', label: '12 bytes (3 × int)', values: ['7', '14', String(val === 25 ? 21 : val)] }],
          note: `Populate heap elements arr[0]=7, arr[1]=14, arr[2]=${val === 25 ? 21 : val} via pointer arithmetic.`,
        },
        {
          line: 7,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8A0', val: String(val) },
            { name: 'p', addr: '0x7FFF5FBFF898', val: '0x7FFF5FBFF8A0', isPointer: true },
            { name: 'arr', addr: '0x7FFF5FBFF890', val: 'NULL (0x0)', isPointer: true },
          ],
          heap: [{ addr: '0x600001A04000', label: 'Freed Heap Block', values: ['freed', 'freed', 'freed'], freed: true }],
          note: 'free(arr); arr = NULL; releases the heap allocation and prevents a dangling pointer.',
        },
      ],
    }),
  },
  aliasing: {
    id: 'aliasing',
    label: '2. Pointer Aliasing (p and q share &x)',
    filename: 'aliasing.c',
    build: (val) => ({
      codeLines: [
        'int main(void) {',
        '  int x = 10;',
        '  int *p = &x;',
        '  int *q = p;',
        `  *q = ${val};`,
        '  return x;',
        '}',
      ],
      steps: [
        {
          line: 2,
          stack: [{ name: 'x', addr: '0x7FFF5FBFF8B0', val: '10' }],
          heap: [],
          note: 'Allocate int x = 10 on the stack at 0x7FFF5FBFF8B0.',
        },
        {
          line: 3,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8B0', val: '10' },
            { name: 'p', addr: '0x7FFF5FBFF8A8', val: '0x7FFF5FBFF8B0', isPointer: true },
          ],
          heap: [],
          note: 'p points to x (0x7FFF5FBFF8B0).',
        },
        {
          line: 4,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8B0', val: '10' },
            { name: 'p', addr: '0x7FFF5FBFF8A8', val: '0x7FFF5FBFF8B0', isPointer: true },
            { name: 'q', addr: '0x7FFF5FBFF8A0', val: '0x7FFF5FBFF8B0', isPointer: true },
          ],
          heap: [],
          note: 'q = p copies the address: both p and q now alias 0x7FFF5FBFF8B0.',
        },
        {
          line: 5,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8B0', val: String(val) },
            { name: 'p', addr: '0x7FFF5FBFF8A8', val: '0x7FFF5FBFF8B0', isPointer: true },
            { name: 'q', addr: '0x7FFF5FBFF8A0', val: '0x7FFF5FBFF8B0', isPointer: true },
          ],
          heap: [],
          note: `*q = ${val} updates 0x7FFF5FBFF8B0, so *p and x both observe ${val}.`,
        },
        {
          line: 6,
          stack: [
            { name: 'x', addr: '0x7FFF5FBFF8B0', val: String(val) },
            { name: 'p', addr: '0x7FFF5FBFF8A8', val: '0x7FFF5FBFF8B0', isPointer: true },
            { name: 'q', addr: '0x7FFF5FBFF8A0', val: '0x7FFF5FBFF8B0', isPointer: true },
          ],
          heap: [],
          note: `return x; returns ${val}. Aliased pointers mutate the same underlying storage.`,
        },
      ],
    }),
  },
  'null-guard': {
    id: 'null-guard',
    label: '3. NULL Pointer Check & Safe Dereference',
    filename: 'null_guard.c',
    build: (val) => ({
      codeLines: [
        'int main(void) {',
        '  int *p = NULL;',
        '  if (p != NULL) { *p = 1; }',
        `  p = malloc(sizeof(int));`,
        `  if (p != NULL) { *p = ${val}; }`,
        '  free(p); p = NULL;',
        '}',
      ],
      steps: [
        {
          line: 2,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: 'NULL (0x0)', isPointer: true }],
          heap: [],
          note: 'Initialize p to NULL (0x0) so it never holds an indeterminate garbage address.',
        },
        {
          line: 3,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: 'NULL (0x0)', isPointer: true }],
          heap: [],
          note: 'Guard if (p != NULL) evaluates to false and safely skips dereferencing NULL.',
        },
        {
          line: 4,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: '0x600001B01000', isPointer: true }],
          heap: [{ addr: '0x600001B01000', label: '4 bytes (1 × int)', values: ['?'] }],
          note: 'malloc(sizeof(int)) succeeds and returns heap address 0x600001B01000.',
        },
        {
          line: 5,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: '0x600001B01000', isPointer: true }],
          heap: [{ addr: '0x600001B01000', label: '4 bytes (1 × int)', values: [String(val)] }],
          note: `p != NULL is true; *p = ${val} safely writes ${val} to the heap cell.`,
        },
        {
          line: 6,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: 'NULL (0x0)', isPointer: true }],
          heap: [{ addr: '0x600001B01000', label: 'Freed Heap Block', values: ['freed'], freed: true }],
          note: 'free(p); p = NULL; returns the block and resets p back to NULL.',
        },
      ],
    }),
  },
  dangling: {
    id: 'dangling',
    label: '4. Use-After-Free / Dangling Pointer Hazard',
    filename: 'dangling_hazard.c',
    build: (val) => ({
      codeLines: [
        'int main(void) {',
        '  int *p = malloc(sizeof(int));',
        `  *p = ${val};`,
        '  free(p);',
        '  // HAZARD: p still holds 0x600001C02000!',
        '  p = NULL; // Safe fix',
        '}',
      ],
      steps: [
        {
          line: 2,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: '0x600001C02000', isPointer: true }],
          heap: [{ addr: '0x600001C02000', label: '4 bytes (1 × int)', values: ['?'] }],
          note: 'Allocate 4 bytes on the heap at 0x600001C02000.',
        },
        {
          line: 3,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: '0x600001C02000', isPointer: true }],
          heap: [{ addr: '0x600001C02000', label: '4 bytes (1 × int)', values: [String(val)] }],
          note: `Write *p = ${val} while the heap block is owned.`,
        },
        {
          line: 4,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: '0x600001C02000 (DANGLING)', isPointer: true }],
          heap: [{ addr: '0x600001C02000', label: 'Freed — Invalid Access', values: ['freed'], freed: true, hazard: true }],
          note: 'free(p) releases the heap block, but p STILL holds 0x600001C02000 — dereferencing *p now is undefined behavior (use-after-free).',
        },
        {
          line: 6,
          stack: [{ name: 'p', addr: '0x7FFF5FBFF898', val: 'NULL (0x0)', isPointer: true }],
          heap: [{ addr: '0x600001C02000', label: 'Freed Heap Block', values: ['freed'], freed: true }],
          note: 'Setting p = NULL immediately after free(p) eliminates the dangling pointer.',
        },
      ],
    }),
  },
  'array-arith': {
    id: 'array-arith',
    label: '5. Heap Array & Pointer Arithmetic *(arr + i)',
    filename: 'array_arith.c',
    build: (val) => ({
      codeLines: [
        'int main(void) {',
        '  int *arr = malloc(3 * sizeof(int));',
        `  *(arr + 0) = ${val};`,
        `  *(arr + 1) = ${val + 1};`,
        `  *(arr + 2) = ${val + 2};`,
        '  free(arr); arr = NULL;',
        '}',
      ],
      steps: [
        {
          line: 2,
          stack: [{ name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001D08000', isPointer: true }],
          heap: [{ addr: '0x600001D08000', label: '12 bytes (stride 4B)', values: ['?', '?', '?'] }],
          note: 'arr points to base address 0x600001D08000 (each int element is 4 bytes apart).',
        },
        {
          line: 3,
          stack: [{ name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001D08000', isPointer: true }],
          heap: [{ addr: '0x600001D08000', label: '12 bytes (stride 4B)', values: [String(val), '?', '?'] }],
          note: `*(arr + 0) writes ${val} at base + 0*4 bytes (0x600001D08000).`,
        },
        {
          line: 4,
          stack: [{ name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001D08000', isPointer: true }],
          heap: [{ addr: '0x600001D08000', label: '12 bytes (stride 4B)', values: [String(val), String(val + 1), '?'] }],
          note: `*(arr + 1) advances by 1 * sizeof(int) = +4 bytes (0x600001D08004) and writes ${val + 1}.`,
        },
        {
          line: 5,
          stack: [{ name: 'arr', addr: '0x7FFF5FBFF890', val: '0x600001D08000', isPointer: true }],
          heap: [{ addr: '0x600001D08000', label: '12 bytes (stride 4B)', values: [String(val), String(val + 1), String(val + 2)] }],
          note: `*(arr + 2) advances by 2 * sizeof(int) = +8 bytes (0x600001D08008) and writes ${val + 2}.`,
        },
        {
          line: 6,
          stack: [{ name: 'arr', addr: '0x7FFF5FBFF890', val: 'NULL (0x0)', isPointer: true }],
          heap: [{ addr: '0x600001D08000', label: 'Freed Heap Block', values: ['freed', 'freed', 'freed'], freed: true }],
          note: 'free(arr); arr = NULL; releases all 12 contiguous bytes.',
        },
      ],
    }),
  },
};

function isScenarioId(val: string | null): val is CScenarioId {
  return Boolean(val && Object.prototype.hasOwnProperty.call(SCENARIOS, val));
}

function parseBoundedInt(raw: string | null, min: number, max: number, fallback: number): number {
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
}

function parseSpeedParam(raw: string | null): number {
  const n = Number(raw);
  return n === 0.5 || n === 1 || n === 1.5 || n === 2 ? n : 1;
}

export const CPointersPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const scenarioParam = searchParams.get('scenario');
  const scenarioId: CScenarioId = isScenarioId(scenarioParam) ? scenarioParam : 'stack-heap';
  const initialValue = parseBoundedInt(searchParams.get('value'), 1, 99, 25);
  const initialStep = parseBoundedInt(searchParams.get('step'), 0, 50, 0);
  const initialSpeed = parseSpeedParam(searchParams.get('speed'));

  const [stepIndex, setStepIndex] = useState(initialStep);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const [valInput, setValInput] = useState(String(initialValue));
  const [activeValue, setActiveValue] = useState(initialValue);
  const [valError, setValError] = useState('');

  const scenario = SCENARIOS[scenarioId];
  const { codeLines, steps } = useMemo(() => scenario.build(activeValue), [scenario, activeValue]);
  const safeIdx = Math.min(stepIndex, steps.length - 1);
  const step = steps[safeIdx];

  const grid = React.useRef<HTMLDivElement>(null);
  const marker = React.useId();
  const [hover, setHover] = useState('');
  const [paths, setPaths] = useState<Record<string, { d: string; target: string; isHeap: boolean }>>({});
  const color = 'var(--cv-viz-pointer-arrow, #7c3aed)';
  const stackColor = 'var(--cv-color-primary, #2563eb)';
  const active = hover || (step.line === 4 ? 'p' : step.line >= 5 ? 'arr' : '');

  const syncUrlParams = (nextScenario: CScenarioId, nextVal: number, nextStep: number, nextSpeed: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('scenario', nextScenario);
    if (nextVal !== 25) next.set('value', String(nextVal));
    else next.delete('value');
    if (nextStep > 0) next.set('step', String(nextStep));
    else next.delete('step');
    if (nextSpeed !== 1) next.set('speed', String(nextSpeed));
    else next.delete('speed');
    setSearchParams(next, { replace: true });
  };

  const handleScenarioChange = (nextId: CScenarioId) => {
    setPlaying(false);
    setStepIndex(0);
    syncUrlParams(nextId, activeValue, 0, speed);
  };

  const applyValue = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(valInput.trim());
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 99) {
      setValError('Enter a whole number from 1 to 99.');
      return;
    }
    setValError('');
    setPlaying(false);
    setActiveValue(parsed);
    setStepIndex(0);
    syncUrlParams(scenarioId, parsed, 0, speed);
  };

  React.useLayoutEffect(() => {
    const root = grid.current!;
    const cells = Array.from(root.querySelectorAll<HTMLElement>('[data-address]'));
    const measure = () => {
      const box = root.getBoundingClientRect();
      const next: Record<string, { d: string; target: string; isHeap: boolean }> = {};
      for (const slot of step.stack) {
        if (!slot.isPointer) continue;
        const rect = (address: string) => cells.find(c => c.dataset.address === address)?.getBoundingClientRect();
        const from = rect(slot.addr);
        const to = rect(slot.val);
        if (!from || !to) continue;
        const isHeap = step.heap.some(h => h.addr === slot.val);
        const x = from.right - box.left;
        const y = from.top + from.height / 2 - box.top;
        const across = isHeap && to.left >= from.right - 4;
        if (across) {
          const end = to.left - 3 - box.left;
          const bottom = to.top + to.height / 2 - box.top;
          const bend = Math.max(24, (end - x) * 0.45);
          next[slot.name] = {
            target: slot.val,
            isHeap: true,
            d: ['M', x, y, 'C', x + bend, y, end - bend, bottom, end, bottom].join(' '),
          };
        } else {
          const end = to.right + 2 - box.left;
          const bottom = to.top + to.height / 2 - box.top;
          const bend = 26;
          next[slot.name] = {
            target: slot.val,
            isHeap,
            d: ['M', x, y, 'C', x + bend, y, end + bend, bottom, end, bottom].join(' '),
          };
        }
      }
      setPaths(next);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    cells.forEach(cell => observer.observe(cell));
    return () => observer.disconnect();
  }, [step]);

  function cellProps(address: string) {
    const pointer = step.stack.find(s => s.isPointer && paths[s.name] && (s.addr === address || s.val === address));
    return {
      'data-address': address,
      onMouseEnter: () => setHover(pointer?.name ?? ''),
      onMouseLeave: () => setHover(''),
      style: pointer?.name === active ? { outline: '2px solid ' + color } : undefined,
    };
  }

  return (
    <div className="contents [&_button:active]:scale-[0.97]">
    <VisualizerShell
      title="C Pointers & Dynamic Memory Allocation"
      trackLabel="C Programming"
      filename={scenario.filename}
      stepIndex={safeIdx}
      totalSteps={steps.length}
      playing={playing}
      speed={speed}
      onStepChange={(idx) => {
        setStepIndex(idx);
        syncUrlParams(scenarioId, activeValue, idx, speed);
      }}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setStepIndex(0);
        syncUrlParams(scenarioId, activeValue, 0, speed);
      }}
      onSpeedChange={(nextSpeed) => {
        setSpeed(nextSpeed);
        syncUrlParams(scenarioId, activeValue, safeIdx, nextSpeed);
      }}
      codeLines={codeLines}
      activeLine={step.line}
      explanation={step.note}
      modeLabel="Input-Driven Simulation"
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Select C pointer scenario"
            value={scenarioId}
            onChange={(e) => handleScenarioChange(e.target.value as CScenarioId)}
            className="min-h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-medium py-1.5 px-2.5"
          >
            {Object.values(SCENARIOS).map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
          <form onSubmit={applyValue} className="flex items-center gap-1.5">
            <label htmlFor="c-ptr-val" className="text-xs font-medium text-on-surface-variant">
              Value
            </label>
            <input
              id="c-ptr-val"
              type="text"
              inputMode="numeric"
              aria-label="Pointer target value (1 to 99)"
              aria-invalid={!!valError}
              value={valInput}
              onChange={(e) => setValInput(e.target.value)}
              className="min-h-[36px] w-16 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-xs font-mono py-1.5 px-2 text-center"
            />
            <button
              type="submit"
              className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-2.5 py-1.5 rounded-lg bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold hover:bg-secondary-fixed-dim/70 whitespace-nowrap"
            >
              Apply
            </button>
          </form>
          {valError && (
            <span role="alert" className="text-xs text-error font-medium">
              {valError}
            </span>
          )}
        </div>
      }
    >
      <div ref={grid} className="relative grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-12 md:gap-x-16 pr-8 md:pr-0">
        <svg aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none h-full w-full">
          <defs>
            <marker id={marker} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0 0 L8 4 L0 8 Z" fill={color} />
            </marker>
            <marker id={`${marker}-stack`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M0 0 L8 4 L0 8 Z" fill={stackColor} />
            </marker>
          </defs>
          {Object.entries(paths).map(([name, info]) => {
            const targetHeap = step.heap.find((h) => h.addr === info.target);
            const isDangling = Boolean(targetHeap?.freed);
            return (
              <path
                key={`${name}-${info.target}-${isDangling ? 'freed' : 'live'}`}
                data-pointer={name}
                data-target={info.target}
                data-cv-motion=""
                pathLength={1}
                d={info.d}
                stroke={isDangling ? 'rgb(var(--color-error))' : info.isHeap ? color : stackColor}
                fill="none"
                markerEnd={`url(#${info.isHeap ? marker : `${marker}-stack`})`}
                strokeWidth={active === name ? 3 : 2}
                opacity={active === name ? 1 : 0.85}
                className={isDangling ? 'cv-ptr-freed' : 'cv-ptr-draw'}
              />
            );
          })}
        </svg>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-caps font-label-caps text-primary-ink uppercase">Stack Frame (main)</span>
            <span className="text-xs font-mono text-outline">High → Low (simulated)</span>
          </div>
          <div className="space-y-2.5">
            {step.stack.map((slot) => (
              <div
                key={slot.name} {...cellProps(slot.addr)}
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
            <span className="text-xs font-mono text-outline">malloc / free (simulated)</span>
          </div>
          {step.heap.length === 0 ? (
            <div className="p-8 rounded-xl border border-dashed border-outline-variant text-center text-xs text-on-surface-variant">
              No heap blocks allocated yet.
            </div>
          ) : (
            step.heap.map((blk) => (
              <div
                key={blk.addr} {...cellProps(blk.addr)}
                className={`p-4 rounded-xl border ${
                  blk.freed
                    ? 'bg-error-container/40 border-error/40 opacity-85 depth-cell'
                    : 'bg-secondary-fixed/40 border-secondary depth-cell-active'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono mb-2">
                  <span className="font-semibold text-secondary-ink">{blk.addr}</span>
                  <div className="flex items-center gap-1.5">
                    {blk.freed && (
                      <span className="px-1.5 py-0.5 rounded bg-error-container text-on-error-container text-[10px] font-bold uppercase">
                        Freed
                      </span>
                    )}
                    <span className={blk.hazard ? 'text-error font-semibold' : 'text-on-surface-variant'}>{blk.label}</span>
                  </div>
                </div>
                <div className={`grid gap-2 ${blk.values.length === 1 ? 'grid-cols-1' : 'grid-cols-3'}`}>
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
    </div>
  );
};
