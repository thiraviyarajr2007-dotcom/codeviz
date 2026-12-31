import { describe, expect, it } from 'vitest';
import { COURSES } from '../data/catalog';
import { COMPLETABLE_LESSON_IDS, PROBLEM_IDS } from '../data/courseActivityIndex';

describe('course activity index', () => {
  it('matches completable lesson and coding problem ids in the curriculum', () => {
    const lessons = COURSES.flatMap((course) => course.modules.flatMap((module) => module.lessons));
    const problems = COURSES.flatMap((course) => course.codingProblems || []);
    expect(new Set(lessons.filter((lesson) => lesson.availability !== 'planned').map((lesson) => lesson.id))).toEqual(COMPLETABLE_LESSON_IDS);
    expect(new Set(problems.map((problem) => problem.id))).toEqual(PROBLEM_IDS);
  });
});

it('connects each added lesson to one registered exercise in the same module and stage', () => {
  const linked: string[] = [];
  for (const course of COURSES) {
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (!/(-add-|^c-foundations-)/.test(lesson.id)) continue;
        expect(lesson.problemIds!.length, lesson.id).toBeGreaterThanOrEqual(1);
        const id = lesson.problemIds![0];
        for (const pid of lesson.problemIds!) {
          expect(mod.problemIds).toContain(pid);
          expect(PROBLEM_IDS.has(pid)).toBe(true);
          expect(course.codingProblems?.filter(p => p.id === pid)).toEqual([
            expect.objectContaining({ moduleId: mod.id, sectionId: lesson.sectionId, courseSlug: course.slug }),
          ]);
        }
        linked.push(id);
      }
    }
  }
  expect(linked).toHaveLength(36);
  expect(new Set(linked).size).toBe(36);
  expect(PROBLEM_IDS.size).toBe(242);
});
