import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicNavbar } from '../components/PublicNavbar';
import { COURSES } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const CourseDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = COURSES.find((c) => c.slug === slug) ?? COURSES[0];
  const { state, enrollCourse, toggleLessonComplete } = useAppState();
  const [openModuleId, setOpenModuleId] = useState<string>(course.modules[0]?.id ?? '');

  const enrolled = state.enrolledCourses.includes(course.slug);
  const allLessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const doneCount = allLessonIds.filter((id) => state.completedLessons.includes(id)).length;
  const pct = allLessonIds.length > 0 ? Math.round((doneCount / allLessonIds.length) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <PublicNavbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-slide-in">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-on-surface-variant">
          <Link to="/" className="hover:text-on-surface">Home</Link>
          <span>/</span>
          <Link to="/courses" className="hover:text-on-surface">Courses</Link>
          <span>/</span>
          <span className="text-on-surface font-medium">{course.title}</span>
        </nav>

        {/* Course Header */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold">
              <span>{course.category}</span>
              <span>•</span>
              <span>{course.level}</span>
              <span>•</span>
              <span>Free Launch Track</span>
            </div>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              {course.title}
            </h1>
            <p className="text-body-base text-on-surface-variant">{course.description}</p>
            <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant pt-1">
              <span>{course.duration} total</span>
              <span>{course.lessonsCount} visual lessons</span>
              <span className="tabular-nums font-medium text-primary">
                {doneCount} / {allLessonIds.length} syllabus checkpoints completed ({pct}%)
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link
              to={course.visualizerRoute}
              className="px-5 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors text-center flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">play_circle</span>
              Launch Interactive Visualizer
            </Link>
            {!enrolled ? (
              <button
                type="button"
                onClick={() => enrollCourse(course.slug)}
                className="px-5 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container-low"
              >
                Enroll in Track (Free)
              </button>
            ) : (
              <Link
                to="/workspace"
                className="px-5 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container-low text-center"
              >
                Open Lesson Workspace
              </Link>
            )}
          </div>
        </div>

        {/* Syllabus Accordion */}
        <section className="space-y-4">
          <h2 className="font-headline-md text-headline-md text-on-surface">Curriculum &amp; Visual Labs</h2>
          <div className="space-y-3">
            {course.modules.map((mod) => {
              const isOpen = openModuleId === mod.id;
              return (
                <div
                  key={mod.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenModuleId(isOpen ? '' : mod.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-surface-container-low transition-colors"
                  >
                    <div>
                      <h3 className="font-title-sm text-title-sm text-on-surface">{mod.title}</h3>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        {mod.lessons.length} lessons
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-outline-variant divide-y divide-outline-variant/60">
                      {mod.lessons.map((lesson) => {
                        const checked = state.completedLessons.includes(lesson.id);
                        return (
                          <div
                            key={lesson.id}
                            className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 hover:bg-surface-container-low/50"
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleLessonComplete(lesson.id)}
                                aria-label={`Mark ${lesson.title} as complete`}
                                className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary"
                              />
                              <div>
                                <div className={`text-sm font-medium ${checked ? 'line-through text-on-surface-variant' : 'text-on-surface'}`}>
                                  {lesson.title}
                                </div>
                                <div className="text-xs text-on-surface-variant">
                                  {lesson.type} • {lesson.duration}
                                </div>
                              </div>
                            </div>
                            <Link
                              to={lesson.route}
                              className="px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold hover:bg-primary-fixed-dim/60 transition-colors"
                            >
                              Open
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
