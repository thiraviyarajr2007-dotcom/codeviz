import React from 'react';
import {
  getStudyGuide,
  type StudyGuide,
  type StudyGuideSection,
  type StudyGuideTrackSlug,
} from '../data/studyGuides';
import { EmptyState } from './EmptyState';

export interface StudyGuideViewProps {
  guide?: StudyGuide;
  trackSlug?: StudyGuideTrackSlug;
  onSelectLesson?: (lessonId: string) => void;
  onPrint?: () => void;
  className?: string;
}

/** Print-friendly renderer for a track StudyGuide (sections, bullets, steps, and optional code snippets). */
export const StudyGuideView: React.FC<StudyGuideViewProps> = ({
  guide,
  trackSlug,
  onSelectLesson,
  onPrint,
  className = '',
}) => {
  const resolved = guide ?? (trackSlug ? getStudyGuide(trackSlug) : undefined);

  if (!resolved) {
    return (
      <EmptyState
        variant="generic"
        title="Study guide not available"
        description="Select one of the five learning tracks to view its printable study guide."
        className={className}
      />
    );
  }

  return (
    <article
      aria-label={resolved.title}
      className={`flex flex-col gap-4 cv-motion-reveal ${className}`.trim()}
    >
      <header className="cv6-panel bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex w-fit items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-fixed text-primary-ink">
            Study Guide
          </span>
          <h2 className="text-xl font-bold text-on-surface">{resolved.title}</h2>
          <p className="max-w-[65ch] text-sm text-on-surface-variant leading-relaxed">
            {resolved.summary}
          </p>
        </div>

        {onPrint && (
          <button
            type="button"
            onClick={onPrint}
            className="print:hidden inline-flex items-center justify-center min-h-[36px] px-3.5 py-1.5 rounded-lg border border-outline-variant bg-surface-container-low text-sm font-semibold text-on-surface hover:bg-primary-fixed hover:text-primary-ink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-primary shrink-0"
          >
            Print study guide
          </button>
        )}
      </header>

      <div className="flex flex-col gap-4">
        {resolved.sections.map((section: StudyGuideSection, idx: number) => (
          <section
            key={section.heading}
            className="cv6-panel break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 shadow-sm flex flex-col gap-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary-fixed text-secondary-ink text-xs font-bold shrink-0">
                {idx + 1}
              </span>
              <h3 className="text-base font-semibold text-on-surface">{section.heading}</h3>
            </div>

            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-on-surface-variant leading-relaxed">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}

            {section.steps && section.steps.length > 0 && (
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-on-surface-variant leading-relaxed">
                {section.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}

            {section.codeSnippet && (
              <div className="cv6-code rounded-xl border border-outline-variant bg-surface-container-low overflow-hidden">
                <div className="px-3.5 py-1.5 border-b border-outline-variant/80 flex items-center justify-between text-xs font-mono font-semibold text-on-surface-variant">
                  <span>{section.codeLanguage ?? 'text'}</span>
                </div>
                <pre className="p-3.5 text-xs font-mono text-on-surface whitespace-pre-wrap break-words overflow-x-auto leading-relaxed">
                  <code>{section.codeSnippet}</code>
                </pre>
              </div>
            )}

            {section.relatedLessonIds && section.relatedLessonIds.length > 0 && (
              <div className="print:hidden flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-xs font-medium text-on-surface-variant">Related lessons:</span>
                {section.relatedLessonIds.map((lessonId) =>
                  onSelectLesson ? (
                    <button
                      key={lessonId}
                      type="button"
                      onClick={() => onSelectLesson(lessonId)}
                      className="min-h-[28px] px-2.5 py-0.5 rounded-md bg-primary-fixed text-primary-ink text-xs font-mono font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {lessonId}
                    </button>
                  ) : (
                    <span
                      key={lessonId}
                      className="px-2 py-0.5 rounded-md bg-surface-container-low border border-outline-variant text-on-surface-variant text-xs font-mono"
                    >
                      {lessonId}
                    </span>
                  ),
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </article>
  );
};
