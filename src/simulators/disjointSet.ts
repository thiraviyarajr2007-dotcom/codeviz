import { LessonVisualSpec } from '../data/curriculumTypes';
import { fmtArray, SimTraceStep, toVisualSpec } from './traceSpec';

export interface DsuOp {
  type: 'union' | 'find';
  a: number;
  b?: number; // required for union
}

export interface DsuSimStep extends SimTraceStep {
  n: number;
  parent: number[];
  rank: number[];
  /** Connected components grouped by root, e.g. [[0,1,2],[3,4]]. */
  sets: number[][];
  op: string;
  findPath: number[]; // nodes visited during the most recent find
  compressedTo: number | null;
  action: 'init' | 'find' | 'compress' | 'same-set' | 'attach' | 'done';
}

/**
 * Disjoint-set union with union by rank + path halving (full compression).
 * Each find walks to the root emitting the path, then compresses every node on
 * that path to point directly at the root. Union attaches the smaller-rank
 * root under the larger; equal ranks attach bRoot under aRoot and bump rank.
 */
export function buildDsuSteps(n: number, ops: DsuOp[]): DsuSimStep[] {
  const steps: DsuSimStep[] = [];
  const parent: number[] = Array.from({ length: n }, (_, i) => i);
  const rank: number[] = new Array(n).fill(0);
  let findPath: number[] = [];
  let compressedTo: number | null = null;
  let currentOp = '';

  const setsOf = (): number[][] => {
    const groups = new Map<number, number[]>();
    for (let i = 0; i < n; i++) {
      let r = i;
      while (parent[r] !== r) r = parent[r];
      const g = groups.get(r) ?? [];
      g.push(i);
      groups.set(r, g);
    }
    return [...groups.values()].sort((a, b) => a[0] - b[0]);
  };

  const snapshot = (
    label: string,
    line: number,
    note: string,
    action: DsuSimStep['action'],
    path: number[] = findPath,
    compressed: number | null = compressedTo
  ): void => {
    steps.push({
      label,
      line,
      note,
      action,
      n,
      parent: [...parent],
      rank: [...rank],
      sets: setsOf(),
      op: currentOp,
      findPath: [...path],
      compressedTo: compressed,
      state: {
        Parent: fmtArray(parent),
        Rank: fmtArray(rank),
        Sets: setsOf().map((s) => `{${s.join(',')}}`).join(' '),
        Op: currentOp || '—',
        'Find path': path.length ? fmtArray(path) : '—',
        Compressed: compressed !== null ? `-> root ${compressed}` : '—',
      },
    });
  };

  snapshot('Init: n singletons', 1,
    `${n} elements start as their own sets: parent[i] = i, rank[i] = 0. Each set is identified by its root.`,
    'init');

  // find with full path compression; emits walk + compress steps.
  const find = (x: number): number => {
    findPath = [];
    const path: number[] = [];
    let cur = x;
    while (parent[cur] !== cur) {
      path.push(cur);
      cur = parent[cur];
    }
    path.push(cur); // root
    findPath = [...path];
    const walked = path.length > 1 ? `${path.slice(0, -1).join(' -> ')} -> ` : '';
    snapshot(`find(${x}): walk to root`, 4,
      `Starting at ${x}${walked}root ${cur}. Path length ${path.length - 1}.`,
      'find');
    if (path.length > 2) {
      for (const node of path.slice(0, -1)) parent[node] = cur;
      compressedTo = cur;
      snapshot(`find(${x}): compress path`, 5,
        `Path compression: every node on the path (${path.slice(0, -1).join(', ')}) now points directly to root ${cur}. Future finds on these nodes are O(1).`,
        'compress');
    } else {
      compressedTo = null;
      snapshot(`find(${x}): already shallow`, 5,
        `Path length ${path.length - 1} <= 1, so compression changes nothing.`,
        'find');
    }
    return cur;
  };

  ops.forEach((op, i) => {
    currentOp = op.type === 'union' ? `union(${op.a}, ${op.b})` : `find(${op.a})`;
    findPath = [];
    compressedTo = null;
    if (op.type === 'find') {
      const root = find(op.a);
      snapshot(`Op ${i + 1}: ${currentOp} = ${root}`, 6,
        `find(${op.a}) returns root ${root}.`,
        'find');
      return;
    }
    const b = op.b!;
    const ra = find(op.a);
    const rb = find(b);
    if (ra === rb) {
      snapshot(`Op ${i + 1}: ${currentOp} -> same set`, 7,
        `Roots of ${op.a} and ${b} are both ${ra}: already connected. Union is a no-op.`,
        'same-set');
      return;
    }
    // union by rank
    if (rank[ra] < rank[rb]) {
      parent[ra] = rb;
      snapshot(`Op ${i + 1}: ${currentOp} -> attach ${ra} under ${rb}`, 8,
        `rank[${ra}]=${rank[ra]} < rank[${rb}]=${rank[rb]}, so root ${ra} attaches under ${rb}. rank[${rb}] stays ${rank[rb]}.`,
        'attach');
    } else if (rank[ra] > rank[rb]) {
      parent[rb] = ra;
      snapshot(`Op ${i + 1}: ${currentOp} -> attach ${rb} under ${ra}`, 8,
        `rank[${rb}]=${rank[rb]} < rank[${ra}]=${rank[ra]}, so root ${rb} attaches under ${ra}. rank[${ra}] stays ${rank[ra]}.`,
        'attach');
    } else {
      parent[rb] = ra;
      rank[ra]++;
      snapshot(`Op ${i + 1}: ${currentOp} -> attach ${rb} under ${ra}, rank++`, 8,
        `rank[${ra}] == rank[${rb}] == ${rank[ra] - 1}: attach ${rb} under ${ra} and increment rank[${ra}] to ${rank[ra]}. This keeps the tree shallow.`,
        'attach');
    }
  });

  snapshot('Done', 9,
    `All ${ops.length} operation(s) finished. Final sets: ${setsOf().map((s) => `{${s.join(',')}}`).join(' ')}. Near-constant amortized time per operation.`,
    'done');

  return steps;
}

export function buildDsuSpec(n: number, ops: DsuOp[]): LessonVisualSpec {
  return toVisualSpec(
    'Disjoint Set Union (Union-Find)',
    `Computed trace for n=${n} with ${ops.length} operation(s). Union by rank keeps trees flat; path compression makes repeated finds nearly O(1).`,
    buildDsuSteps(n, ops)
  );
}
