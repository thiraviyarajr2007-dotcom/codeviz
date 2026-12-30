import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import type { PythonRunOptions, PythonRunResult } from '../lib/pythonRunner';

describe('PythonCodeRunnerPanel', () => {
  it('renders idle sandbox state with Run Python button and dark-mode semantic tokens', () => {
    const { container } = render(<PythonCodeRunnerPanel code="print('hello')" />);
    expect(screen.getByRole('button', { name: 'Run Python' })).toBeInTheDocument();
    expect(screen.getByText(/Browser Sandbox · Pyodide/i)).toBeInTheDocument();
    expect(container.firstElementChild?.className).toContain('bg-surface-container-lowest');
  });

  it('transitions through loading/running states and displays stdout on success', async () => {
    let resolveRun!: (r: PythonRunResult) => void;
    const mockRunner = vi.fn((_code: string, opts?: PythonRunOptions) => {
      opts?.onStatusChange?.('running');
      return new Promise<PythonRunResult>((resolve) => {
        resolveRun = resolve;
      });
    });

    render(<PythonCodeRunnerPanel code="print(42)" runner={mockRunner} />);
    fireEvent.click(screen.getByRole('button', { name: 'Run Python' }));

    expect(screen.getByText(/Running\.\.\./i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Stop' })).toBeInTheDocument();

    resolveRun({ status: 'success', stdout: '42\n', stderr: '', durationMs: 18 });

    await waitFor(() => {
      expect(screen.getByText(/Completed in 18ms/i)).toBeInTheDocument();
    });
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear Output' })).toBeInTheDocument();
  });

  it('displays stderr tracebacks in an alert block on Python errors', async () => {
    const mockRunner = vi.fn(async (): Promise<PythonRunResult> => ({
      status: 'error',
      stdout: '',
      stderr: 'ZeroDivisionError: division by zero',
      durationMs: 5,
      error: 'ZeroDivisionError: division by zero',
    }));

    render(<PythonCodeRunnerPanel code="1 / 0" runner={mockRunner} />);
    fireEvent.click(screen.getByRole('button', { name: 'Run Python' }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('ZeroDivisionError: division by zero');
    });
    expect(screen.getByRole('status')).toHaveTextContent('Error');
  });

  it('displays timeout status and message when execution exceeds 5s limit', async () => {
    const mockRunner = vi.fn(async (): Promise<PythonRunResult> => ({
      status: 'timeout',
      stdout: '',
      stderr: 'Execution timed out after 5s. Check for infinite loops.',
      durationMs: 5000,
      error: 'Execution timed out.',
    }));

    render(<PythonCodeRunnerPanel code="while True: pass" runner={mockRunner} />);
    fireEvent.click(screen.getByRole('button', { name: 'Run Python' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Timed out (5s)');
    });
    expect(screen.getByRole('alert')).toHaveTextContent(/infinite loops/i);
  });

  it('supports running with sample input and shows expected sample output', async () => {
    const mockRunner = vi.fn(async (_code: string, opts?: PythonRunOptions): Promise<PythonRunResult> => ({
      status: 'success',
      stdout: `echo:${opts?.stdin}\n`,
      stderr: '',
      durationMs: 12,
    }));

    render(
      <PythonCodeRunnerPanel
        code="print('echo:' + input())"
        samples={[{ input: 'abc', output: 'echo:abc', explanation: 'Echoes input' }]}
        runner={mockRunner}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Run with Sample Input' }));

    await waitFor(() => {
      expect(screen.getByText(/Expected Sample Output:/i)).toBeInTheDocument();
    });
    expect(mockRunner).toHaveBeenCalledWith("print('echo:' + input())", expect.objectContaining({ stdin: 'abc' }));
  });
});
