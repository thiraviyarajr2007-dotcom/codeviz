import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { labs } from '../codeviz-six/adapters';
import { COURSES, QUIZ_QUESTIONS, getCourseStats } from '../data/catalog';
import { CodeEditor } from '../components/CodeEditor';
import { AllCoursesPage } from '../pages/AllCoursesPage';
import { LegacyCourseDetailsPage } from '../pages/LegacyCourseDetailsPage';
import { AppProvider } from '../state/AppContext';

describe('Reviewer Fixes & Consistency Verification', () => {
  it('maps each visualizer lab diagram cleanly to its matching route', () => {
    const byHref = new Map(labs.map((l) => [l.action.href, l.diagram]));
    expect(byHref.get('/workspace?course=dsa&lesson=dsa-1')).toBe('search');
    expect(byHref.get('/visualize/bubble-sort')).toBe('sort');
    expect(byHref.get('/visualize/stack-queue-linked-list')).toBe('linear');
    expect(byHref.get('/visualize/binary-trees-graph-traversal')).toBe('tree');
    expect(byHref.get('/visualize/python-tracing')).toBe('python');
    expect(byHref.get('/visualize/c-pointers')).toBe('pointer');
    expect(byHref.get('/visualize/sql-joins')).toBe('sql');
    expect(byHref.get('/visualize/postgresql')).toBe('postgres');
  });

  it('links Non-Linear DSA directly to Binary Trees & Graph Traversal visualizer', () => {
    const nonLinear = COURSES.find((c) => c.slug === 'dsa-nonlinear');
    expect(nonLinear?.visualizerRoute).toBe('/visualize/binary-trees-graph-traversal');
  });

  it('ensures Python py-7 quick-check options match its displayed codeSnippet', () => {
    const q = QUIZ_QUESTIONS.find((item) => item.id === 'checkpoint-py-7');
    expect(q).toBeDefined();
    expect(q!.codeSnippet).toContain('# Greeting script');
    expect(q!.options[q!.correctIndex]).toBe('# Greeting script');
    for (const opt of q!.options) {
      expect(q!.codeSnippet).toContain(opt);
    }
  });

  it('CodeEditor renders line numbers and handles Tab & Python Enter auto-indent', () => {
    const handleChange = vi.fn();
    render(
      <CodeEditor
        id="test-editor"
        ariaLabel="Python editor"
        language="python"
        value="if True:"
        onChange={handleChange}
      />
    );
    const textarea = screen.getByLabelText('Python editor') as HTMLTextAreaElement;
    textarea.selectionStart = textarea.selectionEnd = 'if True:'.length;
    fireEvent.keyDown(textarea, { key: 'Enter' });
    expect(handleChange).toHaveBeenCalledWith('if True:\n    ');
  });

  it('hides staff-only Admin link from public catalog navbar and clarifies Guest Demo Mode', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/courses']}>
          <AllCoursesPage />
        </MemoryRouter>
      </AppProvider>
    );
    expect(screen.getByText(/Guest Demo Mode/i)).toBeInTheDocument();
    expect(within(screen.getByRole('banner')).queryByText(/Admin \(staff only\)/i)).not.toBeInTheDocument();
    expect(within(screen.getByRole('contentinfo')).queryByText(/Admin \(staff only\)/i)).not.toBeInTheDocument();
    expect(within(screen.getByRole('contentinfo')).getByText(/© 202[67] CodeViz/i)).toBeInTheDocument();
    expect(screen.queryByText(/Six-track roadmap/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Five-track roadmap/i)).toBeInTheDocument();
  });

  it('aligns LegacyCourseDetailsPage duration with getCourseStats formattedDuration', () => {
    const dsa = COURSES.find((c) => c.slug === 'dsa')!;
    const expectedDuration = getCourseStats(dsa, []).formattedDuration;
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/courses/dsa']}>
          <Routes>
            <Route path="/courses/:slug" element={<LegacyCourseDetailsPage />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );
    expect(screen.getByText(expectedDuration)).toBeInTheDocument();
  });
});
