import React, { useMemo, useState } from 'react';
import { GlossaryPanel } from './GlossaryPanel';
import type { GlossaryTrackSlug } from '../data/glossary';

interface WorkspaceDrawersProps {
  activeDrawer: 'glossary' | 'notes' | null;
  onClose: () => void;
  trackSlug: GlossaryTrackSlug;
  lessonTitle: string;
  noteValue: string;
  onNoteChange: (val: string) => void;
}

export const WorkspaceDrawers: React.FC<WorkspaceDrawersProps> = ({
  activeDrawer,
  onClose,
  trackSlug,
  lessonTitle,
  noteValue,
  onNoteChange,
}) => {
  const [filterToLesson, setFilterToLesson] = useState(true);
  const initialQuery = useMemo(
    () => (filterToLesson ? lessonTitle.split(/[\s,&:]+/)[0] || '' : ''),
    [filterToLesson, lessonTitle]
  );

  if (!activeDrawer) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeDrawer === 'glossary' ? 'Lesson Glossary' : 'My Study Notes'}
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-surface-container-lowest border-l border-outline-variant shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant">
          <div>
            <h2 className="text-base font-bold text-on-surface">
              {activeDrawer === 'glossary' ? 'Lesson Glossary' : 'My Study Notes'}
            </h2>
            <p className="text-xs text-on-surface-variant truncate max-w-[260px]">{lessonTitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {activeDrawer === 'glossary' ? (
            <>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-on-surface-variant">
                  {filterToLesson ? `Filtered to "${initialQuery}"` : 'Showing all track terms'}
                </span>
                <button
                  type="button"
                  onClick={() => setFilterToLesson((v) => !v)}
                  className="min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg border border-outline-variant font-semibold text-primary-ink hover:bg-surface-container-low"
                >
                  {filterToLesson ? 'Show All Terms' : 'Filter to Lesson'}
                </button>
              </div>
              <GlossaryPanel initialTrack={trackSlug} initialQuery={initialQuery} />
            </>
          ) : (
            <div className="space-y-3 h-full flex flex-col">
              <label htmlFor="workspace-drawer-notes" className="text-xs font-semibold text-on-surface-variant">
                Personal notes for {lessonTitle} (auto-saved locally)
              </label>
              <textarea
                id="workspace-drawer-notes"
                value={noteValue}
                onChange={(e) => onNoteChange(e.target.value)}
                placeholder="Write key takeaways, edge cases, or questions..."
                className="flex-1 min-h-[260px] w-full rounded-xl border border-outline-variant bg-surface-container-low p-3.5 text-[15px] leading-relaxed text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
