import React from 'react';
import type { AvlSimStep } from '../../simulators/avlTree';
import type { DsuSimStep } from '../../simulators/disjointSet';
import type { MonotonicDequeStep } from '../../simulators/monotonicDeque';
import type { SegmentTreeStep } from '../../simulators/segmentTree';
import type { SqlWindowStep } from '../../simulators/sqlWindow';

const MONO = 'JetBrains Mono, monospace';

/* ---------------------------------- Deque --------------------------------- */

export const DequeDiagram: React.FC<{ step: MonotonicDequeStep }> = ({ step }) => {
  const inWindow = (i: number) => step.windowLeft >= 0 && i >= step.windowLeft && i <= step.windowRight;
  return (
    <div className="space-y-4">
      <div>
        <div className="text-[11px] font-semibold text-on-surface-variant uppercase mb-2">Input array — window [{step.windowLeft}..{step.windowRight}]</div>
        <div className="flex flex-wrap gap-2">
          {step.input.map((v, i) => {
            const isFocus = step.focusIndex === i;
            const inW = inWindow(i);
            return (
              <div
                key={i}
                className={`w-11 rounded-lg border px-1 py-1.5 text-center transition-colors ${
                  isFocus
                    ? 'border-primary-container bg-primary-fixed depth-cell-active'
                    : inW
                      ? 'border-secondary bg-secondary-fixed/50 depth-cell'
                      : 'border-outline-variant bg-surface-container-lowest depth-cell'
                }`}
              >
                <div className="font-mono text-sm font-bold text-on-surface">{v}</div>
                <div className="font-mono text-[10px] text-on-surface-variant">[{i}]</div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="text-[11px] font-semibold text-on-surface-variant uppercase mb-2">
          Monotonic deque (front = max candidate)
        </div>
        <div className="flex items-stretch gap-2 min-h-[64px] flex-wrap">
          {step.deque.length === 0 && (
            <span className="text-xs text-on-surface-variant italic self-center">empty</span>
          )}
          {step.deque.map((d, pos) => (
            <React.Fragment key={`${d.index}-${pos}`}>
              {pos > 0 && <span className="self-center text-on-surface-variant">→</span>}
              <div
                className={`rounded-lg border px-3 py-2 text-center ${
                  pos === 0
                    ? 'border-emerald-600 bg-emerald-50 depth-cell-active'
                    : 'border-outline-variant bg-surface-container-lowest depth-cell'
                }`}
              >
                <div className="font-mono text-base font-bold text-on-surface">{d.value}</div>
                <div className="font-mono text-[10px] text-on-surface-variant">a[{d.index}]</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[11px] font-semibold text-on-surface-variant uppercase mb-2">Result array</div>
        <div className="flex flex-wrap gap-2">
          {step.result.map((v, i) => (
            <div
              key={i}
              className={`w-11 rounded-lg border px-1 py-1.5 text-center ${
                v !== null
                  ? 'border-primary-container bg-primary-fixed depth-cell'
                  : 'border-dashed border-outline-variant bg-surface-container-lowest depth-cell opacity-60'
              }`}
            >
              <div className="font-mono text-sm font-bold text-on-surface">{v ?? '·'}</div>
              <div className="font-mono text-[10px] text-on-surface-variant">[{i}]</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-[11px] text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-secondary" /> In window</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-primary-fixed border border-primary-container" /> Focus element</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-50 border border-emerald-600" /> Deque front (max)</span>
      </div>
    </div>
  );
};

/* ------------------------------ shared tree layout ------------------------ */

interface LayoutNode {
  key: string;
  x: number;
  y: number;
  depth: number;
}

interface TreeLink {
  key: string;
  left: string | null;
  right: string | null;
}

function layoutByInorder(
  nodes: TreeLink[],
  rootKey: string | null
): LayoutNode[] {
  const byKey = new Map(nodes.map((n) => [n.key, n]));
  const layout: LayoutNode[] = [];
  let counter = 0;
  const walk = (key: string | null | undefined, depth: number) => {
    if (!key || !byKey.has(key)) return;
    const node = byKey.get(key)!;
    walk(node.left, depth + 1);
    layout.push({ key, x: counter * 96 + 48, y: depth * 78 + 40, depth });
    counter++;
    walk(node.right, depth + 1);
  };
  walk(rootKey, 0);
  return layout;
}

/* ---------------------------------- AVL ----------------------------------- */

export const AvlDiagram: React.FC<{ step: AvlSimStep }> = ({ step }) => {
  const linkNodes: TreeLink[] = step.nodes.map((n) => ({
    key: String(n.key),
    left: n.left !== null ? String(n.left) : null,
    right: n.right !== null ? String(n.right) : null,
  }));
  const childKeys = new Set(linkNodes.flatMap((n) => [n.left, n.right].filter((c): c is string => c !== null)));
  const rootKey = linkNodes.find((n) => !childKeys.has(n.key))?.key ?? null;
  const layout = layoutByInorder(linkNodes, rootKey);
  const pos = new Map(layout.map((l) => [l.key, l]));
  const meta = new Map(step.nodes.map((n) => [String(n.key), n]));
  const width = Math.max(420, step.nodes.length * 96 + 60);
  const height = (Math.max(0, ...layout.map((l) => l.depth)) + 1) * 78 + 30;

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[420px] h-auto" role="img" aria-label="AVL tree diagram">
        {linkNodes.map((n) => {
          const p = pos.get(n.key);
          if (!p) return null;
          const childPos = (ck: string | null) => (ck ? pos.get(ck) : undefined);
          return (
            <React.Fragment key={n.key}>
              {n.left && childPos(n.left) && (
                <line x1={p.x} y1={p.y} x2={childPos(n.left)!.x} y2={childPos(n.left)!.y - 20} stroke="#c3c6d7" strokeWidth="2" />
              )}
              {n.right && childPos(n.right) && (
                <line x1={p.x} y1={p.y} x2={childPos(n.right)!.x} y2={childPos(n.right)!.y - 20} stroke="#c3c6d7" strokeWidth="2" />
              )}
            </React.Fragment>
          );
        })}
        {linkNodes.map((n) => {
          const p = pos.get(n.key);
          const m = meta.get(n.key);
          if (!p || !m) return null;
          const isFocus = m.key === step.focusKey;
          const heavy = Math.abs(m.balance) > 1;
          return (
            <g key={`n-${n.key}`}>
              <circle
                cx={p.x}
                cy={p.y}
                r="22"
                fill={isFocus ? '#2563eb' : heavy ? '#fee2e2' : '#dbe1ff'}
                stroke={isFocus ? '#004ac6' : heavy ? '#dc2626' : '#2563eb'}
                strokeWidth={isFocus ? '3' : '1.5'}
              />
              <text x={p.x} y={p.y - 2} textAnchor="middle" fontSize="13" fontFamily={MONO} fontWeight="700" fill={isFocus ? '#fff' : '#191c1d'}>
                {m.key}
              </text>
              <text x={p.x} y={p.y + 13} textAnchor="middle" fontSize="9" fontFamily={MONO} fill={isFocus ? '#dbeafe' : '#5b5e62'}>
                h{m.height} bf{m.balance > 0 ? '+' : ''}{m.balance}
              </text>
            </g>
          );
        })}
      </svg>
      {step.lastRotation && (
        <div className="mt-2 text-center">
          <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-secondary-ink text-xs font-bold">
            {step.lastRotation} rotation
          </span>
        </div>
      )}
    </div>
  );
};

/* ----------------------------- Segment tree -------------------------------- */

export const SegmentTreeDiagram: React.FC<{ step: SegmentTreeStep }> = ({ step }) => {
  const byIdx = new Map(step.nodes.map((n) => [n.idx, n]));
  const has = (i: number) => byIdx.has(i);
  // Leaf slots via in-order traversal (left subtree, self if leaf, right subtree).
  const leafStart = new Map<number, number>();
  const leafEnd = new Map<number, number>();
  let counter = 0;
  const assign = (i: number): [number, number] => {
    if (!has(i)) return [0, -1];
    if (!has(i * 2) && !has(i * 2 + 1)) {
      leafStart.set(i, counter);
      leafEnd.set(i, counter);
      counter++;
      return [counter - 1, counter - 1];
    }
    const [ls, _le] = has(i * 2) ? assign(i * 2) : [counter, counter - 1];
    const [rs, re] = has(i * 2 + 1) ? assign(i * 2 + 1) : [counter, counter - 1];
    leafStart.set(i, Math.min(ls, rs));
    leafEnd.set(i, Math.max(_le === -1 ? rs : _le, re));
    return [leafStart.get(i)!, leafEnd.get(i)!];
  };
  assign(1);
  const pos = new Map<number, { x: number; y: number }>();
  byIdx.forEach((n) => {
    const ls = leafStart.get(n.idx) ?? 0;
    const le = leafEnd.get(n.idx) ?? 0;
    pos.set(n.idx, {
      x: ((ls + le) / 2) * 92 + 60,
      y: Math.floor(Math.log2(n.idx)) * 72 + 36,
    });
  });
  const width = Math.max(460, counter * 92 + 80);
  const height = (Math.max(0, ...[...pos.values()].map((p) => p.y)) + 40);

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[460px] h-auto" role="img" aria-label="Segment tree diagram">
        {step.nodes.map((n) => {
          const p = pos.get(n.idx);
          if (!p) return null;
          const children = [n.idx * 2, n.idx * 2 + 1].filter((c) => byIdx.has(c));
          return (
            <React.Fragment key={`e-${n.idx}`}>
              {children.map((c) => {
                const cp = pos.get(c)!;
                return <line key={c} x1={p.x} y1={p.y} x2={cp.x} y2={cp.y - 20} stroke="#c3c6d7" strokeWidth="2" />;
              })}
            </React.Fragment>
          );
        })}
        {step.nodes.map((n) => {
          const p = pos.get(n.idx);
          if (!p) return null;
          const isCurrent = step.currentNode === n.idx;
          const inQuery =
            step.queryL !== null && step.queryR !== null && n.l < step.queryR && step.queryL < n.r;
          return (
            <g key={`n-${n.idx}`}>
              <rect
                x={p.x - 34}
                y={p.y - 20}
                width="68"
                height="40"
                rx="8"
                fill={isCurrent ? '#2563eb' : inQuery ? '#dbe1ff' : '#ffffff'}
                stroke={isCurrent ? '#004ac6' : inQuery ? '#2563eb' : '#737686'}
                strokeWidth={isCurrent ? '2.5' : '1.5'}
              />
              <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize="11" fontFamily={MONO} fontWeight="700" fill={isCurrent ? '#fff' : '#191c1d'}>
                {n.sum}
              </text>
              <text x={p.x} y={p.y + 10} textAnchor="middle" fontSize="8.5" fontFamily={MONO} fill={isCurrent ? '#dbeafe' : '#5b5e62'}>
                [{n.l},{n.r})
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* ----------------------------------- DSU ----------------------------------- */

export const DsuDiagram: React.FC<{ step: DsuSimStep }> = ({ step }) => {
  const pathSet = new Set(step.findPath);
  return (
    <div className="space-y-4">
      <div>
        <div className="text-[11px] font-semibold text-on-surface-variant uppercase mb-2">Parent array — i → parent[i]</div>
        <div className="flex flex-wrap gap-1.5">
          {step.parent.map((p, i) => {
            const isRoot = p === i;
            const inPath = pathSet.has(i);
            return (
              <div
                key={i}
                className={`rounded-md border px-2 py-1 font-mono text-xs ${
                  inPath
                    ? 'border-amber-500 bg-amber-50 depth-cell-active'
                    : isRoot
                      ? 'border-emerald-600 bg-emerald-50 depth-cell'
                      : 'border-outline-variant bg-surface-container-lowest depth-cell'
                }`}
                title={`rank[${i}] = ${step.rank[i]}`}
              >
                {i}→{p}
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <div className="text-[11px] font-semibold text-on-surface-variant uppercase mb-2">Rank array</div>
        <div className="flex flex-wrap gap-1.5">
          {step.rank.map((r, i) => (
            <div key={i} className="rounded-md border border-outline-variant bg-surface-container-lowest px-2 py-1 font-mono text-xs depth-cell">
              r[{i}]={r}
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="text-[11px] font-semibold text-on-surface-variant uppercase mb-2">Connected sets (by root)</div>
        <div className="flex flex-wrap gap-2">
          {step.sets.map((s, i) => (
            <span key={i} className="px-2.5 py-1 rounded-full bg-primary-fixed text-primary-ink font-mono text-xs font-semibold depth-cell">
              {'{'}{s.join(', ')}{'}'}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-4 text-[11px] text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-50 border border-emerald-600" /> Root (parent[i]=i)</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-50 border border-amber-500" /> On find path</span>
      </div>
    </div>
  );
};

/* ------------------------------ SQL window -------------------------------- */

export const SqlWindowDiagram: React.FC<{ step: SqlWindowStep }> = ({ step }) => {
  const frameSet = new Set(step.frameIdx);
  let lastDept: string | null = null;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs border-collapse min-w-[520px]">
        <thead>
          <tr className="bg-surface-container-low border-b border-outline-variant">
            {['name', 'dept', 'salary', 'frm', 'rn', 'run_sum'].map((h) => (
              <th key={h} className="px-3 py-2 font-semibold text-on-surface-variant">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/60">
          {step.rows.map((r, i) => {
            const inFrame = frameSet.has(i);
            const isCurrent = step.currentIdx === i;
            const newPartition = r.dept !== lastDept;
            lastDept = r.dept;
            return (
              <tr
                key={i}
                className={`${inFrame ? 'bg-secondary-fixed/40' : ''} ${isCurrent ? 'outline outline-1 outline-primary-container' : ''} ${newPartition && i > 0 ? 'border-t-2 border-t-outline' : ''}`}
              >
                <td className="px-3 py-1.5 font-mono font-semibold text-on-surface">{r.name}</td>
                <td className="px-3 py-1.5 font-mono text-on-surface-variant">{r.dept}</td>
                <td className="px-3 py-1.5 font-mono text-on-surface">{r.salary}</td>
                <td className="px-3 py-1.5 font-mono text-center">{inFrame ? '*' : '·'}</td>
                <td className="px-3 py-1.5 font-mono text-primary-ink">{r.rn ?? '·'}</td>
                <td className="px-3 py-1.5 font-mono text-secondary-ink">{r.runSum ?? '·'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-secondary-fixed border border-secondary" /> In current frame</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded border border-primary-container" /> Current row</span>
        <span>frm = frame membership · rn = ROW_NUMBER · run_sum = SUM(salary) OVER frame</span>
      </div>
    </div>
  );
};
