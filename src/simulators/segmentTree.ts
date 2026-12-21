import { LessonVisualSpec } from '../data/curriculumTypes';
import { fmtArray, SimTraceStep, toVisualSpec } from './traceSpec';

export interface SegNodeInfo {
  idx: number;
  l: number; // covered interval [l, r) over array positions
  r: number;
  sum: number;
}

export interface SegmentTreeStep extends SimTraceStep {
  array: number[];
  /** tree[nodeIdx] = range sum; index 0 unused (1-based heap layout). */
  tree: number[];
  /** interval coverage for every allocated node. */
  nodes: SegNodeInfo[];
  op: string;
  queryL: number | null;
  queryR: number | null;
  currentNode: number | null;
  partialSum: number;
  result: number | null;
  phase: 'build' | 'query' | 'update' | 'done';
}

interface Op {
  type: 'query' | 'update';
  l?: number; // query [l, r)
  r?: number;
  index?: number; // update position
  value?: number;
}

/**
 * Range-sum segment tree over [0, n) built recursively (mid = (l+r)>>1),
 * so node intervals always refer to real array positions — no power-of-two
 * padding to explain. Build emits one step per internal node (post-order);
 * queries emit take/split/prune steps; updates emit leaf + ancestor steps.
 */
export function buildSegmentTreeSteps(array: number[], ops: Op[]): SegmentTreeStep[] {
  const n = array.length;
  const steps: SegmentTreeStep[] = [];
  const tree: number[] = new Array(4 * n + 8).fill(0);
  const nodes = new Map<number, SegNodeInfo>();

  const nodeSums = (): number[] =>
    [...nodes.values()].sort((a, b) => a.idx - b.idx).map((nd) => nd.sum);

  const snapshot = (
    label: string,
    line: number,
    note: string,
    phase: SegmentTreeStep['phase'],
    extra: Partial<SegmentTreeStep> = {}
  ): void => {
    steps.push({
      label,
      line,
      note,
      phase,
      array: [...array],
      tree: [...tree],
      nodes: [...nodes.values()].sort((a, b) => a.idx - b.idx),
      op: extra.op ?? steps[steps.length - 1]?.op ?? '',
      queryL: extra.queryL ?? null,
      queryR: extra.queryR ?? null,
      currentNode: extra.currentNode ?? null,
      partialSum: extra.partialSum ?? 0,
      result: extra.result ?? null,
      state: {
        Array: fmtArray(array),
        Op: extra.op ?? '—',
        Node: extra.currentNode != null && nodes.has(extra.currentNode)
          ? `t[${extra.currentNode}] = [${nodes.get(extra.currentNode)!.l},${nodes.get(extra.currentNode)!.r})`
          : '—',
        'Partial sum': String(extra.partialSum ?? 0),
        Result: extra.result != null ? String(extra.result) : '—',
        'Tree t[1..]': fmtArray(nodeSums()),
      },
    });
  };

  if (n < 1) {
    snapshot('Empty array', 1,
      'Segment tree needs at least one element. Nothing to build.',
      'done', { op: 'empty input' });
    return steps;
  }

  // ---------- build ----------
  const build = (idx: number, l: number, r: number): number => {
    if (r - l === 1) {
      const sum = l < n ? array[l] : 0;
      tree[idx] = sum;
      nodes.set(idx, { idx, l, r, sum });
      return sum;
    }
    const mid = (l + r) >> 1;
    const left = build(idx * 2, l, mid);
    const right = build(idx * 2 + 1, mid, r);
    const sum = left + right;
    tree[idx] = sum;
    nodes.set(idx, { idx, l, r, sum });
    snapshot(`Build t[${idx}] = [${l},${r})`, 3,
      `t[${idx}] covers [${l},${r}) = t[${idx * 2}] (${left}) + t[${idx * 2 + 1}] (${right}) = ${sum}. Internal nodes fill in post-order, leaves first.`,
      'build', { op: 'build', currentNode: idx });
    return sum;
  };

  snapshot('Init: empty tree', 1,
    `Building a range-sum segment tree over ${fmtArray(array)} (n=${n}). Node t[i] stores the sum of a contiguous interval; leaves are single elements.`,
    'build');
  build(1, 0, n);
  snapshot('Tree built', 4,
    `All ${nodes.size} nodes allocated. t[1] covers [0,${n}) with total sum ${tree[1]}. Queries and updates now run in O(log n).`,
    'build', { op: 'build complete' });

  // ---------- ops ----------
  ops.forEach((op, opIdx) => {
    if (op.type === 'query') {
      const ql = op.l!;
      const qr = op.r!;
      let acc = 0;
      const opLabel = `query sum[${ql},${qr})`;
      snapshot(`Op ${opIdx + 1}: ${opLabel}`, 6,
        `Range sum query on [${ql},${qr}). The traversal visits O(log n) canonical nodes whose intervals exactly tile the query range.`,
        'query', { op: opLabel, queryL: ql, queryR: qr });

      const query = (idx: number, l: number, r: number): void => {
        const info = nodes.get(idx)!;
        if (qr <= l || r <= ql) {
          snapshot(`t[${idx}] [${l},${r}): disjoint`, 8,
            `Node interval [${l},${r}) does not overlap [${ql},${qr}). Pruned — its subtree is skipped entirely.`,
            'query', { op: opLabel, queryL: ql, queryR: qr, currentNode: idx });
          return;
        }
        if (ql <= l && r <= qr) {
          acc += info.sum;
          snapshot(`t[${idx}] [${l},${r}): fully covered`, 9,
            `Node interval [${l},${r}) is fully inside [${ql},${qr}). Add its stored sum ${info.sum} — no need to descend. Running total: ${acc}.`,
            'query', { op: opLabel, queryL: ql, queryR: qr, currentNode: idx, partialSum: acc });
          return;
        }
        snapshot(`t[${idx}] [${l},${r}): partial overlap`, 10,
          `Node interval [${l},${r}) partially overlaps [${ql},${qr}). Split and recurse into both children.`,
          'query', { op: opLabel, queryL: ql, queryR: qr, currentNode: idx, partialSum: acc });
        const mid = (l + r) >> 1;
        query(idx * 2, l, mid);
        query(idx * 2 + 1, mid, r);
      };
      query(1, 0, n);
      snapshot(`Result: sum[${ql},${qr}) = ${acc}`, 11,
        `Query complete. The visited canonical nodes sum to ${acc}. Verify: ${fmtArray(array.slice(ql, qr))} sums to ${array.slice(ql, qr).reduce((a, b) => a + b, 0)}.`,
        'query', { op: opLabel, queryL: ql, queryR: qr, partialSum: acc, result: acc });
    } else {
      const idx = op.index!;
      const val = op.value!;
      const opLabel = `update a[${idx}] = ${val}`;
      if (idx < 0 || idx >= n) {
        snapshot(`Op ${opIdx + 1}: ${opLabel} ignored`, 12,
          `Position ${idx} is outside [0,${n}). Update skipped — no leaf covers it.`,
          'update', { op: opLabel });
        return;
      }
      snapshot(`Op ${opIdx + 1}: ${opLabel}`, 12,
        `Point update at position ${idx}. The leaf changes, then every ancestor recomputes its sum on the way back up.`,
        'update', { op: opLabel, queryL: idx, queryR: idx + 1 });

      const update = (node: number, l: number, r: number): void => {
        if (r - l === 1) {
          if (l < n) array[l] = val;
          tree[node] = l < n ? array[l] : 0;
          nodes.set(node, { idx: node, l, r, sum: tree[node] });
          snapshot(`t[${node}] leaf [${l},${r}) = ${tree[node]}`, 13,
            `Leaf updated: a[${idx}] is now ${val}, so t[${node}] = ${tree[node]}.`,
            'update', { op: opLabel, currentNode: node });
          return;
        }
        const mid = (l + r) >> 1;
        if (idx < mid) update(node * 2, l, mid);
        else update(node * 2 + 1, mid, r);
        tree[node] = tree[node * 2] + tree[node * 2 + 1];
        nodes.set(node, { idx: node, l, r, sum: tree[node] });
        snapshot(`t[${node}] [${l},${r}) recomputed = ${tree[node]}`, 14,
          `Children changed, so t[${node}] = t[${node * 2}] + t[${node * 2 + 1}] = ${tree[node * 2]} + ${tree[node * 2 + 1]} = ${tree[node]}.`,
          'update', { op: opLabel, currentNode: node });
      };
      update(1, 0, n);
      snapshot(`Update done: a[${idx}] = ${val}`, 15,
        `Update propagated to the root. New total sum t[1] = ${tree[1]}. Array is now ${fmtArray(array)}.`,
        'update', { op: opLabel, currentNode: 1 });
    }
  });

  snapshot('Done', 16,
    `All ${ops.length} operation(s) finished. Final array ${fmtArray(array)}, root sum ${tree[1]}. Build O(n), query/update O(log n).`,
    'done', { op: 'complete' });

  return steps;
}

export function buildSegmentTreeSpec(array: number[], ops: Op[]): LessonVisualSpec {
  return toVisualSpec(
    'Segment Tree — Range Sum & Point Update',
    `Computed trace over ${fmtArray(array)} with ${ops.length} operation(s). Each node covers a contiguous interval; queries add fully-covered nodes without descending.`,
    buildSegmentTreeSteps(array, ops)
  );
}
