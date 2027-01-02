import React from 'react';

interface PlaybackBarProps {
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onRestart: () => void;
  onSpeedChange: (speed: number) => void;
  onScrub: (idx: number) => void;
}

export const PlaybackBar: React.FC<PlaybackBarProps> = ({
  stepIndex,
  totalSteps,
  isPlaying,
  speed,
  onPrev,
  onTogglePlay,
  onNext,
  onRestart,
  onSpeedChange,
  onScrub,
}) => {
  return (
    <div className="fixed sm:static bottom-0 left-0 right-0 z-30 border-t sm:border border-outline-variant bg-surface-container-lowest/95 backdrop-blur px-3 py-2 sm:rounded-xl flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onPrev}
          disabled={stepIndex <= 0}
          aria-label="Previous step"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg border border-outline-variant text-on-surface disabled:opacity-40 hover:bg-surface-container-low"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">skip_previous</span>
        </button>
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="inline-flex items-center justify-center gap-1 min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={stepIndex >= totalSteps - 1}
          aria-label="Next step"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg border border-outline-variant text-on-surface disabled:opacity-40 hover:bg-surface-container-low"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">skip_next</span>
        </button>
        <button
          type="button"
          onClick={onRestart}
          aria-label="Restart trace"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-low"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">replay</span>
        </button>
      </div>

      <div className="flex items-center gap-3 flex-1 min-w-[160px] max-w-sm">
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={stepIndex}
          onChange={(e) => onScrub(Number(e.target.value))}
          aria-label="Trace step scrubber"
          className="w-full accent-primary"
        />
        <span className="text-xs font-mono text-on-surface-variant whitespace-nowrap">
          Step {stepIndex + 1} of {totalSteps}
        </span>
      </div>

      <select
        aria-label="Playback speed"
        value={speed}
        onChange={(e) => onSpeedChange(Number(e.target.value))}
        className="min-h-[44px] sm:min-h-[36px] px-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface"
      >
        <option value={0.5}>0.5×</option>
        <option value={1}>1×</option>
        <option value={1.5}>1.5×</option>
        <option value={2}>2×</option>
      </select>
    </div>
  );
};
