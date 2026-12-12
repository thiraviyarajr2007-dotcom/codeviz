import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { generateBinarySearchSteps, BINARY_SEARCH_CODE } from '../lib/binarySearch';
import { StackQueueLinkedListPage } from '../pages/visualizers/StackQueueLinkedListPage';

describe('Binary search operation trace', () => {
  it.each([
    { values: [], target: 1, found: null },
    { values: [1], target: 1, found: 0 },
    { values: [1], target: 2, found: null },
    { values: [1, 2, 3], target: 1, found: 0 },
    { values: [1, 2, 3], target: 3, found: 2 },
    { values: [1, 2, 3], target: 4, found: null },
    { values: [1, 2, 2, 3], target: 2, found: 1 },
  ])('terminates correctly for $values searching $target', ({ values, target, found }) => {
    const trace = generateBinarySearchSteps(values, target);
    expect(trace[trace.length - 1]?.foundIdx).toBe(found);
    expect(trace[trace.length - 1]?.done).toBe(true);
    for (const event of trace) {
      expect(BINARY_SEARCH_CODE[event.line - 1]).toBeTruthy();
      if (event.line === 8) expect(event.low).toBe(event.mid + 1);
      if (event.line === 9) expect(event.high).toBe(event.mid - 1);
      if (event.line === 6) expect(values[event.mid]).toBe(target);
    }
    if (values.length) expect(trace.some(event => event.line === 5)).toBe(true);
  });
});

describe('Authoritative structure operation history', () => {
  beforeEach(() => localStorage.clear());
  it.each([
    ['stack', 'Push', 'Pop', 'stack.append'],
    ['queue', 'Enqueue', 'Dequeue', 'q.append'],
    ['linked_list', 'Append Node', 'Delete Head', 'Node'],
  ])('keeps %s input, code, canvas, history and explanation synchronized', (mode, insert, remove, code) => {
    render(<MemoryRouter initialEntries={[`/?mode=${mode}`]}><StackQueueLinkedListPage /></MemoryRouter>);
    // Empty the example, then test consecutive operations, including duplicate and zero.
    for (let i = 0; i < 3; i++) fireEvent.click(screen.getByRole('button', { name: remove }));
    for (const value of [0, -1, 63, 52, 77, 77, -999, 999, 3, 10]) {
      fireEvent.change(screen.getByLabelText('Next node value'), { target: { value: String(value) } });
      fireEvent.click(screen.getByRole('button', { name: insert }));
      expect(screen.getByLabelText('Next node value')).toHaveValue(value);
      expect(screen.getAllByText(new RegExp(`${code.replace('.', '\\.')}\\(${value}\\)`)).length).toBeGreaterThan(0);
      expect(screen.getByText(String(value), { selector: 'span[class="tabular-nums"]' })).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: remove }));
    }
    fireEvent.click(screen.getByRole('button', { name: remove }));
    expect(screen.getByRole('alert')).toHaveTextContent('empty');
    fireEvent.change(screen.getByLabelText('Next node value'), { target: { value: '2.5' } });
    fireEvent.click(screen.getByRole('button', { name: insert }));
    expect(screen.getByRole('alert')).toHaveTextContent('whole number');
    fireEvent.click(screen.getByRole('button', { name: 'Previous Step' }));
    expect(screen.getByText('10', { selector: 'span[class="tabular-nums"]' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText('Step 1 / 3')).toBeInTheDocument();
  });
});
