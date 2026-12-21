import { describe, expect, it } from 'vitest';
import { buildMonotonicDequeSteps } from './monotonicDeque';
import { buildAvlSteps } from './avlTree';
import { buildSegmentTreeSteps } from './segmentTree';
import { buildDsuSteps } from './disjointSet';
import { buildSqlWindowSteps, DEFAULT_WINDOW_ROWS } from './sqlWindow';

describe('computed trace simulators', () => {
  it('monotonic deque produces correct sliding maxima', () => {
    const steps = buildMonotonicDequeSteps([1, 3, -1, -3, 5, 3, 6, 7], 3);
    const last = steps[steps.length - 1];
    expect(last.result).toEqual([3, 3, 5, 5, 6, 7]);
    expect(steps.length).toBeGreaterThan(10);
    expect(steps.every((s) => s.state && s.note)).toBe(true);
  });

  it('avl insertion rebalances and stays a valid BST', () => {
    const steps = buildAvlSteps([30, 20, 10, 40, 50, 25]);
    const last = steps[steps.length - 1];
    expect(last.rotations).toBeGreaterThan(0);
    expect(last.nodes.map((n) => n.key)).toEqual([10, 20, 25, 30, 40, 50]); // in-order sorted
    const keys = new Set(last.nodes.map((n) => n.key));
    for (const n of last.nodes) {
      expect(Math.abs(n.balance)).toBeLessThanOrEqual(1);
      if (n.left !== null) expect(keys.has(n.left)).toBe(true);
      if (n.right !== null) expect(keys.has(n.right)).toBe(true);
    }
    expect(steps.some((s) => s.lastRotation === 'LL' || s.lastRotation === 'LR')).toBe(true);
  });

  it('segment tree query and update return correct sums', () => {
    const steps = buildSegmentTreeSteps([2, 4, 6, 8, 10], [
      { type: 'query', l: 1, r: 4 },
      { type: 'update', index: 2, value: 20 },
      { type: 'query', l: 0, r: 5 },
    ]);
    const results = steps.filter((s) => s.result !== null).map((s) => s.result);
    expect(results).toEqual([18, 44]);
    const last = steps[steps.length - 1];
    expect(last.array).toEqual([2, 4, 20, 8, 10]);
  });

  it('dsu unions and finds produce correct sets', () => {
    const steps = buildDsuSteps(5, [
      { type: 'union', a: 0, b: 1 },
      { type: 'union', a: 2, b: 3 },
      { type: 'union', a: 1, b: 2 },
      { type: 'find', a: 3 },
      { type: 'union', a: 0, b: 4 },
    ]);
    const last = steps[steps.length - 1];
    expect(last.sets).toEqual([[0, 1, 2, 3, 4]]);
    expect(steps.some((s) => s.action === 'compress')).toBe(true);
  });

  it('sql window frame accumulates per partition', () => {
    const steps = buildSqlWindowSteps(DEFAULT_WINDOW_ROWS, 'unbounded');
    const last = steps[steps.length - 1];
    const byName = new Map(last.rows.map((r) => [r.name, r]));
    // Eng sorted by salary: Max(70), Lin(80), Ada(90) -> running sums 70/150/240
    expect(byName.get('Max')!.runSum).toBe(70);
    expect(byName.get('Lin')!.runSum).toBe(150);
    expect(byName.get('Ada')!.runSum).toBe(240);
    // Sales sorted: Zoe(60), Kim(75), Raj(85) -> 60/135/220
    expect(byName.get('Zoe')!.runSum).toBe(60);
    expect(byName.get('Kim')!.runSum).toBe(135);
    expect(byName.get('Raj')!.runSum).toBe(220);
    expect(last.rows.every((r) => r.rn !== null)).toBe(true);
  });
});
