import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { TopicVisual } from '../components/TopicVisual';
import { TrackHeroBanner } from '../components/banners/TrackHeroBanner';
import {
  COURSES,
  CourseModule,
  formatMinutes,
  getContinueLesson,
  getCourseStats,
} from '../data/catalog';
import { getCourseOverview } from '../data/courseOverviews';
import { useAppState } from '../state/AppContext';

export const LegacyCourseDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSES.find((c) => c.slug === slug) ?? COURSES[0];
  const { state, enrollCourse, toggleLessonComplete, isFirebaseConfigured } = useAppState();
  const firstCard = course.sections?.length
    ? course.sections[0].id + '/' + course.sections[0].moduleIds[0]
    : course.modules[0]?.id ?? '';
  const [openModuleIds, setOpenModuleIds] = useState<string[]>([firstCard]);

  useEffect(() => {
    setOpenModuleIds([firstCard]);
  }, [course.slug, firstCard]);

  const toggleModule = (modId: string) => {
    setOpenModuleIds((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const enrolled = state.enrolledCourses.includes(course.slug);
  const stats = getCourseStats(course, state.completedLessons);
  const continueLesson = getContinueLesson(course, state.completedLessons);
  const overview = getCourseOverview(course.slug);
  const prerequisites = overview?.prerequisites ?? course.prerequisites;
  const learningOutcomes = overview?.learningOutcomes ?? course.learningOutcomes;

  const availabilityBadge = (availability: 'available' | 'simulation' | 'planned') => {
    if (availability === 'simulation') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[11px] font-semibold">
          Simulation
        </span>
      );
    }
    if (availability === 'planned') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-semibold">
          Planned / Coming Soon
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-semibold">
        Available
      </span>
    );
  };

  const renderModuleCard = (mod: CourseModule, focusTitle?: string) => {
    const key = mod.sectionId ? mod.sectionId + '/' + mod.id : mod.id;
    const isOpen = openModuleIds.includes(key);
    const modMinutes = mod.lessons.reduce((s, l) => s + l.durationMinutes, 0);
    const modCompletable = mod.lessons.filter((l) => l.availability !== 'planned');
    const modDone = modCompletable.filter((l) => state.completedLessons.includes(l.id)).length;
    const modProblems = mod.problemIds?.length ?? 0;

    return (
      <div
        key={key}
        className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden depth-card"
      >
        <button
          type="button"
          onClick={() => toggleModule(key)}
          aria-expanded={isOpen}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-surface-container-low transition-colors gap-4"
        >
          <div>
            <h3 className="font-title-sm text-title-sm text-on-surface">
              {focusTitle ? `${focusTitle} (${mod.title})` : mod.title}
            </h3>
            <p className="text-xs text-on-surface-variant mt-0.5">{mod.objective}</p>
            <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
              {mod.lessons.length} {mod.lessons.length === 1 ? 'lesson' : 'lessons'}
              {modProblems > 0 ? ` • ${modProblems} coding ${modProblems === 1 ? 'problem' : 'problems'}` : ''}
              {' • '}
              {formatMinutes(modMinutes)} • <span className="font-semibold text-primary-ink">{modDone}/{modCompletable.length} completed</span>
            </p>
          </div>
          <span aria-hidden="true" className="material-symbols-outlined text-on-surface-variant shrink-0">
            {isOpen ? 'expand_less' : 'expand_more'}
          </span>
        </button>

        {isOpen && (
          <div className="border-t border-outline-variant divide-y divide-outline-variant/60">
            {mod.lessons.map((lesson) => {
              const isPlanned = lesson.availability === 'planned';
              const checked = !isPlanned && state.completedLessons.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  className={`px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isPlanned ? 'bg-surface-container-low/40 opacity-80' : 'hover:bg-surface-container-low/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={isPlanned}
                      onChange={() => toggleLessonComplete(lesson.id)}
                      aria-label={
                        isPlanned
                          ? `${lesson.title} (planned, cannot be completed yet)`
                          : `Mark ${lesson.title} as complete`
                      }
                      className="mt-1 h-4 w-4 rounded border-outline-variant text-primary-ink focus:ring-primary disabled:opacity-40 disabled:cursor-not-allowed"
                    />
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-medium ${
                            checked ? 'line-through text-on-surface-variant' : 'text-on-surface'
                          }`}
                        >
                          {lesson.title}
                        </span>
                        {availabilityBadge(lesson.availability)}
                      </div>
                      <div className="text-xs text-on-surface-variant">
                        {lesson.type} • {lesson.duration}
                        {lesson.problemIds && lesson.problemIds.length > 0
                          ? ` • ${lesson.problemIds.length} coding ${lesson.problemIds.length === 1 ? 'problem' : 'problems'}`
                          : ''}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-7 sm:pl-0">
                    {lesson.visualizerRoute && !isPlanned && (
                      <Link
                        to={lesson.visualizerRoute}
                        className="px-3 py-1.5 rounded-lg border border-outline-variant text-xs font-semibold text-secondary-ink hover:bg-secondary-fixed/30 transition-colors"
                      >
                        Visualizer
                      </Link>
                    )}
                    {isPlanned ? (
                      <span className="px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-on-surface-variant cursor-not-allowed">
                        Planned
                      </span>
                    ) : (
                      <Link
                        to={lesson.route || `/workspace?course=${course.slug}&lesson=${lesson.id}`}
                        className="cv-tactile inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold hover:bg-primary-fixed-dim/60 transition-colors"
                      >
                        Open
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        {!isFirebaseConfigured && (
          <div className="px-4 py-2.5 rounded-xl border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-on-surface">Guest Demo Mode:</strong> Exploring as {state.user.name} — progress saves locally in this browser.
            </span>
            <Link to="/profile" className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] font-semibold text-primary-ink hover:underline">
              Profile &amp; Backup →
            </Link>
          </div>
        )}
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Link to="/" className="inline-flex items-center min-h-[36px] hover:text-on-surface">Home</Link>
          <span>/</span>
          <Link to="/courses" className="inline-flex items-center min-h-[36px] hover:text-on-surface">Courses</Link>
          <span>/</span>
          <span className="text-on-surface font-medium">{course.title}</span>
        </nav>

        {/* Course Visual Header */}
        <div className="relative overflow-hidden bg-surface-container-lowest border border-outline-variant rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start depth-card">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08] hidden sm:block">
            <TrackHeroBanner slug={course.slug} />
          </div>
          <div className="relative z-10 lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold">
              <span>{course.category}</span>
              <span>•</span>
              <span>{course.level}</span>
              <span>•</span>
              <span>Free course</span>
            </div>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              {course.title}
            </h1>
            <p className="text-sm font-medium text-on-surface">{overview?.tagline ?? course.subtitle}</p>
            {overview?.description && (
              <p className="text-xs text-on-surface-variant leading-relaxed max-w-2xl">
                {overview.description}
              </p>
            )}
            <div className="flex flex-wrap gap-3 text-xs text-on-surface-variant pt-1">
              <span>{stats.formattedDuration}</span>
              <span>•</span>
              <span>
                {stats.sectionCount > 0 ? `${stats.sectionCount} sections • ` : ''}
                {stats.moduleCount} modules • {stats.completableLessons} lessons
                {stats.problemCount > 0 ? ` • ${stats.problemCount} coding problems` : ''}
                {stats.plannedLessons > 0 ? ` (${stats.plannedLessons} planned)` : ''}
              </span>
              <span>•</span>
              <span className="tabular-nums font-semibold text-primary-ink">
                {stats.completedCount}/{stats.completableLessons} done ({stats.progressPct}%)
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                to={continueLesson?.route || `/workspace?course=${course.slug}`}
                className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary active:scale-[0.97] transition-transform duration-100 inline-flex items-center gap-2"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">play_circle</span>
                {stats.completedCount > 0 ? 'Continue Learning' : 'Start First Lesson'}
              </Link>
              <Link
                to={course.visualizerRoute}
                className="px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container-low"
              >
                Course Visualizer
              </Link>
              {!enrolled && (
                <button
                  type="button"
                  onClick={() => enrollCourse(course.slug)}
                  className="px-4 py-2.5 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold"
                >
                  Enroll Free
                </button>
              )}
            </div>
          </div>

          <div className="relative z-10 lg:col-span-5 space-y-3">
            <TopicVisual slug={course.slug} className="h-28" />
            <details className="bg-surface-container-low/95 border border-outline-variant rounded-xl px-4 py-3 text-xs">
              <summary className="font-semibold text-on-surface cursor-pointer select-none">
                Prerequisites and what you will learn ({learningOutcomes.length})
              </summary>
              <div className="mt-3 space-y-3 text-on-surface-variant">
                <div>
                  <div className="font-semibold text-on-surface mb-1">Prerequisites:</div>
                  <ul className="list-disc list-outside pl-5 space-y-0.5">
                    {prerequisites.map((pre) => <li key={pre}>{pre}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-on-surface mb-1">Outcomes:</div>
                  <ul className="list-disc list-outside pl-5 space-y-0.5">
                    {learningOutcomes.map((out) => <li key={out}>{out}</li>)}
                  </ul>
                </div>
              </div>
            </details>
          </div>
        </div>

        {/* Curriculum: Sections -> Modules */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline-md text-headline-md text-on-surface">Curriculum &amp; Visual Labs</h2>
            <Link
              to={`/practice?course=${course.slug}`}
              className="cv-tactile inline-flex items-center min-h-[40px] sm:min-h-[36px] text-sm font-semibold text-primary-ink hover:underline"
            >
              Course Practice Quiz →
            </Link>
          </div>

          {course.sections && course.sections.length > 0 ? (
            <div className="space-y-8">
              {course.sections.map((sec) => {
                const secModules = course.modules.filter((m) => sec.moduleIds.includes(m.id)).map(m => ({
                  ...m,
                  sectionId: sec.id,
                  lessons: m.lessons.filter(l => !sec.lessonIds || sec.lessonIds.includes(l.id)),
                  problemIds: course.codingProblems?.filter(p => p.moduleId === m.id && p.sectionId === sec.id).map(p => p.id),
                }));
                const secProblemCount = secModules.reduce(
                  (sum, m) => sum + (m.problemIds?.length ?? 0),
                  0
                );
                return (
                  <div key={sec.id} className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-outline-variant pb-2">
                      <div>
                        <h3 className="font-title-sm text-title-sm text-primary-ink">{sec.title}</h3>
                        <p className="text-xs text-on-surface-variant">
                          {sec.level}
                          {sec.level === 'Basic'
                            ? ' (Foundations)'
                            : sec.level === 'Medium'
                              ? ' (Core Practice)'
                              : sec.level === 'High'
                                ? ' (Applied Systems)'
                                : sec.level === 'Extra High'
                                  ? ' (Capstone · builds on earlier sections)'
                                  : ''}
                          {' · '}{sec.summary}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-on-surface-variant shrink-0">
                        {secModules.length} modules • {secProblemCount} problems
                      </span>
                    </div>
                    <div className="space-y-3">
                      {secModules.map((m) => {
                        const orig = course.modules.find((om) => om.id === m.id);
                        const isSubset = Boolean(orig && m.lessons.length < orig.lessons.length);
                        const secFocus = isSubset ? sec.title.replace(/^Section\s+\d+\s*[—–-]\s*/, '') : undefined;
                        return renderModuleCard(m, secFocus);
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">{course.modules.map((m) => renderModuleCard(m))}</div>
          )}
        </section>
      </main>
    </div>
  );
};
