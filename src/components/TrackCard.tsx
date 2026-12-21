import React from 'react';
import type { CurriculumLevel } from '../data/curriculumTypes';
import { LevelBadge } from './LevelBadge';
import { TopicVisualArt } from './TopicVisualArt';

export interface TrackCardAction {
  label: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface TrackCardProps {
  slug: string;
  title: string;
  description: string;
  category: string;
  level: CurriculumLevel | string;
  duration: string;
  modules: number;
  lessons: number;
  problems: number;
  completed: number;
  free?: boolean;
  saved?: boolean;
  featured?: boolean;
  onToggleSaved?: () => void;
  openAction: TrackCardAction;
  syllabusAction?: TrackCardAction;
  visualizerAction?: TrackCardAction;
  visualSlot?: React.ReactNode;
  className?: string;
}

const isCurriculumLevel = (value: string): value is CurriculumLevel =>
  value === 'Basic' || value === 'Medium' || value === 'High' || value === 'Extra High';

const ActionButton: React.FC<{
  action: TrackCardAction;
  variant: 'primary' | 'outline' | 'quiet';
}> = ({ action, variant }) => {
  const base =
    'inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-primary-ink active:scale-[0.97]';
  const styles =
    variant === 'primary'
      ? 'bg-primary-container text-on-primary hover:bg-primary'
      : variant === 'outline'
        ? 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-primary-fixed/40'
        : 'bg-transparent text-secondary-ink hover:bg-secondary-fixed/50 px-2';

  if (action.href && !action.disabled) {
    return (
      <a href={action.href} onClick={action.onClick} className={`${base} ${styles}`}>
        {action.label}
      </a>
    );
  }
  return (
    <button
      type="button"
      disabled={action.disabled || !action.onClick}
      onClick={action.onClick}
      className={`${base} ${styles} disabled:opacity-45 disabled:cursor-not-allowed`}
    >
      {action.label}
    </button>
  );
};

/** Five-track catalog card with TopicVisualArt slot and optional full-width featured layout (fixes 5th-card orphan). */
export const TrackCard: React.FC<TrackCardProps> = ({
  slug,
  title,
  description,
  category,
  level,
  duration,
  modules,
  lessons,
  problems,
  completed,
  free = true,
  saved = false,
  featured = false,
  onToggleSaved,
  openAction,
  syllabusAction,
  visualizerAction,
  visualSlot,
  className = '',
}) => {
  const pct = lessons > 0 ? Math.max(0, Math.min(100, Math.round((completed / lessons) * 100))) : 0;

  return (
    <article
      className={`bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 shadow-sm cv-motion-card min-w-0 ${
        featured ? 'md:col-span-2' : ''
      } ${className}`.trim()}
    >
      <div
        className={`grid gap-5 items-stretch ${
          featured ? 'grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)_220px]' : 'grid-cols-1 sm:grid-cols-[36%_minmax(0,1fr)]'
        }`}
      >
        <div className="flex items-center justify-center min-w-0">
          {visualSlot ?? <TopicVisualArt slug={slug} />}
        </div>

        <div className="flex flex-col gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-ink">
                {category}
              </span>
              {isCurriculumLevel(level) ? (
                <LevelBadge level={level} compact />
              ) : (
                <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold">
                  {level}
                </span>
              )}
              {free && (
                <span className="px-2 py-0.5 rounded-full bg-[#D9FBE7] text-[#08783D] text-[11px] font-semibold">
                  Free
                </span>
              )}
            </div>

            {onToggleSaved && (
              <button
                type="button"
                onClick={onToggleSaved}
                aria-label={saved ? `Remove ${title} bookmark` : `Bookmark ${title}`}
                aria-pressed={saved}
                className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] rounded-lg text-secondary-ink hover:bg-secondary-fixed/50 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-primary-ink"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill={saved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden="true"
                >
                  <path d="M6 3h12v18l-6-4-6 4z" />
                </svg>
              </button>
            )}
          </div>

          <h3 className="text-lg font-semibold tracking-tight text-on-surface">{title}</h3>
          <p className="text-sm text-on-surface-variant leading-relaxed">{description}</p>

          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-on-surface-variant tabular-nums">
            <span>{duration}</span>
            <span>{modules} modules</span>
            <span>{lessons} lessons</span>
            <span>{problems} problems</span>
          </div>
        </div>

        {featured && (
          <div className="flex flex-col justify-between gap-3 pt-3 md:pt-0 md:pl-5 border-t md:border-t-0 md:border-l border-outline-variant/70">
            <div>
              <div className="flex items-center justify-between text-xs text-on-surface-variant mb-1.5 tabular-nums">
                <span>
                  Progress ({completed}/{lessons})
                </span>
                <strong className="text-on-surface">{pct}%</strong>
              </div>
              <div
                className="h-2 rounded-full bg-surface-container overflow-hidden"
                role="progressbar"
                aria-label={`${title} progress`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
              >
                <span className="block h-full rounded-full bg-primary-container" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ActionButton action={openAction} variant="primary" />
              {syllabusAction && <ActionButton action={syllabusAction} variant="outline" />}
              {visualizerAction && <ActionButton action={visualizerAction} variant="quiet" />}
            </div>
          </div>
        )}
      </div>

      {!featured && (
        <>
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-on-surface-variant mb-1.5 tabular-nums">
              <span>
                Progress ({completed}/{lessons})
              </span>
              <strong className="text-on-surface">{pct}%</strong>
            </div>
            <div
              className="h-2 rounded-full bg-surface-container overflow-hidden"
              role="progressbar"
              aria-label={`${title} progress`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <span className="block h-full rounded-full bg-primary-container" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-outline-variant/70 flex flex-wrap items-center justify-between gap-2">
            <div>{visualizerAction && <ActionButton action={visualizerAction} variant="quiet" />}</div>
            <div className="flex flex-wrap items-center gap-2">
              {syllabusAction && <ActionButton action={syllabusAction} variant="outline" />}
              <ActionButton action={openAction} variant="primary" />
            </div>
          </div>
        </>
      )}
    </article>
  );
};
