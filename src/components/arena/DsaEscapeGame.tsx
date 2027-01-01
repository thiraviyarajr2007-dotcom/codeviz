import React, { useState } from 'react';
import type { DsaEscapePayload } from '../../types/arena';

interface DsaEscapeGameProps {
  payload: DsaEscapePayload;
  onActionCorrect: () => void;
  onActionWrong: (explanation: string) => void;
  onWin: (details: { attempts: number }) => void;
}

export const DsaEscapeGame: React.FC<DsaEscapeGameProps> = ({
  payload,
  onActionCorrect,
  onActionWrong,
  onWin,
}) => {
  const [path, setPath] = useState<string[]>([payload.startNodeId]);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const currentNodeId = path[path.length - 1];
  const currentNode = payload.nodes.find((n) => n.id === currentNodeId);
  const targetNode = payload.nodes.find((n) => n.id === payload.targetNodeId);

  const handleTapNode = (nodeId: string) => {
    if (currentNodeId === payload.targetNodeId) return;
    setAttempts((a) => a + 1);

    const expectedNext = payload.expectedPath[path.length];
    if (nodeId === expectedNext) {
      const nextPath = [...path, nodeId];
      setPath(nextPath);
      onActionCorrect();
      setFeedback({ ok: true, message: `Followed pointer to node ${payload.nodes.find((n) => n.id === nodeId)?.value ?? nodeId}.` });

      if (nodeId === payload.targetNodeId && nextPath.length === payload.expectedPath.length) {
        setFeedback({ ok: true, message: payload.successMessage });
        onWin({ attempts: attempts + 1 });
      }
      return;
    }

    const clickedVal = payload.nodes.find((n) => n.id === nodeId)?.value ?? nodeId;
    const msg = `Cannot jump directly to ${clickedVal} from ${currentNode?.value ?? currentNodeId}. Linked lists require following next pointers sequentially.`;
    setFeedback({ ok: false, message: msg });
    onActionWrong(msg);
  };

  const handleReset = () => {
    setPath([payload.startNodeId]);
    setFeedback(null);
  };

  return (
    <div className="space-y-5 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-primary">
            DSA Escape Protocol · {payload.structure.toUpperCase()}
          </div>
          <p className="mt-1 text-sm font-medium text-on-surface">{payload.mission}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            TARGET = {targetNode?.value ?? payload.targetNodeId}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-outline-variant bg-surface-container px-3 py-1.5 text-xs font-semibold text-on-surface hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">restart_alt</span>
            Reset Path
          </button>
        </div>
      </div>

      {/* Interactive Node Chain */}
      <div className="flex flex-wrap items-center gap-2 py-2" role="group" aria-label="Linked list nodes">
        <span className="rounded-lg bg-surface-container px-2.5 py-1 font-mono text-xs font-bold text-on-surface-variant">
          HEAD →
        </span>
        {payload.nodes.map((node, idx) => {
          const visitedIdx = path.indexOf(node.id);
          const isVisited = visitedIdx !== -1;
          const isCurrent = currentNodeId === node.id;
          const isTarget = node.id === payload.targetNodeId;
          return (
            <React.Fragment key={node.id}>
              <button
                type="button"
                onClick={() => handleTapNode(node.id)}
                className={`flex min-h-[56px] min-w-[84px] flex-col items-center justify-center rounded-xl border px-3 py-2 font-mono transition ${
                  isCurrent
                    ? 'border-primary bg-primary text-white shadow-sm'
                    : isVisited
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-on-surface'
                    : isTarget
                    ? 'border-amber-500/60 bg-amber-500/10 text-on-surface hover:border-primary'
                    : 'border-outline-variant bg-surface-container text-on-surface hover:border-primary/60'
                }`}
              >
                <span className="text-base font-extrabold">{node.value}</span>
                <span className="text-[10px] opacity-80">
                  {isCurrent ? 'CURRENT' : isVisited ? `STEP ${visitedIdx + 1}` : isTarget ? 'EXIT' : 'next →'}
                </span>
              </button>
              {idx < payload.nodes.length - 1 && (
                <span className="font-mono text-sm font-bold text-on-surface-variant" aria-hidden="true">
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
        <span className="rounded-lg bg-surface-container px-2.5 py-1 font-mono text-xs font-bold text-on-surface-variant">
          → NULL
        </span>
      </div>

      <div className="rounded-xl border border-outline-variant bg-surface-container p-3 text-xs text-on-surface">
        <strong>Active Traversal Path:</strong>{' '}
        <span className="font-mono">
          {path.map((id) => payload.nodes.find((n) => n.id === id)?.value ?? id).join(' → ')}
        </span>
      </div>

      {feedback && (
        <div
          role="status"
          className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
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
  );
};
