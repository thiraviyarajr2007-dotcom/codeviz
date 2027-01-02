import React from 'react';

export type WorkspaceStepTab = 'learn' | 'trace' | 'practice' | 'quiz';

interface StepTabsProps {
  activeTab: WorkspaceStepTab;
  onChange: (tab: WorkspaceStepTab) => void;
  completed: Partial<Record<WorkspaceStepTab, boolean>>;
}

const TABS: { id: WorkspaceStepTab; label: string }[] = [
  { id: 'learn', label: 'Learn' },
  { id: 'trace', label: 'Trace' },
  { id: 'practice', label: 'Practice' },
  { id: 'quiz', label: 'Quiz' },
];

export const StepTabs: React.FC<StepTabsProps> = ({ activeTab, onChange, completed }) => {
  return (
    <div
      role="tablist"
      aria-label="Lesson steps"
      className="flex items-center gap-1.5 border-b border-outline-variant pb-2 overflow-x-auto"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const isDone = !!completed[tab.id];
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[38px] px-4 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
              isActive
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
            }`}
          >
            <span>{tab.label}</span>
            {isDone && (
              <span aria-label="completed" className="material-symbols-outlined text-[16px]">
                check_circle
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
