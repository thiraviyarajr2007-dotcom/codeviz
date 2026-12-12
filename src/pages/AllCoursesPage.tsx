import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { TopicVisual } from '../components/TopicVisual';
import { COURSES, getContinueLesson, getCourseStats } from '../data/catalog';
import { useAppState } from '../state/AppContext';
import { LEARNING_TRACKS, getTrackLessons } from '../data/learningTracks';

export const AllCoursesPage: React.FC = () => {
  const { state, enrollCourse, toggleBookmarkCourse } = useAppState();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [level, setLevel] = useState<string>('All');

  const categories = ['All', ...new Set(COURSES.map((course) => course.category))];
  const levels = ['All', ...new Set(COURSES.map((course) => course.level))];

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const matchesCat = category === 'All' || c.category === category;
      const matchesLvl = level === 'All' || c.level === level;
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.modules.some((module) => [module.title, ...module.lessons.map((l) => l.title)].some((title) => title.toLowerCase().includes(q)));
      return matchesCat && matchesLvl && matchesQ;
    });
  }, [category, level, search]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-label-caps font-label-caps text-primary-ink uppercase">Course Catalog</span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mt-1">
              All Courses
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Visual learning tracks for Python, Data Structures, C Memory, and SQL/PostgreSQL.
            </p>
          </div>
          <Link
            to="/my-learning"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container-low"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-primary-ink">school</span>
            <span>My Learning ({state.enrolledCourses.length})</span>
          </Link>
        </div>

        <details className="text-sm text-on-surface-variant">
          <summary className="cursor-pointer font-semibold text-on-surface">Six-track roadmap — current coverage is partial</summary>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {LEARNING_TRACKS.map(track => <li key={track.id}><Link className="text-primary-ink underline" to={`/courses/${track.courseSlug}`}>{track.title}</Link>: {getTrackLessons(track.id).filter(lesson => lesson.availability !== 'planned').length} available lessons in the existing collection.</li>)}
          </ul>
        </details>
        {/* Search & Filter Bar */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between depth-card">
          <div className="relative flex-1 max-w-md">
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] pointer-events-none">
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses, topics, or visualizers..."
              aria-label="Search courses"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  category === cat
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {cat}
              </button>
            ))}
            <select
              aria-label="Filter by level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="ml-1 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-medium text-on-surface py-1.5 px-3"
            >
              {levels.map((l) => (
                <option key={l} value={l}>
                  Level: {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Course Grid */}
        {filtered.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-12 text-center">
            <span aria-hidden="true" className="material-symbols-outlined text-[40px] text-on-surface-variant mb-2">search_off</span>
            <h2 className="font-title-sm text-title-sm text-on-surface">No matching courses</h2>
            <p className="text-sm text-on-surface-variant mt-1">
              Try clearing your search query or selecting &quot;All&quot; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('All');
                setLevel('All');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((course) => {
              const enrolled = state.enrolledCourses.includes(course.slug);
              const bookmarked = state.bookmarkedCourses.includes(course.slug);
              const stats = getCourseStats(course, state.completedLessons);
              const nextLesson = getContinueLesson(course, state.completedLessons);

              return (
                <article
                  key={course.slug}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-primary/50 depth-card"
                >
                  <div className="space-y-3">
                    <TopicVisual slug={course.slug} />

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center shrink-0 depth-cell">
                          <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{course.icon}</span>
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-primary-ink uppercase tracking-wider">
                            {course.category} • {course.level}
                          </span>
                          <h2 className="font-title-sm text-title-sm text-on-surface">{course.title}</h2>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleBookmarkCourse(course.slug)}
                        aria-label={bookmarked ? `Remove ${course.title} bookmark` : `Bookmark ${course.title}`}
                        className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                      >
                        <span className={`material-symbols-outlined text-[20px] ${bookmarked ? 'fill-icon text-secondary' : ''}`}>
                          bookmark
                        </span>
                      </button>
                    </div>

                    <p className="text-sm text-on-surface-variant">{course.subtitle}</p>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <span aria-hidden="true" className="material-symbols-outlined text-[15px]">schedule</span>
                        {stats.formattedDuration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span aria-hidden="true" className="material-symbols-outlined text-[15px]">menu_book</span>
                        {stats.moduleCount} Modules • {stats.completableLessons} Available
                        {stats.problemCount > 0 ? ` • ${stats.problemCount} Problems` : ''}
                        {stats.plannedLessons > 0 ? ` (+${stats.plannedLessons} Planned)` : ''}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                        Free
                      </span>
                    </div>

                    {enrolled && (
                      <div>
                        <div className="flex justify-between text-xs text-on-surface-variant mb-1">
                          <span>
                            Progress ({stats.completedCount}/{stats.completableLessons})
                          </span>
                          <span className="font-mono font-semibold text-on-surface tabular-nums">
                            {stats.progressPct}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                          <div
                            className="h-full bg-primary-container rounded-full transition-all"
                            style={{ width: `${stats.progressPct}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={course.visualizerRoute}
                      className="text-xs font-semibold text-secondary-ink hover:underline inline-flex items-center gap-1"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-[16px]">play_circle</span>
                      Open Visualizer
                    </Link>
                    <div className="flex items-center gap-2">
                      {!enrolled && (
                        <button
                          type="button"
                          onClick={() => enrollCourse(course.slug)}
                          className="px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                        >
                          Enroll Free
                        </button>
                      )}
                      {enrolled && nextLesson?.route && (
                        <Link
                          to={nextLesson.route}
                          className="px-3.5 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                        >
                          Continue
                        </Link>
                      )}
                      <Link
                        to={`/courses/${course.slug}`}
                        className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100"
                      >
                        View Syllabus
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
