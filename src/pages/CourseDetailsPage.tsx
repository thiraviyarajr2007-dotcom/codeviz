import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { SectionArt } from '../components/SectionArt';
import { NotFoundPage } from './NotFoundPage';
import { LabArt } from '../components/LabArt';
import {
  COURSES,
  CourseModule,
  formatMinutes,
  getContinueLesson,
  getCourseStats,
} from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const CourseDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSES.find((c) => c.slug === slug);
  return course ? <CourseDetails key={course.slug} course={course}/> : <NotFoundPage/>;
};

const CourseDetails: React.FC<{ course: (typeof COURSES)[number] }> = ({ course }) => {
  const { state, enrollCourse, toggleLessonComplete } = useAppState();
  const [openModuleIds, setOpenModuleIds] = useState<string[]>([course.modules[0]?.id ?? '']);

  useEffect(() => {
    setOpenModuleIds([course.modules[0]?.id ?? '']);
  }, [course.slug, course.modules]);

  const toggleModule = (modId: string) => {
    setOpenModuleIds((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const enrolled = state.enrolledCourses.includes(course.slug);
  const stats = getCourseStats(course, state.completedLessons);
  const continueLesson = getContinueLesson(course, state.completedLessons);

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

  const renderModuleCard = (mod: CourseModule) => {
    const isOpen = openModuleIds.includes(mod.id);
    const modMinutes = mod.lessons.reduce((s, l) => s + l.durationMinutes, 0);
    const modCompletable = mod.lessons.filter((l) => l.availability !== 'planned');
    const modDone = modCompletable.filter((l) => state.completedLessons.includes(l.id)).length;
    const modProblems = mod.problemIds?.length ?? 0;

    return (
      <div
        key={mod.id}
        className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden depth-card"
      >
        <button
          type="button"
          onClick={() => toggleModule(mod.id)}
          aria-expanded={isOpen}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-surface-container-low transition-colors gap-4"
        >
          <div>
            <h3 className="font-title-sm text-title-sm text-on-surface">{mod.title}</h3>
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
                        className="px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold hover:bg-primary-fixed-dim/60 transition-colors"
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
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="cv-course-page space-y-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Link to="/" className="hover:text-on-surface">Home</Link>
          <span>/</span>
          <Link to="/courses" className="hover:text-on-surface">Courses</Link>
          <span>/</span>
          <span className="text-on-surface font-medium">{course.title}</span>
        </nav>

        <div className="cv-course-hero">
          <div className="cv-panel cv-course-summary">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-primary-fixed grid place-items-center"><LabArt kind={course.slug} className="w-12"/></div>
              <div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  <span className="cv-pill">{course.category}</span><span className="cv-pill">{course.level}</span><span className="cv-free">Free Launch Track</span>
                </div>
                <h1>{course.title}</h1>
              </div>
            </div>
            <p>{course.subtitle}</p>
            <div className="cv-stat-row">
              {[[stats.formattedDuration,'Duration'],[stats.sectionCount,'Sections'],[stats.moduleCount,'Modules'],[stats.completableLessons,'Lessons'],[stats.problemCount,'Coding problems']].filter(([n])=>n!==0).map(([n,label])=>
                <div className="cv-stat" key={label}><b>{`${n} ${String(label).toLowerCase()}`}</b></div>)}
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold"><span>Course progress</span><span>{stats.completedCount}/{stats.completableLessons} done ({stats.progressPct}%)</span></div>
              <div className="cv-progress" role="progressbar" aria-label="Course progress" aria-valuenow={stats.progressPct} aria-valuemin={0} aria-valuemax={100}><i style={{width: `${stats.progressPct}%`}}/></div>
            </div>
            <div className="cv-actions">
              <Link className="cv-button" to={continueLesson?.route || `/workspace?course=${course.slug}`}>{stats.completedCount > 0 ? 'Continue Learning' : 'Start First Lesson'}</Link>
              <Link className="cv-button-secondary" to={course.visualizerRoute}>Course Visualizer</Link>
              {!enrolled && <button type="button" className="cv-button-secondary" onClick={()=>enrollCourse(course.slug)}>Enroll Free</button>}
            </div>
          </div>
          <div className="cv-panel space-y-4">
            <div className="rounded-xl bg-primary-fixed/50 p-4"><LabArt kind={course.slug} className="w-full max-h-36"/></div>
            <details className="rounded-lg border border-outline-variant px-4 py-3 text-sm">
              <summary className="font-semibold cursor-pointer">Prerequisites &amp; Learning Outcomes ({course.learningOutcomes.length})</summary>
              <div className="mt-3 space-y-3 text-on-surface-variant">
                <div><strong>Prerequisites</strong><ul className="list-disc list-inside">{course.prerequisites.map(v=><li key={v}>{v}</li>)}</ul></div>
                <div><strong>Outcomes</strong><ul className="list-disc list-inside">{course.learningOutcomes.map(v=><li key={v}>{v}</li>)}</ul></div>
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
              className="text-sm font-semibold text-primary-ink hover:underline"
            >
              Course Practice Quiz →
            </Link>
          </div>

          {course.sections && course.sections.length > 0 ? (
            <div className="space-y-8">
              {course.sections.map((sec) => {
                const secModules = course.modules.filter((m) => sec.moduleIds.includes(m.id));
                const secProblemCount = secModules.reduce(
                  (sum, m) => sum + (m.problemIds?.length ?? 0),
                  0
                );
                return (
                  <div key={sec.id} className="cv-section-row">
                    <div className="cv-section-info">
                      <div className="flex items-start gap-2"><span className="cv-pill">{String(sec.number).padStart(2,'0')}</span><h3 className="font-bold">{sec.title}</h3></div>
                      <p className="text-sm text-on-surface-variant">{sec.summary}</p>
                      <span className="text-xs text-on-surface-variant">{secModules.length} modules · {secProblemCount} problems</span>
                      <div className="cv-art"><SectionArt number={sec.number} slug={course.slug}/></div>
                    </div>
                    <div className="cv-module-list">{secModules.map(renderModuleCard)}</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">{course.modules.map(renderModuleCard)}</div>
          )}
        </section>
      </main>
    </div>
  );
};
