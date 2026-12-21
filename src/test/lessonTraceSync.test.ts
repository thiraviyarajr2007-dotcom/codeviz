import { expect, it } from 'vitest';
import { COURSES, getOrderedCourseLessons } from '../data/catalog';

const lessons = COURSES.flatMap(getOrderedCourseLessons);
function trace(id: string) {
  const lesson = lessons.find(l => l.id === id)!;
  const code = lesson.codeExample!.split('\n');
  return lesson.visualSpec!.steps!.map(step => ({
    ...step, statement: code[step.activeLine! - 1].trim(),
  }));
}

it('only displays countdown output already printed at each checkpoint', () => {
  const steps = trace('py-14');
  expect(steps.map(s => s.output)).toEqual(['', '3', '3\n2', '3\n2\n1\nGo!']);
  expect(steps[0].state).toEqual({ n: '3' });
});

it('highlights the statements that bind or update the displayed values', () => {
  expect(trace('py-9')[3].statement).toBe('result = apply_bonus(40)');
  expect(trace('py-24')[0].statement).toBe('self.balance = balance');
  expect(trace('py-27').map(s => [s.statement, s.state.grand])).toEqual([
    ['grand = 0', '0'], ['grand += amt', '12'], ['grand += amt', '37'], ['grand += amt', '45'],
  ]);
});