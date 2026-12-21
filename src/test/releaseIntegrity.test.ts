import { describe, it, expect } from 'vitest';
import { generateBinarySearchSteps, parseSortedValues } from '../lib/binarySearch';
import { COURSES, getOrderedCourseLessons, getCourseStats } from '../data/catalog';

import { binaryFrames } from '../codeviz-six/CodeVizViews';

it('finishes every demo search at the matching return statement', () => {
  for (let mask = 0; mask < 1024; mask++) {
    const values = Array.from({ length: 10 }, (_, i) => i - 5).filter((_, i) => mask & (1 << i));
    for (let target = -6; target <= 5; target++) {
      const frames = binaryFrames(values, target);
      const last = frames[frames.length - 1];
      const index = values.indexOf(target);
      if (!last || last.mid !== index || last.line !== (index < 0 ? 12 : 7) ||
          last.found !== (index >= 0) || (index < 0 && last.low <= last.high)) {
        throw new Error(JSON.stringify({ values, target, index, last }));
      }
    }
  }
});

describe('Search input and trace integrity', () => {
  it('rejects ambiguous tokens and unsorted arrays without losing intentional empty input', () => {
    for (const value of ['1,,2', '1,', '-1', '1e1', '0xF', '2,1', '100', '0,'.repeat(20)+'0']) {
      expect(parseSortedValues(value)).toBeNull();
    }
    expect(parseSortedValues('')).toEqual([]);
    expect(parseSortedValues('0, 0, 99')).toEqual([0, 0, 99]);
  });
  it('finds exactly the present targets and terminates with a matching source line', () => {
    for (const values of [[], [0], [0, 0, 99], Array.from({length:20}, (_,i)=>i*5)]) {
      for (let target=0; target<100; target++) {
        const trace = generateBinarySearchSteps(values, target);
        const last = trace[trace.length-1];
        expect(last.done).toBe(true);
        expect(last.line).toBe(values.includes(target) ? 6 : 10);
        if (last.foundIdx !== null) expect(values[last.foundIdx]).toBe(target);
        else expect(values).not.toContain(target);
      }
    }
  });
});
for (const course of COURSES) {
  it('checks lesson objectives, checks and completion for '+course.slug, () => {
    const lessons = getOrderedCourseLessons(course).filter(l=>l.availability !== 'planned');
    expect(getCourseStats(course, lessons.map(l=>l.id)).completableLessons).toBe(lessons.length);
    for (const lesson of lessons) {
      expect(lesson.objective?.trim(), lesson.id).toBeTruthy();
      expect(lesson.explanation?.trim(), lesson.id).toBeTruthy();
      if (lesson.quickCheck) expect(lesson.quickCheck.options[lesson.quickCheck.correctIndex],lesson.id).toBeTruthy();
      for (const id of lesson.problemIds ?? []) expect(course.codingProblems?.some(p=>p.id===id), id).toBe(true);
    }
  });
}
