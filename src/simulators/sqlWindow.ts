import { LessonVisualSpec } from '../data/curriculumTypes';
import { SimTraceStep, toVisualSpec } from './traceSpec';

export interface WindowRow {
  name: string;
  dept: string;
  salary: number;
}

export interface SqlWindowStep extends SimTraceStep {
  rows: (WindowRow & { rn: number | null; runSum: number | null })[];
  /** Indices (into rows) belonging to the current frame. */
  frameIdx: number[];
  partition: string | null;
  currentIdx: number | null;
  runSum: number | null;
  rn: number | null;
  preceding: number | 'unbounded';
  aggregate: string;
  phase: 'table' | 'partition' | 'order' | 'frame' | 'done';
}

export const DEFAULT_WINDOW_ROWS: WindowRow[] = [
  { name: 'Ada', dept: 'Eng', salary: 90 },
  { name: 'Max', dept: 'Eng', salary: 70 },
  { name: 'Lin', dept: 'Eng', salary: 80 },
  { name: 'Zoe', dept: 'Sales', salary: 60 },
  { name: 'Raj', dept: 'Sales', salary: 85 },
  { name: 'Kim', dept: 'Sales', salary: 75 },
];

const pad = (s: string, w: number): string => (s.length >= w ? s : s + ' '.repeat(w - s.length));

function renderTable(
  rows: SqlWindowStep['rows'],
  frameSet: Set<number>,
  currentIdx: number | null
): string {
  const lines = ['name  dept   salary | frm | rn | run_sum'];
  rows.forEach((r, i) => {
    const inFrame = frameSet.has(i) ? '*' : '·';
    const isCurrent = i === currentIdx ? '>' : ' ';
    lines.push(
      `${isCurrent}${pad(r.name, 5)} ${pad(r.dept, 6)} ${pad(String(r.salary), 6)} | ${inFrame}   | ${r.rn ?? '·'}  | ${r.runSum ?? '·'}`
    );
  });
  return lines.join('\n');
}

/**
 * SQL window-function accumulator.
 * PARTITION BY dept ORDER BY salary
 *   ROWS BETWEEN <preceding> PRECEDING AND CURRENT ROW
 * Computes ROW_NUMBER() and SUM(salary) OVER the frame, exactly like
 * PostgreSQL: the frame only ever contains rows from the same partition
 * that precede (or equal) the current row in the ordering.
 */
export function buildSqlWindowSteps(
  input: WindowRow[],
  preceding: number | 'unbounded' = 'unbounded'
): SqlWindowStep[] {
  const steps: SqlWindowStep[] = [];
  const aggregate = `SUM(salary) OVER (PARTITION BY dept ORDER BY salary ROWS BETWEEN ${
    preceding === 'unbounded' ? 'UNBOUNDED' : preceding
  } PRECEDING AND CURRENT ROW)`;

  // Working copy with progressive results.
  const rows: SqlWindowStep['rows'] = input.map((r) => ({ ...r, rn: null, runSum: null }));
  let frameIdx: number[] = [];
  let partition: string | null = null;
  let currentIdx: number | null = null;
  let runSum: number | null = null;
  let rn: number | null = null;

  const snapshot = (
    label: string,
    line: number,
    note: string,
    phase: SqlWindowStep['phase'],
    frame: number[] = frameIdx,
    cur: number | null = currentIdx
  ): void => {
    steps.push({
      label,
      line,
      note,
      phase,
      rows: rows.map((r) => ({ ...r })),
      frameIdx: [...frame],
      partition,
      currentIdx: cur,
      runSum,
      rn,
      preceding,
      aggregate,
      state: {
        Table: renderTable(rows, new Set(frame), cur),
        Partition: partition ?? '—',
        Frame: frame.length ? `rows ${frame[0]}..${frame[frame.length - 1]} (${frame.length} rows)` : '—',
        Row: cur !== null ? `${rows[cur].name} (${rows[cur].dept}, ${rows[cur].salary})` : '—',
        'ROW_NUMBER': rn !== null ? String(rn) : '—',
        'Running SUM': runSum !== null ? String(runSum) : '—',
      },
    });
  };

  snapshot('Source table', 1,
    `Window: PARTITION BY dept, ORDER BY salary, frame ${preceding === 'unbounded' ? 'UNBOUNDED PRECEDING' : `${preceding} PRECEDING`} -> CURRENT ROW. ${aggregate}.`,
    'table');

  // Partition rows by dept (order of first appearance), sort each by salary.
  const deptOrder: string[] = [];
  const byDept = new Map<string, number[]>();
  rows.forEach((r, i) => {
    if (!byDept.has(r.dept)) {
      byDept.set(r.dept, []);
      deptOrder.push(r.dept);
    }
    byDept.get(r.dept)!.push(i);
  });
  deptOrder.forEach((d) => byDept.get(d)!.sort((a, b) => rows[a].salary - rows[b].salary || rows[a].name.localeCompare(rows[b].name)));

  snapshot('Partition & order', 3,
    `Rows partitioned by dept: ${deptOrder.map((d) => `${d}=[${byDept.get(d)!.map((i) => rows[i].name).join(', ')}]`).join('  ')}. Within each partition, rows are ordered by salary ascending.`,
    'partition');

  for (const dept of deptOrder) {
    const members = byDept.get(dept)!;
    partition = dept;
    frameIdx = [];
    currentIdx = null;
    runSum = null;
    rn = null;
    snapshot(`Partition "${dept}"`, 4,
      `Processing partition ${dept}: ${members.map((i) => rows[i].name).join(', ')} ordered by salary. The frame resets at each partition boundary.`,
      'order');

    members.forEach((idx, pos) => {
      const start = preceding === 'unbounded' ? 0 : Math.max(0, pos - preceding);
      frameIdx = members.slice(start, pos + 1);
      currentIdx = idx;
      rn = pos + 1;
      runSum = frameIdx.reduce((acc, i) => acc + rows[i].salary, 0);
      rows[idx].rn = rn;
      rows[idx].runSum = runSum;
      const frameNames = frameIdx.map((i) => rows[i].name).join(', ');
      snapshot(`Frame for ${rows[idx].name} (${dept})`, 6,
        `Current row ${rows[idx].name} (salary ${rows[idx].salary}), position ${pos + 1} in ${dept}. Frame = ${preceding === 'unbounded' ? 'all preceding rows' : `up to ${preceding} preceding rows`} -> [${frameNames}]. SUM(salary) = ${frameIdx.map((i) => rows[i].salary).join(' + ')} = ${runSum}; ROW_NUMBER = ${rn}.`,
        'frame');
    });
  }

  partition = null;
  frameIdx = [];
  currentIdx = null;
  runSum = null;
  rn = null;
  snapshot('Done', 7,
    `Window complete. Each row shows its partition-local ROW_NUMBER and the running SUM over its frame. Frames never cross partition boundaries — that is the whole point of PARTITION BY.`,
    'done');

  return steps;
}

export function buildSqlWindowSpec(
  rows: WindowRow[] = DEFAULT_WINDOW_ROWS,
  preceding: number | 'unbounded' = 'unbounded'
): LessonVisualSpec {
  return toVisualSpec(
    'SQL Window Functions — Frame Accumulation',
    `Computed trace of ROWS frame aggregation: PARTITION BY dept, ORDER BY salary, ${preceding === 'unbounded' ? 'UNBOUNDED' : preceding} PRECEDING -> CURRENT ROW.`,
    buildSqlWindowSteps(rows, preceding)
  );
}
