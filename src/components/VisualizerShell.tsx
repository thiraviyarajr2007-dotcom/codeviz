import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { VISUALIZER_LINKS } from '../data/catalog';

interface VisualizerShellProps {
  title: string;
  trackLabel: string;
  filename: string;
  stepIndex: number;
  totalSteps: number;
  playing: boolean;
  speed: number;
  onStepChange: (idx: number) => void;
  onTogglePlay: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  codeLines: string[];
  activeLine: number;
  explanation: string;
  extraControls?: React.ReactNode;
  children: React.ReactNode;
}

export const VisualizerShell: React.FC<VisualizerShellProps> = ({
  title,
  trackLabel,
  filename,
  stepIndex,
  totalSteps,
  playing,
  speed,
  onStepChange,
  onTogglePlay,
  onReset,
  onSpeedChange,
  codeLines,
  activeLine,
  explanation,
  extraControls,
  children,
}) => {
  useEffect(() => {
    if (!playing) return;
    const delay = Math.round(1200 / speed);
    const timer = window.setInterval(() => {
      if (stepIndex >= totalSteps - 1) {
        onTogglePlay();
      } else {
        onStepChange(stepIndex + 1);
      }
    }, delay);
    return () => window.clearInterval(timer);
  }, [playing, speed, stepIndex, totalSteps, onStepChange, onTogglePlay]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 glass-chrome border-b border-outline-variant/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo to="/dashboard" size="sm" />
            <span className="text-outline-variant hidden sm:inline">/</span>
            <span className="text-xs font-semibold text-primary hidden sm:inline truncate">{trackLabel}</span>
            <span className="text-outline-variant hidden md:inline">/</span>
            <h1 className="text-sm font-semibold text-on-surface truncate">{title}</h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden lg:flex items-center gap-1">
              {VISUALIZER_LINKS.slice(1, 5).map((v) => (
                <Link
                  key={v.path}
                  to={v.path}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                    v.title.includes(title.split(' ')[0])
                      ? 'bg-primary-fixed text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  {v.title.split('&')[0].trim()}
                </Link>
              ))}
            </div>
            <Link
              to="/courses"
              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Courses
            </Link>
            <Link
              to="/dashboard"
              className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 space-y-5 animate-fade-slide-in">
        {/* Playback & Stepper Bar */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-primary-fixed text-on-primary-fixed-variant font-mono text-xs font-semibold">
              {filename}
            </span>
            {extraControls}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onStepChange(Math.max(0, stepIndex - 1))}
                disabled={stepIndex === 0}
                aria-label="Previous Step"
                className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-[18px]">skip_previous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIndex >= totalSteps - 1 && !playing) {
                    onStepChange(0);
                  }
                  onTogglePlay();
                }}
                className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary flex items-center gap-1.5 shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {playing ? 'pause' : 'play_arrow'}
                </span>
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => onStepChange(Math.min(totalSteps - 1, stepIndex + 1))}
                disabled={stepIndex >= totalSteps - 1}
                aria-label="Next Step"
                className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container disabled:opacity-40"
              >
                <span className="material-symbols-outlined text-[18px]">skip_next</span>
              </button>
              <button
                type="button"
                onClick={onReset}
                aria-label="Reset"
                className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
              >
                <span className="material-symbols-outlined text-[18px]">replay</span>
              </button>
            </div>

            <div className="flex items-center gap-2 border-l border-outline-variant pl-3">
              <label htmlFor="viz-speed" className="text-xs text-on-surface-variant font-medium">
                Speed
              </label>
              <select
                id="viz-speed"
                value={speed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-mono py-1 px-2"
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>
            </div>

            <div className="flex items-center gap-2 border-l border-outline-variant pl-3">
              <input
                type="range"
                aria-label="Step scrubber"
                min={0}
                max={Math.max(0, totalSteps - 1)}
                value={stepIndex}
                onChange={(e) => onStepChange(Number(e.target.value))}
                className="w-24 sm:w-32 accent-primary-container"
              />
              <span className="font-mono text-xs font-semibold text-primary tabular-nums min-w-[74px] text-right">
                Step {stepIndex + 1} / {totalSteps}
              </span>
            </div>
          </div>
        </div>

        {/* Split Pane: Code + Visualization Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Code Trace Pane */}
          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-label-caps font-label-caps text-on-surface-variant uppercase">
                  Execution Trace
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  Line {activeLine}
                </span>
              </div>
              <pre className="font-code-base text-code-base leading-relaxed overflow-x-auto bg-surface-container-low/60 p-3 rounded-lg border border-outline-variant/60">
                <code className="block space-y-0.5">
                  {codeLines.map((line, i) => {
                    const lineNum = i + 1;
                    const isActive = lineNum === activeLine;
                    return (
                      <div
                        key={lineNum}
                        className={`px-2 py-0.5 rounded transition-colors ${
                          isActive
                            ? 'bg-primary-fixed text-on-primary-fixed font-semibold border-l-[3px] border-primary-container'
                            : 'text-on-surface'
                        }`}
                      >
                        <span className="text-outline select-none mr-3 tabular-nums inline-block w-4 text-right">
                          {lineNum}
                        </span>
                        <span>{line}</span>
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>

            <div className="mt-4 p-3.5 rounded-lg bg-primary-fixed/40 border border-primary-fixed-dim flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-primary mt-0.5 shrink-0">info</span>
              <p className="text-xs sm:text-sm text-on-primary-fixed leading-relaxed">{explanation}</p>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 sm:p-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
