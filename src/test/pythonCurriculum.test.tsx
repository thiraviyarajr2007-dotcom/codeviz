import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, getCourseStats, QUIZ_QUESTIONS } from '../data/catalog';
import { PYTHON_STUDY_GUIDE } from '../data/studyGuides/python';
import { COURSE_IDS } from '../data/courseIds';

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

describe('Python Visual Course Structure & Integrity', () => {
  const python = COURSES.find((c) => c.slug === 'python')!;

  it('has exactly 11 sections and 28 modules', () => {
    expect(python.sections).toBeDefined();
    expect(python.sections!.length).toBe(11);
    expect(python.modules.length).toBe(28);

    const allSectionModuleIds = python.sections!.flatMap((s) => s.moduleIds);
    expect(new Set(allSectionModuleIds).size).toBe(28);
    expect(allSectionModuleIds.length).toBe(28);
  });

  it('has 97 coding problems (71 core/extra + 26 V2 expansion)', () => {
    const problems = python.codingProblems ?? [];
    expect(problems.length).toBe(97);
    expect(new Set(problems.map((p) => p.id)).size).toBe(97);

    const moduleIds = new Set(python.modules.map((m) => m.id));
    const sectionIds = new Set(python.sections!.map((s) => s.id));
    for (const p of problems) {
      expect(moduleIds.has(p.moduleId)).toBe(true);
      expect(sectionIds.has(p.sectionId)).toBe(true);
    }

    const v2Problems = problems.filter((p) => p.id.startsWith('py-v2-'));
    expect(v2Problems.length).toBe(26);
    for (const p of v2Problems) {
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      const uniqueSampleKeys = new Set(p.samples.map((s) => `${s.input}::${s.output}`));
      expect(uniqueSampleKeys.size).toBeGreaterThanOrEqual(2);
    }
  });

  it('verifies all 22 extra problems have non-duplicate samples, all Python quizzes have valid correctIndex, and study guide covers all 11 sections', () => {
    const extraProblems = (python.codingProblems ?? []).filter((p) => p.id.startsWith('py-ex-'));
    expect(extraProblems.length).toBe(22);
    for (const p of extraProblems) {
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      const uniqueSampleKeys = new Set(p.samples.map((s) => `${s.input}::${s.output}`));
      expect(uniqueSampleKeys.size).toBeGreaterThanOrEqual(2);
    }

    const pythonQuizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === 'python');
    expect(pythonQuizzes.length).toBeGreaterThanOrEqual(40);
    expect(new Set(pythonQuizzes.map((q) => q.id)).size).toBe(pythonQuizzes.length);
    for (const q of pythonQuizzes) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }

    expect(PYTHON_STUDY_GUIDE.sections.length).toBe(11);
  });

  it('ensures every coding problem has required educational fields and 2 samples', () => {
    for (const p of python.codingProblems ?? []) {
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      expect(p.hints.length).toBeGreaterThanOrEqual(1);
      expect(p.visualWalkthrough.length).toBeGreaterThanOrEqual(1);
      expect(p.referenceSolution.trim().length).toBeGreaterThan(5);
      expect(p.edgeCases.length).toBeGreaterThanOrEqual(1);
      expect(p.completionCriteria.trim().length).toBeGreaterThan(5);
    }
  });

  it('ensures every module has rich lesson content, quick check, and problem mapping', () => {
    for (const mod of python.modules) {
      expect(mod.lessons.length).toBeGreaterThanOrEqual(1);
      const primary = mod.lessons[0];
      expect(primary.conceptOneSentence).toBeTruthy();
      expect(primary.whyItMatters).toBeTruthy();
      expect(primary.walkthroughSteps?.length).toBeGreaterThanOrEqual(1);
      expect(primary.commonMistake).toBeDefined();
      expect(primary.quickCheck).toBeDefined();
      expect(primary.quickCheck!.correctIndex).toBeGreaterThanOrEqual(0);
      expect(primary.quickCheck!.correctIndex).toBeLessThan(primary.quickCheck!.options.length);
      expect(primary.problemIds?.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('keeps DSA, C, and SQL courses intact', () => {
    expect(COURSES.map((c) => c.slug)).toEqual([...COURSE_IDS]);
    const dsa = COURSES.find((c) => c.slug === 'dsa')!;
    expect(getCourseStats(dsa, []).totalLessons).toBeGreaterThan(12);
    const nonlinear = COURSES.find(c => c.slug === 'dsa-nonlinear')!;
    expect(getCourseStats(nonlinear, []).totalLessons).toBeGreaterThan(8);
    const ids = [...dsa.modules, ...nonlinear.modules].flatMap(module => module.lessons.map(lesson => lesson.id));
    for (let id = 1; id <= 12; id++) expect(ids).toContain(`dsa-${id}`);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Python Course UI & Interactive Flows', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays all 11 Python sections on /courses/python', async () => {
    await renderRoute('/courses/python');
    expect(screen.getByText(/Section 1 — First Programs and Core Values/i)).toBeInTheDocument();
    expect(screen.getByText(/Section 8 — Recursion, Algorithms, and Testing/i)).toBeInTheDocument();
    expect(screen.getByText(/Section 5 — Functions and Reusable Code/i)).toBeInTheDocument();
    expect(screen.getByText(/Section 6 — Files, Errors, and Comprehensions/i)).toBeInTheDocument();
    expect(screen.getByText(/Section 11 — JSON Event Pipeline Capstone/i)).toBeInTheDocument();
    expect(screen.getByText(/97 coding problems/i)).toBeInTheDocument();
  });

  it('renders interactive simulation, quick check, and honest problem practice in /workspace', async () => {
    await renderRoute('/workspace?course=python&lesson=py-1');
    expect(screen.getByText(/Curated Interactive Simulation/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 \/ 4/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next Simulation Step' }));
    expect(await screen.findByText(/Step 2 \/ 4/, {}, { timeout: 5000 })).toBeInTheDocument();

    // Quick check (open Quick Check tab in progressive disclosure)
    fireEvent.click(screen.getByRole('button', { name: 'Quick Check' }));
    fireEvent.click(screen.getByRole('radio', { name: 'float' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check Quick Answer' }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();

    // Coding problem browser Python sandbox notice & reference solution reveal
    expect(screen.getByText(/Browser Python Sandbox \(Pyodide\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Run Python' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reveal Reference Solution' }));
    expect(screen.getByText(/temp = a/)).toBeInTheDocument();
  });

  it('renders curated recursion call-stack trace on py-10', async () => {
    await renderRoute('/workspace?course=python&lesson=py-10');
    expect(screen.getByRole('heading', { name: /Curated Recursion Call-Stack Trace/i })).toBeInTheDocument();
    expect(screen.getByText(/Step 1 \/ 5/)).toBeInTheDocument();
  });
});
