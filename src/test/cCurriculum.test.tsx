import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';
import { C_POINTERS_STUDY_GUIDE } from '../data/studyGuides/cPointers';
import { getGlossaryForTrack } from '../data/glossary';

async function renderRoute(initialRoute: string) {
  const res = render(
    <AppProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProvider>,
  );
  await waitFor(
    () => {
      expect(screen.queryByText('Loading workspace...')).not.toBeInTheDocument();
    },
    { timeout: 20000 },
  );
  return res;
}

describe('C Systems Curriculum Integrity', () => {
  const cCourse = COURSES.find((c) => c.slug === 'c-pointers')!;

  it('has 28 C coding problems with unique IDs, valid module/section links, and >= 2 non-duplicate extra samples', () => {
    const problems = cCourse.codingProblems ?? [];
    expect(problems.length).toBe(28);
    expect(new Set(problems.map((p) => p.id)).size).toBe(28);

    const moduleIds = new Set(cCourse.modules.map((m) => m.id));
    const sectionIds = new Set(cCourse.sections!.map((s) => s.id));
    for (const p of problems) {
      expect(moduleIds.has(p.moduleId)).toBe(true);
      expect(sectionIds.has(p.sectionId)).toBe(true);
      expect(p.samples.length).toBeGreaterThanOrEqual(1);
      expect(p.hints.length).toBeGreaterThanOrEqual(1);
      expect(p.referenceSolution.trim().length).toBeGreaterThan(5);
    }

    const extra = problems.filter((p) => p.id.startsWith('c-ex-'));
    expect(extra.length).toBe(14);
    for (const p of extra) {
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      const uniqueKeys = new Set(p.samples.map((s) => `${s.input}::${s.output}`));
      expect(uniqueKeys.size).toBeGreaterThanOrEqual(2);
      expect(p.hints.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has valid C quiz questions, expanded study guide, and glossary terms', () => {
    const quizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === 'c-pointers');
    expect(quizzes.length).toBeGreaterThanOrEqual(50);
    expect(new Set(quizzes.map((q) => q.id)).size).toBe(quizzes.length);
    for (const q of quizzes) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }

    expect(C_POINTERS_STUDY_GUIDE.sections.length).toBe(5);
    expect(getGlossaryForTrack('c-pointers').length).toBeGreaterThanOrEqual(15);
  });
});

describe('C Workspace & Syllabus UI', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays updated 28 coding problems count on /courses/c-pointers', async () => {
    await renderRoute('/courses/c-pointers');
    expect(screen.getByText(/28 coding problems/i)).toBeInTheDocument();
  });

  it('renders /workspace?course=c-pointers&lesson=c-8 cleanly with Scratchpad (Not Auto-Evaluated)', async () => {
    await renderRoute('/workspace?course=c-pointers&lesson=c-8');
    expect(screen.getByText(/Scratchpad \(Not Auto-Evaluated\)/i)).toBeInTheDocument();
  });
});
