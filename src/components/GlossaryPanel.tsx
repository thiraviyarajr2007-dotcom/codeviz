import React, { useMemo, useState } from 'react';
import {
  GLOSSARY,
  getGlossaryForTrack,
  type GlossaryEntry,
  type GlossaryTrackSlug,
} from '../data/glossary';
import { EmptyState } from './EmptyState';

export interface GlossaryPanelProps {
  initialTrack?: GlossaryTrackSlug | 'all';
  initialQuery?: string;
  onSelectLesson?: (lessonId: string) => void;
  className?: string;
}

const TRACK_OPTIONS: Array<{ slug: GlossaryTrackSlug | 'all'; label: string }> = [
  { slug: 'all', label: 'All tracks' },
  { slug: 'python', label: 'Python' },
  { slug: 'dsa', label: 'Linear DSA' },
  { slug: 'dsa-nonlinear', label: 'Trees & Graphs' },
  { slug: 'c-pointers', label: 'C Pointers' },
  { slug: 'sql-postgresql', label: 'PostgreSQL' },
];

const TRACK_LABELS: Record<GlossaryTrackSlug, string> = {
  python: 'Python Programming',
  dsa: 'Linear DSA',
  'dsa-nonlinear': 'Trees, Graphs & Advanced DSA',
  'c-pointers': 'C Pointers & Memory',
  'sql-postgresql': 'SQL & PostgreSQL',
};

const TRACK_ORDER: GlossaryTrackSlug[] = [
  'python',
  'dsa',
  'dsa-nonlinear',
  'c-pointers',
  'sql-postgresql',
];

/** Searchable, track-filterable glossary panel grouped by learning track in the CodeViz blueprint palette. */
export const GlossaryPanel: React.FC<GlossaryPanelProps> = ({
  initialTrack = 'all',
  initialQuery = '',
  onSelectLesson,
  className = '',
}) => {
  const [activeTrack, setActiveTrack] = useState<GlossaryTrackSlug | 'all'>(initialTrack);
  const [query, setQuery] = useState(initialQuery);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    const base = activeTrack === 'all' ? GLOSSARY : getGlossaryForTrack(activeTrack);
    if (!normalizedQuery) return base;
    return base.filter(
      (entry) =>
        entry.term.toLowerCase().includes(normalizedQuery) ||
        entry.plainDefinition.toLowerCase().includes(normalizedQuery),
    );
  }, [activeTrack, normalizedQuery]);

  const grouped = useMemo(() => {
    const tracksToShow =
      activeTrack === 'all' ? TRACK_ORDER : ([activeTrack] as GlossaryTrackSlug[]);
    return tracksToShow
      .map((track) => ({
        track,
        label: TRACK_LABELS[track],
        entries: filteredEntries.filter((entry) =>
          activeTrack === 'all' ? entry.tracks[0] === track : entry.tracks.includes(track),
        ),
      }))
      .filter((group) => group.entries.length > 0);
  }, [activeTrack, filteredEntries]);

  const resetFilters = () => {
    setActiveTrack('all');
    setQuery('');
  };

  return (
    <section
      aria-label="Course glossary"
      className={`flex flex-col gap-4 cv-motion-reveal ${className}`.trim()}
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 sm:p-5 flex flex-col gap-3 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Plain-Language Glossary</h2>
            <p className="text-sm text-on-surface-variant">
              {filteredEntries.length} {filteredEntries.length === 1 ? 'term' : 'terms'} across{' '}
              {activeTrack === 'all' ? 'all 5 tracks' : TRACK_LABELS[activeTrack]}.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="cv-glossary-search" className="sr-only">
              Search glossary terms
            </label>
            <input
              id="cv-glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms or definitions..."
              className="w-full min-h-[40px] px-3.5 py-2 rounded-xl border border-outline-variant bg-surface-container-low text-sm text-on-surface placeholder:text-on-surface-variant focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-primary"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter glossary by track">
          {TRACK_OPTIONS.map((opt) => {
            const selected = activeTrack === opt.slug;
            return (
              <button
                key={opt.slug}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveTrack(opt.slug)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-primary ${
                  selected
                    ? 'bg-primary-fixed text-primary-ink border-primary'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:text-on-surface'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {grouped.length === 0 ? (
        <EmptyState
          variant="no-search-results"
          title="No matching glossary terms"
          description="Try another keyword or switch back to All tracks."
          actionLabel="Reset glossary filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="flex flex-col gap-5">
          {grouped.map((group) => (
            <div
              key={group.track}
              className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 sm:p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-outline-variant/70">
                <h3 className="text-base font-semibold text-on-surface">{group.label}</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary-fixed text-secondary-ink">
                  {group.entries.length}
                </span>
              </div>

              <dl className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {group.entries.map((entry: GlossaryEntry) => (
                  <div
                    key={entry.term}
                    className="rounded-xl border border-outline-variant/80 bg-surface-container-low p-3.5 flex flex-col gap-1.5"
                  >
                    <dt className="text-sm font-semibold text-on-surface">{entry.term}</dt>
                    <dd className="max-w-[65ch] text-sm text-on-surface-variant leading-relaxed">
                      {entry.plainDefinition}
                    </dd>
                    {entry.relatedLessonIds && entry.relatedLessonIds.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {entry.relatedLessonIds.map((lessonId) =>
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
                              className="px-2 py-0.5 rounded-md bg-surface-container-lowest border border-outline-variant text-on-surface-variant text-xs font-mono"
                            >
                              {lessonId}
                            </span>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
