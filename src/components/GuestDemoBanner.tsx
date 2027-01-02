import React from 'react';
import { useAppState } from '../state/AppContext';

/**
 * Single source of truth for the guest-mode notice shown across course pages.
 *
 * New visitors start as a clean Guest (no progress, no sample identity). This banner lets
 * them opt in to the guided tour with seeded sample progress, and reset again afterwards.
 * Renders nothing for Firebase accounts.
 */
export const GuestDemoBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { state, isFirebaseConfigured, startFreshDemo, loadSampleProgress } = useAppState();
  if (isFirebaseConfigured) return null;

  const hasProgress =
    state.completedLessons.length > 0 ||
    state.completedProblems.length > 0 ||
    state.quizAnswers && Object.keys(state.quizAnswers).length > 0;

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant ${className}`}
      data-testid="guest-demo-banner"
    >
      <span>
        <strong className="text-on-surface">Guest mode:</strong> progress saves in this browser only — no account needed.
      </span>
      <div className="flex flex-wrap items-center gap-3">
        {!hasProgress && (
          <button
            type="button"
            onClick={loadSampleProgress}
            className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-1 rounded-lg bg-primary-container text-on-primary font-semibold hover:bg-primary transition-colors"
          >
            Load sample progress
          </button>
        )}
        {hasProgress && (
          <button
            type="button"
            onClick={startFreshDemo}
            className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] px-3 py-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-semibold hover:bg-surface-container transition-colors"
          >
            Start fresh (0%)
          </button>
        )}
        {state.applications.length > 0 && (
          <span className="text-[11px]">Sample internships &amp; notifications loaded for the tour</span>
        )}
      </div>
    </div>
  );
};
