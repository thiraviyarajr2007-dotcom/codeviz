import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { ThemeProvider } from '../state/ThemeContext';
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import { CommandPalette } from '../components/CommandPalette';
import { StudentProfileProgressPage } from '../pages/StudentProfileProgressPage';
import { BinaryTreesGraphPage } from '../pages/visualizers/BinaryTreesGraphPage';
import { SqlJoinsPage } from '../pages/visualizers/SqlJoinsPage';
import { CPointersPage } from '../pages/visualizers/CPointersPage';
import { StackQueueLinkedListPage } from '../pages/visualizers/StackQueueLinkedListPage';
import { VISUALIZER_LINKS } from '../data/catalog';
import type { PythonRunResult } from '../lib/pythonRunner';

describe('Independent Audit Round 2 Complete Fixes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('clears stale Python traceback immediately when code changes and explains IndentationError concisely', async () => {
    const runner = vi.fn(async (): Promise<PythonRunResult> => ({
      status: 'error',
      stdout: '',
      stderr: "  File \"<exec>\", line 2\n    print('wrong')\nIndentationError: expected an indented block after 'if' statement on line 1",
      durationMs: 11,
    }));

    const { rerender } = render(
      <PythonCodeRunnerPanel
        code={"if True:\nprint('wrong')"}
        runner={runner}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Run Python' }));
    await waitFor(() => expect(screen.getByText(/Indentation error: Python expected consistent indentation/i)).toBeInTheDocument());
    expect(screen.getByText(/Technical details \(traceback\)/i)).toBeInTheDocument();

    rerender(
      <PythonCodeRunnerPanel
        code={'print("fixed")'}
        runner={runner}
      />
    );

    expect(screen.getByText(/Code changed — run or verify again/i)).toBeInTheDocument();
    expect(screen.getByText(/Not run for current code/i)).toBeInTheDocument();
    expect(screen.queryByText(/IndentationError: expected an indented block/i)).not.toBeVisible();
  });

  it('CommandPalette shows all 9 visualizers by default', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <CommandPalette controlledOpen onClose={vi.fn()} />
        </MemoryRouter>
      </ThemeProvider>
    );

    for (const v of VISUALIZER_LINKS) {
      expect(screen.getByText(v.title)).toBeInTheDocument();
    }
  });

  it('StudentProfileProgressPage renders Daily Study Streak once, hides incomplete certificates, and omits Future Plans / Admin', () => {
    render(
      <ThemeProvider>
        <AppProvider>
          <MemoryRouter initialEntries={['/profile']}>
            <StudentProfileProgressPage />
          </MemoryRouter>
        </AppProvider>
      </ThemeProvider>
    );

    expect(screen.getAllByText(/Daily Study Streak/i)).toHaveLength(1);
    expect(screen.getAllByText('Unlock at 100%').length).toBe(5);
    expect(screen.queryByRole('button', { name: 'Certificate' })).not.toBeInTheDocument();
    expect(screen.queryByText(/Future Plans/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Admin \(staff only\)/i)).not.toBeInTheDocument();
  });

  it('BinaryTreesGraphPage supports true Left-Skewed topology, In-order/Post-order, Graph modes, and custom dropdown sync', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/binary-trees-graph-traversal']}>
          <BinaryTreesGraphPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'DFS (In-order)' }));
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByText('[2 → 5 → 7 → 10 → 12 → 15 → 20]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'DFS (Post-order)' }));
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByText('[2 → 7 → 5 → 12 → 20 → 15 → 10]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Graph BFS' }));
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByText('[A → B → C → D → E]')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'DFS (Pre-order)' }));
    const presetSelect = screen.getByLabelText('Tree Preset') as HTMLSelectElement;
    fireEvent.change(presetSelect, { target: { value: 'left-skewed' } });
    fireEvent.keyDown(window, { key: 'End' });
    expect(screen.getByText('[70 → 60 → 50 → 40 → 30 → 20 → 10]')).toBeInTheDocument();

    const customInput = screen.getByLabelText('Custom 7 tree node values');
    fireEvent.change(customInput, { target: { value: '99, 88, 77, 66, 55, 44, 33' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(presetSelect.value).toBe('custom');
  });

  it('SqlJoinsPage blocks duplicate student IDs with alert and adds semicolon to CROSS JOIN', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/sql-joins']}>
          <SqlJoinsPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'CROSS JOIN' }));
    expect(screen.getByText(/CROSS JOIN enrollments e;/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Edit Sandbox Rows' }));
    fireEvent.change(screen.getByLabelText('New student id'), { target: { value: '1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add Student' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Student ID 1 already exists/i);
  });

  it('CPointersPage connects arr arrow to heap block address 0x600001A04000 in Scenario 1 Step 4 and exposes theme toggle', () => {
    const { container } = render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/c-pointers']}>
          <CPointersPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByRole('button', { name: /Switch to dark mode/i })).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Next Step')); // Step 2
    fireEvent.click(screen.getByLabelText('Next Step')); // Step 3
    fireEvent.click(screen.getByLabelText('Next Step')); // Step 4 (malloc)

    const arrSlot = container.querySelector('[data-address="0x7FFF5FBFF890"]');
    const heapBlk = container.querySelector('[data-address="0x600001A04000"]');
    expect(arrSlot).toBeInTheDocument();
    expect(heapBlk).toBeInTheDocument();
    expect(screen.getAllByText(/0x600001A04000/).length).toBeGreaterThanOrEqual(2);
  });

  it('StackQueueLinkedListPage avoids Line 0 on invalid input, exposes Copy Link, and supports ArrowRight shortcut', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/stack-queue-linked-list']}>
          <StackQueueLinkedListPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByRole('button', { name: 'Copy Link' })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Next node value'), { target: { value: '999999' } });
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/Enter a whole number from -999 to 999/i);
    expect(screen.queryByText('Line 0')).not.toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByText('Step 2 / 3')).toBeInTheDocument();
  });
});
