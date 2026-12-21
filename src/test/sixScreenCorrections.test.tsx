import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { StackQueueLinkedListPage } from '../pages/visualizers/StackQueueLinkedListPage';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';

afterEach(() => { vi.useRealTimers(); localStorage.clear(); });

describe('six-screen interaction corrections', () => {
  it('rejects non-decimal node input without changing the visualized stack', () => {
    render(<MemoryRouter><StackQueueLinkedListPage /></MemoryRouter>);
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Next node value' }), { target: { value: '1e2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a whole number from -999 to 999');
    expect(screen.getByText('Step 1 / 3')).toBeInTheDocument();
  });

  it('advances, pauses, changes speed, replays, and clears the DSA timer', () => {
    vi.useFakeTimers();
    const view = render(<MemoryRouter><StackQueueLinkedListPage /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText('Step 2 / 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByText('Step 2 / 3')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('combobox', { name: /Speed/i }), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    act(() => vi.advanceTimersByTime(500));
    expect(screen.getByText('Step 3 / 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(screen.getByText('Step 1 / 3')).toBeInTheDocument();
    view.unmount();
    act(() => vi.runOnlyPendingTimers());
  });

  it('toggles Python lesson completion through application state', async () => {
    render(<AppProvider><MemoryRouter initialEntries={['/workspace?course=python&lesson=py-3']}><AppRoutes /></MemoryRouter></AppProvider>);
    await waitFor(() => expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument(), { timeout: 20000 });
    const button = await screen.findByRole('button', { name: 'Mark lesson incomplete' });
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: 'Mark lesson complete' })).toHaveAttribute('aria-pressed', 'false');
  });
});
