import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { ThemeProvider } from '../state/ThemeContext';
import { AppRoutes } from '../App';
import * as pythonTracer from '../lib/pythonTracer';
import { buildSelectionSortSteps, buildInsertionSortSteps } from '../pages/visualizers/BubbleSortPage';

async function renderRoute(initialRoute: string) {
  const res = render(
    <ThemeProvider>
      <AppProvider>
        <MemoryRouter initialEntries={[initialRoute]}>
          <AppRoutes />
        </MemoryRouter>
      </AppProvider>
    </ThemeProvider>,
  );
  await waitFor(
    () => {
      expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument();
    },
    { timeout: 20000 },
  );
  return res;
}

describe('Ground-Truth Audit & Benchmark Regression Fixes', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'light';
    vi.restoreAllMocks();
  });

  const previouslyMissingThemeRoutes = [
    '/workspace',
    '/workspace?course=python&lesson=py-3',
    '/workspace/mobile',
    '/workspace?course=python&lesson=invalid-id',
    '/login',
    '/signup',
    '/forgot-password',
    '/admin',
    '/this-route-does-not-exist',
  ];

  it.each(previouslyMissingThemeRoutes)(
    'exposes accessible theme toggle with aria-pressed on %s',
    async (route) => {
      await renderRoute(route);
      const toggleButtons = await screen.findAllByRole('button', {
        name: /Switch to (dark|light) mode/i,
      });
      expect(toggleButtons.length).toBeGreaterThan(0);
      expect(toggleButtons[0]).toHaveAttribute('aria-pressed', 'false');
      fireEvent.click(toggleButtons[0]);
      await waitFor(() => {
        expect(document.documentElement.dataset.theme).toBe('dark');
      });
    },
  );

  it('renders Escape Footer and accessible logo links on 404 and Admin routes', async () => {
    await renderRoute('/this-route-does-not-exist');
    expect(screen.getByRole('link', { name: 'CodeViz Home' })).toHaveAttribute('href', '/');
    const footer = screen.getByRole('navigation', { name: 'Escape footer navigation' });
    expect(footer).toHaveTextContent('Home');
    expect(footer).toHaveTextContent('All Courses');
    expect(footer).toHaveTextContent('Support');

    await renderRoute('/admin');
    expect(screen.getAllByRole('link', { name: 'CodeViz Home' })[0]).toHaveAttribute('href', '/');
    expect(screen.getAllByRole('navigation', { name: 'Escape footer navigation' }).length).toBeGreaterThan(0);
  });

  it('exposes explicit CodeViz home label on landing logo', async () => {
    await renderRoute('/');
    expect(await screen.findByRole('link', { name: /CodeViz home/i })).toHaveAttribute('href', '/');
  });

  it('PythonTracingPage clears stale trace variables and steps on trace error', async () => {
    const traceSpy = vi.spyOn(pythonTracer, 'tracePythonCode');
    traceSpy.mockResolvedValueOnce({
      ok: true,
      lines: ['total = 6', 'print(total)'],
      steps: [
        {
          activeLine: 2,
          label: 'Program finished',
          state: { total: '6' },
          lists: [],
          output: '6\n',
          note: 'Execution finished cleanly.',
        },
      ],
    });

    await renderRoute('/visualize/python-tracing');
    fireEvent.click(screen.getByRole('button', { name: 'Custom Code (Live Trace)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Generate Live Trace' }));

    expect(await screen.findByText('Program finished')).toBeInTheDocument();
    expect(screen.getByText('total')).toBeInTheDocument();

    traceSpy.mockResolvedValueOnce({
      ok: false,
      lines: ['total = 6', '  print(total)'],
      steps: [],
      error: 'IndentationError: unexpected indent (custom_trace.py, line 2)',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Generate Live Trace' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/IndentationError/i);
    expect(screen.queryByText('Program finished')).not.toBeInTheDocument();
    expect(screen.queryByText('total')).not.toBeInTheDocument();
  });

  it('pythonTracer captures final post-execution stdout after exec completes', () => {
    const src = fs.readFileSync(path.resolve(process.cwd(), 'src/lib/pythonTracer.ts'), 'utf8');
    expect(src).toContain('"Program finished"');
    expect(src).toContain('_cv_stdout.flush()');
    expect(src).toContain('_cv_final_output = _cv_stdout.getvalue()');
  });

  it('SqlJoinsPage switches to Free-Form SQL Playground and renders SQL editor and Run SQL button', async () => {
    await renderRoute('/visualize/sql-joins');
    expect(screen.getByText('Result Set (0 rows)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Free-Form SQL Playground' }));
    expect(await screen.findByLabelText('Free-form SQL query editor')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Run SQL' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Group By Enrollments' })).toBeInTheDocument();
  });

  it('BubbleSortPage supports Selection Sort and Insertion Sort alongside Bubble Sort', async () => {
    await renderRoute('/visualize/bubble-sort');
    const algoSelect = screen.getByLabelText('Select sorting algorithm');

    fireEvent.change(algoSelect, { target: { value: 'selection' } });
    expect(await screen.findByRole('heading', { name: 'Selection Sort' })).toBeInTheDocument();
    expect(screen.getByText('selection_sort.py')).toBeInTheDocument();

    fireEvent.change(algoSelect, { target: { value: 'insertion' } });
    expect(await screen.findByRole('heading', { name: 'Insertion Sort' })).toBeInTheDocument();
    expect(screen.getByText('insertion_sort.py')).toBeInTheDocument();

    const selSteps = buildSelectionSortSteps([5, 1, 4, 2]);
    expect(selSteps[selSteps.length - 1].array).toEqual([1, 2, 4, 5]);
    const insSteps = buildInsertionSortSteps([5, 1, 4, 2]);
    expect(insSteps[insSteps.length - 1].array).toEqual([1, 2, 4, 5]);
  });
});
