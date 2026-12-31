import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';
import { DSA_STUDY_GUIDE } from '../data/studyGuides/dsa';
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

describe('DSA Linear Curriculum Integrity', () => {
  const dsaLinear = COURSES.find((c) => c.slug === 'dsa')!;
  const dsaNonlinear = COURSES.find((c) => c.slug === 'dsa-nonlinear')!;

  it('preserves all dsa-1..dsa-12 lesson IDs across Linear + Non-Linear tracks', () => {
    const allIds = [...dsaLinear.modules, ...dsaNonlinear.modules].flatMap((m) => m.lessons.map((l) => l.id));
    for (let i = 1; i <= 12; i++) {
      expect(allIds).toContain(`dsa-${i}`);
    }
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it('has 29 Linear DSA coding problems with unique IDs, valid module/section links, and >= 2 non-duplicate samples', () => {
    const problems = dsaLinear.codingProblems ?? [];
    expect(problems.length).toBe(29);
    expect(new Set(problems.map((p) => p.id)).size).toBe(29);

    const moduleIds = new Set(dsaLinear.modules.map((m) => m.id));
    const sectionIds = new Set(dsaLinear.sections!.map((s) => s.id));
    for (const p of problems) {
      expect(moduleIds.has(p.moduleId)).toBe(true);
      expect(sectionIds.has(p.sectionId)).toBe(true);
      expect(p.samples.length).toBeGreaterThanOrEqual(1);
      expect(p.hints.length).toBeGreaterThanOrEqual(1);
      expect(p.referenceSolution.trim().length).toBeGreaterThan(5);
    }

    const extra = problems.filter((p) => p.id.startsWith('dsa-lin-ex-'));
    expect(extra.length).toBe(14);
    for (const p of extra) {
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      const uniqueKeys = new Set(p.samples.map((s) => `${s.input}::${s.output}`));
      expect(uniqueKeys.size).toBeGreaterThanOrEqual(2);
      expect(p.hints.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has valid Linear DSA quiz questions, expanded study guide, and glossary terms', () => {
    const dsaQuizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === 'dsa');
    expect(dsaQuizzes.length).toBeGreaterThanOrEqual(45);
    expect(new Set(dsaQuizzes.map((q) => q.id)).size).toBe(dsaQuizzes.length);
    for (const q of dsaQuizzes) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }

    expect(DSA_STUDY_GUIDE.sections.length).toBe(6);
    expect(getGlossaryForTrack('dsa').length).toBeGreaterThanOrEqual(15);
  });
});

describe('DSA Linear Syllabus UI', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays updated 29 coding problems count on /courses/dsa', async () => {
    await renderRoute('/courses/dsa');
    expect(screen.getByText(/29 coding problems/i)).toBeInTheDocument();
  });
});
