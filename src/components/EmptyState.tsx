import React from 'react';

export type EmptyStateVariant = 'no-search-results' | 'locked-lesson' | 'generic';

export interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

const DEFAULT_COPY: Record<
  EmptyStateVariant,
  { title: string; description: string; actionLabel: string }
> = {
  'no-search-results': {
    title: 'No matching courses or lessons',
    description: 'Try clearing your search query or switching back to All Levels.',
    actionLabel: 'Reset filters',
  },
  'locked-lesson': {
    title: 'Lesson planned for upcoming release',
    description: 'This lesson is part of the five-track roadmap and is not open for study yet.',
    actionLabel: 'Back to course syllabus',
  },
  generic: {
    title: 'Nothing to show here yet',
    description: 'Choose a track or visualizer to start exploring step by step.',
    actionLabel: 'Browse courses',
  },
};

/** Palette-aligned empty state for search misses, planned/locked lessons, and empty lists. */
export const EmptyState: React.FC<EmptyStateProps> = ({
  variant = 'generic',
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className = '',
}) => {
  const copy = DEFAULT_COPY[variant];
  const resolvedTitle = title ?? copy.title;
  const resolvedDescription = description ?? copy.description;
  const resolvedAction = actionLabel ?? copy.actionLabel;
  const isLocked = variant === 'locked-lesson';

  return (
    <section
      role="status"
      className={`bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 sm:p-10 text-center flex flex-col items-center gap-3 shadow-sm cv-motion-reveal ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          isLocked
            ? 'bg-secondary-fixed text-secondary-ink'
            : 'bg-primary-fixed text-primary-ink'
        }`}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {isLocked ? (
            <>
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </>
          ) : (
            <>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </>
          )}
        </svg>
      </div>

      <h2 className="text-lg font-semibold text-on-surface">{resolvedTitle}</h2>
      <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
        {resolvedDescription}
      </p>

      {(onAction || actionHref) && (
        <div className="mt-2">
          {actionHref ? (
            <a
              href={actionHref}
              onClick={onAction}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-primary-ink active:scale-[0.97]"
            >
              {resolvedAction}
            </a>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-primary-ink active:scale-[0.97]"
            >
              {resolvedAction}
            </button>
          )}
        </div>
      )}
    </section>
  );
};
