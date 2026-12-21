import { PostgresqlPage } from '../pages/visualizers/PostgresqlPage';
import React from 'react';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { BubbleSortPage, buildBubbleSortSteps, parseBubbleSortInputParam } from '../pages/visualizers/BubbleSortPage';
import { useScratchpad } from '../lib/useScratchpad';
import { usePlayback } from '../codeviz-six/CodeVizViews';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  localStorage.clear();
});

it('rejects empty fields, nondecimal notation and invalid bounds', () => {
  for (const text of ['1,,2', '1, ,2', '1,', ',1,2', '1e1,2', '0x10,2', '2.0,3', '0,2', '100 3', '1 2 3 4 5 6 7 8 9']) {
    expect(parseBubbleSortInputParam(text)).toBeNull();
  }
  expect(parseBubbleSortInputParam(' 1 , 99  1 ')).toEqual([1, 99, 1]);
});

it('records only adjacent inversions as swaps and preserves duplicate values', () => {
  for (let i = 0; i < 81; i++) {
    const input = [1,3,9,27].map(n => 1 + Math.floor(i / n) % 3);
    const steps = buildBubbleSortSteps(input);
    const arr = [...input];
    let swaps = 0;
    for (const step of steps) {
      if (step.swapped) {
        const [a,b] = step.comparing!;
        expect(b).toBe(a+1);
        expect(arr[a]).toBeGreaterThan(arr[b]);
        [arr[a], arr[b]] = [arr[b], arr[a]];
        swaps++;
      }
      expect(step.swaps).toBe(swaps);
      expect(step.array).toEqual(arr);
    }
    expect(arr).toEqual([...input].sort((a,b) => a-b));
    expect(steps[steps.length - 1].comparisons).toBe(6);
  }
});

it('typing leaves the active clock running and a manual seek pauses it', () => {
  vi.useFakeTimers();
  render(<MemoryRouter><BubbleSortPage /></MemoryRouter>);
  const scrub = screen.getByLabelText('Step scrubber') as HTMLInputElement;
  fireEvent.click(screen.getByRole('button', { name: 'Play' }));
  act(() => vi.advanceTimersByTime(900));
  fireEvent.change(screen.getByLabelText('Custom array values'), { target: { value: '2,1' } });
  act(() => vi.advanceTimersByTime(300));
  expect(scrub.value).toBe('1');
  fireEvent.click(screen.getByLabelText('Previous Step'));
  act(() => vi.advanceTimersByTime(2500));
  expect(scrub.value).toBe('0');
});

it('keeps unsaved edits isolated across problems and retries on the next edit', () => {
  const save = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('full'); });
  const { result, rerender } = renderHook(key => useScratchpad(key, 'starter'), { initialProps: 'one' });
  act(() => result.current.change('mine'));
  expect(result.current.failed).toBe(true);
  rerender('two');
  expect(result.current.value).toBe('starter');
  rerender('one');
  expect(result.current.value).toBe('mine');
  save.mockRestore();
  act(() => result.current.change(''));
  act(() => result.current.reset());
  expect(result.current.value).toBe('starter');
  act(() => result.current.undo!());
  expect(localStorage.getItem('one')).toBe('');
  expect(result.current.failed).toBe(false);
});

it('pauses PostgreSQL at the intermediate frame just before a 2x tick', () => {
  vi.useFakeTimers();
  render(<MemoryRouter><PostgresqlPage /></MemoryRouter>);
  const scrub = screen.getByLabelText('Step scrubber') as HTMLInputElement;
  const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
  fireEvent.change(screen.getByLabelText('Speed'), { target: { value: '2' } });
  click('Play');
  act(() => vi.advanceTimersByTime(600));
  expect(scrub.value).toBe('1');
  act(() => vi.advanceTimersByTime(599));
  click('Pause');
  act(() => vi.advanceTimersByTime(1200));
  expect(scrub.value).toBe('1');
  click('Play');
  act(() => vi.advanceTimersByTime(600));
  expect(scrub.value).toBe('2');
  click('Play');
  expect(scrub.value).toBe('0');
  click('Reset');
  act(() => vi.advanceTimersByTime(1200));
  expect(scrub.value).toBe('0');
});

it.each(['pointer', 'space'])('does not replay a held %s pause at completion', input => {
  vi.useFakeTimers();
  render(<MemoryRouter><PostgresqlPage /></MemoryRouter>);
  const scrub = screen.getByLabelText('Step scrubber') as HTMLInputElement;
  const control = screen.getByRole('button', { name: 'Play' });
  fireEvent.change(screen.getByLabelText('Speed'), { target: { value: '2' } });
  fireEvent.click(control);
  act(() => vi.advanceTimersByTime(600));
  act(() => vi.advanceTimersByTime(599));
  if (input === 'pointer') fireEvent.pointerDown(control);
  else fireEvent.keyDown(control, { key: ' ' });
  act(() => vi.advanceTimersByTime(1));
  expect(scrub.value).toBe('2');
  if (input === 'pointer') fireEvent.pointerUp(control);
  else fireEvent.keyUp(control, { key: ' ' });
  fireEvent.click(control, { detail: input === 'pointer' ? 1 : 0 });
  act(() => vi.advanceTimersByTime(650));
  expect(scrub.value).toBe('2');
  fireEvent.click(control);
  expect(scrub.value).toBe('0');
});

it('usePlayback cancels pending timer synchronously on pause, seek, and reset', () => {
  vi.useFakeTimers();
  const { result } = renderHook(() => usePlayback(4, 1200));
  act(() => result.current.seek(3));
  expect(result.current.index).toBe(3);

  // Replay from final step, pause 1ms before tick, verify no advance.
  act(() => result.current.toggle());
  expect(result.current.playing).toBe(true);
  expect(result.current.index).toBe(0);
  act(() => vi.advanceTimersByTime(1199));
  act(() => result.current.toggle());
  expect(result.current.playing).toBe(false);
  act(() => vi.advanceTimersByTime(2400));
  expect(result.current.index).toBe(0);

  // Seek while playing stops pending timer.
  act(() => result.current.toggle());
  act(() => vi.advanceTimersByTime(1199));
  act(() => result.current.seek(2));
  expect(result.current.playing).toBe(false);
  act(() => vi.advanceTimersByTime(2400));
  expect(result.current.index).toBe(2);

  // Reset while playing stops pending timer.
  act(() => result.current.toggle());
  act(() => vi.advanceTimersByTime(1199));
  act(() => result.current.reset?.());
  expect(result.current.playing).toBe(false);
  act(() => vi.advanceTimersByTime(2400));
  expect(result.current.index).toBe(0);
});
