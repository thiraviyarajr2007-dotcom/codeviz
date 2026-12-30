import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { ThemeProvider } from '../state/ThemeContext';
import { StudentProfileProgressPage } from '../pages/StudentProfileProgressPage';
import { PythonCodeRunnerPanel } from '../components/PythonCodeRunnerPanel';
import { VisualizerShell } from '../components/VisualizerShell';
import { SqlJoinsPage } from '../pages/visualizers/SqlJoinsPage';
import { BinaryTreesGraphPage } from '../pages/visualizers/BinaryTreesGraphPage';
import { CommandPalette } from '../components/CommandPalette';
import { VISUALIZER_LINKS } from '../data/catalog';
import type { PythonRunResult } from '../lib/pythonRunner';

describe('Three-Reviewer Consolidated Verification', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('StudentProfileProgressPage renders Daily Study Streak exactly once', () => {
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
  });

  it('PythonCodeRunnerPanel hides stale traceback by default on code change and displays beginner hint for IndentationError', async () => {
    const runner = vi.fn(async (): Promise<PythonRunResult> => ({
      status: 'error',
      stdout: '',
      stderr: "IndentationError: expected an indented block after 'if' statement on line 1",
      durationMs: 9,
    }));

    const { rerender } = render(
      <PythonCodeRunnerPanel code={"if True:\nprint(1)"} runner={runner} />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Run Python' }));
    await waitFor(() =>
      expect(screen.getByText(/Indentation error: Python expected consistent indentation/i)).toBeInTheDocument()
    );

    rerender(<PythonCodeRunnerPanel code={'print("updated")'} runner={runner} />);
    expect(screen.getByText(/Not run for current code/i)).toBeInTheDocument();
    expect(screen.queryByText(/Indentation error: Python expected consistent indentation/i)).not.toBeInTheDocument();
    expect(screen.getByText(/View previous run output/i)).toBeInTheDocument();
  });

  it('VisualizerShell handles ArrowRight, ArrowLeft, and Space shortcuts on window while ignoring inputs', () => {
    const onStepChange = vi.fn();
    const onTogglePlay = vi.fn();

    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/bubble-sort']}>
          <VisualizerShell
            title="Shortcut Test"
            trackLabel="DSA"
            filename="test.py"
            stepIndex={1}
            totalSteps={4}
            playing={false}
            speed={1}
            onStepChange={onStepChange}
            onTogglePlay={onTogglePlay}
            onReset={vi.fn()}
            onSpeedChange={vi.fn()}
            codeLines={['a = 1', 'b = 2']}
            activeLine={1}
            explanation="Step"
            extraControls={<input aria-label="Custom test input" />}
          >
            <div>Canvas</div>
          </VisualizerShell>
        </MemoryRouter>
      </ThemeProvider>
    );

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(onStepChange).toHaveBeenCalledWith(2);

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(onStepChange).toHaveBeenCalledWith(0);

    fireEvent.keyDown(window, { key: ' ' });
    expect(onTogglePlay).toHaveBeenCalledTimes(1);

    const input = screen.getByLabelText('Custom test input');
    fireEvent.keyDown(input, { key: 'ArrowRight' });
    expect(onStepChange).toHaveBeenCalledTimes(2);
  });

  it('SqlJoinsPage rejects duplicate student IDs with role="alert"', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/sql-joins']}>
          <SqlJoinsPage />
        </MemoryRouter>
      </ThemeProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Edit Sandbox Rows' }));
    fireEvent.change(screen.getByLabelText('New student id'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Add Student' }));
    expect(screen.getByRole('alert')).toHaveTextContent(/already exists/i);
  });

  it('BinaryTreesGraphPage supports In-order, Post-order, Graph BFS and renders distinct skewed vs balanced SVG coords', () => {
    const { container } = render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/visualize/binary-trees-graph-traversal']}>
          <BinaryTreesGraphPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    const balancedRootX = container.querySelector('circle')?.getAttribute('cx');
    fireEvent.change(screen.getByLabelText('Tree Preset'), { target: { value: 'left-skewed' } });
    const skewedRootX = container.querySelector('circle')?.getAttribute('cx');
    expect(skewedRootX).not.toBe(balancedRootX);

    expect(screen.getByRole('button', { name: 'DFS (In-order)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'DFS (Post-order)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Graph BFS' })).toBeInTheDocument();
  });

  it('CommandPalette lists all 9 visualizers when opened', () => {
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
});
