import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../state/AppContext';
import { AppRoutes } from '../App';
import { COURSES, QUIZ_QUESTIONS, getCourseStats, getOrderedCourseLessons } from '../data/catalog';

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

describe('Curriculum Data Integrity', () => {
  it('has unique course slugs, module IDs, and lesson IDs', () => {
    const slugs = COURSES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    const moduleIds = COURSES.flatMap((c) => c.modules.map((m) => m.id));
    expect(new Set(moduleIds).size).toBe(moduleIds.length);

    const lessonIds = COURSES.flatMap((c) => getOrderedCourseLessons(c).map((l) => l.id));
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
  });

  it('ensures every lesson references its own course and module and valid routes', () => {
    const validBaseRoutes = new Set([
      '/workspace',
      '/practice',
      '/visualize/bubble-sort',
      '/visualize/stack-queue-linked-list',
      '/visualize/binary-trees-graph-traversal',
      '/visualize/python-tracing',
      '/visualize/c-pointers',
      '/visualize/sql-joins',
      '/visualize/postgresql',
    ]);

    for (const course of COURSES) {
      for (const mod of course.modules) {
        expect(mod.courseSlug).toBe(course.slug);
        for (const lesson of mod.lessons) {
          expect(lesson.courseSlug).toBe(course.slug);
          expect(lesson.moduleId).toBe(mod.id);
          expect(lesson.durationMinutes).toBeGreaterThan(0);
          if (lesson.availability === 'planned') {
            expect(lesson.route).toBeUndefined();
          } else {
            expect(lesson.route).toBeTruthy();
            const base = lesson.route!.split('?')[0];
            expect(validBaseRoutes.has(base)).toBe(true);
          }
          if (lesson.visualizerRoute) {
            expect(validBaseRoutes.has(lesson.visualizerRoute)).toBe(true);
          }
        }
      }
    }
  });

  it('validates all quiz questions map to existing courses/modules and valid options', () => {
    const qIds = QUIZ_QUESTIONS.map((q) => q.id);
    expect(new Set(qIds).size).toBe(qIds.length);

    for (const q of QUIZ_QUESTIONS) {
      const course = COURSES.find((c) => c.slug === q.courseSlug);
      expect(course).toBeDefined();
      const mod = course?.modules.find((m) => m.id === q.moduleId);
      expect(mod).toBeDefined();
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
    }
  });

  it('excludes planned lessons from completable counts and progress percentage', () => {
    const cPointers = COURSES.find((c) => c.slug === 'c-pointers')!;
    const lastModuleIdx = cPointers.modules.length - 1;
    const courseWithPlanned = {
      ...cPointers,
      modules: cPointers.modules.map((m, idx) =>
        idx !== lastModuleIdx
          ? m
          : {
              ...m,
              lessons: m.lessons.map((l, lIdx) =>
                lIdx === m.lessons.length - 1 ? { ...l, availability: 'planned' as const, route: undefined } : l
              ),
            }
      ),
    };
    const plannedId = courseWithPlanned.modules[lastModuleIdx].lessons.slice(-1)[0].id;
    const statsWithPlannedId = getCourseStats(courseWithPlanned, ['c-1', plannedId]);
    expect(statsWithPlannedId.plannedLessons).toBe(1);
    expect(statsWithPlannedId.completedCount).toBe(1);
  });
});

describe('Course Learning Flows', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('gives each course five Basic sections and assigns every lesson once in level order', () => {
    const levelOrder = ['Basic', 'Medium', 'High', 'Extra High'];
    for (const course of COURSES) {
      const sections = course.sections ?? [];
      expect(sections.filter((section) => section.level === 'Basic')).toHaveLength(5);
      expect(sections.length).toBeGreaterThan(5);
      expect(sections.every((section) => section.level && section.lessonIds?.length)).toBe(true);
      const assigned = sections.flatMap((section) => section.lessonIds ?? []);
      const lessons = getOrderedCourseLessons(course).map((lesson) => lesson.id);
      expect(new Set(assigned).size).toBe(lessons.length);
      expect([...assigned].sort()).toEqual([...lessons].sort());
      const order = sections.map((section) => levelOrder.indexOf(section.level ?? ''));
      expect(order.every((rank, index) => index === 0 || rank >= order[index - 1])).toBe(true);
      for (const lesson of getOrderedCourseLessons(course)) {
        expect(sections.find((section) => section.lessonIds?.includes(lesson.id))?.id).toBe(lesson.sectionId);
      }
      for (const problem of course.codingProblems ?? []) {
        expect(sections.some((section) => section.id === problem.sectionId)).toBe(true);
      }
    }
  });
  it('aligns table headers with rendered cells', () => {
    for (const lesson of COURSES.flatMap(getOrderedCourseLessons)) {
      const spec = lesson.visualSpec;
      if (!spec?.headers) continue;
      for (const row of spec.rows ?? []) {
        expect(spec.headers.length, lesson.id).toBe(row.middle === undefined ? 2 : 3);
      }
    }
  });

  it('rejects unknown course slugs', async () => {
    await renderRoute('/courses/no-such-course');
    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });

  it('opens a legacy nonlinear link in its new course', async () => {
    const course = COURSES.find(c => c.slug === 'dsa-nonlinear')!;
    const lesson = getOrderedCourseLessons(course)[0];
    await renderRoute('/workspace?course=dsa&lesson=' + lesson.id);
    expect(await screen.findByRole('heading', { name: lesson.title })).toBeInTheDocument();
  });

  it.each(['python', 'dsa', 'dsa-nonlinear', 'c-pointers', 'sql-postgresql'])(
    'renders course details for %s and disables planned lesson checkboxes',
    async (slug) => {
      await renderRoute(`/courses/${slug}`);
      const course = COURSES.find((c) => c.slug === slug)!;
      expect(screen.getByRole('heading', { name: course.title })).toBeInTheDocument();

      // Expand all modules
      course.modules.forEach((mod) => {
        const escaped = mod.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const buttons = screen.getAllByRole('button', { name: new RegExp(escaped, 'i') });
        for (const btn of buttons) if (btn.getAttribute('aria-expanded') === 'false') {
          fireEvent.click(btn);
        }
      });

      const plannedLessons = getOrderedCourseLessons(course).filter((l) => l.availability === 'planned');
      for (const pl of plannedLessons) {
        const escaped = pl.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const checkbox = screen.getByLabelText(new RegExp(escaped, 'i')) as HTMLInputElement;
        expect(checkbox).toBeDisabled();
      }
    }
  );

  it('opens course-specific lessons in LessonWorkspace with working Prev/Next navigation', async () => {
    await renderRoute('/workspace?course=python&lesson=py-3');
    expect(screen.getByRole('heading', { level: 1, name: /List Mutation vs Rebinding/i })).toBeInTheDocument();
    expect(screen.getByText(/Module 14: Scope, References, and Mutation/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Next Lesson/i })).toHaveAttribute(
      'href',
      '/workspace?course=python&lesson=py-19'
    );
  });

  it('filters PracticeQuiz by course query parameter', async () => {
    await renderRoute('/practice?course=c-pointers');
    expect(screen.getByText(`Question 1 of ${QUIZ_QUESTIONS.filter(q => q.courseSlug === 'c-pointers').length}`)).toBeInTheDocument();
    expect(screen.getByText(/What does \*ptr evaluate to/i)).toBeInTheDocument();
  });

  it('includes sections, coding problems, and visualSpec across all 5 courses', () => {
    for (const course of COURSES) {
      expect(course.sections && course.sections.length > 0).toBe(true);
      expect(course.codingProblems && course.codingProblems.length > 0).toBe(true);
      const lessonsWithVisual = getOrderedCourseLessons(course).filter((l) => Boolean(l.visualSpec));
      expect(lessonsWithVisual.length).toBeGreaterThan(0);
    }
  });

  it('steps through C Pointers simulation with changed-value highlighting in /workspace', async () => {
    await renderRoute('/workspace?course=c-pointers&lesson=c-1');
    expect(screen.getByText(/Pointer Indirection Trace/i)).toBeInTheDocument();
    expect(screen.getByText(/Curated Interactive Simulation/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next Simulation Step/i }));
    expect(screen.getByText(/Bind p = &x \(Step 2 \/ 3\)/i)).toBeInTheDocument();
    expect(screen.getByText('Changed')).toBeInTheDocument();
  });

  it('marks c-8 and sql-6 as available with visualSpec and opens them in /workspace', async () => {
    const cPointers = COURSES.find((c) => c.slug === 'c-pointers')!;
    const c8 = getOrderedCourseLessons(cPointers).find((l) => l.id === 'c-8')!;
    expect(c8).toBeDefined();
    expect(c8.availability).toBe('available');
    expect(c8.visualSpec).toBeDefined();
    expect(c8.route).toBe('/workspace?course=c-pointers&lesson=c-8');

    const sqlCourse = COURSES.find((c) => c.slug === 'sql-postgresql')!;
    const sql6 = getOrderedCourseLessons(sqlCourse).find((l) => l.id === 'sql-6')!;
    expect(sql6).toBeDefined();
    expect(sql6.availability).toBe('available');
    expect(sql6.visualSpec).toBeDefined();
    expect(sql6.route).toBe('/workspace?course=sql-postgresql&lesson=sql-6');

    const firstRender = await renderRoute('/workspace?course=c-pointers&lesson=c-8');
    expect(screen.getByRole('heading', { level: 1, name: c8.title })).toBeInTheDocument();
    expect(screen.getByText(c8.visualSpec!.title)).toBeInTheDocument();
    firstRender.unmount();

    await renderRoute('/workspace?course=sql-postgresql&lesson=sql-6');
    expect(screen.getByRole('heading', { level: 1, name: sql6.title })).toBeInTheDocument();
    expect(screen.getByText(sql6.visualSpec!.title)).toBeInTheDocument();
  });
});
