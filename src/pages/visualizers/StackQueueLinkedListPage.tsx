import React, { useEffect, useState } from 'react';

import { useSearchParams } from 'react-router-dom';

import { LinearView } from '../../codeviz-six/CodeVizViews';

import { chrome } from '../../codeviz-six/adapters';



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



  const viewMode = mode === 'stack' ? 'Stack' : mode === 'queue' ? 'Queue' : 'Linked List';

  return <LinearView

    chrome={chrome}

    breadcrumbs={[{ label: 'DSA — Linear', href: '/courses/dsa' }, { label: 'Stack, Queue & Linked List' }]}

    courses={{ label: 'Courses', href: '/courses' }}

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

      toggle: () => setPlaying(value => !value),

      setSpeed, reset: handleReset,

    }}

    input={inputVal} setInput={setInputVal}

    insert={{ label: mode === 'stack' ? 'Push' : mode === 'queue' ? 'Enqueue' : 'Append Node', run: handlePush }}

    remove={{ label: mode === 'stack' ? 'Pop' : mode === 'queue' ? 'Dequeue' : 'Delete Head', run: handlePop }}

    notice={<>{inputError && <strong role="alert">{inputError} </strong>}Whole numbers from -999 to 999; up to 7 nodes. Repeated values and zero are supported. Playback follows your operation history; Reset restores the example.</>}

  />;

};
