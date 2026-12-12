import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, getCourseStats } from '../data/catalog';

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

  it('has exactly 8 sections and 25 modules', () => {
    expect(python.sections).toBeDefined();
    expect(python.sections!.length).toBe(8);
    expect(python.modules.length).toBe(25);

    const allSectionModuleIds = python.sections!.flatMap((s) => s.moduleIds);
    expect(new Set(allSectionModuleIds).size).toBe(25);
    expect(allSectionModuleIds.length).toBe(25);
  });

  it('has exactly 40 coding problems: 5 per section and 1-2 per module', () => {
    const problems = python.codingProblems ?? [];
    expect(problems.length).toBe(40);
    expect(new Set(problems.map((p) => p.id)).size).toBe(40);

    for (const sec of python.sections!) {
      const secProblems = problems.filter((p) => p.sectionId === sec.id);
      expect(secProblems.length).toBe(5);
    }

    for (const mod of python.modules) {
      const modProblems = problems.filter((p) => p.moduleId === mod.id);
      expect(modProblems.length).toBeGreaterThanOrEqual(1);
      expect(modProblems.length).toBeLessThanOrEqual(2);
    }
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
    expect(COURSES.map((c) => c.slug)).toEqual(['python', 'dsa', 'c-pointers', 'sql-postgresql']);
    const dsa = COURSES.find((c) => c.slug === 'dsa')!;
    expect(getCourseStats(dsa, []).totalLessons).toBe(12);
    const ids = dsa.modules.flatMap(module => module.lessons.map(lesson => lesson.id));
    for (let id = 1; id <= 12; id++) expect(ids).toContain(`dsa-${id}`);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Python Course UI & Interactive Flows', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays all 8 Python sections on /courses/python', async () => {
    await renderRoute('/courses/python');
    expect(screen.getByText(/Section 1 — Getting Started with Python/i)).toBeInTheDocument();
    expect(screen.getByText(/Section 8 — Applying Python/i)).toBeInTheDocument();
    expect(screen.getByText(/40 coding problems/i)).toBeInTheDocument();
  });

  it('renders interactive simulation, quick check, and honest problem practice in /workspace', async () => {
    await renderRoute('/workspace?course=python&lesson=py-1');
    expect(screen.getByText(/Curated Interactive Simulation/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 \/ 4/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next Simulation Step' }));
    expect(screen.getByText(/Step 2 \/ 4/)).toBeInTheDocument();

    // Quick check (open Quick Check tab in progressive disclosure)
    fireEvent.click(screen.getByRole('button', { name: 'Quick Check' }));
    fireEvent.click(screen.getByRole('radio', { name: 'float' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check Quick Answer' }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();

    // Coding problem honest notice & reference solution reveal
    expect(screen.getByText(/Code Execution Unavailable/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reveal Reference Solution' }));
    expect(screen.getByText(/temp = a/)).toBeInTheDocument();
  });

  it('renders curated recursion call-stack trace on py-10', async () => {
    await renderRoute('/workspace?course=python&lesson=py-10');
    expect(screen.getByText(/Curated Recursion Call-Stack Trace/i)).toBeInTheDocument();
    expect(screen.getByText(/Step 1 \/ 5/)).toBeInTheDocument();
  });
});
