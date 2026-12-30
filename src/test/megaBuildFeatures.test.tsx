import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { gradePythonProblem } from '../lib/pythonGrader';
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import { SqlCodeRunnerPanel } from '../components/SqlCodeRunnerPanel';
import { PythonTracingPage } from '../pages/visualizers/PythonTracingPage';
import { ComputedTracesPage } from '../pages/visualizers/ComputedTracesPage';
import { CommandPalette } from '../components/CommandPalette';
import { StudyStreakCard } from '../components/StudyStreakCard';
import type { PythonRunResult } from '../lib/pythonRunner';
import type { SqlRunResult } from '../lib/sqlRunner';

function renderWithApp(ui: React.ReactElement, route = '/') {
  return render(
    <AppProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AppProvider>
  );
}

describe('Mega Build Features (Auto-Graders, Live Tracer, Custom Inputs, CommandPalette, Streak)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('gradePythonProblem grades expression & stdin samples and PythonCodeRunnerPanel Verify Solution calls onVerified', async () => {
    const samples = [
      { input: 'add(2, 3)', output: '5', explanation: 'Adds 2 and 3' },
      { input: '(none)', output: 'done', explanation: 'Prints done' },
    ];

    const passingRunner = vi.fn(async (code: string): Promise<PythonRunResult> => ({
      status: 'success',
      stdout: code.includes('add(2, 3)') ? '5\n' : 'done\n',
      stderr: '',
      durationMs: 10,
    }));

    const passSummary = await gradePythonProblem('def add(a, b): return a + b', samples, passingRunner);
    expect(passSummary.passedAll).toBe(true);
    expect(passSummary.passedCount).toBe(2);

    const failingRunner = vi.fn(async (): Promise<PythonRunResult> => ({
      status: 'success',
      stdout: '99\n',
      stderr: '',
      durationMs: 8,
    }));
    const failSummary = await gradePythonProblem('def add(a, b): return 99', [samples[0]], failingRunner);
    expect(failSummary.passedAll).toBe(false);
    expect(failSummary.results[0].expected).toBe('5');
    expect(failSummary.results[0].actual).toBe('99');

    const onVerified = vi.fn();
    render(
      <PythonCodeRunnerPanel
        code="def add(a, b): return a + b"
        samples={[samples[0]]}
        problemId="py-p01"
        onVerified={onVerified}
        runner={passingRunner}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Verify Solution' }));
    await waitFor(() => expect(onVerified).toHaveBeenCalledWith('py-p01'));
    expect(screen.getByText(/Sample 1: PASS/i)).toBeInTheDocument();
  });

  it('SqlCodeRunnerPanel Verify Query calls onVerified on match and shows mismatch alert on diff', async () => {
    const onVerified = vi.fn();
    const okResult: SqlRunResult = {
      status: 'success',
      tables: [{ columns: ['id', 'name'], rows: [[1, 'Asha']] }],
      rowsAffected: 0,
      durationMs: 5,
    };
    const mockReset = vi.fn(async () => ({ status: 'success', tables: [], rowsAffected: 0, durationMs: 1 }) as SqlRunResult);
    const matchingRunner = vi.fn(async () => okResult);

    const { rerender } = render(
      <SqlCodeRunnerPanel
        sql="SELECT id, name FROM students WHERE id = 1;"
        problemId="sql-p01"
        referenceSolution="SELECT id, name FROM students WHERE id = 1;"
        onVerified={onVerified}
        runner={matchingRunner}
        resetter={mockReset}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Verify Query' }));
    await waitFor(() => expect(onVerified).toHaveBeenCalledWith('sql-p01'));
    expect(screen.getByText(/Query output matches expected result!/i)).toBeInTheDocument();

    const mismatchRunner = vi
      .fn()
      .mockResolvedValueOnce({ status: 'success', tables: [{ columns: ['id'], rows: [[1], [2]] }], rowsAffected: 0, durationMs: 4 })
      .mockResolvedValueOnce(okResult);

    rerender(
      <SqlCodeRunnerPanel
        sql="SELECT id FROM students;"
        problemId="sql-p01"
        referenceSolution="SELECT id, name FROM students WHERE id = 1;"
        runner={mismatchRunner}
        resetter={mockReset}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Verify Query' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/Mismatch/i));
  });

  it('PythonTracingPage preserves default loop mode and toggles Custom Code (Live Trace)', () => {
    renderWithApp(<PythonTracingPage />, '/visualize/python-tracing');
    expect(screen.getByText('loop_trace.py')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Custom Code (Live Trace)' }));
    expect(screen.getByRole('textbox', { name: /Your Python Code/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Generate Live Trace' })).toBeInTheDocument();
  });

  it('ComputedTracesPage applies custom input and shows alert on invalid input', () => {
    renderWithApp(<ComputedTracesPage />, '/visualize/computed-traces?sim=avl-tree');
    const input = screen.getByRole('textbox', { name: 'AVL custom keys' });
    fireEvent.change(input, { target: { value: '15, 10, 5, 20' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply Input' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    fireEvent.change(input, { target: { value: '10, 10' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply Input' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/3 to 9 unique integers/i);
  });

  it('CommandPalette opens on Ctrl+K, filters results, and closes on Escape', () => {
    renderWithApp(<CommandPalette />, '/');
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

    const dialog = screen.getByRole('dialog', { name: 'Global command palette' });
    expect(dialog).toBeInTheDocument();

    const searchInput = screen.getByRole('textbox', { name: /Search courses/i });
    fireEvent.change(searchInput, { target: { value: 'PostgreSQL' } });
    expect(screen.getByText(/PostgreSQL Transactions/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Global command palette' })).not.toBeInTheDocument();
  });

  it('StudyStreakCard computes consecutive-day streak accurately from activityDates', () => {
    const today = new Date();
    const d0 = today.toISOString().slice(0, 10);
    const y1 = new Date(today.getTime() - 86400000).toISOString().slice(0, 10);
    const y2 = new Date(today.getTime() - 2 * 86400000).toISOString().slice(0, 10);

    render(<StudyStreakCard activityDates={[d0, y1, y2]} />);
    expect(screen.getByText('3 days')).toBeInTheDocument();
    expect(screen.getByText('3 active days')).toBeInTheDocument();
  });
});
