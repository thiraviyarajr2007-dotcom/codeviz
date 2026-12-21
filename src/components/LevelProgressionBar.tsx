import React from 'react';
import type { CurriculumLevel } from '../data/curriculumTypes';
import { CURRICULUM_LEVELS } from './LevelBadge';

export interface LevelProgressionBarProps {
  levels?: readonly CurriculumLevel[];
  active: CurriculumLevel | 'All';
  counts?: Partial<Record<CurriculumLevel, number>>;
  showAll?: boolean;
  showProgressionArrows?: boolean;
  onSelect: (level: CurriculumLevel | 'All') => void;
  className?: string;
}

/** Interactive Basic -> Medium -> High -> Extra High filter and progression bar. */
export const LevelProgressionBar: React.FC<LevelProgressionBarProps> = ({
  levels = CURRICULUM_LEVELS,
  active,
  counts,
  showAll = true,
  showProgressionArrows = false,
  onSelect,
  className = '',
}) => {
  const totalCount = counts
    ? levels.reduce((sum, level) => sum + (counts[level] ?? 0), 0)
    : undefined;

  const items: Array<{ key: CurriculumLevel | 'All'; label: string; count?: number }> = [
    ...(showAll ? [{ key: 'All' as const, label: 'All Levels', count: totalCount }] : []),
    ...levels.map((level) => ({
      key: level,
      label: level,
      count: counts?.[level],
    })),
  ];

  return (
    <div
      role="group"
      aria-label="Difficulty level progression"
      className={`flex flex-wrap items-center gap-2 ${className}`.trim()}
    >
      {items.map((item, idx) => {
        const isSelected = active === item.key;
        const showArrow =
          showProgressionArrows &&
          idx < items.length - 1 &&
          item.key !== 'All';

        return (
          <React.Fragment key={item.key}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(item.key)}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-primary-ink active:scale-[0.97] ${
                isSelected
                  ? 'bg-primary-container text-on-primary border-primary-container shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:bg-primary-fixed/40 hover:text-on-surface'
              }`}
            >
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                    isSelected
                      ? 'bg-on-primary/20 text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
            {showArrow && (
              <span
                aria-hidden="true"
                className="hidden sm:inline text-xs font-semibold text-on-surface-variant/70 select-none"
              >
                →
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
