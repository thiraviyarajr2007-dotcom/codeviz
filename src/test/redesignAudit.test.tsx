import type { ReactElement } from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { COURSE_IDS } from '../data/courseIds';
import { BinaryTreesGraphPage } from '../pages/visualizers/BinaryTreesGraphPage';
import { BubbleSortPage } from '../pages/visualizers/BubbleSortPage';
import { FutureRevenuePlanPage } from '../pages/FutureRevenuePlanPage';
import { AppProvider } from '../state/AppContext';

function LocationProbe({ onChange }: { onChange: (search: string) => void }) {
  const location = useLocation();
  onChange(location.search);
  return null;
}

function renderPage(ui: ReactElement, path = '/', onSearch?: (search: string) => void) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      {onSearch ? <LocationProbe onChange={onSearch} /> : null}
      {ui}
    </MemoryRouter>
  );
}

describe('redesign audit', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows an empty visited list and a queue of 10 on BFS step 1, line 2', () => {
    renderPage(<BinaryTreesGraphPage />);
    expect(screen.getByText('Line 2')).toBeInTheDocument();
    expect(screen.getByText('Step 1 / 8')).toBeInTheDocument();
    expect(screen.getByText('[]')).toBeInTheDocument();
    expect(screen.getByText('[10]')).toBeInTheDocument();
  });

  it('advances bubble sort five steps on five rapid Next clicks', async () => {
    let search = '';
    renderPage(<BubbleSortPage />, '/visualize/bubble-sort', (next) => {
      search = next;
    });
    const next = screen.getByRole('button', { name: 'Next Step' });
    for (let i = 0; i < 5; i += 1) fireEvent.click(next);
    expect(screen.getByText(/Step 6 \//)).toBeInTheDocument();
    await waitFor(() => {
      expect(search).toContain('step=5');
    });
  });

  it('states the live course count instead of a hardcoded six tracks', () => {
    renderPage(
      <AppProvider>
        <FutureRevenuePlanPage />
      </AppProvider>
    );
    const text = document.body.textContent ?? '';
    expect(text).toContain(`All ${COURSE_IDS.length} courses`);
    expect(text).not.toContain('6 core tracks');
  });

  it('steps, plays, and resets from the keyboard, and ignores keys typed in an input', () => {
    renderPage(<BubbleSortPage />, '/visualize/bubble-sort');
    expect(screen.getByText(/Step 1 \//)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByText(/Step 2 \//)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(screen.getByText(/Step 1 \//)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: ' ' });
    expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'r' });
    expect(screen.getByText(/Step 1 \//)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();

    const input = screen.getByLabelText('Custom array values');
    input.focus();
    fireEvent.keyDown(input, { key: 'ArrowRight' });
    expect(screen.getByText(/Step 1 \//)).toBeInTheDocument();
  });
});
