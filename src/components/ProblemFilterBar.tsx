import React from 'react';

export type DifficultyFilter = 'all' | 'easy' | 'medium' | 'hard';
export type StatusFilter = 'all' | 'todo' | 'verified';

interface ProblemFilterBarProps {
  difficulty: DifficultyFilter;
  status: StatusFilter;
  onDifficultyChange: (val: DifficultyFilter) => void;
  onStatusChange: (val: StatusFilter) => void;
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
}

export const ProblemFilterBar: React.FC<ProblemFilterBarProps> = ({
  difficulty,
  status,
  onDifficultyChange,
  onStatusChange,
  totalCount,
  filteredCount,
  onReset,
}) => {
  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by difficulty">
          {(['all', 'easy', 'medium', 'hard'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => onDifficultyChange(d)}
              className={`min-h-[40px] sm:min-h-[36px] px-3 rounded-lg text-xs font-semibold capitalize border transition-colors ${
                difficulty === d
                  ? 'bg-primary-container text-on-primary border-primary-container'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface'
              }`}
            >
              {d === 'all' ? 'All Levels' : d}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
          {(['all', 'todo', 'verified'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onStatusChange(s)}
              className={`min-h-[40px] sm:min-h-[36px] px-3 rounded-lg text-xs font-semibold capitalize border transition-colors ${
                status === s
                  ? 'bg-primary-container text-on-primary border-primary-container'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface'
              }`}
            >
              {s === 'all' ? 'All Status' : s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-on-surface-variant">
        <span>Showing {filteredCount} of {totalCount} coding problems</span>
        {(difficulty !== 'all' || status !== 'all') && (
          <button
            type="button"
            onClick={onReset}
            className="min-h-[40px] sm:min-h-[36px] px-2.5 rounded-lg font-semibold text-primary-ink hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};
