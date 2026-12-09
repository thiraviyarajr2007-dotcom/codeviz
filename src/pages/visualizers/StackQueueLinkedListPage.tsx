import React, { useState } from 'react';
import { VisualizerShell } from '../../components/VisualizerShell';

type Mode = 'stack' | 'queue' | 'linked_list';

export const StackQueueLinkedListPage: React.FC = () => {
  const [mode, setMode] = useState<Mode>('stack');
  const [items, setItems] = useState<number[]>([10, 24, 38]);
  const [inputVal, setInputVal] = useState('52');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [lastOp, setLastOp] = useState('Initialized structure with [10, 24, 38].');

  const parsedNum = Number.parseInt(inputVal, 10) || 42;

  const handlePush = () => {
    if (items.length >= 7) {
      setLastOp('Capacity limit (7 nodes) reached for this visual canvas.');
      return;
    }
    setItems((prev) => [...prev, parsedNum]);
    setLastOp(
      mode === 'stack'
        ? `stack.push(${parsedNum}) — placed ${parsedNum} at top of stack.`
        : mode === 'queue'
        ? `queue.enqueue(${parsedNum}) — appended ${parsedNum} at rear.`
        : `list.append(${parsedNum}) — linked tail.next to new Node(${parsedNum}).`
    );
    setInputVal(String((parsedNum + 11) % 99));
  };

  const handlePop = () => {
    if (items.length === 0) {
      setLastOp('Structure is empty — nothing to remove.');
      return;
    }
    if (mode === 'queue') {
      const removed = items[0];
      setItems((prev) => prev.slice(1));
      setLastOp(`queue.dequeue() — removed front element ${removed} (FIFO).`);
    } else if (mode === 'stack') {
      const removed = items[items.length - 1];
      setItems((prev) => prev.slice(0, -1));
      setLastOp(`stack.pop() — removed top element ${removed} (LIFO).`);
    } else {
      const removed = items[0];
      setItems((prev) => prev.slice(1));
      setLastOp(`list.delete_head() — moved head pointer past ${removed}.`);
    }
  };

  const codeByMode: Record<Mode, string[]> = {
    stack: [
      'stack = [10, 24, 38]',
      `stack.append(${parsedNum})  # O(1) push`,
      'top = stack.pop()     # O(1) LIFO pop',
    ],
    queue: [
      'from collections import deque',
      'q = deque([10, 24, 38])',
      `q.append(${parsedNum})      # O(1) enqueue`,
      'front = q.popleft()   # O(1) FIFO dequeue',
    ],
    linked_list: [
      'class Node: def __init__(val): self.val, self.next = val, None',
      `tail.next = Node(${parsedNum})  # Link new tail`,
      'head = head.next        # Delete head in O(1)',
    ],
  };

  return (
    <VisualizerShell
      title="Stack, Queue & Linked List"
      trackLabel="DSA — Linear"
      filename={`${mode}.py`}
      stepIndex={stepIndex}
      totalSteps={codeByMode[mode].length}
      playing={playing}
      speed={speed}
      onStepChange={setStepIndex}
      onTogglePlay={() => setPlaying((p) => !p)}
      onReset={() => {
        setPlaying(false);
        setItems([10, 24, 38]);
        setStepIndex(0);
        setLastOp('Reset structure to [10, 24, 38].');
      }}
      onSpeedChange={setSpeed}
      codeLines={codeByMode[mode]}
      activeLine={stepIndex + 1}
      explanation={lastOp}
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
              onClick={() => {
                setMode(key);
                setStepIndex(0);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                mode === key
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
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
          <div className="flex items-center gap-2">
            <input
              type="number"
              aria-label="Node value"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-20 px-2.5 py-1.5 rounded-lg border border-outline-variant text-xs font-mono"
            />
            <button
              type="button"
              onClick={handlePush}
              className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
            >
              {mode === 'stack' ? 'Push' : mode === 'queue' ? 'Enqueue' : 'Append Node'}
            </button>
            <button
              type="button"
              onClick={handlePop}
              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              {mode === 'stack' ? 'Pop' : mode === 'queue' ? 'Dequeue' : 'Delete Head'}
            </button>
          </div>
        </div>

        <div className="min-h-[220px] p-6 bg-surface-container-low rounded-xl border border-outline-variant flex items-center justify-center">
          {items.length === 0 ? (
            <p className="text-sm text-on-surface-variant">Empty {mode.replace('_', ' ')}</p>
          ) : mode === 'stack' ? (
            <div className="flex flex-col-reverse gap-2 w-48">
              {items.map((val, idx) => {
                const isTop = idx === items.length - 1;
                return (
                  <div
                    key={`${idx}-${val}`}
                    className={`px-4 py-2.5 rounded-lg border text-center font-mono text-sm font-semibold flex items-center justify-between ${
                      isTop
                        ? 'bg-primary-fixed border-primary text-primary'
                        : 'bg-surface-container-lowest border-outline-variant text-on-surface'
                    }`}
                  >
                    <span>{val}</span>
                    {isTop && <span className="text-[10px] uppercase font-sans">TOP</span>}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {items.map((val, idx) => (
                <React.Fragment key={`${idx}-${val}`}>
                  <div
                    className={`px-4 py-3 rounded-lg border font-mono text-sm font-semibold flex flex-col items-center ${
                      idx === 0
                        ? 'bg-primary-fixed border-primary text-primary'
                        : idx === items.length - 1
                        ? 'bg-secondary-fixed border-secondary text-secondary'
                        : 'bg-surface-container-lowest border-outline-variant text-on-surface'
                    }`}
                  >
                    <span>{val}</span>
                    <span className="text-[10px] font-sans opacity-75">
                      {idx === 0 ? (mode === 'queue' ? 'FRONT' : 'HEAD') : idx === items.length - 1 ? (mode === 'queue' ? 'REAR' : 'TAIL') : ''}
                    </span>
                  </div>
                  {mode === 'linked_list' && idx < items.length - 1 && (
                    <span className="material-symbols-outlined text-secondary text-[20px]">arrow_forward</span>
                  )}
                </React.Fragment>
              ))}
              {mode === 'linked_list' && (
                <span className="font-mono text-xs text-outline ml-1">→ NULL</span>
              )}
            </div>
          )}
        </div>
      </div>
    </VisualizerShell>
  );
};
