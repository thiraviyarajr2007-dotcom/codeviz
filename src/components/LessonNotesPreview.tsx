import React from 'react';
import type { LessonNotes } from '../lib/lessonNotes';
import { LevelBadge } from './LevelBadge';
import type { CurriculumLevel } from '../data/curriculumTypes';

export interface LessonNotesPreviewProps {
  notes: LessonNotes;
  onDownload?: () => void;
  onPrint?: () => void;
  className?: string;
}

const VALID_LEVELS = new Set<string>(['Basic', 'Medium', 'High', 'Extra High']);

/** Print-friendly preview card for `buildLessonNotes()` output before exporting or printing. */
export const LessonNotesPreview: React.FC<LessonNotesPreviewProps> = ({
  notes,
  onDownload,
  onPrint,
  className = '',
}) => {
  const isLevel = VALID_LEVELS.has(notes.level);

  return (
    <article
      aria-label={`Lesson notes preview: ${notes.title}`}
      className={`flex flex-col gap-4 cv-motion-reveal ${className}`.trim()}
    >
      <header className="cv6-panel cv6-lesson-head bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
            <span className="font-semibold text-primary-ink">{notes.track}</span>
            <span aria-hidden="true">/</span>
            <span>{notes.module}</span>
            {isLevel && <LevelBadge level={notes.level as CurriculumLevel} compact />}
          </div>
          <h2 className="text-lg font-bold text-on-surface">{notes.title}</h2>
          {notes.section && (
            <p className="text-xs text-on-surface-variant">Section: {notes.section}</p>
          )}
        </div>

        {(onDownload || onPrint) && (
          <div className="cv6-actions print:hidden flex flex-wrap gap-2 shrink-0">
            {onPrint && (
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center justify-center min-h-[36px] px-3.5 py-1.5 rounded-lg border border-outline-variant bg-surface-container-low text-xs font-semibold text-on-surface hover:bg-primary-fixed hover:text-primary-ink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-primary"
              >
                Print notes
              </button>
            )}
            {onDownload && (
              <button
                type="button"
                onClick={onDownload}
                className="inline-flex items-center justify-center min-h-[36px] px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-primary-ink"
              >
                Download HTML notes
              </button>
            )}
          </div>
        )}
      </header>

      {notes.sections.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {notes.sections.map((section) => (
            <section
              key={section.title}
              className="cv6-panel break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-1"
            >
              <h3 className="text-xs font-bold uppercase tracking-wide text-primary-ink">
                {section.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>
      )}

      {notes.code && (
        <section className="cv6-code break-inside-avoid rounded-2xl border border-outline-variant bg-surface-container-lowest overflow-hidden shadow-sm">
          <div className="px-4 py-2 border-b border-outline-variant/80 bg-surface-container-low flex items-center justify-between text-xs font-mono font-semibold text-on-surface-variant">
            <span>Code example ({notes.language})</span>
          </div>
          <pre className="p-4 text-xs font-mono text-on-surface whitespace-pre-wrap break-words overflow-x-auto leading-relaxed">
            <code>{notes.code}</code>
          </pre>
        </section>
      )}

      {notes.steps.length > 0 && (
        <section className="cv6-panel break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-2">
          <h3 className="text-sm font-semibold text-on-surface">Walkthrough steps</h3>
          <ol className="list-decimal pl-5 space-y-1 text-sm text-on-surface-variant leading-relaxed">
            {notes.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {notes.mistake && (
        <aside className="cv6-panel break-inside-avoid rounded-xl border border-secondary/40 bg-secondary-fixed/50 p-4 flex flex-col gap-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wide text-secondary-ink">
            Common mistake to avoid
          </h3>
          <p className="text-sm text-on-surface leading-relaxed">{notes.mistake.explanation}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
            <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-2.5">
              <div className="text-[11px] font-semibold text-on-surface-variant mb-1">Avoid</div>
              <pre className="whitespace-pre-wrap break-words text-on-surface">
                <code>{notes.mistake.wrongCode}</code>
              </pre>
            </div>
            <div className="rounded-lg border border-primary/40 bg-primary-fixed/40 p-2.5">
              <div className="text-[11px] font-semibold text-primary-ink mb-1">Prefer</div>
              <pre className="whitespace-pre-wrap break-words text-on-surface">
                <code>{notes.mistake.fixedCode}</code>
              </pre>
            </div>
          </div>
        </aside>
      )}

      {notes.terms.length > 0 && (
        <section className="cv6-panel break-inside-avoid bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-2.5">
          <h3 className="text-sm font-semibold text-on-surface">Key terms in this lesson</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notes.terms.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-outline-variant/80 bg-surface-container-low p-3"
              >
                <dt className="text-xs font-bold text-on-surface">{item.term}</dt>
                <dd className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {item.plainDefinition}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
};
