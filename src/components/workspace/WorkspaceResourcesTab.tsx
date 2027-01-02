import React, { useState } from 'react';
import { GlossaryPanel } from '../GlossaryPanel';
import { StudyGuideView } from '../StudyGuideView';
import type { GlossaryTrackSlug } from '../../data/glossary';
import type { StudyGuideTrackSlug } from '../../data/studyGuides';

interface WorkspaceResourcesTabProps {
  courseSlug: string;
  onSelectLesson: (lessonId: string) => void;
}

export const WorkspaceResourcesTab: React.FC<WorkspaceResourcesTabProps> = ({
  courseSlug,
  onSelectLesson,
}) => {
  const [subTab, setSubTab] = useState<'glossary' | 'guide'>('glossary');

  return (
    <section className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-3">
        <div className="flex items-center gap-2" role="tablist" aria-label="Course resources">
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'glossary'}
            onClick={() => setSubTab('glossary')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 rounded-lg text-xs font-semibold transition-colors ${
              subTab === 'glossary'
                ? 'bg-primary-container text-on-primary'
                : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Glossary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'guide'}
            onClick={() => setSubTab('guide')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 rounded-lg text-xs font-semibold transition-colors ${
              subTab === 'guide'
                ? 'bg-primary-container text-on-primary'
                : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Complete Study Guide
          </button>
        </div>
        {subTab === 'guide' && (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low print:hidden"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">print</span>
            Print Guide
          </button>
        )}
      </div>

      {subTab === 'glossary' ? (
        <GlossaryPanel
          initialTrack={courseSlug as GlossaryTrackSlug}
          onSelectLesson={onSelectLesson}
        />
      ) : (
        <StudyGuideView
          trackSlug={courseSlug as StudyGuideTrackSlug}
          onSelectLesson={onSelectLesson}
          onPrint={() => window.print()}
        />
      )}
    </section>
  );
};

export default WorkspaceResourcesTab;
