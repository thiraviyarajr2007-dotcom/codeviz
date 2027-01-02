import React from 'react';

interface FilterPill {
  id: string;
  label: string;
}

interface FilterBarProps {
  search?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  pills?: FilterPill[];
  activePill?: string;
  onPillChange?: (id: string) => void;
  rightSlot?: React.ReactNode;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  search,
  onSearchChange,
  searchPlaceholder = 'Search...',
  pills,
  activePill,
  onPillChange,
  rightSlot,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {onSearchChange !== undefined && (
        <input
          type="search"
          value={search ?? ''}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full sm:max-w-xs min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
        />
      )}
      <div className="flex flex-wrap items-center gap-1.5">
        {pills?.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => onPillChange?.(pill.id)}
            className={`min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border text-xs font-semibold transition-colors ${
              activePill === pill.id
                ? 'bg-primary-container text-on-primary border-primary-container'
                : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface'
            }`}
          >
            {pill.label}
          </button>
        ))}
        {rightSlot}
      </div>
    </div>
  );
};
