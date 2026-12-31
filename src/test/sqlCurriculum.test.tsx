import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, QUIZ_QUESTIONS } from '../data/catalog';
import { SQL_POSTGRESQL_STUDY_GUIDE } from '../data/studyGuides/sqlPostgresql';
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

describe('SQL & PostgreSQL Curriculum Integrity', () => {
  const sqlCourse = COURSES.find((c) => c.slug === 'sql-postgresql')!;

  it('has 39 SQL coding problems with unique IDs, valid module/section links, and >= 2 non-duplicate samples', () => {
    const problems = sqlCourse.codingProblems ?? [];
    expect(problems.length).toBe(39);
    expect(new Set(problems.map((p) => p.id)).size).toBe(39);

    const moduleIds = new Set(sqlCourse.modules.map((m) => m.id));
    const sectionIds = new Set(sqlCourse.sections!.map((s) => s.id));
    for (const p of problems) {
      expect(moduleIds.has(p.moduleId)).toBe(true);
      expect(sectionIds.has(p.sectionId)).toBe(true);
      expect(p.samples.length).toBeGreaterThanOrEqual(2);
      expect(p.hints.length).toBeGreaterThanOrEqual(1);
      expect(p.referenceSolution.trim().length).toBeGreaterThan(5);
    }

    const extra = problems.filter((p) => p.id.startsWith('sql-ex-'));
    expect(extra.length).toBe(12);
    for (const p of extra) {
      const uniqueKeys = new Set(p.samples.map((s) => `${s.input}::${s.output}`));
      expect(uniqueKeys.size).toBeGreaterThanOrEqual(2);
      expect(p.hints.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('has valid SQL quiz questions, expanded study guide, and glossary terms', () => {
    const sqlQuizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === 'sql-postgresql');
    expect(sqlQuizzes.length).toBeGreaterThanOrEqual(40);
    expect(new Set(sqlQuizzes.map((q) => q.id)).size).toBe(sqlQuizzes.length);
    for (const q of sqlQuizzes) {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }

    expect(SQL_POSTGRESQL_STUDY_GUIDE.sections.length).toBe(6);
    expect(getGlossaryForTrack('sql-postgresql').length).toBeGreaterThanOrEqual(15);
  });
});

describe('SQL Workspace & Syllabus UI', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('displays updated 39 coding problems count on /courses/sql-postgresql', async () => {
    await renderRoute('/courses/sql-postgresql');
    expect(screen.getByText(/39 coding problems/i)).toBeInTheDocument();
  });

  it('renders SqlCodeRunnerPanel cleanly on /workspace?course=sql-postgresql&lesson=sql-1', async () => {
    await renderRoute('/workspace?course=sql-postgresql&lesson=sql-1');
    expect(screen.getByText(/Browser SQL Sandbox \(SQLite WASM\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Run SQL' })).toBeInTheDocument();
  });

  it('renders SqlCodeRunnerPanel cleanly on /workspace?course=sql-postgresql&lesson=sql-8', async () => {
    await renderRoute('/workspace?course=sql-postgresql&lesson=sql-8');
    expect(screen.getByText(/Browser SQL Sandbox \(SQLite WASM\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Run SQL' })).toBeInTheDocument();
  });
});
