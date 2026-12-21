import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { TopicVisual } from '../components/TopicVisual';
import { COURSES, getContinueLesson, getCourseStats } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const MyLearningPage: React.FC = () => {
  const { state, toggleBookmarkCourse } = useAppState();
  const [tab, setTab] = useState<'enrolled' | 'bookmarked'>('enrolled');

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
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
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
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'bookmarked'
                ? 'bg-secondary-fixed text-secondary-ink'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            Bookmarked ({state.bookmarkedCourses.length})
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
                    <div className="flex items-center justify-between pt-2 border-t border-outline-variant/60">
                      <Link to={`/courses/${course.slug}`} className="text-xs font-semibold text-secondary-ink hover:underline">
                        View Syllabus
                      </Link>
                      <Link
                        to={nextLesson?.route || `/courses/${course.slug}`}
                        className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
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
      </div>
    </StudentSidebarLayout>
  );
};
