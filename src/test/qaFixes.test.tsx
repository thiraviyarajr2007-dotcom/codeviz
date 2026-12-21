import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { TraceEngineViewer } from '../components/TraceEngineViewer';
import type { LessonVisualSpec } from '../data/curriculumTypes';

async function renderRoute(initialRoute: string) {
  const res = render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>
  );
  await waitFor(
    () => {
      expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument();
    },
    { timeout: 20000 }
  );
  return res;
}

describe('Verified QA Fixes & Regression Suite', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('includes vercel.json SPA rewrite configuration', () => {
    const raw = fs.readFileSync(path.resolve(process.cwd(), 'vercel.json'), 'utf8');
    const parsed = JSON.parse(raw) as { rewrites: { source: string; destination: string }[] };
    expect(parsed.rewrites[0].destination).toBe('/index.html');
    const route = new RegExp(`^${parsed.rewrites[0].source}$`);
    for (const pathname of ['/courses', '/workspace/mobile', '/admin/courses', '/unknown']) expect(route.test(pathname)).toBe(true);
    for (const pathname of ['/api', '/api/auth/callback', '/assets/main.js', '/missing.js']) expect(route.test(pathname)).toBe(false);
  });

  it('shows accurate PostgreSQL MVCC visibility on Step 3 (only v2 visible under READ COMMITTED)', async () => {
    await renderRoute('/visualize/postgresql');
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    expect(screen.getByText('Step 3 / 3')).toBeInTheDocument();
    expect(screen.getByText('No (superseded by v2)')).toBeInTheDocument();
    expect(screen.getByText('Yes ($350)')).toBeInTheDocument();
  });

  it('renders B-Tree SVG with parent-child edges in PostgreSQL visualizer', async () => {
    await renderRoute('/visualize/postgresql');
    fireEvent.click(screen.getByRole('button', { name: 'B-Tree Index' }));
    const svg = screen.getByRole('img', { name: /B-Tree index lookup diagram/i });
    expect(svg.querySelectorAll('line').length).toBeGreaterThanOrEqual(3);
  });

  it('keeps Stack/Queue/Linked List stepper, manual ops, and mode switches synchronized', async () => {
    await renderRoute('/visualize/stack-queue-linked-list');

    // Stepper updates canvas
    expect(screen.getByText('Step 1 / 3')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next Step' }));
    expect(screen.getByText('Step 2 / 3')).toBeInTheDocument();
    expect(screen.getByText('52')).toBeInTheDocument();

    // Reset and push 77 manually; code panel should show 77 even after next input advances
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    fireEvent.change(screen.getByLabelText('Next node value'), { target: { value: '77' } });
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));
    expect(screen.getAllByText(/stack\.append\(77\)/).length).toBeGreaterThanOrEqual(2);

    // Mode switch resets step & explanation cleanly
    fireEvent.click(screen.getByRole('button', { name: 'Queue' }));
    expect(screen.getByText('Step 1 / 3')).toBeInTheDocument();
    expect(screen.getByText(/Initialized Queue \(FIFO\)/i)).toBeInTheDocument();
  });

  it('exposes all 7 standalone visualizers including PostgreSQL on Landing Page', async () => {
    await renderRoute('/');
    await waitFor(() => expect(screen.getByRole('heading', { name: /Visual curriculum/i })).toBeInTheDocument(), { timeout: 5000 });
    expect(screen.getByText(/^5 free courses.*visual labs/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /PostgreSQL Transactions & Indexes/i })).toHaveAttribute(
      'href',
      '/visualize/postgresql'
    );
    expect(screen.getByRole('link', { name: /SQL Joins & Relational Tables/i })).toHaveAttribute(
      'href',
      '/visualize/sql-joins'
    );
  });

  it('aligns BrandLogo accessible label with destination route', async () => {
    await renderRoute('/visualize/bubble-sort');
    expect(screen.getByRole('link', { name: 'CodeViz Dashboard' })).toHaveAttribute('href', '/dashboard');
    expect(screen.getByText('Input-Driven Simulation')).toBeInTheDocument();

    const input = screen.getByLabelText('Custom array values');
    fireEvent.change(input, { target: { value: '9, 2, 7' } });
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(screen.getByText(/Start Bubble Sort on \[9, 2, 7\]/i)).toBeInTheDocument();
  });

  it('provides Desktop View wayfinding from mobile workspace', async () => {
    await renderRoute('/workspace/mobile');
    expect(screen.getByRole('link', { name: 'Desktop View' })).toHaveAttribute(
      'href',
      '/workspace?course=dsa&lesson=dsa-6'
    );
  });

  it('renders Added, Changed, and Removed badges in TraceEngineViewer on step transitions', () => {
    const spec: LessonVisualSpec = {
      mode: 'simulation',
      title: 'Diff Badge Test',
      caption: 'Verifies Added/Changed/Removed state transitions.',
      steps: [
        {
          label: 'Initial',
          state: { count: '1', temp: 'old' },
          note: 'Step 1',
        },
        {
          label: 'Transition',
          state: { count: '2', next: 'new' },
          note: 'Step 2',
        },
      ],
    };

    render(
      <TraceEngineViewer
        visualSpec={spec}
        simIdx={1}
        simSpeed={1}
        simPlaying={false}
        onStepChange={() => {}}
        onSpeedChange={() => {}}
        onTogglePlay={() => {}}
        onReset={() => {}}
      />
    );

    expect(screen.getByText('Changed')).toBeInTheDocument();
    expect(screen.getByText('Added')).toBeInTheDocument();
    expect(screen.getByText('Removed')).toBeInTheDocument();
    expect(screen.getByText('removed')).toBeInTheDocument();
  });

  it('shows an honest unavailable notice in LessonWorkspacePage for invalid ?lesson=bad-id', async () => {
    await renderRoute('/workspace?course=python&lesson=bad-id');
    expect(screen.getByRole('heading', { level: 1, name: 'Lesson not found' })).toBeInTheDocument();
    expect(screen.getByText(/"bad-id" is not a lesson in the/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Browse Python Programming/i })).toHaveAttribute(
      'href',
      '/courses/python'
    );
  });

  it('persists scratchpad draftCode across problem switches and resets with Reset to Starter Code', async () => {
    await renderRoute('/workspace?course=sql-postgresql&lesson=sql-8');
    const editor = screen.getByLabelText(/Scratchpad \(Not Auto-Evaluated\)/i) as HTMLTextAreaElement;
    const starterProblem1 = editor.value;

    fireEvent.change(editor, { target: { value: '-- custom draft for sql-prob-3' } });
    expect(localStorage.getItem('codeviz_draft_sql-prob-3')).toBe('-- custom draft for sql-prob-3');

    fireEvent.click(screen.getByRole('button', { name: 'Problem 2' }));
    expect(editor.value).not.toBe('-- custom draft for sql-prob-3');

    fireEvent.click(screen.getByRole('button', { name: 'Problem 1' }));
    expect(editor.value).toBe('-- custom draft for sql-prob-3');

    fireEvent.click(screen.getByRole('button', { name: 'Reset to Starter Code' }));
    expect(editor.value).toBe(starterProblem1);
    expect(localStorage.getItem('codeviz_draft_sql-prob-3')).toBeNull();
  });
});
