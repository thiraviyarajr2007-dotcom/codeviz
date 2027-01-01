import React, { useEffect } from 'react';
import { LessonVisualSpec, VisualTraceStep } from '../data/curriculumTypes';
import { useScrubGuard } from '../lib/useScrubGuard';

interface TraceEngineViewerProps {
  visualSpec: LessonVisualSpec;
  simIdx: number;
  simSpeed: number;
  simPlaying: boolean;
  onStepChange: (idx: number) => void;
  onSpeedChange: (speed: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
}

export const TraceEngineViewer: React.FC<TraceEngineViewerProps> = ({
  visualSpec,
  simIdx,
  simSpeed,
  simPlaying,
  onStepChange,
  onSpeedChange,
  onTogglePlay,
  onReset,
}) => {
  const simSteps: VisualTraceStep[] = visualSpec.mode === 'simulation' ? visualSpec.steps ?? [] : [];
  const safeSimIdx = Math.min(simIdx, Math.max(0, simSteps.length - 1));
  const simStep = simSteps[safeSimIdx];
  const isLastStep = simSteps.length > 0 && safeSimIdx >= simSteps.length - 1;

  const prevStep = safeSimIdx > 0 ? simSteps[safeSimIdx - 1] : undefined;
  const { isScrubbing, rangeScrubProps, pulseRepeatScrub } = useScrubGuard();

  useEffect(() => {
    if (visualSpec.mode !== 'simulation' || simSteps.length === 0) return;
    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (e.repeat) pulseRepeatScrub();
        onStepChange(Math.min(simSteps.length - 1, safeSimIdx + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (e.repeat) pulseRepeatScrub();
        onStepChange(Math.max(0, safeSimIdx - 1));
      } else if (e.key === ' ') {
        if (tag === 'button' || tag === 'a') return;
        e.preventDefault();
        if (isLastStep && !simPlaying) onStepChange(0);
        onTogglePlay();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        onReset();
      }
    };
    window.addEventListener('keydown', onWindowKeyDown);
    return () => window.removeEventListener('keydown', onWindowKeyDown);
  }, [visualSpec.mode, simSteps.length, safeSimIdx, isLastStep, simPlaying, onStepChange, onTogglePlay, onReset]);

  return (
    <div
      tabIndex={visualSpec.mode === 'simulation' ? 0 : undefined}
      aria-label={visualSpec.title}
      style={{ '--speed': simSpeed } as React.CSSProperties}
      className={`w-full min-w-0 break-words border border-outline-variant rounded-xl p-4 sm:p-5 viz-grid-bg space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isScrubbing ? 'is-scrubbing' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <div className="min-w-0 flex-1">
          <h2 className="font-title-sm text-title-sm text-on-surface break-words">{visualSpec.title}</h2>
          <p className="text-xs text-on-surface-variant break-words">{visualSpec.caption}</p>
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
            visualSpec.mode === 'simulation'
              ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
              : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant'
          }`}
        >
          {visualSpec.mode === 'simulation' ? 'Curated Interactive Simulation' : 'Static Visual Explanation'}
        </span>
      </div>

      {visualSpec.mode === 'simulation' && simSteps.length > 0 && simStep && (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-primary-ink tabular-nums">
                {simStep.label} (Step {safeSimIdx + 1} / {simSteps.length})
              </span>
              {isLastStep && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                  Trace Complete
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 trace-controls">
              <select
                aria-label="Simulation playback speed"
                value={simSpeed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="rounded-lg border-outline-variant bg-surface-container-lowest text-xs py-1 px-2"
              >
                {[0.5, 1, 1.5, 2].map((speed) => (
                  <option key={speed} value={speed}>
                    {speed}×
                  </option>
                ))}
              </select>
              <button
                type="button"
                aria-label="Previous Simulation Step"
                disabled={safeSimIdx === 0}
                onClick={() => onStepChange(Math.max(0, safeSimIdx - 1))}
                className="p-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container disabled:opacity-40 active:scale-[0.97] transition-transform duration-100"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">skip_previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (isLastStep && !simPlaying) onStepChange(0);
                  onTogglePlay();
                }}
                className="min-w-[82px] justify-center px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold flex items-center gap-1 shadow-sm hover:bg-primary active:scale-[0.97] transition-transform duration-100"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[15px]">
                  {simPlaying ? 'pause' : 'play_arrow'}
                </span>
                {simPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                aria-label="Next Simulation Step"
                disabled={isLastStep}
                onClick={() => onStepChange(Math.min(simSteps.length - 1, safeSimIdx + 1))}
                className="p-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container disabled:opacity-40 active:scale-[0.97] transition-transform duration-100"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">skip_next</span>
              </button>
              <button
                type="button"
                aria-label="Reset Simulation"
                onClick={onReset}
                className="p-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container active:scale-[0.97] transition-transform duration-100"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">replay</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="range"
              aria-label="Simulation step scrubber"
              min={0}
              max={simSteps.length - 1}
              value={safeSimIdx}
              onChange={(e) => onStepChange(Number(e.target.value))}
              {...rangeScrubProps}
              className="flex-1 min-h-[36px] accent-primary-container"
            />
            <span className="font-mono text-[11px] text-on-surface-variant tabular-nums">
              {Math.round(((safeSimIdx + 1) / simSteps.length) * 100)}%
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(() => {
              const currState = simStep.state;
              const prevState = prevStep?.state;
              const allKeys = [
                ...Object.keys(currState),
                ...(prevState ? Object.keys(prevState).filter((k) => !Object.prototype.hasOwnProperty.call(currState, k)) : []),
              ];
              return allKeys.map((name) => {
                const currHas = Object.prototype.hasOwnProperty.call(currState, name);
                const prevHas = prevState !== undefined && Object.prototype.hasOwnProperty.call(prevState, name);
                const value = currHas ? currState[name] : undefined;
                const before = prevHas && prevState ? prevState[name] : undefined;

                const status: 'added' | 'changed' | 'removed' | 'unchanged' =
                  prevState === undefined
                    ? 'unchanged'
                    : currHas && !prevHas
                      ? 'added'
                      : !currHas && prevHas
                        ? 'removed'
                        : before !== value
                          ? 'changed'
                          : 'unchanged';

                const cardClasses =
                  status === 'added'
                    ? 'border-emerald-600 bg-emerald-50/70 depth-cell-active'
                    : status === 'changed'
                      ? 'border-secondary bg-secondary-fixed/35 depth-cell-active'
                      : status === 'removed'
                        ? 'border-error bg-error-container/30 opacity-85 depth-cell'
                        : 'border-outline-variant bg-surface-container-lowest depth-cell';

                const badgeClasses =
                  status === 'added'
                    ? 'bg-emerald-700 text-white'
                    : status === 'changed'
                      ? 'bg-secondary-ink text-on-secondary'
                      : status === 'removed'
                        ? 'bg-error text-on-error'
                        : 'bg-surface-container text-on-surface-variant border border-outline-variant';

                const badgeLabel =
                  status === 'added'
                    ? 'Added'
                    : status === 'changed'
                      ? 'Changed'
                      : status === 'removed'
                        ? 'Removed'
                        : 'Unchanged';

                return (
                  <div
                    key={name}
                    data-cv-motion=""
                    className={`min-w-0 rounded-lg border-l-4 p-3 transition-colors ${
                      status === 'changed' || status === 'added' ? 'cv-diff-tint' : ''
                    } ${cardClasses}`}
                  >
                    <dt className="flex items-center justify-between gap-2 text-xs font-semibold text-on-surface-variant break-words">
                      <span>{name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide shrink-0 ${badgeClasses}`}
                      >
                        {badgeLabel}
                      </span>
                    </dt>
                    <dd
                      key={status === 'changed' || status === 'added' ? `${name}-${value}` : name}
                      data-cv-motion=""
                      className={`mt-1 font-mono text-sm font-semibold break-words text-on-surface ${
                        status === 'changed' || status === 'added' ? 'cv-diff-enter' : ''
                      }`}
                    >
                      {status === 'changed' && (
                        <>
                          <span className="sr-only">Previously </span>
                          <del className="font-normal text-on-surface-variant">{before}</del>
                          <span aria-hidden="true"> → </span>
                          <span className="sr-only"> now </span>
                        </>
                      )}
                      {status === 'removed' ? (
                        <>
                          <span className="sr-only">Previously </span>
                          <del className="font-normal text-on-surface-variant">{before}</del>
                          <span aria-hidden="true"> → </span>
                          <span className="sr-only"> now </span>
                          <span className="italic font-normal text-on-surface-variant">removed</span>
                        </>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                );
              });
            })()}
          </dl>

          {simStep.output && (
            <div className="w-full min-w-0 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 font-mono text-xs text-emerald-900">
              <strong>Output:</strong><pre className="whitespace-pre-wrap break-words">{simStep.output}</pre>
            </div>
          )}

          <div aria-live="polite" className="w-full min-w-0 break-words p-3 rounded-lg bg-primary-fixed/40 border border-primary-fixed-dim text-xs sm:text-sm text-on-primary-fixed">
            {simStep.note}
          </div>
        </div>
      )}

      {visualSpec.mode === 'static' && visualSpec.rows && (
        <div tabIndex={0} role="region" aria-label="Comparison trace table" className="overflow-x-auto bg-surface-container-lowest rounded-lg border border-outline-variant">
          <table className="w-full text-left text-xs border-collapse">
            {visualSpec.headers && (
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  {visualSpec.headers.map((h) => (
                    <th key={h} className="px-3 py-2 font-semibold text-on-surface-variant">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody className="divide-y divide-outline-variant/60">
              {visualSpec.rows.map((r, i) => (
                <tr key={i}>
                  <td className="px-3 py-2 font-mono font-semibold text-on-surface">{r.left}</td>
                  {r.middle !== undefined && <td className="px-3 py-2 font-mono text-primary-ink">{r.middle}</td>}
                  <td className="px-3 py-2 text-on-surface-variant">{r.right}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
