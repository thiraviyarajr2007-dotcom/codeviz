import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VisualizerShell } from '../../components/VisualizerShell';

type Mode = 'stack' | 'queue' | 'linked_list';

const VALID_MODES: readonly Mode[] = ['stack', 'queue', 'linked_list'];

function parseModeParam(raw: string | null): Mode {
  if (raw && (VALID_MODES as readonly string[]).includes(raw)) {
    return raw as Mode;
  }
  return 'stack';
}

interface StructureStep {
  items: number[];
  line: number;
  executedOp: string;
  note: string;
}

const CURATED_TRACES: Record<Mode, StructureStep[]> = {
  stack: [
    { items: [10, 24, 38], line: 1, executedOp: 'stack = [10, 24, 38]', note: 'Initialized Stack (LIFO) with 38 at top.' },
    { items: [10, 24, 38, 52], line: 2, executedOp: 'stack.append(52)', note: 'Pushed 52 onto top of stack (O(1)).' },
    { items: [10, 24, 38], line: 3, executedOp: 'top = stack.pop()  # -> 52', note: 'Popped top element 52 (Last-In, First-Out).' },
  ],
  queue: [
    { items: [10, 24, 38], line: 2, executedOp: 'q = deque([10, 24, 38])', note: 'Initialized Queue (FIFO) with front=10, rear=38.' },
    { items: [10, 24, 38, 52], line: 3, executedOp: 'q.append(52)', note: 'Enqueued 52 at the rear of the queue (O(1)).' },
    { items: [24, 38, 52], line: 4, executedOp: 'front = q.popleft()  # -> 10', note: 'Dequeued front element 10 (First-In, First-Out).' },
  ],
  linked_list: [
    { items: [10, 24, 38], line: 1, executedOp: 'head -> [10] -> [24] -> [38] -> NULL', note: 'Initialized Singly Linked List with head=10, tail=38.' },
    { items: [10, 24, 38, 52], line: 2, executedOp: 'tail.next = Node(52)', note: 'Linked tail.next to new Node(52) and updated tail.' },
    { items: [24, 38, 52], line: 3, executedOp: 'head = head.next  # removed 10', note: 'Advanced head pointer past 10 in O(1).' },
  ],
};

export const StackQueueLinkedListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const modeParam = searchParams.get('mode');
  const [mode, setMode] = useState<Mode>(() => parseModeParam(modeParam));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const [manualTrace, setManualTrace] = useState<StructureStep[] | null>(null);
  const [inputVal, setInputVal] = useState('52');
  const [inputError, setInputError] = useState('');
  const curatedSteps = manualTrace ?? CURATED_TRACES[mode];
  const safeStepIdx = Math.min(stepIndex, curatedSteps.length - 1);
  const activeCurated = curatedSteps[safeStepIdx];
  const displayedItems = activeCurated.items;
  const displayedNote = activeCurated.note;
  const activeLine = activeCurated.line;
  const parsedNum = Number(inputVal);
  const validInput = inputVal.trim() !== '' && Number.isInteger(parsedNum) && Math.abs(parsedNum) <= 999;
  const codeByMode: Record<Mode, string[]> = {
    stack: ['stack = [10, 24, 38]', 'stack.append(52)', 'top = stack.pop()'],
    queue: ['from collections import deque', 'q = deque([10, 24, 38])', 'q.append(52)', 'front = q.popleft()'],
    linked_list: ['head -> [10] -> [24] -> [38] -> NULL', 'tail.next = Node(52)', 'head = head.next'],
  };
  codeByMode[mode][activeLine - 1] = activeCurated.executedOp;

  useEffect(() => {
    setMode(parseModeParam(modeParam)); setPlaying(false); setStepIndex(0);
    setManualTrace(null); setInputError('');
  }, [modeParam]);

  const handleModeSwitch = (nextMode: Mode) => {
    setMode(nextMode); setPlaying(false); setStepIndex(0); setManualTrace(null); setInputError('');
    setSearchParams({ mode: nextMode });
  };
  const handleStepChange = (idx: number) => setStepIndex(idx);
  const appendOperation = (operation: StructureStep) => {
    const history = curatedSteps.slice(0, safeStepIdx + 1);
    // Bounded session history prevents an unbounded trace in a long experiment.
    const next = [...history, operation].slice(-100);
    setManualTrace(next); setStepIndex(next.length - 1); setInputError('');
  };
  const handlePush = () => {
    setPlaying(false);
    if (!validInput) { setInputError('Enter a whole number from -999 to 999. The structure has not changed.'); return; }
    if (displayedItems.length >= 7) { setInputError('Capacity limit (7 nodes) reached for this visual canvas.'); return; }
    const executedOp = mode === 'stack' ? `stack.append(${parsedNum})` : mode === 'queue' ? `q.append(${parsedNum})` : displayedItems.length ? `tail.next = Node(${parsedNum}); tail = tail.next` : `head = tail = Node(${parsedNum})`;
    appendOperation({ items: [...displayedItems, parsedNum], line: mode === 'queue' ? 3 : 2, executedOp, note: `${executedOp} ? inserted ${parsedNum}; size ${displayedItems.length + 1}.` });
  };
  const handlePop = () => {
    setPlaying(false);
    if (!displayedItems.length) { setInputError('Structure is empty ? nothing to remove.'); return; }
    const removed = mode === 'stack' ? displayedItems[displayedItems.length - 1] : displayedItems[0];
    const items = mode === 'stack' ? displayedItems.slice(0, -1) : displayedItems.slice(1);
    const executedOp = mode === 'stack' ? `top = stack.pop() # -> ${removed}` : mode === 'queue' ? `front = q.popleft() # -> ${removed}` : items.length ? 'head = head.next' : 'head = tail = None';
    appendOperation({ items, line: mode === 'queue' ? 4 : 3, executedOp, note: `${executedOp} ? removed ${removed}; size ${items.length}.` });
  };
  const handleReset = () => { setPlaying(false); setStepIndex(0); setManualTrace(null); setInputError(''); };

  return (
    <VisualizerShell
      title="Stack, Queue & Linked List"
      trackLabel="DSA — Linear"
      filename={`${mode}.py`}
      modeLabel="Input-Driven Simulation"
      stepIndex={safeStepIdx}
      totalSteps={curatedSteps.length}
      playing={playing}
      speed={speed}
      onStepChange={handleStepChange}
      onTogglePlay={() => setPlaying((value) => !value)}
      onReset={handleReset}
      onSpeedChange={setSpeed}
      codeLines={codeByMode[mode]}
      activeLine={activeLine}
      explanation={displayedNote}
      extraControls={
        <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg">
          {([
            ['stack', 'Stack'],
            ['queue', 'Queue'],
            ['linked_list', 'Linked List'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleModeSwitch(key)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                mode === key
                  ? 'bg-surface-container-lowest text-primary-ink shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
            Interactive {mode.replace('_', ' ')} Canvas
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="node-value-input" className="text-xs text-on-surface-variant font-medium">
              Next Value:
            </label>
            <input
              id="node-value-input"
              type="number"
              min={-999}
              max={999}
              step={1}
              aria-describedby="node-input-help"
              aria-invalid={!validInput}
              aria-label="Next node value"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-20 px-2.5 py-1.5 rounded-lg border border-outline-variant text-xs font-mono"
            />
            <button
              type="button"
              onClick={handlePush}
              className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100"
            >
              {mode === 'stack' ? 'Push' : mode === 'queue' ? 'Enqueue' : 'Append Node'}
            </button>
            <button
              type="button"
              onClick={handlePop}
              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low active:scale-[0.97] transition-transform duration-100"
            >
              {mode === 'stack' ? 'Pop' : mode === 'queue' ? 'Dequeue' : 'Delete Head'}
            </button>
          </div>
        </div>

        {inputError && <p role="alert" className="text-sm text-error">{inputError}</p>}
        <p id="node-input-help" className="text-xs text-on-surface-variant">Whole numbers from -999 to 999; up to 7 nodes. Repeated values and zero are supported. Playback follows your operation history; Reset restores the example.</p>

        <div className="min-h-[220px] p-6 bg-surface-container-low rounded-xl border border-outline-variant flex items-center justify-center">
          {displayedItems.length === 0 ? (
            <p className="text-sm text-on-surface-variant">Empty {mode.replace('_', ' ')}</p>
          ) : mode === 'stack' ? (
            <div className="flex flex-col-reverse gap-2.5 w-52">
              {displayedItems.map((val, idx) => {
                const isTop = idx === displayedItems.length - 1;
                return (
                  <div
                    key={`${idx}-${val}`}
                    className={`px-4 py-2.5 rounded-lg border text-center font-mono text-sm font-semibold flex items-center justify-between transition-colors ${
                      isTop
                        ? 'bg-primary-fixed border-primary text-primary-ink depth-cell-active'
                        : 'bg-surface-container-lowest border-outline-variant text-on-surface depth-cell'
                    }`}
                  >
                    <span className="tabular-nums">{val}</span>
                    {isTop && <span className="text-[10px] uppercase font-sans font-bold">TOP</span>}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {displayedItems.map((val, idx) => (
                <React.Fragment key={`${idx}-${val}`}>
                  <div
                    className={`px-4 py-3 rounded-lg border font-mono text-sm font-semibold flex flex-col items-center transition-colors ${
                      idx === 0
                        ? 'bg-primary-fixed border-primary text-primary-ink depth-cell-active'
                        : idx === displayedItems.length - 1
                        ? 'bg-secondary-fixed border-secondary text-secondary-ink depth-cell'
                        : 'bg-surface-container-lowest border-outline-variant text-on-surface depth-cell'
                    }`}
                  >
                    <span className="tabular-nums">{val}</span>
                    <span className="text-[10px] font-sans font-bold opacity-80">
                      {idx === 0 ? (mode === 'queue' ? 'FRONT' : 'HEAD') : idx === displayedItems.length - 1 ? (mode === 'queue' ? 'REAR' : 'TAIL') : ''}
                    </span>
                  </div>
                  {mode === 'linked_list' && idx < displayedItems.length - 1 && (
                    <span aria-hidden="true" className="material-symbols-outlined text-secondary-ink text-[20px]">arrow_forward</span>
                  )}
                </React.Fragment>
              ))}
              {mode === 'linked_list' && (
                <span className="font-mono text-xs text-on-surface-variant ml-1">→ NULL</span>
              )}
            </div>
          )}
        </div>
      </div>
    </VisualizerShell>
  );
};
