import React, { useState } from 'react';
import { RichText } from './RichText';

interface PracticePanelProps {
  title: string;
  statement: string;
  hasSampleInput: boolean;
  onRunWithSampleInput?: () => void;
  editorSlot: React.ReactNode;
  hintsSlot?: React.ReactNode;
  walkthroughSlot?: React.ReactNode;
  solutionSlot?: React.ReactNode;
  tutorSlot?: React.ReactNode;
}

export const PracticePanel: React.FC<PracticePanelProps> = ({
  title,
  statement,
  hasSampleInput,
  onRunWithSampleInput,
  editorSlot,
  hintsSlot,
  walkthroughSlot,
  solutionSlot,
  tutorSlot,
}) => {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 space-y-4">
        <div className="space-y-2">
          <h2 className="text-lg font-bold text-on-surface">{title}</h2>
          <p className="text-[15px] leading-relaxed text-on-surface-variant">
            <RichText text={statement} />
          </p>
        </div>

        {hasSampleInput && onRunWithSampleInput && (
          <button
            type="button"
            onClick={onRunWithSampleInput}
            className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
          >
            Run with sample input
          </button>
        )}

        <div className="pt-2 border-t border-outline-variant">
          <button
            type="button"
            onClick={() => setHelpOpen((v) => !v)}
            aria-expanded={helpOpen}
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-sm font-semibold text-primary-ink hover:underline"
          >
            <span>Need help?</span>
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
              {helpOpen ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          {helpOpen && (
            <div className="mt-3 space-y-3">
              {hintsSlot}
              {walkthroughSlot}
              {solutionSlot}
              {tutorSlot}
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 min-w-0">
        {editorSlot}
      </div>
    </div>
  );
};
