import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { TopicVisual } from '../components/TopicVisual';
import { CourseCertificateModal } from '../components/CourseCertificateModal';
import { COURSES, QUIZ_QUESTIONS, getContinueLesson, getCourseStats } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const MyLearningPage: React.FC = () => {
  const { state, toggleBookmarkCourse, isFirebaseConfigured } = useAppState();
  const [tab, setTab] = useState<'enrolled' | 'bookmarked'>('enrolled');
  const [certCourseSlug, setCertCourseSlug] = useState<string | null>(null);

  const list =
    tab === 'enrolled'
      ? COURSES.filter((c) => state.enrolledCourses.includes(c.slug))
      : COURSES.filter((c) => state.bookmarkedCourses.includes(c.slug));

  return (
    <StudentSidebarLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              My Learning
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Your enrolled courses, saved tracks, and next lessons.
            </p>
          </div>
          <Link
            to="/courses"
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100"
          >
            Browse Catalog
          </Link>
        </header>

        <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
          <button
            type="button"
            onClick={() => setTab('enrolled')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'enrolled'
                ? 'bg-primary-fixed text-primary-ink'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            Enrolled ({state.enrolledCourses.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('bookmarked')}
            className={`min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'bookmarked'
                ? 'bg-secondary-fixed text-secondary-ink'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            Bookmarked ({COURSES.filter((c) => state.bookmarkedCourses.includes(c.slug)).length})
          </button>
        </div>

        {list.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
            <p className="text-sm text-on-surface-variant">
              {tab === 'bookmarked'
                ? 'No bookmarked courses yet. Bookmark any course from the catalog.'
                : 'No enrolled courses yet. Start any free track from the catalog.'}
            </p>
            <Link
              to="/courses"
              className="mt-4 inline-block px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold"
            >
              Explore Courses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {list.map((course) => {
              const stats = getCourseStats(course, state.completedLessons);
              const nextLesson = getContinueLesson(course, state.completedLessons);
              const bookmarked = state.bookmarkedCourses.includes(course.slug);

              return (
                <div
                  key={course.slug}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between space-y-4 depth-card"
                >
                  <div className="space-y-3">
                    <TopicVisual slug={course.slug} />
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary-ink flex items-center justify-center depth-cell">
                          <span aria-hidden="true" className="material-symbols-outlined">{course.icon}</span>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-primary-ink uppercase">{course.category}</div>
                          <h2 className="font-title-sm text-title-sm text-on-surface">{course.title}</h2>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmarkCourse(course.slug)}
                        aria-label="Toggle bookmark"
                        className="p-1.5 rounded-lg hover:bg-surface-container-low"
                      >
                        <span className={`material-symbols-outlined ${bookmarked ? 'fill-icon text-secondary' : 'text-on-surface-variant'}`}>
                          bookmark
                        </span>
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-on-surface-variant">{course.subtitle}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-on-surface-variant mb-1">
                        <span>
                          {stats.completedCount} of {stats.completableLessons} lessons completed
                        </span>
                        <span className="font-mono font-semibold tabular-nums">{stats.progressPct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                        <div className="h-full bg-primary-container rounded-full" style={{ width: `${stats.progressPct}%` }} />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant/60">
                      <div className="flex items-center gap-3">
                        <Link to={`/courses/${course.slug}`} className="cv-tactile inline-flex items-center min-h-[36px] text-xs font-semibold text-secondary-ink hover:underline">
                          View Syllabus
                        </Link>
                        <button
                          type="button"
                          onClick={() => setCertCourseSlug(course.slug)}
                          className="cv-tactile inline-flex items-center min-h-[36px] text-xs font-semibold text-primary-ink hover:underline"
                        >
                          Certificate
                        </button>
                        {stats.progressPct < 100 && (
                          <span className="text-[10px] font-normal text-on-surface-variant">
                            (Demo record · {stats.progressPct}%)
                          </span>
                        )}
                      </div>
                      <Link
                        to={nextLesson?.route || `/courses/${course.slug}`}
                        className="cv-tactile inline-flex items-center justify-center min-h-[36px] px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
                      >
                        Continue Learning
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bookmarked Lessons & Personal Notes */}
        <section className="space-y-4 pt-4 border-t border-outline-variant">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-on-surface">Bookmarked Lessons &amp; Notes</h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Quick revision list for lessons you bookmarked or annotated while studying.
              </p>
            </div>
            {Object.keys(state.lessonNotes ?? {}).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const notesMap = state.lessonNotes ?? {};
                  const lines = ['# CodeViz Study Notes', ''];
                  for (const [lid, text] of Object.entries(notesMap)) {
                    if (!text?.trim()) continue;
                    let title = lid;
                    for (const c of COURSES) {
                      for (const m of c.modules) {
                        const found = m.lessons.find((l) => l.id === lid);
                        if (found) title = `${c.title} — ${found.title}`;
                      }
                    }
                    lines.push(`## ${title}`, '', text.trim(), '');
                  }
                  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'codeviz-study-notes.md';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container-low"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">download</span>
                Export Notes (.md)
              </button>
            )}
          </div>
          {(() => {
            const bookmarkedIds = state.bookmarkedLessons ?? [];
            const notesMap = state.lessonNotes ?? {};
            const savedIds = [...new Set([...bookmarkedIds, ...Object.keys(notesMap)])];
            const items = savedIds
              .map((lid) => {
                for (const c of COURSES) {
                  for (const m of c.modules) {
                    const l = m.lessons.find((item) => item.id === lid);
                    if (l) return { course: c, lesson: l, isBookmarked: bookmarkedIds.includes(lid), note: notesMap[lid] || '' };
                  }
                }
                return null;
              })
              .filter(Boolean) as { course: (typeof COURSES)[number]; lesson: (typeof COURSES)[number]['modules'][number]['lessons'][number]; isBookmarked: boolean; note: string }[];

            if (items.length === 0) {
              return (
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 text-center text-sm text-on-surface-variant">
                  No bookmarked lessons or personal notes yet. Open any lesson in the Workspace to bookmark it or jot down study notes.
                </div>
              );
            }
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(({ course, lesson, isBookmarked, note }) => (
                  <div key={lesson.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary-ink">{course.title}</span>
                        {isBookmarked && (
                          <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-secondary-ink">Bookmarked</span>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold text-on-surface">{lesson.title}</h3>
                      {note && (
                        <p className="text-xs text-on-surface-variant bg-surface-container-low border border-outline-variant rounded-lg p-2.5 line-clamp-3 break-words">
                          {note}
                        </p>
                      )}
                    </div>
                    <div>
                      <Link
                        to={`/workspace?course=${course.slug}&lesson=${lesson.id}`}
                        className="text-xs font-semibold text-primary-ink underline hover:opacity-80"
                      >
                        Open Lesson →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </section>
      </div>
      {certCourseSlug && (() => {
        const target = COURSES.find((c) => c.slug === certCourseSlug);
        if (!target) return null;
        const targetStats = getCourseStats(target, state.completedLessons);
        const trackQuizzes = QUIZ_QUESTIONS.filter((q) => q.courseSlug === target.slug);
        const attempted = trackQuizzes.filter((q) => state.quizAnswers[q.id]).length;
        const correct = trackQuizzes.filter((q) => state.quizAnswers[q.id]?.isCorrect).length;
        return (
          <CourseCertificateModal
            open
            onClose={() => setCertCourseSlug(null)}
            learnerName={state.user.name}
            trackTitle={target.title}
            completedLessons={targetStats.completedCount}
            totalLessons={targetStats.completableLessons}
            progressPct={targetStats.progressPct}
            quizCorrect={correct}
            quizAttempted={attempted}
            isFirebaseConfigured={isFirebaseConfigured}
          />
        );
      })()}
    </StudentSidebarLayout>
  );
};
