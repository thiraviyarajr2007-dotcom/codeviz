import { Icon } from '../codeviz-six/CodeVizViews';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { VISUALIZER_LINKS } from '../data/catalog';
import { ThemeIconButton } from './ThemeToggle';
import { useActiveLineGlide, useScrubGuard } from '../lib/useScrubGuard';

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
  modeLabel?: string;
  wrapCode?: boolean;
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
  modeLabel = 'Curated Interactive Simulation',
  wrapCode = false,
  extraControls,
  children,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copiedLink, setCopiedLink] = useState(false);
  const { isScrubbing, rangeScrubProps, pulseRepeatScrub } = useScrubGuard();
  const { containerRef: codeContainerRef, metrics: glideMetrics } = useActiveLineGlide<HTMLElement>(
    activeLine,
    codeLines.length,
  );

  const handleCopyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const area = document.createElement('textarea');
        area.value = url;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand?.('copy');
        document.body.removeChild(area);
      }
    } catch {
      // Clipboard may be blocked in restricted contexts; still announce copy attempt.
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  // Input edits recreate parent callbacks. Only playback changes should restart the clock.
  const pausePress = useRef<"pointer" | "space" | null>(null);
  const controls = useRef({ onStepChange, onTogglePlay });
  useLayoutEffect(() => {
    controls.current = { onStepChange, onTogglePlay };
  }, [onStepChange, onTogglePlay]);

  // Cancel pending ticks in the same commit as a pause, seek or reset.
  useLayoutEffect(() => {
    if (!playing) return;
    if (stepIndex >= totalSteps - 1) {
      controls.current.onTogglePlay();
      return;
    }
    const delay = Math.round(1200 / speed);
    const timer = window.setTimeout(() => controls.current.onStepChange(stepIndex + 1), delay);
    return () => window.clearTimeout(timer);
  }, [playing, speed, stepIndex, totalSteps]);

  const seek = (index: number) => {
    if (playing) onTogglePlay();
    onStepChange(index);
  };

  const togglePlayback = () => {
    if (stepIndex >= totalSteps - 1 && !playing) onStepChange(0);
    onTogglePlay();
  };

  useLayoutEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target;
      if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return;

      if (event.key === ' ' && !(target instanceof Element && target.closest('button, a, [role="button"], summary'))) {
        event.preventDefault();
        if (!event.repeat) togglePlayback();
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        if (event.repeat) pulseRepeatScrub();
        const next = stepIndex + (event.key === 'ArrowLeft' ? -1 : 1);
        if (next >= 0 && next < totalSteps) seek(next);
      } else if (event.key === 'Home') {
        event.preventDefault();
        seek(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        seek(Math.max(0, totalSteps - 1));
      } else if (event.key.toLowerCase() === 'r' && !event.repeat) {
        event.preventDefault();
        onReset();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  });

  return (
    <div
      className={`min-h-dvh flex flex-col bg-background text-on-background ${isScrubbing ? 'is-scrubbing' : ''}`}
      style={{ '--speed': speed } as React.CSSProperties}
    >
      <a className="cv6-skip-link" href="#main-content">Skip to content</a>
      {/* Top Bar */}
      <header className="sticky top-0 z-30 glass-chrome border-b border-outline-variant/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 min-h-14 py-1.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo to="/dashboard" size="sm" />
            <span className="text-outline-variant hidden sm:inline">/</span>
            <span className="text-xs font-semibold text-primary-ink hidden sm:inline truncate">{trackLabel}</span>
            <span className="text-outline-variant hidden md:inline">/</span>
            <h1 className="text-[18px] sm:text-sm font-semibold text-on-surface whitespace-normal break-words leading-tight sm:truncate">{title}</h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <select
              aria-label="Switch visualizer"
              value={
                VISUALIZER_LINKS.find((v) => v.path.split('?')[0] === location.pathname)?.path ??
                location.pathname
              }
              onChange={(e) => navigate(e.target.value)}
              className="hidden sm:block min-h-[36px] rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-medium text-on-surface py-1.5 pl-2.5 pr-8 w-44 md:w-56 lg:w-[17rem] max-w-full"
            >
              {VISUALIZER_LINKS.map((v) => (
                <option key={v.path} value={v.path}>
                  {v.title}
                </option>
              ))}
            </select>
            <Link
              to="/courses"
              className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Courses
            </Link>
            <ThemeIconButton compact variant="outline" />
            <button
              type="button"
              onClick={handleCopyLink}
              className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low min-w-[88px] text-center"
            >
              {copiedLink ? 'Link copied' : 'Copy Link'}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copiedLink ? 'Link copied' : ''}
            </span>
            <Link
              to="/dashboard"
              className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 space-y-5 animate-fade-slide-in">
        {/* Playback & Stepper Bar */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 depth-card">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-primary-fixed text-on-primary-fixed-variant font-mono text-xs font-semibold">
              {filename}
            </span>
            <span className="text-xs font-medium text-on-surface-variant">
              {modeLabel.startsWith('Live ')
                ? 'Live execution trace'
                : modeLabel === 'Input-Driven Simulation'
                  ? 'Interactive simulation'
                  : 'Curated simulation'}
            </span>
            {extraControls}
          </div>

          <div className="trace-controls flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => seek(Math.max(0, stepIndex - 1))}
                disabled={stepIndex === 0}
                aria-label="Previous Step"
                className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] p-2 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container disabled:opacity-40 active:scale-[0.97] transition-transform duration-100"
              >
                <Icon name="prev"/>
              </button>
              <button
                type="button"
                onPointerDown={() => { pausePress.current = playing ? 'pointer' : null; }}
                onPointerCancel={() => { pausePress.current = null; }}
                onKeyDown={(event) => {
                  if (!event.repeat) pausePress.current = event.key === ' ' && playing ? 'space' : null;
                }}
                onBlur={() => { pausePress.current = null; }}
                onClick={(event) => {
                  // A press begun on Pause must never become Replay on release.
                  const startedOnPause = pausePress.current === (event.detail ? 'pointer' : 'space');
                  pausePress.current = null;
                  if (startedOnPause && !playing) return;
                  togglePlayback();
                }}
                className="min-w-[92px] min-h-[44px] justify-center px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary flex items-center gap-1.5 shadow-sm active:scale-[0.97] transition-transform duration-100"
              >
                <Icon name={playing ? "pause" : "play"} size={16}/>
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => seek(Math.min(totalSteps - 1, stepIndex + 1))}
                disabled={stepIndex >= totalSteps - 1}
                aria-label="Next Step"
                className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] p-2 rounded-lg border border-outline-variant bg-surface-container-lowest hover:bg-surface-container disabled:opacity-40 active:scale-[0.97] transition-transform duration-100"
              >
                <Icon name="next"/>
              </button>
              <button
                type="button"
                onClick={onReset}
                aria-label="Reset"
                className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] p-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container active:scale-[0.97] transition-transform duration-100"
              >
                <Icon name="reset"/>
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
                onChange={(e) => seek(Number(e.target.value))}
                {...rangeScrubProps}
                className="w-24 sm:w-32 accent-primary-container min-h-[36px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5"
              />
              <span className="font-mono text-xs font-semibold text-primary-ink tabular-nums min-w-[78px] text-right">
                Step {stepIndex + 1} / {totalSteps}
              </span>
            </div>
          </div>
        </div>

        {/* Split Pane: Code + Visualization Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Code Trace Pane */}
          <div className="lg:col-span-5 min-w-0 bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between depth-card">
            <div className="min-w-0">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-on-surface-variant">
                  Execution trace
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  Line {activeLine}
                </span>
              </div>
              <pre tabIndex={0} role="region" aria-label="Execution trace code" className="max-w-full font-code-base text-xs sm:text-code-base leading-relaxed overflow-x-auto bg-surface-container-low/70 p-3 rounded-lg border border-outline-variant/60">
                <code
                  ref={codeContainerRef}
                  className={`cv-code-track block space-y-0.5 ${wrapCode ? "xl:whitespace-pre-wrap xl:break-words" : "min-w-max"}`}
                >
                  {glideMetrics && (
                    <span
                      aria-hidden="true"
                      data-cv-motion=""
                      className="cv-code-glide"
                      style={{
                        height: `${glideMetrics.h}px`,
                        transform: `translate3d(0, ${glideMetrics.y}px, 0)`,
                      }}
                    />
                  )}
                  {codeLines.map((line, i) => {
                    const lineNum = i + 1;
                    const isActive = lineNum === activeLine;
                    return (
                      <div
                        key={lineNum}
                        data-code-line={lineNum}
                        className={`relative z-[1] px-2 py-0.5 rounded transition-colors ${
                          isActive
                            ? glideMetrics
                              ? 'text-on-primary-fixed font-semibold'
                              : 'bg-primary-fixed text-on-primary-fixed font-semibold border-l-[3px] border-primary-container'
                            : 'text-on-surface'
                        }`}
                      >
                        <span className="text-on-surface-variant select-none mr-3 tabular-nums inline-block w-4 text-right">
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
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary-ink mt-0.5 shrink-0">info</span>
              <p role="status" aria-live="polite" className="text-xs sm:text-sm text-on-primary-fixed leading-relaxed">{explanation}</p>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="lg:col-span-7 min-w-0 viz-grid-bg border border-outline-variant rounded-xl p-5 sm:p-6 depth-card flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-outline-variant/60">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-secondary-ink">
                  Live state canvas
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[11px] font-semibold">
                  {modeLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    data-cv-motion=""
                    className="h-full w-full origin-left bg-primary-container cv-step"
                    style={{
                      transform: `scaleX(${totalSteps > 1 ? (stepIndex + 1) / totalSteps : 1})`,
                    }}
                  />
                </div>
                <span className="font-mono text-[11px] font-semibold text-on-surface-variant tabular-nums">
                  {totalSteps > 1 ? Math.round(((stepIndex + 1) / totalSteps) * 100) : 100}%
                </span>
              </div>
            </div>
            <div className="flex-1">{children}</div>
          </div>
        </div>
      </main>
    </div>
  );
};
