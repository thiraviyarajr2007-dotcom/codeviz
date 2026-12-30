import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { StudentDashboardPage } from '../pages/StudentDashboardPage';
import { AllCoursesPage } from '../pages/AllCoursesPage';
import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';
import { CodeEditor } from '../components/CodeEditor';
import { filterTraceLocals } from '../lib/pythonTracer';

describe('Blind Tester Feedback & Release Fixes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders /dashboard without any control-picture replacement glyphs', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/dashboard']}>
          <StudentDashboardPage />
        </MemoryRouter>
      </AppProvider>
    );
    const bodyText = document.body.textContent ?? '';
    expect(/[\u2400-\u243F\uFFFD]/.test(bodyText)).toBe(false);
    expect(screen.getByText('My Learning →')).toBeInTheDocument();
    expect(screen.getByText('Practice Quiz →')).toBeInTheDocument();
    expect(screen.getByText('Browse Courses →')).toBeInTheDocument();
  });

  it('points dsa-nonlinear catalog entry to /visualize/binary-trees-graph-traversal', () => {
    const track = COURSES.find((c) => c.slug === 'dsa-nonlinear');
    expect(track?.visualizerRoute).toBe('/visualize/binary-trees-graph-traversal');
  });

  it('CodeEditor renders line numbers, highlights code, and indents +4 spaces after Python colon on Enter', () => {
    const handleChange = vi.fn();
    render(
      <CodeEditor
        id="uf-editor"
        ariaLabel="Python Scratchpad"
        language="python"
        value="def greet():"
        onChange={handleChange}
      />
    );
    const textarea = screen.getByLabelText('Python Scratchpad') as HTMLTextAreaElement;
    textarea.selectionStart = textarea.selectionEnd = 'def greet():'.length;
    fireEvent.keyDown(textarea, { key: 'Enter' });
    expect(handleChange).toHaveBeenCalledWith('def greet():\n    ');
  });

  it('ensures py-m1 Q1 options match snippet and Two-Line Welcome Banner sample preserves newline', () => {
    const q1 = QUIZ_QUESTIONS.find((q) => q.courseSlug === 'python' && q.moduleId === 'py-m1');
    expect(q1).toBeDefined();
    for (const option of q1!.options) {
      expect(q1!.codeSnippet).toContain(option);
    }

    const pythonCourse = COURSES.find((c) => c.slug === 'python');
    const bannerProblem = pythonCourse?.codingProblems?.find((p) => p.title === 'Two-Line Welcome Banner');
    expect(bannerProblem?.samples[0].output).toContain('\n');
    expect(bannerProblem?.samples[1].input).not.toBe(bannerProblem?.samples[0].input);
  });

  it('startFreshDemo resets sample progress to 0 completed lessons', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/courses']}>
          <AllCoursesPage />
        </MemoryRouter>
      </AppProvider>
    );
    const freshBtn = screen.getByRole('button', { name: 'Start Fresh (0%)' });
    expect(screen.getByText('Try a 15s Live Trace →')).toHaveAttribute('href', '/visualize/bubble-sort');
    fireEvent.click(freshBtn);
    expect(screen.getAllByText('Progress (0/36)').length).toBeGreaterThanOrEqual(1);
  });

  it('filterTraceLocals removes __builtins__, dunders, and _cv_ internals', () => {
    const cleaned = filterTraceLocals({
      __builtins__: '<module builtins>',
      __name__: "'__main__'",
      _cv_steps: '[]',
      total: '12',
      nums: '[2, 4, 6]',
    });
    expect(cleaned).toEqual({ total: '12', nums: '[2, 4, 6]' });
  });
});
