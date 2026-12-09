import React from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { COURSES, VISUALIZER_LINKS } from '../data/catalog';
import { useAppState } from '../state/AppContext';

export const StudentDashboardPage: React.FC = () => {
  const { state } = useAppState();

  const totalLessons = COURSES.reduce(
    (acc, c) => acc + c.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
    0
  );
  const completedCount = state.completedLessons.length;
  const quizCorrect = Object.values(state.quizAnswers).filter((q) => q.isCorrect).length;
  const quizTotal = Object.keys(state.quizAnswers).length;

  return (
    <StudentSidebarLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-slide-in">
        {/* Top Greeting */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-label-caps font-label-caps text-primary uppercase">
              Student Dashboard • Local Prototype
            </span>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface mt-1">
              Welcome back, {state.user.name}
            </h1>
            <p className="text-body-base text-on-surface-variant mt-1">
              Pick up where you left off in your interactive tracks and visualizers.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/workspace"
              className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors shadow-sm inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">play_arrow</span>
              Resume Workspace
            </Link>
          </div>
        </header>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Enrolled Tracks</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {state.enrolledCourses.length}
              </span>
              <span className="text-xs text-primary font-medium">Free Launch Access</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Checkpoints Completed</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {completedCount} / {totalLessons}
              </span>
              <span className="text-xs text-emerald-700 font-medium">Saved Locally</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Quiz Score (Local)</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {quizTotal > 0 ? `${quizCorrect}/${quizTotal}` : '0/5'}
              </span>
              <Link to="/practice" className="text-xs text-primary font-semibold hover:underline">
                Practice →
              </Link>
            </div>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5">
            <div className="text-xs font-semibold text-on-surface-variant uppercase">Internship Applications</div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-on-surface tabular-nums">
                {state.applications.length}
              </span>
              <Link to="/internships/applications" className="text-xs text-secondary font-semibold hover:underline">
                Track Status →
              </Link>
            </div>
          </div>
        </section>

        {/* Continue Learning & Quick Visualizers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-on-surface">Active Tracks</h2>
              <Link to="/my-learning" className="text-sm font-semibold text-primary hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {COURSES.filter((c) => state.enrolledCourses.includes(c.slug)).map((course) => {
                const allIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
                const done = allIds.filter((id) => state.completedLessons.includes(id)).length;
                const pct = allIds.length > 0 ? Math.round((done / allIds.length) * 100) : 0;

                return (
                  <div
                    key={course.slug}
                    className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary/40 transition-colors"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px] text-primary">{course.icon}</span>
                        <h3 className="font-title-sm text-title-sm text-on-surface">{course.title}</h3>
                      </div>
                      <p className="text-xs text-on-surface-variant">{course.subtitle}</p>
                      <div className="pt-1 max-w-sm">
                        <div className="flex justify-between text-xs text-on-surface-variant mb-1">
                          <span>{done} of {allIds.length} checkpoints</span>
                          <span className="font-mono font-semibold tabular-nums">{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-surface-container overflow-hidden">
                          <div className="h-full bg-primary-container rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        to={course.visualizerRoute}
                        className="px-3 py-2 rounded-lg border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                      >
                        Visualizer
                      </Link>
                      <Link
                        to={`/courses/${course.slug}`}
                        className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary"
                      >
                        Continue
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5 space-y-4">
            <h2 className="font-headline-md text-headline-md text-on-surface">Interactive Visualizers</h2>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 space-y-2">
              {VISUALIZER_LINKS.map((v) => (
                <Link
                  key={v.path}
                  to={v.path}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">{v.icon}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-on-surface group-hover:text-primary">{v.title}</div>
                      <div className="text-xs text-on-surface-variant">{v.category}</div>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-on-surface-variant">chevron_right</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </StudentSidebarLayout>
  );
};
