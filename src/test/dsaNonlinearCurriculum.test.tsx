import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';
import { DSA_NONLINEAR_STUDY_GUIDE } from '../data/studyGuides/dsaNonlinear';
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

describe('DSA Non-Linear Curriculum Integrity', () => {
  const nonlinear = COURSES.find((c) => c.slug === 'dsa-nonlinear')!;

  it('keeps visualizerRoute pointing to binary-trees-graph-traversal', () => {
    expect(nonlinear.visualizerRoute).toBe('/visualize/binary-trees-graph-traversal');
  });

  it('has 25 Non-Linear DSA coding problems with unique IDs, valid module/section links, and >= 2 non-duplicate extra samples', () => {
    const problems = nonlinear.codingProblems ?? [];
    expect(problems.length).toBe(25);
    expect(new Set(problems.map((p) => p.id)).size).toBe(25);

    const moduleIds = new Set(nonlinear.modules.map((m) => m.id));
    const sectionIds = new Set(nonlinear.sections!.map((s) => s.id));
    for (const p of problems) {
      expect(moduleIds.has(p.moduleId)).toBe(true);
      expect(sectionIds.has(p.sectionId)).toBe(true);
      expect(p.samples.length).toBeGreaterThanOrEqual(1);
      expect(p.hints.length).toBeGreaterThanOrEqual(1);
      expect(p.referenceSolution.trim().length).toBeGreaterThan(5);
    }

    const extra = problems.filter((p) => p.id.startsWith('dsa-nl-ex-'));
    expect(extra.length).toBe(14);
    for (const p of extra) {
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      const uniqueKeys = new Set(p.samples.map((s) => `${s.input}::${s.output}`));
      expect(uniqueKeys.size).toBeGreaterThanOrEqual(2);
      expect(p.hints.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has valid Non-Linear DSA quiz questions, expanded study guide, and glossary terms', () => {
    const quizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === 'dsa-nonlinear');
    expect(quizzes.length).toBeGreaterThanOrEqual(35);
    expect(new Set(quizzes.map((q) => q.id)).size).toBe(quizzes.length);
    for (const q of quizzes) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }

    expect(DSA_NONLINEAR_STUDY_GUIDE.sections.length).toBe(6);
    expect(getGlossaryForTrack('dsa-nonlinear').length).toBeGreaterThanOrEqual(15);
  });
});

describe('DSA Non-Linear Syllabus UI', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays updated 25 coding problems count on /courses/dsa-nonlinear', async () => {
    await renderRoute('/courses/dsa-nonlinear');
    expect(screen.getByText(/25 coding problems/i)).toBeInTheDocument();
  });
});
