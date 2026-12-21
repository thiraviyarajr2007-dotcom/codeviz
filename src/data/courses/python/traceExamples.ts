import type { VisualTraceStep } from '../../curriculumTypes';

export interface PythonSnapshot extends VisualTraceStep {
  activeLine: number;
  lists?: { names: string[]; values: number[]; cursor?: number }[];
  calls?: { n: number; pending?: string; calculation?: string }[];
}

interface PythonExample {
  label: string;
  filename: string;
  lines: string[];
  steps: PythonSnapshot[];
}

const numbers = [2, 4, 6, 8];
function accumulatorSteps(): PythonSnapshot[] {
  const list = { names: ['nums'], values: numbers };
  const steps: PythonSnapshot[] = [
    { activeLine: 1, label: 'Bind nums', state: {}, lists: [list], note: 'Bind nums to a new list. Each element keeps its position throughout the loop.' },
    { activeLine: 2, label: 'Start the sum', state: { total: '0' }, lists: [list], note: 'Zero is the sum before the first item has been visited.' },
  ];
  let total = 0;
  numbers.forEach((n, cursor) => {
    const lists = [{ ...list, cursor }];
    const before = total;
    steps.push({ activeLine: 3, label: 'Read the next item', state: { n: String(n), total: String(total) }, lists, note: `The loop binds n to nums[${cursor}]. The total still holds the sum of earlier items.` });
    total += n;
    steps.push({ activeLine: 4, label: 'Update the sum', state: { n: String(n), total: String(total) }, lists, note: `${before} + ${n} gives ${total}. Rebind total to that result.` });
  });
  steps.push({ activeLine: 5, label: 'Print the total', state: { n: String(numbers[numbers.length - 1]), total: String(total) }, lists: [list], output: `Sum = ${total}`, note: 'The iterator is exhausted. The final loop variable remains bound after the loop.' });
  return steps;
}

export const PYTHON_EXAMPLES: Record<string, PythonExample> = {
  loop: {
    label: 'Loop accumulator', filename: 'loop_trace.py',
    lines: ['nums = [2, 4, 6, 8]', 'total = 0', 'for n in nums:', '    total += n', 'print(f"Sum = {total}")'],
    steps: accumulatorSteps(),
  },
  aliases: {
    label: 'Shared lists', filename: 'shared_list.py',
    lines: ['tray = [7, 3]', 'desk = tray', 'desk.append(5)', 'desk = [9]', 'print(tray, desk)'],
    steps: [
      { activeLine: 1, label: 'Create a list', state: {}, lists: [{ names: ['tray'], values: [7, 3] }], note: 'The name tray refers to one list containing two numbers.' },
      { activeLine: 2, label: 'Share a list', state: {}, lists: [{ names: ['tray', 'desk'], values: [7, 3] }], note: 'Assignment gives the same list a second name. There is still one list object.' },
      { activeLine: 3, label: 'Mutate the shared list', state: {}, lists: [{ names: ['tray', 'desk'], values: [7, 3, 5], cursor: 2 }], note: 'append adds a cell to the shared list. Both names see the new element.' },
      { activeLine: 4, label: 'Rebind desk', state: {}, lists: [{ names: ['tray'], values: [7, 3, 5] }, { names: ['desk'], values: [9] }], note: 'The list literal creates a second object. Only desk moves to it.' },
      { activeLine: 5, label: 'Read both names', state: {}, lists: [{ names: ['tray'], values: [7, 3, 5] }, { names: ['desk'], values: [9] }], output: '[7, 3, 5] [9]', note: 'Reading each name shows which list it currently refers to.' },
    ],
  },
  calls: {
    label: 'Recursive call frames', filename: 'stacked_rows.py',
    lines: ['def tiles(n):', '    if n == 1:', '        return 1', '    return n + tiles(n - 1)', 'print(tiles(3))'],
    steps: [
      { activeLine: 5, label: 'Call tiles(3)', state: {}, calls: [{ n: 3 }], note: 'To print a value, Python must first evaluate tiles(3). This call gets its own local n.' },
      { activeLine: 4, label: 'Call tiles(2)', state: {}, calls: [{ n: 3, pending: '3 + …' }, { n: 2 }], note: 'The n == 1 condition was false. The first call waits while a fresh frame receives 2.' },
      { activeLine: 4, label: 'Call tiles(1)', state: {}, calls: [{ n: 3, pending: '3 + …' }, { n: 2, pending: '2 + …' }, { n: 1 }], note: 'The second call also needs a smaller result. Each suspended frame keeps its own n.' },
      { activeLine: 3, label: 'Return the base value', state: {}, calls: [{ n: 3, pending: '3 + …' }, { n: 2, pending: '2 + …' }, { n: 1 }], note: 'At n == 1 the function returns 1 without making another call.' },
      { activeLine: 4, label: 'Resume tiles(2)', state: {}, calls: [{ n: 3, pending: '3 + …' }, { n: 2, calculation: '2 + 1 = 3' }], note: 'The base frame is gone. tiles(2) finishes the pending addition, 2 + 1, and returns 3.' },
      { activeLine: 4, label: 'Resume tiles(3)', state: {}, calls: [{ n: 3, calculation: '3 + 3 = 6' }], note: 'The outer frame receives 3 and returns 3 + 3, giving 6.' },
      { activeLine: 5, label: 'Return to the caller', state: {}, calls: [], output: '6', note: 'All tiles calls have returned. The module can now print the result.' },
    ],
  },
};
