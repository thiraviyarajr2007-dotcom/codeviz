import React, { useState } from 'react';
import type { GraphBossPayload } from '../../types/arena';

interface GraphBossGameProps {
  payload: GraphBossPayload;
  onActionCorrect: () => void;
  onActionWrong: (explanation: string) => void;
  onWin: (details: { attempts: number }) => void;
}

export const GraphBossGame: React.FC<GraphBossGameProps> = ({
  payload,
  onActionCorrect,
  onActionWrong,
  onWin,
}) => {
  const [visitedOrder, setVisitedOrder] = useState<string[]>([payload.startNodeId]);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const totalSteps = payload.expectedVisitOrder.length - 1;
  const completedSteps = visitedOrder.length - 1;
  const bossHpPct = Math.max(0, Math.round(((totalSteps - completedSteps) / totalSteps) * 100));

  const handleSelectNode = (nodeId: string) => {
    if (visitedOrder.includes(nodeId)) return;
    setAttempts((a) => a + 1);

    const expectedNext = payload.expectedVisitOrder[visitedOrder.length];
    if (nodeId === expectedNext) {
      const nextVisited = [...visitedOrder, nodeId];
      setVisitedOrder(nextVisited);
      onActionCorrect();

      const dist = payload.expectedDistances[nodeId];
      setFeedback({
        ok: true,
        message: `Locked ${nodeId} with shortest distance ${dist}. Boss HP dropped!`,
      });

      if (nextVisited.length === payload.expectedVisitOrder.length) {
        setFeedback({ ok: true, message: payload.successMessage });
        onWin({ attempts: attempts + 1 });
      }
      return;
    }

    const msg = `${nodeId} is not the next minimum-distance unvisited node in ${payload.algorithm.toUpperCase()}. Check edge weights from already settled nodes.`;
    setFeedback({ ok: false, message: msg });
    onActionWrong(msg);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-primary">
              {payload.bossName} · {payload.algorithm.toUpperCase()}
            </div>
            <p className="mt-0.5 text-xs text-on-surface-variant">{payload.mission}</p>
          </div>
          <div className="min-w-[160px]">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Boss HP</span>
              <span>{bossHpPct}%</span>
            </div>
            <div
              role="progressbar"
              aria-label="Boss HP"
              aria-valuenow={bossHpPct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-surface-container"
            >
              <div
                className="h-full bg-rose-500 transition-all duration-300"
                style={{ width: `${bossHpPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* SVG Weighted Graph */}
        <svg viewBox="0 0 360 210" className="mt-3 w-full rounded-xl border border-outline-variant bg-surface-container">
          {payload.edges.map((edge) => {
            const fromNode = payload.nodes.find((n) => n.id === edge.from)!;
            const toNode = payload.nodes.find((n) => n.id === edge.to)!;
            const mx = (fromNode.x + toNode.x) / 2;
            const my = (fromNode.y + toNode.y) / 2;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="currentColor"
                  strokeOpacity={0.35}
                  strokeWidth={2.5}
                />
                <circle cx={mx} cy={my} r={11} className="fill-surface-container-lowest stroke-outline-variant" />
                <text
                  x={mx}
                  y={my + 4}
                  textAnchor="middle"
                  className="fill-on-surface font-mono text-[11px] font-bold"
                >
                  {edge.weight}
                </text>
              </g>
            );
          })}

          {payload.nodes.map((node) => {
            const visited = visitedOrder.includes(node.id);
            const isTarget = node.id === payload.targetNodeId;
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={22}
                  className={
                    visited
                      ? 'fill-primary stroke-primary'
                      : isTarget
                      ? 'fill-surface-container-lowest stroke-amber-500'
                      : 'fill-surface-container-lowest stroke-outline-variant'
                  }
                  strokeWidth={2.5}
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  className={`font-mono text-sm font-extrabold ${visited ? 'fill-white' : 'fill-on-surface'}`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 sm:p-5">
        <div>
          <h3 className="text-sm font-bold text-on-surface">
            Select the next node to settle ({payload.algorithm.toUpperCase()})
          </h3>
          <p className="mt-1 text-xs text-on-surface-variant">
            Settled order:{' '}
            <strong className="font-mono text-on-surface">{visitedOrder.join(' → ')}</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {payload.nodes.map((node) => {
            const visited = visitedOrder.includes(node.id);
            return (
              <button
                key={node.id}
                type="button"
                disabled={visited}
                onClick={() => handleSelectNode(node.id)}
                className={`min-h-[48px] rounded-xl border px-3 py-2 text-left font-mono text-xs font-bold transition ${
                  visited
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-on-surface opacity-80'
                    : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Node {node.label}</span>
                  <span>
                    {visited ? `dist=${payload.expectedDistances[node.id]}` : 'Settle'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            role="status"
            className={`mt-auto flex items-start gap-2 rounded-xl border p-3 text-xs ${
              feedback.ok
                ? 'border-emerald-500/30 bg-emerald-500/10 text-on-surface'
                : 'border-amber-500/40 bg-amber-500/10 text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined mt-0.5 text-[16px] shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true">
              info
            </span>
            <span>{feedback.message}</span>
          </div>
        )}
      </div>
    </div>
  );
};
