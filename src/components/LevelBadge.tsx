import React from 'react';
import type { CurriculumLevel } from '../data/curriculumTypes';

export const CURRICULUM_LEVELS: readonly CurriculumLevel[] = [
  'Basic',
  'Medium',
  'High',
  'Extra High',
] as const;

interface LevelTokenStyle {
  background: string;
  color: string;
  borderColor: string;
}

const LEVEL_STYLE_MAP: Record<CurriculumLevel, LevelTokenStyle> = {
  Basic: {
    background: 'rgb(var(--color-primary-fixed))',
    color: 'rgb(var(--color-primary-ink))',
    borderColor: 'rgb(var(--color-primary-fixed-dim))',
  },
  Medium: {
    background: 'rgb(var(--color-tertiary-fixed))',
    color: 'rgb(var(--color-on-tertiary-fixed-variant))',
    borderColor: 'rgb(var(--color-tertiary-fixed-dim))',
  },
  High: {
    background: 'rgb(var(--color-secondary-fixed))',
    color: 'rgb(var(--color-secondary-ink))',
    borderColor: 'rgb(var(--color-secondary-fixed-dim))',
  },
  'Extra High': {
    background: 'rgb(var(--color-inverse-surface))',
    color: 'rgb(var(--color-inverse-on-surface))',
    borderColor: 'rgb(var(--color-on-surface))',
  },
};

export interface LevelBadgeProps {
  level: CurriculumLevel;
  compact?: boolean;
  className?: string;
}

/** Displays a palette-aligned difficulty badge for Basic through Extra High progression. */
export const LevelBadge: React.FC<LevelBadgeProps> = ({
  level,
  compact = false,
  className = '',
}) => {
  const style = LEVEL_STYLE_MAP[level];
  return (
    <span
      style={style}
      className={`inline-flex items-center justify-center rounded-full border font-semibold whitespace-nowrap leading-tight ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } ${className}`.trim()}
      aria-label={`Level: ${level}`}
    >
      {level}
    </span>
  );
};
