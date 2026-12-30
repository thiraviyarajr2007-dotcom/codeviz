import React, { useEffect, useRef, useState } from 'react';

import { useNavigate, useSearchParams } from 'react-router-dom';

import { LinearView } from '../../codeviz-six/CodeVizViews';

import { chrome } from '../../codeviz-six/adapters';
import { VISUALIZER_LINKS } from '../../data/catalog';



type Mode = 'stack' | 'queue' | 'linked_list';



const VALID_MODES: readonly Mode[] = ['stack', 'queue', 'linked_list'];
const MAX_NODE_VALUE = 999;
const MAX_NODES = 7;
const MAX_TRACE_STEPS = 100;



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

function appendBoundedTrace(trace: StructureStep[], step: StructureStep): StructureStep[] {
  // Keep the most recent steps in a bounded chronological array for playback.
  return [...trace.slice(-(MAX_TRACE_STEPS - 1)), step];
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

  const navigate = useNavigate();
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

  const displayedNote = inputError ? 'No operation performed. The structure is unchanged.' : activeCurated.note;

  const activeLine = activeCurated.line;

  const parsedNum = Number(inputVal);

  const validInput = /^-?(0|[1-9]\d*)$/.test(inputVal.trim()) && Math.abs(parsedNum) <= MAX_NODE_VALUE;

  const codeByMode: Record<Mode, string[]> = {

    stack: ['stack = [10, 24, 38]', 'stack.append(52)', 'top = stack.pop()'],

    queue: ['from collections import deque', 'q = deque([10, 24, 38])', 'q.append(52)', 'front = q.popleft()'],

    linked_list: ['head -> [10] -> [24] -> [38] -> NULL', 'tail.next = Node(52)', 'head = head.next'],

  };

  if (!inputError) codeByMode[mode][activeLine - 1] = activeCurated.executedOp;



  const prevModeParamRef = useRef(modeParam);
  useEffect(() => {
    if (prevModeParamRef.current === modeParam) return;
    prevModeParamRef.current = modeParam;
    setMode(parseModeParam(modeParam)); setPlaying(false); setStepIndex(0);
    setManualTrace(null); setInputError('');
  }, [modeParam]);



  const handleModeSwitch = (nextMode: Mode) => {

    setMode(nextMode); setPlaying(false); setStepIndex(0); setManualTrace(null); setInputError('');

    if (!validInput) setInputVal('52');

    setSearchParams({ mode: nextMode });

  };

  useEffect(() => {
    if (!playing) return;
    const lastIndex = curatedSteps.length - 1;
    if (safeStepIdx >= lastIndex) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setStepIndex(index => Math.min(index + 1, lastIndex)), 1000 / Math.max(0.5, speed));
    return () => window.clearTimeout(timer);
  }, [playing, safeStepIdx, speed, curatedSteps.length]);

  const handleStepChange = (idx: number) => { setPlaying(false); setInputError(''); setStepIndex(idx); };

  const appendOperation = (operation: StructureStep) => {

    const history = curatedSteps.slice(0, safeStepIdx + 1);

    // Bounded session history prevents an unbounded trace in a long experiment.

    const next = appendBoundedTrace(history, operation);

    setManualTrace(next); setStepIndex(next.length - 1); setInputError('');

  };

  const handlePush = () => {

    setPlaying(false);

    if (!validInput) { setInputError('Enter a whole number from -999 to 999. The structure has not changed.'); return; }

    if (displayedItems.length >= MAX_NODES) { setInputError(`Capacity limit (${MAX_NODES} nodes) reached for this visual canvas.`); return; }

    const executedOp = mode === 'stack' ? `stack.append(${parsedNum})` : mode === 'queue' ? `q.append(${parsedNum})` : displayedItems.length ? `tail.next = Node(${parsedNum}); tail = tail.next` : `head = tail = Node(${parsedNum})`;

    appendOperation({ items: [...displayedItems, parsedNum], line: mode === 'queue' ? 3 : 2, executedOp, note: `${executedOp} — inserted ${parsedNum}; size ${displayedItems.length + 1}.` });

  };

  const handlePop = () => {

    setPlaying(false);

    if (!displayedItems.length) { setInputError('Structure is empty — nothing to remove.'); return; }

    const removed = mode === 'stack' ? displayedItems[displayedItems.length - 1] : displayedItems[0];

    const items = mode === 'stack' ? displayedItems.slice(0, -1) : displayedItems.slice(1);

    const executedOp = mode === 'stack' ? `top = stack.pop() # -> ${removed}` : mode === 'queue' ? `front = q.popleft() # -> ${removed}` : items.length ? 'head = head.next' : 'head = tail = None';

    appendOperation({ items, line: mode === 'queue' ? 4 : 3, executedOp, note: `${executedOp} — removed ${removed}; size ${items.length}.` });

  };

  const handleReset = () => { setPlaying(false); setStepIndex(0); setManualTrace(null); setInputError(''); };



  const viewMode = mode === 'stack' ? 'Stack' : mode === 'queue' ? 'Queue' : 'Linked List';

  return <div className="contents [&_button:active]:scale-[0.97]">
    <style>{`
      .cv6-linear .cv6-linked > svg { stroke-width: 2px; }
      .cv6-linear .cv6-linked:has(> div)::after {
        content: "NULL";
        display: inline-flex;
        align-items: center;
        align-self: center;
        flex: none;
        height: 24px;
        padding-left: 30px;
        font: 600 12px monospace;
        opacity: .8;
        background: linear-gradient(currentColor,currentColor) left center / 21px 2px no-repeat,
          linear-gradient(45deg,transparent 42%,currentColor 42% 58%,transparent 58%) 14px 5px / 8px 8px no-repeat,
          linear-gradient(-45deg,transparent 42%,currentColor 42% 58%,transparent 58%) 14px 11px / 8px 8px no-repeat;
      }
    `}</style>
    <LinearView

    chrome={chrome}

    breadcrumbs={[{ label: 'DSA — Linear', href: '/courses/dsa' }, { label: 'Stack, Queue & Linked List' }]}

    courses={{ label: 'Courses', href: '/courses' }}

    switchVisualizer={
      <select
        aria-label="Switch visualizer"
        value="/visualize/stack-queue-linked-list"
        onChange={(e) => navigate(e.target.value)}
        className="hidden sm:block rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-medium text-on-surface py-1.5 pl-2.5 pr-8 w-[17rem]"
      >
        {VISUALIZER_LINKS.map((v) => (
          <option key={v.path} value={v.path}>
            {v.title}
          </option>
        ))}
      </select>
    }

    mode={viewMode}

    setMode={value => handleModeSwitch(value === 'Stack' ? 'stack' : value === 'Queue' ? 'queue' : 'linked_list')}

    filename={`${mode}.py`}

    lines={codeByMode[mode]}

    activeLine={activeLine}

    message={displayedNote}

    values={displayedItems}

    playback={{

      index: safeStepIdx, length: curatedSteps.length, playing, speed,

      seek: handleStepChange,

      toggle: () => { setInputError(''); if (playing) setPlaying(false); else { if (safeStepIdx >= curatedSteps.length - 1) setStepIndex(0); setPlaying(true); } },

      setSpeed, reset: handleReset,

    }}

    input={inputVal} setInput={setInputVal}

    insert={{ label: mode === 'stack' ? 'Push' : mode === 'queue' ? 'Enqueue' : 'Append Node', run: handlePush }}

    remove={{ label: mode === 'stack' ? 'Pop' : mode === 'queue' ? 'Dequeue' : 'Delete Head', run: handlePop }}

    notice={<>{inputError && <span role="alert" className="mr-1.5 inline-block px-2 py-0.5 rounded bg-error-container text-on-error-container font-semibold">{inputError}</span>}Whole numbers from -999 to 999; up to 7 nodes. Repeated values and zero are supported. Playback follows your operation history; Reset restores the example.</>}

  />
  </div>;
};
