import React, { useCallback, useEffect, useRef, useState } from 'react';

const INTRO_STORAGE_KEY = 'codeviz.landing.intro.seen.v1';
// Snappy opening: staged reveals finish within ~310ms; the beam settles by 900ms.
const INTRO_DURATION_MS = 900;

export type IntroPhase = 'idle' | 'igniting' | 'settled';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

function readIntroSeen(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return (
      window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1' ||
      window.sessionStorage.getItem('cv-intro') === '1'
    );
  } catch {
    return false;
  }
}

function writeIntroSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    window.sessionStorage.setItem('cv-intro', '1');
  } catch {
    // Ignore storage quota / privacy mode errors cleanly.
  }
}

export interface LandingIntroController {
  phase: IntroPhase;
  cycle: number;
  isActive: boolean;
  replay: () => void;
  settle: () => void;
}

/**
 * Manages the non-blocking opening hero sequence:
 * auto-plays once per browser session unless prefers-reduced-motion is active,
 * and supports instant manual replay without unmounting the interactive stage.
 */
export function useLandingIntro(durationMs = INTRO_DURATION_MS): LandingIntroController {
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (prefersReducedMotion()) return 'settled';
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('cv-intro')) {
      return 'igniting';
    }
    return readIntroSeen() ? 'settled' : 'igniting';
  });
  const [cycle, setCycle] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const settle = useCallback(() => {
    clearTimer();
    writeIntroSeen();
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('cv-intro');
    }
    setPhase('settled');
  }, [clearTimer]);

  const replay = useCallback(() => {
    clearTimer();
    setCycle((c) => c + 1);
    if (prefersReducedMotion()) {
      writeIntroSeen();
      setPhase('settled');
      return;
    }
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('cv-intro');
    }
    setPhase('igniting');
  }, [clearTimer]);

  useEffect(() => {
    if (phase !== 'igniting') return;
    writeIntroSeen();
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('cv-intro');
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('cv-intro');
      }
      setPhase('settled');
    }, durationMs);
    return () => {
      clearTimer();
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('cv-intro');
      }
    };
  }, [phase, cycle, durationMs, clearTimer]);

  return {
    phase,
    cycle,
    isActive: phase === 'igniting',
    replay,
    settle,
  };
}

/**
 * Lightweight SVG ignition beam and status ribbon positioned directly above the
 * live BinaryDemo frame. Purely decorative beam layers use pointer-events-none
 * so learner playback controls stay interactive from frame 0.
 */
export const LandingIntroStageRibbon: React.FC<{
  phase: IntroPhase;
  cycle: number;
  onReplay: () => void;
}> = ({ phase, cycle, onReplay }) => {
  const isIgniting = phase === 'igniting';

  return (
    <div
      className={`cv6-intro-ribbon ${isIgniting ? 'is-igniting' : 'is-settled'}`}
      data-intro-phase={phase}
      data-intro-cycle={cycle}
    >
      <div className="cv6-intro-beam-track" aria-hidden="true">
        <svg
          key={cycle}
          className="cv6-intro-beam-svg"
          viewBox="0 0 640 16"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="cv6-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(var(--color-primary))" stopOpacity="0" />
              <stop offset="45%" stopColor="rgb(var(--color-primary))" stopOpacity="0.95" />
              <stop offset="82%" stopColor="rgb(var(--color-secondary))" stopOpacity="0.95" />
              <stop offset="100%" stopColor="rgb(var(--color-secondary))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="8"
            x2="640"
            y2="8"
            stroke="rgb(var(--color-outline-variant) / 0.45)"
            strokeWidth="1.5"
          />
          <path
            d="M 0 8 L 640 8"
            stroke="url(#cv6-beam-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="cv6-intro-beam-path"
          />
          <circle cx="198" cy="8" r="3" className="cv6-intro-node cv6-intro-node-a" />
          <circle cx="426" cy="8" r="3" className="cv6-intro-node cv6-intro-node-b" />
        </svg>
      </div>

      <div className="cv6-intro-status-row">
        <span className="cv6-intro-status-pill" aria-live="polite">
          <span>{isIgniting ? 'Tracing mid -> index 4' : 'Live execution stage'}</span>
        </span>
        <button
          type="button"
          className="cv6-intro-replay"
          onClick={onReplay}
          aria-label="Replay intro — opening hero sequence"
        >
          <svg
            aria-hidden="true"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 11a9 9 0 1 1 2 7" />
            <path d="M3 4v7h7" />
          </svg>
          <span>Replay intro</span>
        </button>
      </div>
    </div>
  );
};

export const LandingProofStrip: React.FC<{ freeCourseCount: number }> = ({ freeCourseCount }) => (
  <ul className="cv6-proof-strip cv6-reveal" aria-label="Platform highlights">
    <li style={{ '--i': 0 } as React.CSSProperties}>
      <strong>{freeCourseCount}</strong>
      <span>Free tracks</span>
    </li>
    <li style={{ '--i': 1 } as React.CSSProperties}>
      <strong>Pyodide &amp; SQL</strong>
      <span>In-browser runners</span>
    </li>
    <li style={{ '--i': 2 } as React.CSSProperties}>
      <strong>0 setup</strong>
      <span>Step-by-step memory</span>
    </li>
  </ul>
);
